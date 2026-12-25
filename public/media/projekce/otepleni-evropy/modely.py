"""Spočítá oteplení evropské pevniny a celého světa v modelech CMIP6 z původních výstupů modelů.

Spuštění: python3 modely.py ADRESAR_PRO_MEZIVYSLEDKY
Vstupem je měsíční teplota vzduchu u povrchu (tas) z veřejné kopie archivu CMIP6 v Google Cloud
(seznam souborů https://storage.googleapis.com/cmip6/pangeo-cmip6.csv). Z každého modelu se použije
jeden běh, stejný jako v souboru ../globalni-otepleni/modely-ssp245.csv. Evropa je pevnina mezi 25° z. d.
a 40° v. d. a mezi 34° a 72° s. š., tedy vymezení, které používá služba Copernicus. Podíl pevniny
v poli modelu (sftlf) je váhou. Když jej archiv neobsahuje, použije se maska pevniny Berkeley Earth.
Výstupy: modely-obdobi.csv (průměry období vůči letům 1995-2014) a mapa.csv (oteplení místa
na 1 °C globálního oteplení v síti 1°). Vyžaduje numpy, pandas, xarray, zarr, fsspec,
aiohttp, cftime a netCDF4. Stáhne asi 20 GB.
"""

import csv
import sys
import warnings
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path
from urllib.request import urlretrieve

import fsspec
import numpy as np
import pandas as pd
import xarray as xr

warnings.filterwarnings("ignore")
OUT = Path(__file__).resolve().parent
CATALOG = "https://storage.googleapis.com/cmip6/pangeo-cmip6.csv"
BERKELEY = ("https://berkeley-earth-temperature.s3.us-west-1.amazonaws.com/"
            "Global/Gridded/Land_and_Ocean_LatLong1.nc")
SCENARIOS = {"ssp119": "SSP1-1.9", "ssp126": "SSP1-2.6", "ssp245": "SSP2-4.5",
             "ssp370": "SSP3-7.0", "ssp585": "SSP5-8.5"}
SEASONS = {"rok": range(12), "zima": (0, 1, 11), "jaro": (2, 3, 4), "léto": (5, 6, 7), "podzim": (8, 9, 10)}
EUROPE = (34, 72, -25, 40)
CZECHIA = (48.25, 51.25, 11.85, 19.15)  # výřez Holtanové a kol. 2022
PERIODS = {"1850-1900": (1850, 1900), "1995-2014": (1995, 2014), "2041-2060": (2041, 2060), "2081-2100": (2081, 2100)}
GRID_LAT, GRID_LON = np.arange(34.5, 72), np.arange(-24.5, 40)


def store(address):
    mapper = fsspec.get_mapper(address.replace("gs://", "https://storage.googleapis.com/"))
    return xr.open_zarr(mapper, consolidated=True, decode_times=xr.coders.CFDatetimeCoder(use_cftime=True))


def land_share(model, grid, lat, lon, cache):
    table = pd.read_csv(cache / "sftlf.csv")
    for address in table[(table.source_id == model) & (table.grid_label == grid)].zstore:
        try:
            share = store(address).sftlf.values / 100
        except Exception:
            continue
        if share.shape == (lat.size, lon.size):
            return np.nan_to_num(share), "sftlf"
    berkeley = xr.open_dataset(cache / "berkeley.nc", decode_times=False)
    mask = berkeley.land_mask.assign_coords(longitude=berkeley.longitude % 360).sortby("longitude")
    share = mask.interp(latitude=lat, longitude=lon % 360, kwargs={"fill_value": None}).values
    return np.clip(np.nan_to_num(share), 0, 1), "Berkeley Earth"


def compute(job):
    model, member, cache = job
    target = cache / f"{model}.npz"
    if target.exists():
        return model
    table, result, weights = pd.read_csv(cache / "tas.csv"), {}, None
    for experiment in ("historical", *SCENARIOS):
        rows = table[(table.source_id == model) & (table.member_id == member) & (table.experiment_id == experiment)]
        if rows.empty:
            continue
        if (rows.grid_label == "gn").any():
            rows = rows[rows.grid_label == "gn"]
        row = rows.sort_values("version").iloc[-1]
        data = store(row.zstore).sortby("time")  # některé soubory nemají měsíce v časovém pořadí
        data = data.isel(time=data.time.dt.year.values <= 2100)
        stamp = data.time.dt.year.values * 12 + data.time.dt.month.values - 1
        if stamp[0] % 12 or not (np.diff(stamp) == 1).all() or len(stamp) % 12:
            print("neúplný běh", model, experiment)
            continue
        lat, lon = data.lat.values, data.lon.values
        west = (lon + 180) % 360 - 180
        if weights is None:
            share, source = land_share(model, row.grid_label, lat, lon, cache)
            area = np.cos(np.radians(lat))[:, None] * np.ones(lon.size)
            box = lambda b: ((lat >= b[0]) & (lat <= b[1]))[:, None] & ((west >= b[2]) & (west <= b[3]))
            czech = area * box(CZECHIA)
            if not czech.any():  # hrubá síť: nejbližší buňka
                czech = np.zeros_like(area)
                czech[abs(lat - 49.75).argmin(), abs(west - 15.5).argmin()] = 1
            weights = {"svet": area, "evropa": area * box(EUROPE) * share, "cesko": czech}
            rows_kept = np.where((lat > 30) & (lat < 76))[0]
            columns = np.where((west > -30) & (west < 45))[0]
            columns = columns[np.argsort(west[columns])]
            result.update(lat=lat[rows_kept], lon=west[columns], mask=source)
        values = np.empty((len(stamp), 3))
        maps = np.empty((len(stamp), rows_kept.size, columns.size), "f4")
        for start in range(0, len(stamp), 240):
            block = data.tas.isel(time=slice(start, start + 240)).values.astype("f8")
            part = slice(start, start + block.shape[0])
            for index, weight in enumerate(weights.values()):
                values[part, index] = (block * weight).sum((1, 2)) / weight.sum()
            maps[part] = block[:, rows_kept][:, :, columns]
        years = stamp[::12] // 12
        result[f"{experiment}_years"] = years
        result[f"{experiment}_values"] = values.reshape(-1, 12, 3)
        maps = maps.reshape(-1, 12, rows_kept.size, columns.size)
        for name, (first, last) in PERIODS.items():
            chosen = (years >= first) & (years <= last)
            if chosen.sum() == last - first + 1:
                result[f"{experiment}_map_{name}"] = maps[chosen].mean(0)
    np.savez_compressed(target, **result)
    return model


