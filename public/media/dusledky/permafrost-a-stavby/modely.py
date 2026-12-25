"""Teplota vzduchu v sídlech na permafrostu v simulacích CMIP6 s lidským vlivem a bez něj.

Čte veřejné archivy CMIP6 na Google Cloud (https://storage.googleapis.com/cmip6/) a ukládá
modely-vliv-cloveka.csv: pro každý model, sídlo a rok 1951–2020 průměrnou roční teplotu vzduchu
a letní součet kladných teplot (součet přes měsíce s průměrem nad nulou, průměrná teplota krát počet dní).
Klima s lidským vlivem tvoří výpočty historical (do roku 2014) a ssp245 (od roku 2015), klima bez něj
výpočty hist-nat, v nichž se mění jen Slunce a sopky. Z každého modelu se berou nejvýše tři běhy.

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
SITES = {"Point Lay": (69.74, 196.99), "Longyearbyen": (78.22, 15.65), "Norilsk": (69.35, 88.20), "Jakutsk": (62.03, 129.73)}


def read(row):
    for _ in range(4):
        try:
            data = xr.open_zarr(row.zstore.replace("gs://cmip6/", CLOUD), consolidated=True)
            year = data.time.dt.year
            tas = data.tas.isel(time=np.where((year >= 1951) & (year <= 2020))[0])
            if "latitude" in tas.dims:
                tas = tas.rename(latitude="lat", longitude="lon")
            tas = tas.isel(lat=np.where(tas.lat > 58)[0]).load()
            rows = []
            for site, (lat, lon) in SITES.items():
                values = tas.interp(lat=lat, lon=lon).values - 273.15
                frame = pd.DataFrame({"rok": tas.time.dt.year.values, "t": values, "dni": tas.time.dt.days_in_month.values})
                frame["kladne"] = frame.t.clip(lower=0) * frame.dni
                for rok, group in frame.groupby("rok"):
                    rows.append((row.source_id, row.experiment_id, row.member_id, site, int(rok),
                                 float(np.average(group.t, weights=group.dni)), float(group.kladne.sum())))
            return rows
        except Exception as error:  # Síťová chyba, zkusíme to znovu.
            last = error
    sys.exit(f"Nepodařilo se načíst {row.zstore}: {last!r}")


def selection():
    catalog = pd.read_csv(CLOUD + "pangeo-cmip6.csv", low_memory=False)
    catalog = catalog[(catalog.table_id == "Amon") & (catalog.variable_id == "tas") & catalog.experiment_id.isin(EXPERIMENTS)]
    order = lambda members: sorted(members, key=lambda r: (int(r.split("i")[0][1:]), r))[:3]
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
    with ThreadPoolExecutor(16) as pool:
        rows = [r for part in pool.map(read, selection()) for r in part]
    data = pd.DataFrame(rows, columns=["model", "experiment", "member", "misto", "rok", "teplota_c", "kladne_stupnodny"])
    data["klima"] = np.where(data.experiment == "hist-nat", "bez vlivu člověka", "s vlivem člověka")
    out = data.groupby(["model", "klima", "misto", "rok"]).agg(
        teplota_c=("teplota_c", "mean"), kladne_stupnodny=("kladne_stupnodny", "mean"), behu=("member", "nunique")).reset_index()
    out.round({"teplota_c": 2, "kladne_stupnodny": 0}).to_csv(ROOT / "modely-vliv-cloveka.csv", index=False)


if __name__ == "__main__":
    main()
