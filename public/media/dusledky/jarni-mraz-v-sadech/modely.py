"""Březnové až červnové teploty v Česku v simulacích CMIP6 s lidským vlivem a bez něj.

Čte veřejné archivy CMIP6 na Google Cloud (https://storage.googleapis.com/cmip6/) a ukládá
modely-vliv-cloveka.csv s průměry za roky 2001–2020 pro průměrnou (tas) a nejnižší denní teplotu
(tasmin). Klima s lidským vlivem tvoří výpočty historical (do roku 2014) a ssp245 (od roku 2015),
klima bez něj výpočty hist-nat, v nichž se mění jen Slunce a sopky. Z každého modelu se bere nejvýše
pět běhů. Česko zastupuje průměr bodů 49–50,5° s. š. a 13–18° v. d.

Vyžaduje numpy, pandas, scipy, xarray, zarr, fsspec, aiohttp a cftime. Spuštění: python3 modely.py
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
VARIABLES = ["tas", "tasmin"]
LAT, LON = np.array([49.0, 49.5, 50.0, 50.5]), np.arange(13.0, 18.5, 1.0)


def read(row):
    for _ in range(3):
        try:
            data = xr.open_zarr(row.zstore.replace("gs://cmip6/", CLOUD), consolidated=True)
            year, month = data.time.dt.year, data.time.dt.month
            field = data[row.variable_id].isel(time=np.where((year >= 2001) & (year <= 2020) & (month >= 3) & (month <= 6))[0])
            if "latitude" in field.dims:
                field = field.rename(latitude="lat", longitude="lon")
            i = [int(np.abs(field.lat.values - v).argmin()) for v in (47, 53)]
            j = [int(np.abs(field.lon.values - v).argmin()) for v in (11, 20)]
            field = field.isel(lat=slice(max(min(i) - 1, 0), max(i) + 2), lon=slice(j[0] - 1, j[1] + 2)).load()
            mean = field.interp(lat=LAT, lon=LON).mean(("lat", "lon"))
            return [(row.source_id, row.experiment_id, row.member_id, row.variable_id, int(t.dt.year), int(t.dt.month), float(v) - 273.15)
                    for t, v in zip(mean.time, mean.values)]
        except Exception as error:  # Síťová chyba, zkusíme to znovu.
            last = error
    sys.exit(f"Nepodařilo se načíst {row.zstore}: {last!r}")


def selection():
    catalog = pd.read_csv(CLOUD + "pangeo-cmip6.csv", low_memory=False)
    catalog = catalog[(catalog.table_id == "Amon") & catalog.variable_id.isin(VARIABLES) & catalog.experiment_id.isin(EXPERIMENTS)]
    rows = []
    order = lambda members: sorted(members, key=lambda r: (int(r.split("i")[0][1:]), r))[:5]
    for _, model in catalog.groupby("source_id"):
        # Průměrnou teplotu musí mít model pro všechny tři výpočty, nejnižší se připojí, když je k dispozici.
        for variable, table in model.groupby("variable_id"):
            members = {name: set(group.member_id) for name, group in table.groupby("experiment_id")}
            both = members.get("historical", set()) & members.get("ssp245", set())
            if not both or "hist-nat" not in members:
                continue
            for name, chosen in {"hist-nat": order(members["hist-nat"]), "historical": order(both), "ssp245": order(both)}.items():
                for member in chosen:
                    rows.append(table[(table.experiment_id == name) & (table.member_id == member)].sort_values("version").iloc[-1])
    return rows


def main():
    with ThreadPoolExecutor(24) as pool:
        rows = [r for part in pool.map(read, selection()) for r in part]
    data = pd.DataFrame(rows, columns=["model", "experiment", "member", "velicina", "year", "mesic", "teplota"])
    data["klima"] = np.where(data.experiment == "hist-nat", "bez vlivu člověka", "s vlivem člověka")
    group = data.groupby(["model", "klima", "velicina", "mesic"])
    out = group.teplota.mean().round(3).to_frame("teplota_c")
    out["behu"] = group.member.nunique()
    out["posledni_rok"] = group.year.max()
    out.reset_index().to_csv(ROOT / "modely-vliv-cloveka.csv", index=False)


if __name__ == "__main__":
    main()
