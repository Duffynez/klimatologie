"""Stáhne denní pokrytí západní části Hudsonova zálivu mořským ledem z reanalýzy ERA5.

Veřejný archiv ARCO ERA5 (Google Cloud), veličina sea_ice_cover ve 12 hodin světového času. Průměr oblasti
56–63° s. š. a 86–95° z. d. se počítá z mořských bodů sítě (podíl pevniny pod 50 %) a váží se plochou.
Výsledek led-hudsonuv-zaliv.csv má v řádcích dny, ve sloupcích roky a hodnoty v procentech plochy.

Vyžaduje xarray, zarr, fsspec, aiohttp a pandas. Spuštění: python3 led.py [první rok] [poslední den]
"""

import sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

import numpy as np
import pandas as pd
import xarray as xr

ROOT = Path(__file__).resolve().parent
ARCHIVE = "https://storage.googleapis.com/gcp-public-data-arco-era5/ar/full_37-1h-0p25deg-chunk-1.zarr-v3"
BOX = {"latitude": slice(63, 56), "longitude": slice(265, 274)}


def main(first="1979", last="2026-12-19"):
    era5 = xr.open_zarr(ARCHIVE, consolidated=True, chunks=None)
    land = era5["land_sea_mask"].sel(time="2020-01-01T00:00").sel(**BOX).load()
    ice = era5["sea_ice_cover"]
    # Některé pobřežní body led neudávají, a proto se do průměru nezapočítají.
    known = np.isfinite(ice.sel(time="1979-01-01T12:00").sel(**BOX).values)
    weights = np.cos(np.deg2rad(land.latitude.values))[:, None] * ((land.values < 0.5) & known)

    def mean(day):
        field = np.nan_to_num(ice.sel(time=day + pd.Timedelta(hours=12)).sel(**BOX).values)
        return float((field * weights).sum() / weights.sum())

    days = pd.date_range(f"{first}-01-01", last)
    with ThreadPoolExecutor(12) as pool:
        cover = pd.Series(list(pool.map(mean, days)), index=days) * 100
    table = cover.groupby([cover.index.strftime("%m-%d"), cover.index.year]).first().unstack()
    table.round(1).to_csv(ROOT / "led-hudsonuv-zaliv.csv", index_label="den")


if __name__ == "__main__":
    main(*sys.argv[1:])
