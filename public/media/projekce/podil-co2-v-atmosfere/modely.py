"""Roční příjem uhlíku souší a oceánem v modelech CMIP6, celosvětové součty v GtC za rok.

Vstupy (veřejné, bez přihlášení):
  nbp    čistý tok uhlíku na souš, archiv esgf-world (Amazon S3, NetCDF), u GFDL-ESM4 historical Pangeo
  fgco2  tok uhlíku do oceánu, archiv Pangeo CMIP6 (Google Cloud, Zarr), u ACCESS-ESM1-5 esgf-world
Výstup: modely-rocne.csv
Vyžaduje numpy, pandas, xarray, zarr, fsspec, aiohttp a netCDF4. Spuštění: python3 modely.py
"""

import re
import sys
import tempfile
import warnings
import urllib.parse
import urllib.request
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path

import numpy as np
import pandas as pd
import xarray as xr

warnings.filterwarnings("ignore", category=xr.SerializationWarning)
OUT = Path(__file__).resolve().parent
S3 = "https://esgf-world.s3.amazonaws.com/"
CATALOG = "https://storage.googleapis.com/cmip6/pangeo-cmip6.csv"
# model: (instituce, člen souboru pro souš, člen souboru pro oceán)
MODELS = {
    "ACCESS-ESM1-5": ("CSIRO", "r1i1p1f1", "r1i1p1f1"),
    "CanESM5": ("CCCma", "r1i1p1f1", "r1i1p1f1"),
    "CESM2": ("NCAR", "r1i1p1f1", "r10i1p1f1"),
    "GFDL-ESM4": ("NOAA-GFDL", "r1i1p1f1", "r1i1p1f1"),
    "IPSL-CM6A-LR": ("IPSL", "r1i1p1f1", "r1i1p1f1"),
    "MPI-ESM1-2-LR": ("MPI-M", "r1i1p1f1", "r1i1p1f1"),
    "NorESM2-LM": ("NCC", "r1i1p1f1", "r1i1p1f1"),
}
CFTIME = xr.coders.CFDatetimeCoder(use_cftime=True)
EXPERIMENTS = ["piControl", "historical", "ssp126", "ssp245", "ssp370", "ssp585"]
CONTROL_YEARS = {"souš": 250, "oceán": 150}  # délka kontrolního výpočtu pro odečet driftu
GT_PER_KG = 1e-12


def listing(prefix, files=False):
    query = {"list-type": 2, "prefix": prefix}
    if not files:
        query["delimiter"] = "/"
    page = urllib.request.urlopen(S3 + "?" + urllib.parse.urlencode(query), timeout=60).read().decode()
    return re.findall(r"<Key>([^<]+)</Key>" if files else r"<CommonPrefixes><Prefix>([^<]+)", page)


def s3_files(model, experiment, member, table, variable):
    mip = "ScenarioMIP" if experiment.startswith("ssp") else "CMIP"
    base = f"CMIP6/{mip}/{MODELS[model][0]}/{model}/{experiment}/{member}/{table}/{variable}/"
    grids = listing(base)
    if not grids:
        return []
    version = sorted(listing(grids[0]))[-1]
    chosen = {}
    for key in listing(version, files=True):
        span = re.search(r"_(\d{6})-(\d{6})\.nc$", key)
        if span is None or experiment == "piControl" or int(span.group(1)[:4]) <= 2100:
            chosen[span.group(1) if span else "fx"] = key
    return [chosen[k] for k in sorted(chosen)]


def s3_open(key, folder):
    target = Path(folder) / key.split("/")[-1]
    urllib.request.urlretrieve(S3 + key, target)
    return xr.open_dataset(target, decode_times=CFTIME)


def control_files(keys, years):
    """Nejkratší začátek kontrolního výpočtu, který pokryje požadovaný počet let."""
    for count, key in enumerate(keys, 1):
        first = re.search(r"_(\d{4})\d\d-", keys[0]).group(1)
        last = re.search(r"-(\d{4})\d\d\.nc$", key).group(1)
        if int(last) - int(first) + 1 >= years:
            return keys[:count]
    return keys


