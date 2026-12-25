"""Jarní teplota v Nizozemsku a v Česku v simulacích CMIP6 s lidským vlivem a bez něj.

Čte veřejné archivy CMIP6 na Google Cloud (https://storage.googleapis.com/cmip6/) a ukládá
modely-vliv-cloveka.csv s průměry za roky 2001–2020. Klima s lidským vlivem tvoří výpočty
historical (do roku 2014) a ssp245 (od roku 2015), klima bez něj výpočty hist-nat, v nichž se mění
jen Slunce a sopky. Z každého modelu se bere nejvýše pět běhů.
Park Hoge Veluwe zastupuje průměr bodů 51,5–52,5° s. š. a 5–7° v. d., Česko průměr bodů
49–50,5° s. š. a 13–18° v. d.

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
AREAS = {"Nizozemsko": (np.array([51.5, 52.0, 52.5]), np.array([5.0, 6.0, 7.0])),
         "Česko": (np.array([49.0, 49.5, 50.0, 50.5]), np.arange(13.0, 18.5, 1.0))}


def read(row):
    for _ in range(3):
        try:
            data = xr.open_zarr(row.zstore.replace("gs://cmip6/", CLOUD), consolidated=True)
            year = data.time.dt.year
            tas = data.tas.isel(time=np.where((year >= 2001) & (year <= 2020))[0])
            if "latitude" in tas.dims:
                tas = tas.rename(latitude="lat", longitude="lon")
            i = [int(np.abs(tas.lat.values - v).argmin()) for v in (47, 54)]
            j = [int(np.abs(tas.lon.values - v).argmin()) for v in (4, 20)]
            tas = tas.isel(lat=slice(max(min(i) - 1, 0), max(i) + 2), lon=slice(max(j[0] - 1, 0), j[1] + 2)).load()
            out = []
            for area, (lat, lon) in AREAS.items():
                mean = tas.interp(lat=lat, lon=lon).mean(("lat", "lon"))
                out += [(area, row.source_id, row.experiment_id, row.member_id, int(t.dt.year), int(t.dt.month), float(v) - 273.15)
                        for t, v in zip(mean.time, mean.values)]
            return out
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
    with ThreadPoolExecutor(24) as pool:
        rows = [r for part in pool.map(read, selection()) for r in part]
    data = pd.DataFrame(rows, columns=["oblast", "model", "experiment", "member", "year", "month", "tas_c"])
    data["klima"] = np.where(data.experiment == "hist-nat", "bez vlivu člověka", "s vlivem člověka")
    group = data[data.month.isin([3, 4, 5])].groupby(["oblast", "model", "klima", "month"])
    out = group.tas_c.mean().round(3).to_frame("teplota_c")
    out["behu"] = group.member.nunique()
    out["posledni_rok"] = group.year.max()
    out.reset_index().rename(columns={"month": "mesic"}).to_csv(ROOT / "modely-vliv-cloveka.csv", index=False)


if __name__ == "__main__":
    main()
