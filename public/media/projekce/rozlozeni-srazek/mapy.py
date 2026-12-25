"""Spočítá mapy změny srážek a výsledek pro Česko z původních měsíčních výstupů modelů CMIP6.

Spuštění: python3 mapy.py ADRESAR_PRO_MEZIVYSLEDKY (nejdřív je třeba spustit oblasti.py)
Vstup: měsíční srážky (Amon, pr) z veřejné kopie archivu CMIP6 v Google Cloud (Pangeo), asi 10 GB přenosu.
Modely, běhy a dvacetiletí úrovní oteplení se berou ze souboru oblasti-modely.csv.
Každé pole se převede na společnou síť 1,5° × 1,5° tak, aby se zachovalo množství vody (vážení plochou).
Výstup: mapy.csv.gz (medián změny a podíl výpočtů s růstem v každé buňce) a cesko-modely.csv.
Vyžaduje numpy, pandas, xarray, zarr, fsspec, aiohttp a cftime.
"""
import csv
import gzip
import sys
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path

import numpy as np
import pandas as pd

HERE = Path(__file__).resolve().parent
STORE = "https://storage.googleapis.com/cmip6"
NLAT, NLON = 120, 240
LAT_EDGES, LON_EDGES = np.linspace(-90, 90, NLAT + 1), np.linspace(-180, 180, NLON + 1)
LAT, LON = (LAT_EDGES[1:] + LAT_EDGES[:-1]) / 2, (LON_EDGES[1:] + LON_EDGES[:-1]) / 2
DAYS = np.array([31, 28.25, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31])
SEASONS = {"rok": range(12), "zima": (11, 0, 1), "jaro": (2, 3, 4), "leto": (5, 6, 7), "podzim": (8, 9, 10)}
MAPS = [("rok", 1.5), ("rok", 2.0), ("rok", 3.0), ("rok", 4.0), ("zima", 2.0), ("leto", 2.0)]
# Deset buněk, jejichž středy leží v obdélníku 48,5–51,1° s. š. a 12–19° v. d. kolem Česka.
CZ = ((LAT >= 48.5) & (LAT <= 51.1))[:, None] & ((LON >= 12) & (LON <= 19))[None]


def edges(centres):
    mid = (centres[1:] + centres[:-1]) / 2
    return np.r_[2 * centres[0] - mid[0], mid, 2 * centres[-1] - mid[-1]]


def overlap(source, target, shifts=(0,)):
    """Matice podílů, kterými buňky modelu přispívají do buněk společné sítě."""
    m = sum(np.clip(np.minimum(source[1:] + k, target[1:, None]) - np.maximum(source[:-1] + k, target[:-1, None]), 0, None)
            for k in shifts)
    return m / m.sum(1, keepdims=True)


def climatology(pr, first, last):
    """Dvanáct průměrných měsíců v mm za den na společné síti."""
    part = pr.sel(time=slice(f"{first:04d}-01", f"{last:04d}-12")).load()
    if part.sizes["time"] != 12 * (last - first + 1):
        return None
    values = part.values.astype("f8").reshape(-1, 12, *part.shape[1:]).mean(0) * 86400
    lat, lon = part.lat.values, part.lon.values
    if lat[0] > lat[-1]:
        lat, values = lat[::-1], values[:, ::-1]
    north = edges(lat)
    north[0], north[-1] = -90, 90
    a = overlap(np.sin(np.radians(north)), np.sin(np.radians(LAT_EDGES)))
    b = overlap(edges(lon), LON_EDGES, (-720, -360, 0, 360))
    return (a @ values @ b.T).astype("f4")


def one_model(args):
    import xarray as xr
    model, run, windows, stores, cache = args
    path = cache / f"{model}.npz"
    if path.exists():
        return model
    data = {}
    if "historical" in stores:
        hist = xr.open_zarr(stores["historical"], consolidated=True).pr
        base = climatology(hist, 1850, 1900)
        if base is not None:
            data["base"] = base
            for exp, level, first, last in windows:
                if exp not in stores:
                    continue
                fut = xr.open_zarr(stores[exp], consolidated=True).pr
                parts = [(climatology(hist, first, min(last, 2014)), min(last, 2014) - first + 1)] if first < 2015 else []
                if last >= 2015:
                    parts.append((climatology(fut, max(first, 2015), last), last - max(first, 2015) + 1))
                if all(p is not None for p, _ in parts):
                    data[f"{exp}_{level}"] = sum(p * n for p, n in parts) / sum(n for _, n in parts)
    np.savez(path, **data)
    return model