def annual_sum(flux, area, years=None):
    """Součet přes plochu a roční úhrn vážený skutečnou délkou měsíců, v GtC za rok."""
    if years:
        flux = flux.isel(time=slice(0, 12 * years))
    dims = [d for d in flux.dims if d != "time"]
    weights = np.nan_to_num(np.asarray(area.values, dtype="f8"))
    totals = []
    for start in range(0, flux.sizes["time"], 240):
        block = np.asarray(flux.isel(time=slice(start, start + 240)).transpose("time", *dims).values, dtype="f8")
        block[~np.isfinite(block) | (np.abs(block) > 1)] = 0
        totals.append((block * weights).sum(axis=(1, 2)))
    seconds = flux["time"].dt.days_in_month.values * 86400.0
    series = pd.Series(np.concatenate(totals) * seconds * GT_PER_KG, index=flux["time"].dt.year.values)
    return series.groupby(level=0).sum()


def pangeo(catalog, **query):
    rows = catalog
    for column, value in query.items():
        rows = rows[rows[column] == value]
    return rows.sort_values("version")


def zarr_open(row):
    url = row.zstore.replace("gs://", "https://storage.googleapis.com/")
    return xr.open_zarr(url, consolidated=True, decode_times=CFTIME)


def land_area(model, catalog, folder):
    fields = []
    for variable in ("areacella", "sftlf"):
        rows = pangeo(catalog, source_id=model, variable_id=variable)
        if len(rows):
            fields.append(zarr_open(rows.iloc[-1])[variable].load())
        else:
            fields.append(s3_open(s3_files(model, "historical", "r1i1p1f1", "fx", variable)[0], folder)[variable].load())
    area, fraction = fields
    share = fraction.values / (100.0 if float(fraction.max()) > 1.5 else 1.0)
    return area.copy(data=area.values * share)


def job(task):
    model, experiment, sink = task
    catalog = pd.read_csv(OUT / "pangeo.csv", low_memory=False)
    institution, land_member, ocean_member = MODELS[model]
    years = CONTROL_YEARS[sink] if experiment == "piControl" else None
    if years:
        ocean_member = "r1i1p1f1"
    with tempfile.TemporaryDirectory() as folder:
        if sink == "souš":
            area = land_area(model, catalog, folder)
            if (model, experiment) == ("GFDL-ESM4", "historical"):
                # Na S3 chybí druhá polovina období, úplný záznam má archiv Pangeo.
                rows = pangeo(catalog, source_id=model, experiment_id=experiment, table_id="Lmon",
                              variable_id="nbp", member_id=land_member)
                pieces = [annual_sum(zarr_open(rows.iloc[-1])["nbp"], area)]
            else:
                keys = s3_files(model, experiment, land_member, "Lmon", "nbp")
                if years:
                    keys = control_files(keys, years)
                pieces = [annual_sum(s3_open(k, folder)["nbp"], area, years) for k in keys]
        else:
            rows = pangeo(catalog, source_id=model, experiment_id=experiment, table_id="Omon",
                          variable_id="fgco2", member_id=ocean_member)
            rows = rows[rows.grid_label.isin(["gn"] if model != "GFDL-ESM4" else ["gr"])]
            grid = "gr" if model == "GFDL-ESM4" else "gn"
            fx = pangeo(catalog, source_id=model, variable_id="areacello", grid_label=grid)
            area = zarr_open(fx.iloc[-1])["areacello"].load()
            if len(rows):
                pieces = [annual_sum(zarr_open(rows.iloc[-1])["fgco2"], area, years)]
            else:
                keys = s3_files(model, experiment, ocean_member, "Omon", "fgco2")
                if years:
                    keys = control_files(keys, years)
                pieces = [annual_sum(s3_open(k, folder)["fgco2"], area, years) for k in keys]
    if not pieces:
        return pd.DataFrame()
    series = pd.concat(pieces)
    series = series.iloc[:years] if years else series.loc[:2100]
    return pd.DataFrame({"model": model, "experiment": experiment, "propad": sink,
                         "rok": series.index, "gtc": series.values.round(4)})


if __name__ == "__main__":
    if not (OUT / "pangeo.csv").exists():
        urllib.request.urlretrieve(CATALOG, OUT / "pangeo.csv")
    tasks = [(m, e, s) for s in ("souš", "oceán") for e in EXPERIMENTS for m in MODELS]
    frames = []
    with ProcessPoolExecutor(6) as pool:
        futures = {t: pool.submit(job, t) for t in tasks}
        for task, future in futures.items():
            try:
                frame = future.result()
            except Exception as error:
                print("CHYBA", task, repr(error)[:300], file=sys.stderr)
                continue
            print(*task, len(frame), "" if frame.empty else round(frame.gtc.sum(), 1), flush=True)
            frames.append(frame)
    pd.concat(frames).to_csv(OUT / "modely-rocne.csv", index=False)
