"""Vlastní výpočty článku Sucho a odumírání smrků. Výsledky ukládá do vypocty.json.

1. Těžba dřeva po hmyzu podle ČSÚ: průměr let 2000–2014 a násobky.
2. Zásoba vody v půdě a rozloha půdního sucha v letech 2018–2022 při stejném proudění vzduchu
   v předprůmyslovém, současném a teplejším klimatu. Vstupem jsou data Kettaren a kol. 2026
   (https://zenodo.org/records/18469055, CC BY 4.0). Hranice Česka jsou z Natural Earth 5.1.2,
   měřítko 1 : 50 milionům (soubor ne_50m_admin_0_countries.geojson, volné dílo).

Vyžaduje numpy, netCDF4 a matplotlib.
Spuštění: python3 vypocet.py <složka s rozbalenými daty Zenodo> <soubor s hranicemi států>
"""

import json
import sys
from pathlib import Path

import netCDF4
import numpy as np
from matplotlib.path import Path as Outline

ROOT = Path(__file__).resolve().parent
ZENODO, BORDERS = Path(sys.argv[1]), Path(sys.argv[2])
SPATIAL = ZENODO / "spatial_soil_moisture_anomalies/data/2018-2022"
CLIMATES = ["PI", "PD", "2K", "3K", "4K"]
MEMBERS = range(1, 6)


def summary(values, digits):
    return {
        "prumer": round(float(np.mean(values)), digits),
        "nejmensi": round(float(np.min(values)), digits),
        "nejvetsi": round(float(np.max(values)), digits),
        "vypocty": [round(float(v), digits) for v in values],
    }


def field(path):
    with netCDF4.Dataset(path) as data:
        values = np.ma.filled(np.squeeze(data["SWC2m"][:]).astype(float), np.nan)
        return values, np.array(data["lon"][:]), np.array(data["lat"][:])


def felling():
    rows = json.loads((ROOT / "data.json").read_text(encoding="utf-8"))["tezba_csu"]["roky"]
    insects = {int(year): row["hmyz"] for year, row in rows.items()}
    usual = [insects[y] for y in range(2000, 2015)]
    mean = sum(usual) / len(usual)
    peak = [insects[y] for y in range(2018, 2022)]
    return {
        "prumer_2000_2014_m3": round(mean),
        "soucet_2000_2014_m3": sum(usual),
        "soucet_2018_2021_m3": sum(peak),
        "nasobek_2020": round(insects[2020] / mean, 1),
        "nasobek_2024": round(insects[2024] / mean, 1),
    }


def czech_soil():
    """Letní (červen až srpen) voda ve dvou metrech půdy, průměr let 2018–2022 minus průměr 1980–2017."""
    usual, lon, lat = field(SPATIAL / "CLIMA/clim_mean_LONG_PD.nc")
    x, y = np.meshgrid(lon, lat)
    countries = json.loads(BORDERS.read_text(encoding="utf-8"))["features"]
    ring = next(c for c in countries if c["properties"]["ADMIN"] == "Czechia")["geometry"]["coordinates"][0]
    inside = Outline(ring).contains_points(np.c_[x.ravel(), y.ravel()]).reshape(x.shape) & np.isfinite(usual)
    weight = np.cos(np.radians(y))[inside]
    result = {"pocet_bunek": int(inside.sum()), "prumer_1980_2017_mm": round(float(np.average(usual[inside], weights=weight)), 1)}
    for climate in CLIMATES:
        values = []
        for member in MEMBERS:
            soil = field(SPATIAL / f"RANGE_JJA_MEAN/jjamean_18-22_{climate}_member_{member}.nc")[0]
            values.append(np.average((soil - usual)[inside], weights=weight))
        result[climate] = summary(values, 1)
    return result


def drought_area():
    """Rozloha půdního sucha ve zkoumané části Evropy v milionech km², průměr let 2018–2022."""
    result = {}
    for climate in CLIMATES:
        values = []
        for member in MEMBERS:
            path = ZENODO / f"drought_extent/data/drought_area_total_{climate}_member_{member}_mkm2.nc"
            with netCDF4.Dataset(path) as data:
                values.append(np.mean(np.squeeze(data["SWC2m"][:])[:5]))  # Soubor začíná rokem 2018.
        result[climate] = summary(values, 2)
    return result


OUT = {
    "tezba": felling(),
    "voda_v_pude_cesko_mm": czech_soil(),
    "rozloha_sucha_evropa_mil_km2": drought_area(),
}
(ROOT / "vypocty.json").write_text(json.dumps(OUT, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