def season_mean(field, season):
    i = list(SEASONS[season])
    return np.tensordot(DAYS[i], field[i].astype("f8"), 1) / DAYS[i].sum()


def main(cache):
    cache.mkdir(parents=True, exist_ok=True)
    runs = pd.read_csv(HERE / "oblasti-modely.csv", comment="#", dtype={"what": str})
    runs = runs[(runs.gen == "CMIP6") & (runs.season == "rok") & runs.what.isin(["1.5", "2.0", "3.0", "4.0"])]
    catalogue = pd.read_csv(f"{STORE}/pangeo-cmip6.csv", low_memory=False)
    catalogue = catalogue[(catalogue.table_id == "Amon") & (catalogue.variable_id == "pr")].sort_values("version")
    jobs = []
    for (model, run), part in runs.groupby(["model", "run"]):
        found = catalogue[(catalogue.source_id == model) & (catalogue.member_id == run)]
        stores = {r.experiment_id: r.zstore.replace("gs://cmip6", STORE) for r in found.itertuples()}
        jobs.append((model, run, [(r.exp, float(r.what), int(r.start_year), int(r.end_year)) for r in part.itertuples()], stores, cache))
    with ProcessPoolExecutor(6) as pool:
        for model in pool.map(one_model, jobs):
            print(model, flush=True)

    grids = {p.stem: dict(np.load(p)) for p in sorted(cache.glob("*.npz"))}
    grids = {m: g for m, g in grids.items() if "base" in g}  # bez úplné historie nelze změnu spočítat
    columns, header, notes = [], [], []
    for season, level in MAPS:
        change = np.array([100 * (season_mean(g[k], season) / np.maximum(season_mean(g["base"], season), 1e-6) - 1)
                           for g in grids.values() for k in g if k.endswith(f"_{level}")])
        models = sum(any(k.endswith(f"_{level}") for k in g) for g in grids.values())
        notes.append(f"{season} {level} °C: {len(change)} výpočtů, {models} modelů")
        columns += [np.median(change, 0), 100 * (change > 0).mean(0)]
        header += [f"{season}_{level}_median_pct", f"{season}_{level}_rust_podil_pct"]
    base = np.median([season_mean(g["base"], "rok") * 365.25 for g in grids.values()], 0)
    with gzip.GzipFile(HERE / "mapy.csv.gz", "wb", mtime=0) as raw:
        lines = ["# Změna srážek oproti 1850–1900 v modelech CMIP6, síť 1,5°. Medián v % a podíl výpočtů, které ukazují růst.",
                 "# " + ". ".join(notes) + ". Vlastní výpočet Klimatologie.eu skriptem mapy.py.",
                 ",".join(["lat", "lon", "zaklad_mm_rok", *header])]
        for i in range(NLAT):
            for j in range(NLON):
                lines.append(",".join([f"{LAT[i]:.2f}", f"{LON[j]:.2f}", f"{base[i, j]:.0f}",
                                       *(f"{c[i, j]:.1f}" for c in columns)]))
        raw.write(("\n".join(lines) + "\n").encode())
    weight = CZ * np.cos(np.radians(LAT))[:, None]
    weight = weight / weight.sum()
    with (HERE / "cesko-modely.csv").open("w", newline="", encoding="utf-8") as f:
        f.write(f"# Změna srážek v % oproti 1850–1900, průměr {CZ.sum()} buněk 1,5° se středy v 48,5–51,1° s. š. a 12–19° v. d.\n"
                "# Vlastní výpočet Klimatologie.eu skriptem mapy.py z modelů CMIP6. zaklad_mm je roční úhrn modelu v letech 1850–1900.\n")
        out = csv.writer(f, lineterminator="\n")
        out.writerow(["model", "exp", "level", *SEASONS, "zaklad_mm"])
        for m, g in grids.items():
            b = {s: (season_mean(g["base"], s) * weight).sum() for s in SEASONS}
            for k in sorted(k for k in g if k != "base"):
                exp, level = k.split("_")
                out.writerow([m, exp, level, *(f"{100 * ((season_mean(g[k], s) * weight).sum() / b[s] - 1):.1f}" for s in SEASONS), f"{b['rok'] * 365.25:.0f}"])


if __name__ == "__main__":
    main(Path(sys.argv[1]))
