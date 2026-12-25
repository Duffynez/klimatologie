"""Porovná trendy ročních srážek 1983–2025 v družicovém a staničním souboru GPCP s klimatickými modely.

Spuštění: python3 trendy.py ADRESAR_S_DATY_ATLASU ADRESAR_PRO_GPCP (nejdřív je třeba spustit oblasti.py)
Měření: měsíční GPCP V3.3 (síť 0,5°, 1983–2025, asi 4 GB) a starší verze V2.3 (síť 2,5°), veřejné úložiště NOAA na AWS.
Modely: měsíční tabulky Atlasu IPCC, historický výpočet spojený se scénářem SSP2-4.5 (CMIP6) nebo RCP4.5 (CMIP5).
Trend je sklon přímky proložené ročními úhrny v % průměru celého období za deset let. Výstup: trendy.csv.
Vyžaduje numpy, h5py a shapely.
"""
import csv
import io
import json
import re
import sys
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path
from urllib.request import urlopen

import h5py
import numpy as np
from shapely import contains_xy, prepare
from shapely.geometry import shape
from shapely.ops import unary_union

sys.path.insert(0, str(Path(__file__).resolve().parent))
from oblasti import KIND, RAW, annual, get, load, regions, runs  # noqa: E402

BUCKET = "https://noaa-cdr-precip-gpcp-monthly-pds.s3.amazonaws.com/"
LAND = "https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_110m_land.geojson"
YEARS = range(1983, 2026)
DAYS = [31, 28.25, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]
FIELD = {"V3.3": "sat_gauge_precip", "V2.3": "precip"}


def listing(prefix):
    keys, token = [], ""
    while True:
        text = urlopen(f"{BUCKET}?list-type=2&prefix={prefix}{token}").read().decode()
        keys += re.findall(r"<Key>([^<]+)</Key>", text)
        more = re.search(r"<NextContinuationToken>([^<]+)<", text)
        if not more:
            return keys
        token = "&continuation-token=" + more[1].replace("+", "%2B").replace("/", "%2F").replace("=", "%3D")


def month(args):
    version, stamp, key, cache = args
    path = cache / f"{version}_{stamp}.npz"
    if not path.exists():
        with h5py.File(io.BytesIO(urlopen(BUCKET + key, timeout=120).read())) as f:
            lat, lon = (f["lat"], f["lon"]) if "lat" in f else (f["latitude"], f["longitude"])
            np.savez(path, p=np.squeeze(f[FIELD[version]][...]).astype("f4"), lat=lat[...], lon=lon[...])
    return path


def region_series(version, keys, cache, shapes, land):
    chosen = {}
    for key in keys:  # předběžné měsíce se nepoužijí, z více vydání měsíce se bere nejnovější
        stamp = re.search(r"_d(\d{6})_", key)
        if stamp and "preliminary" not in key and int(stamp[1][:4]) in YEARS:
            chosen[stamp[1]] = max(chosen.get(stamp[1], ""), key)
    with ProcessPoolExecutor(8) as pool:
        paths = dict(zip(sorted(chosen), pool.map(month, [(version, s, chosen[s], cache) for s in sorted(chosen)])))
    grid = np.load(paths["198301"])
    lon = np.where(grid["lon"] > 180, grid["lon"] - 360, grid["lon"])
    x, y = np.meshgrid(lon, grid["lat"])
    step = abs(grid["lat"][1] - grid["lat"][0])
    offsets = [(0, 0)] if step < 1 else [(a * step, b * step) for a in (-.4, -.2, 0, .2, .4) for b in (-.4, -.2, 0, .2, .4)]
    weights = {}
    for name, (kind, poly) in shapes.items():
        w = 0
        for a, b in offsets:  # hrubá síť V2.3 se dělí na 25 bodů, aby bylo pobřeží přesnější
            xx = (x + a + 180) % 360 - 180
            inside = contains_xy(poly, xx, y + b) | contains_xy(poly, xx + 360, y + b)
            if kind != "Land-Ocean":
                inside &= contains_xy(land, xx, y + b) == (kind == "Land")
            w = w + inside
        weights[name] = w * np.cos(np.radians(y))
    weights["world"] = np.cos(np.radians(y))
    out = {n: [] for n in weights}
    for year in YEARS:
        fields = [np.load(paths[f"{year}{m:02d}"])["p"] for m in range(1, 13)]
        total = sum(np.where(f < -10, np.nan, f) * d for f, d in zip(fields, DAYS))
        for n, w in weights.items():
            out[n].append(np.nansum(total * w) / w.sum())
    return out


def trend(values):
    return 100 * np.polyfit(np.array(YEARS, float), values, 1)[0] * 10 / np.mean(values)


def main(atlas, cache):
    cache.mkdir(parents=True, exist_ok=True)
    area = regions(atlas)
    geo = json.loads(urlopen(f"{RAW}/reference-regions/IPCC-WGI-reference-regions-v4.geojson").read())
    shapes = {f["properties"]["Acronym"]: (f["properties"]["Type"], shape(f["geometry"])) for f in geo["features"]}
    land = unary_union([shape(f["geometry"]).buffer(0) for f in json.loads(urlopen(LAND).read())["features"]])
    for poly in [land, *(s for _, s in shapes.values())]:
        prepare(poly)
    keys = listing("data/")
    observed = {"V3.3": region_series("V3.3", [k for k in keys if "/v03r03/" in k], cache, shapes, land),
                "V2.3": region_series("V2.3", [k for k in keys if "gpcp_v02r03" in k], cache, shapes, land)}
    rows = [["GPCP", v, *[f"{trend(observed[v][n]):.2f}" for n in area]] for v in observed]
    for gen, model, run in runs(atlas):
        exp = {"CMIP6": "ssp245", "CMIP5": "rcp45"}[gen]
        parts = {v: [load(get(atlas, gen, v, model, run, e)) for e in ("historical", exp)] for v in KIND.values()}
        if any(p is None for ps in parts.values() for p in ps):
            continue
        series = {v: annual(ps, range(1, 13)) for v, ps in parts.items()}
        if any(y not in series["pr_land"] for y in YEARS):
            continue
        rows.append([gen, model, *[f"{trend([series[KIND[k]][y][parts[KIND[k]][0][0].index(n)] for y in YEARS]):.2f}" for n, k in area.items()]])
    with (Path(__file__).resolve().parent / "trendy.csv").open("w", newline="", encoding="utf-8") as f:
        f.write("# Trend ročních srážek 1983–2025 v % průměru období za deset let podle oblastí IPCC AR6.\n"
                "# GPCP V3.3 (doi:10.5067/MEASURES/GPCP/DATA306) a V2.3, modely CMIP6 (historie a SSP2-4.5) a CMIP5 (historie a RCP4.5).\n"
                "# Vlastní výpočet Klimatologie.eu skriptem trendy.py.\n")
        out = csv.writer(f, lineterminator="\n")
        out.writerow(["source", "name", *area])
        out.writerows(rows)


if __name__ == "__main__":
    main(Path(sys.argv[1]), Path(sys.argv[2]))
