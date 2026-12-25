"""Vlastní výpočty k článku Stavby na rozmrzající půdě.

Stahuje veřejná data, ukládá vypocty.json a zjednodušené obrysy pro mapu (mapa-point-lay.json).

1. Point Lay: mapa propadů nad ledovými klíny a mapa zástavby (B. Jones 2025, Arctic Data Center,
   doi:10.18739/A2Z892H2J, CC0). Mapované území je obal všech propadů z let 1949, 1974 a 2019, který
   vznikne jejich rozšířením a zpětným zúžením o 30 m. Vzdálenost se měří od okraje silnic, násypů a budov
   mapovaných v letech 1985, 2003 a 2020, tedy od nové osady.
2. Longyearbyen: třída pohybu půdy u každé budovy (Nicu a kol. 2026, doi:10.5281/zenodo.18154592, CC BY 4.0).
3. Výhled škod: 1 200 opakování výpočtu pro každý scénář (Manos a kol. 2026, doi:10.5281/zenodo.19079032,
   CC BY 4.0), medián a 5. až 95. percentil součtu a jednotlivých zemí.
4. Teplota s lidským vlivem a bez něj: souhrn souboru modely-vliv-cloveka.csv, který vytváří modely.py.

Vyžaduje geopandas, pandas a shapely. Spuštění: python3 vypocet.py
"""

import io
import json
import tempfile
import urllib.request
import zipfile
from pathlib import Path

import geopandas as gpd
import pandas as pd
import shapely
import shapely.geometry.polygon

ROOT = Path(__file__).resolve().parent
ADC = "https://arcticdata.io/metacat/d1/mn/v2/object/urn:uuid:"
BUILT = "338edc2e-caa4-417a-a216-42daa0e80134"
SUNKEN = "f391a9d3-e236-414e-9ca4-b7e08ec5b7e3"
SVALBARD = "https://zenodo.org/api/records/18154592/files/HVR_CH_MB.zip/content"
DAMAGE = "https://zenodo.org/api/records/19079032/files/eliasm56/Permafrost-Infrastructure-Damage-Model-v1.3-earths-future-submission.zip/content"
BANDS = (10, 20, 30, 50, 100, 400)


def download(url):
    with urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": "python"}), timeout=120) as response:
        return response.read()


def layer(uuid):
    data = gpd.read_file(io.BytesIO(download(ADC + uuid))).set_index("Year")
    data["geometry"] = data.buffer(0)
    return data


def rings(shape, origin):
    """Zjednodušené obrysy v metrech od levého dolního rohu mapy."""
    # Otvory mají opačný směr obcházení než vnější obrys, a proto se v grafu nevybarví.
    parts = [shapely.geometry.polygon.orient(p) for p in shapely.get_parts(shape.simplify(1.2)) if p.geom_type == "Polygon" and p.area > 6]
    return [[[round(x - origin[0], 1), round(y - origin[1], 1)] for x, y in ring.coords]
            for part in parts for ring in (part.exterior, *(r for r in part.interiors if shapely.Polygon(r).area > 6))]


def point_lay():
    sunken, built = layer(SUNKEN), layer(BUILT)
    area = shapely.union_all(list(sunken.geometry)).buffer(30).buffer(-30)
    everything = shapely.union_all(list(built.geometry))
    village = shapely.union_all([built.geometry[y] for y in (1985, 2003, 2020)])
    result = {"mapovaneUzemiHa": round(area.area / 1e4, 1), "propadyHa": {}, "podilUzemi": {}, "pasy": []}
    for year in sunken.index:
        result["propadyHa"][str(year)] = round(sunken.geometry[year].area / 1e4, 2)
        result["podilUzemi"][str(year)] = round(100 * sunken.geometry[year].area / area.area, 1)
    inner, previous = village, 0
    for outer in BANDS:
        zone = village.buffer(outer)
        ring = zone.difference(inner).difference(everything).intersection(area)
        result["pasy"].append({"odM": previous, "doM": outer, "plochaHa": round(ring.area / 1e4, 2),
                               **{str(y): round(100 * sunken.geometry[y].intersection(ring).area / ring.area, 2) for y in sunken.index}})
        inner, previous = zone, outer
    west, south, east, north = area.bounds
    origin = (west - 10, south - 10)
    frame = shapely.box(west - 10, south - 10, east + 10, north + 10)
    old = shapely.union_all([built.geometry[y] for y in (1955, 1974)]).intersection(frame)
    (ROOT / "mapa-point-lay.json").write_text(json.dumps({
        "popis": "Obrysy v metrech od levého dolního rohu, UTM 3N, zjednodušené na 1,2 m. Původ: B. Jones 2025, doi:10.18739/A2Z892H2J, CC0.",
        "sirkaM": round(east - west + 20), "vyskaM": round(north - south + 20),
        "stavby": {"1974": rings(old, origin), "2019": rings(everything.intersection(frame), origin)},
        "propady": {str(y): rings(sunken.geometry[y], origin) for y in (1974, 2019)}}, separators=(",", ":")), encoding="utf-8")
    return result


