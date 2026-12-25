"""Stáhne pokrytí západní části Hudsonova zálivu ledem z klimatických modelů CMIP6 s lidským vlivem a bez něj.

Veřejný archiv CMIP6 na Google Cloud, měsíční veličina siconc. Použity jsou všechny modely, které v archivu mají
výpočet s pouze přirozenými vlivy (hist-nat) i se všemi vlivy (historical a na něj navazující ssp245).
Výsledek modely-led.csv má ve sloupcích 1 až 12 měsíční průměr oblasti 56–63° s. š. a 86–95° z. d.
v procentech plochy.

Vyžaduje xarray, zarr, fsspec, aiohttp, cftime a pandas. Spuštění: python3 modely.py
"""

from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

import numpy as np
import pandas as pd
import xarray as xr

ROOT = Path(__file__).resolve().parent
CLOUD = "https://storage.googleapis.com/cmip6/"
MODELS = ["CNRM-CM6-1", "GFDL-ESM4", "IPSL-CM6A-LR"]


def read(row):
    data = xr.open_zarr(row.zstore.replace("gs://cmip6/", CLOUD), consolidated=True)
    lat = (data["nav_lat"] if "nav_lat" in data else data["lat"]).values
    lon = ((data["nav_lon"] if "nav_lon" in data else data["lon"]).values + 180) % 360 - 180
    inside = (lat >= 56) & (lat <= 63) & (lon >= -95) & (lon <= -86)
    j, i = np.where(inside)
    window = (slice(j.min(), j.max() + 1), slice(i.min(), i.max() + 1))
    years = data.time.dt.year.values
    times = np.where((years >= 1979) & (years <= 2026))[0]
    if not len(times):
        return []
    ice = data.siconc.isel(time=times, y=window[0], x=window[1]).values
    # Body pevniny modely označují prázdnou hodnotou.
    weights = np.cos(np.deg2rad(lat[window])) * (np.isfinite(ice).all(0) & inside[window])
    cover = (np.nan_to_num(ice) * weights).sum((1, 2)) / weights.sum()
    forcing = "prirozene" if row.experiment_id == "hist-nat" else "vsechny"
    return [(row.source_id, forcing, row.member_id, int(y), int(m), round(float(v), 1))
            for y, m, v in zip(years[times], data.time.dt.month.values[times], cover)]


def main():
    catalogue = pd.read_csv(CLOUD + "pangeo-cmip6.csv", low_memory=False)
    catalogue = catalogue[(catalogue.table_id == "SImon") & (catalogue.variable_id == "siconc")
                          & catalogue.source_id.isin(MODELS) & (catalogue.grid_label == "gn")]
    selected = []
    for _, group in catalogue.groupby("source_id"):
        members = group.groupby("experiment_id").member_id.agg(set)
        both = members["historical"] & members["ssp245"]
        for experiment, wanted in (("hist-nat", members["hist-nat"]), ("historical", both), ("ssp245", both)):
            for member in sorted(wanted):
                match = group[(group.experiment_id == experiment) & (group.member_id == member)]
                selected.append(match.sort_values("version").iloc[-1])
    with ThreadPoolExecutor(12) as pool:
        rows = [row for part in pool.map(read, selected) for row in part]
    table = pd.DataFrame(rows, columns=["model", "vlivy", "beh", "rok", "mesic", "led_procent"])
    table.pivot(index=["model", "vlivy", "beh", "rok"], columns="mesic", values="led_procent").to_csv(ROOT / "modely-led.csv")


if __name__ == "__main__":
    main()
