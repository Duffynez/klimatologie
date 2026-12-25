"""Měsíční teplota nad Českem v simulacích CMIP6 s lidským vlivem a bez něj.

Čte veřejné archivy CMIP6 na Google Cloud (https://storage.googleapis.com/cmip6/) a ukládá
modely-vliv-cloveka.csv s průměry za roky 2011–2020 a 2001–2020. Klima s lidským vlivem tvoří
výpočty historical (do roku 2014) a ssp245 (od roku 2015), klima bez něj výpočty hist-nat, v nichž
se mění jen Slunce a sopky. Z každého modelu se bere nejvýše pět běhů.
Česko zastupuje průměr bodů 49,0–50,5° s. š. a 13,5–17,5° v. d.

Vyžaduje numpy, pandas, scipy, xarray, zarr, fsspec a aiohttp. Spuštění: python3 modely.py
"""

import sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

import numpy as np
import pandas as pd
import xarray as xr

ROOT = Path(__file__).resolve().parent
CLOUD = "https://storage.googleapis.com/cmip6/"
EXPERIMENTS = ["hist-nat", "historical", "ssp245"]
LAT = np.array([49.0, 49.5, 50.0, 50.5])
LON = np.array([13.5, 14.5, 15.5, 16.5, 17.5])


def read(row):
    for _ in range(3):
        try:
            data = xr.open_zarr(row.zstore.replace("gs://cmip6/", CLOUD), consolidated=True)
            year = data.time.dt.year
            tas = data.tas.isel(time=np.where((year >= 2001) & (year <= 2020))[0])
            if "latitude" in tas.dims:
                tas = tas.rename(latitude="lat", longitude="lon")
            i = [int(abs(tas.lat - v).argmin()) for v in (47, 52)]
            j = [int(abs(tas.lon - v).argmin()) for v in (10, 21)]
            tas = tas.isel(lat=slice(min(i) - 1, max(i) + 2), lon=slice(j[0] - 1, j[1] + 2)).load()
            mean = tas.interp(lat=LAT, lon=LON).mean(("lat", "lon"))
            return [(row.source_id, row.experiment_id, row.member_id, int(t.dt.year), int(t.dt.month), float(v) - 273.15)
                    for t, v in zip(mean.time, mean.values)]
        except Exception as error:  # Síťová chyba, zkusíme to znovu.
            last = error
    sys.exit(f"Nepodařilo se načíst {row.zstore}: {last!r}")


def selection():
    catalog = pd.read_csv(CLOUD + "pangeo-cmip6.csv", low_memory=False)
    catalog = catalog[(catalog.table_id == "Amon") & (catalog.variable_id == "tas") & catalog.experiment_id.isin(EXPERIMENTS)]
    order = lambda members: sorted(members, key=lambda r: (int(r.split("i")[0][1:]), r))[:5]
    rows = []
    for _, model in catalog.groupby("source_id"):
        members = {name: set(g.member_id) for name, g in model.groupby("experiment_id")}
        if len(members) < 3:
            continue
        both = order(members["historical"] & members["ssp245"])
        for name, chosen in {"hist-nat": order(members["hist-nat"]), "historical": both, "ssp245": both}.items():
            for member in chosen:
                rows.append(model[(model.experiment_id == name) & (model.member_id == member)].sort_values("version").iloc[-1])
    return rows


def main():
    with ThreadPoolExecutor(12) as pool:
        rows = [r for part in pool.map(read, selection()) for r in part]
    save(pd.DataFrame(rows, columns=["model", "experiment", "member", "year", "month", "tas_c"]))


def save(data):
    data["klima"] = np.where(data.experiment == "hist-nat", "bez vlivu člověka", "s vlivem člověka")
    parts = []
    for first in (2011, 2001):
        group = data[data.year.between(first, 2020)].groupby(["model", "klima", "month"])
        part = group.tas_c.mean().round(3).to_frame("teplota_c")
        part["behu"] = group.member.nunique()
        part["posledni_rok"] = group.year.max()
        parts.append(part.reset_index().assign(obdobi=f"{first}-2020"))
    pd.concat(parts).rename(columns={"month": "mesic"}).to_csv(ROOT / "modely-vliv-cloveka.csv", index=False)


if __name__ == "__main__":
    main()