def prepare(cache):
    cache.mkdir(parents=True, exist_ok=True)
    if not (cache / "tas.csv").exists():
        table = pd.read_csv(CATALOG, low_memory=False)
        table[table.variable_id == "sftlf"].to_csv(cache / "sftlf.csv", index=False)
        table[(table.table_id == "Amon") & (table.variable_id == "tas")].to_csv(cache / "tas.csv", index=False)
    if not (cache / "berkeley.nc").exists():
        urlretrieve(BERKELEY, cache / "berkeley.nc")


def main(cache):
    prepare(cache)
    with (OUT.parent / "globalni-otepleni" / "modely-ssp245.csv").open(encoding="utf-8") as file:
        runs = sorted({(row["model"], row["variant"]) for row in csv.DictReader(file)})
    with ProcessPoolExecutor(4) as pool:
        for model in pool.map(compute, [(*run, cache) for run in runs]):
            print(model, flush=True)
    periods, ratios = [], {}
    for model, member in runs:
        data = np.load(cache / f"{model}.npz")
        if "historical_years" not in data:
            continue
        for experiment, scenario in SCENARIOS.items():
            if f"{experiment}_years" not in data:
                continue
            years = np.concatenate([data["historical_years"], data[f"{experiment}_years"]])
            values = np.concatenate([data["historical_values"], data[f"{experiment}_values"]])
            mean = lambda period, months, area: values[(years >= period[0]) & (years <= period[1])][:, list(months), area].mean()
            for area_index, area in enumerate(("svet", "evropa", "cesko")):
                for season, months in SEASONS.items():
                    base = mean(PERIODS["1995-2014"], months, area_index)
                    recent = (years >= 1980) & (years <= 2024)
                    trend = 10 * np.polyfit(years[recent], values[recent][:, list(months), area_index].mean(1), 1)[0]
                    periods.append([scenario, model, member, str(data["mask"]), area, season,
                                    *(f"{mean(PERIODS[name], months, area_index) - base:.3f}" for name in ("1850-1900", "2041-2060", "2081-2100")),
                                    f"{trend:.3f}"])
        if "ssp245_map_2081-2100" in data and "historical_map_1995-2014" in data:
            years = data["ssp245_years"]
            world = data["ssp245_values"][years >= 2081][:, :, 0].mean() - \
                data["historical_values"][data["historical_years"] >= 1995][:, :, 0].mean()
            change = data["ssp245_map_2081-2100"] - data["historical_map_1995-2014"]
            for season in ("rok", "zima", "léto"):
                field = xr.DataArray(change[list(SEASONS[season])].mean(0) / world, dims=("lat", "lon"),
                                     coords={"lat": data["lat"], "lon": data["lon"]})
                ratios.setdefault(season, []).append(field.interp(lat=GRID_LAT, lon=GRID_LON).values)
    write("modely-obdobi.csv", ["scenario", "model", "member", "land_mask", "area", "season",
                                "d1850_1900", "d2041_2060", "d2081_2100", "trend_1980_2024_per_decade"], periods)
    land = xr.open_dataset(cache / "berkeley.nc", decode_times=False).land_mask
    land = land.sel(latitude=GRID_LAT, longitude=GRID_LON).values
    cells = []
    for row, lat in enumerate(GRID_LAT):
        for column, lon in enumerate(GRID_LON):
            if land[row, column] >= 0.5:
                numbers = []
                for season in ("rok", "zima", "léto"):
                    sample = np.array([field[row, column] for field in ratios[season]])
                    numbers += [f"{value:.2f}" for value in np.percentile(sample, (50, 5, 95))]
                cells.append([lat, lon, *numbers])
    write("mapa.csv", ["lat", "lon", *(f"{season}_{name}" for season in ("rok", "zima", "leto") for name in ("median", "p05", "p95"))], cells)
    print("modelů v mapě:", len(ratios["rok"]))


def write(name, header, rows):
    with (OUT / name).open("w", encoding="utf-8", newline="") as file:
        writer = csv.writer(file, lineterminator="\n")
        writer.writerow(header)
        writer.writerows(rows)


if __name__ == "__main__":
    main(Path(sys.argv[1]))