def longyearbyen():
    with tempfile.TemporaryDirectory() as folder:
        zipfile.ZipFile(io.BytesIO(download(SVALBARD))).extractall(folder)
        classes = gpd.read_file(next(Path(folder).rglob("MB_LYB.shp"))).H_InSAR.value_counts().sort_index()
    return {"budov": int(classes.sum()), "tridyPohybu": {str(k): int(v) for k, v in classes.items()},
            "podilNadNejnizsiTridou": round(100 * classes[classes.index > 1].sum() / classes.sum(), 1)}


def outlook():
    archive = zipfile.ZipFile(io.BytesIO(download(DAMAGE)))
    name = "BC_risk_analysis_v3_uncert_netcdf__ALL_"
    read = lambda part: pd.read_csv(archive.open(next(n for n in archive.namelist() if n.endswith(f"damage_results/{name}{part}.csv"))))
    draws, mean = read("MC_country_draws"), read("mean")
    key = ["scenario", "hazard_map", "draw"]
    result = {}
    for scenario, group in draws.groupby("scenario"):
        total = group.groupby(key).dam_cost_usd2024.sum()
        summary = lambda s: [round(s.quantile(q) / 1e9, 1) for q in (0.05, 0.5, 0.95)]
        stock = mean[mean.scenario == scenario].groupby("shapeGroup")[["dam_area_m2_mean", "total_area_m2_mean"]].sum()
        result[scenario] = {
            "celkemMldUsd2024": summary(total),
            "stredModelu": {k.split("_ssp")[1][4:].split("_20")[0]: round(v / 1e9, 1) for k, v in total.groupby("hazard_map").mean().items()},
            "zeme": {c: summary(g.dam_cost_usd2024) for c, g in group.groupby("shapeGroup")},
            "podilPlochyBudov": {**{c: round(100 * r.dam_area_m2_mean / r.total_area_m2_mean, 1) for c, r in stock.iterrows()},
                                 "celkem": round(100 * stock.dam_area_m2_mean.sum() / stock.total_area_m2_mean.sum(), 1)}}
    return result


def human_influence():
    data = pd.read_csv(ROOT / "modely-vliv-cloveka.csv")
    data = data[data.rok.between(2011, 2020)]
    result = {"modelu": int(data.model.nunique()), "obdobi": "2011–2020", "mista": {}}
    for site, group in data.groupby("misto"):
        entry = {}
        for column in ("teplota_c", "kladne_stupnodny"):
            table = group.groupby(["model", "klima"])[column].mean().unstack()
            real, natural = table["s vlivem člověka"], table["bez vlivu člověka"]
            entry[column] = {"s": round(real.median(), 1), "bez": round(natural.median(), 1),
                             "rozdil": [round((real - natural).quantile(q), 1) for q in (0.1, 0.5, 0.9)]}
        result["mista"][site] = entry
    return result


def main():
    result = {"popis": "Vlastní výpočty Klimatologie.eu z veřejných dat. Postup a zdroje popisuje vypocet.py.",
              "pointLay": point_lay(), "longyearbyen": longyearbyen(), "vyhled": outlook(), "vlivCloveka": human_influence()}
    (ROOT / "vypocty.json").write_text(json.dumps(result, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")


if __name__ == "__main__":
    main()
