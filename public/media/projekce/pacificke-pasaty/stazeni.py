"""Stáhne vstupy výpočtu k článku Jak se může změnit El Niño a proudění nad rovníkovým Pacifikem?

Z veřejných archivů čte jen potřebné části globálních polí a ukládá průměry zvolených oblastí po měsících:
  modely   měsíční výstupy CMIP6 z archivu Pangeo na Google Cloud, jeden běh na model,
  era5     reanalýza ERA5 z archivu ARCO-ERA5 na Google Cloud,
  oisst    denní teploty hladiny NOAA OISST v2.1 z archivu na Amazon S3.
Spuštění: python3 stazeni.py CO ADRESAR [MODEL], kde CO je modely, era5 nebo oisst.
Bez jména modelu se stáhnou všechny modely, což trvá několik hodin. Výsledek zpracuje vypocet.py.
Vyžaduje NumPy, pandas, requests, numcodecs, cftime a pro OISST také netCDF4.
"""
import datetime
import io
import itertools
import json
import re
import sys
import time
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

import cftime
import numpy as np
import pandas as pd
import requests
from numcodecs.registry import get_codec

STORAGE = "https://storage.googleapis.com/"
CATALOGUE = STORAGE + "cmip6/pangeo-cmip6.csv"
ERA5 = STORAGE + "gcp-public-data-arco-era5/ar/full_37-1h-0p25deg-chunk-1.zarr-v3/"
OISST = "https://noaa-cdr-sea-surface-temp-optimum-interpolation-pds.s3.amazonaws.com/"
EXPERIMENTS = ("historical", "ssp126", "ssp245", "ssp370", "ssp585")
# Jižní a severní okraj, západní a východní okraj ve stupních východní délky.
BOXES = {
    "nino34": (-5, 5, 190, 240), "nino3": (-5, 5, 210, 270), "nino4": (-5, 5, 160, 210),
    "slpE": (-5, 5, 200, 280), "slpW": (-5, 5, 80, 160),
    "sstW2": (-5, 5, 110, 180), "sstE2": (-5, 5, 180, 280),
    "eurC": (47, 52, 8, 20), "glob": (-90, 90, 0, 360),
}
OCEAN = ("nino34", "nino3", "nino4", "sstW2", "sstE2")
PROFILE = {f"x{lon}": (-5, 5, lon, lon + 10) for lon in range(120, 280, 10)}
SESSION = requests.Session()
SESSION.mount("https://", requests.adapters.HTTPAdapter(pool_maxsize=32, max_retries=5))


def get(url):
    for attempt in range(5):
        try:
            answer = SESSION.get(url, timeout=60)
            if answer.status_code == 404:
                return None
            answer.raise_for_status()
            return answer.content
        except requests.RequestException:
            time.sleep(1 + 2 * attempt)
    raise RuntimeError(f"Nepodařilo se stáhnout {url}")


def decode(raw, info):
    if info["compressor"]:
        raw = get_codec(info["compressor"]).decode(raw)
    for item in reversed(info["filters"] or []):
        raw = get_codec(item).decode(raw)
    return np.frombuffer(raw, dtype=info["dtype"])


def coordinate(store, meta, name):
    """Načte celé malé pole, například zeměpisné šířky nebo čas."""
    info = meta[name + "/.zarray"]
    out = np.empty(info["shape"], dtype=info["dtype"])
    for index in itertools.product(*(range(-(-s // c)) for s, c in zip(info["shape"], info["chunks"]))):
        part = decode(get(f"{store}{name}/{'.'.join(map(str, index))}"), info).reshape(info["chunks"])
        where = tuple(slice(k * c, min((k + 1) * c, s)) for k, c, s in zip(index, info["chunks"], info["shape"]))
        out[where] = part[tuple(slice(0, w.stop - w.start) for w in where)]
    return out


def weights(lat, lon, boxes, ocean=None):
    """Váha buňky je plocha její části, která leží v oblasti. Pro teplotu hladiny se vynechává pevnina."""
    lat, lon = lat.astype(float), lon.astype(float) % 360
    edges = np.concatenate([[-90 * np.sign(lat[1] - lat[0])], (lat[1:] + lat[:-1]) / 2, [90 * np.sign(lat[1] - lat[0])]])
    low, high = np.minimum(edges[:-1], edges[1:]), np.maximum(edges[:-1], edges[1:])
    step = np.median(np.diff(np.sort(lon)))
    out = []
    for south, north, west, east in boxes.values():
        a, b = np.maximum(low, south), np.minimum(high, north)
        rows = np.where(b > a, np.sin(np.radians(np.maximum(b, a))) - np.sin(np.radians(a)), 0)
        if (west, east) == (0, 360):
            columns = np.ones(len(lon))
        else:
            columns = sum(np.clip((np.minimum(lon + step / 2 + k, east) - np.maximum(lon - step / 2 + k, west)) / step, 0, 1)
                          for k in (-360, 0, 360))
        w = rows[:, None] * columns[None, :]
        out.append(w if ocean is None else w * ocean)
    return np.stack(out)


def regional_means(store, variable, boxes, ocean=None):
    """Vrátí roky a měsíce (RRRRMM) a měsíční průměry oblastí z jednoho uloženého výstupu modelu."""
    store = store.replace("gs://", STORAGE).rstrip("/") + "/"
    meta = json.loads(get(store + ".zmetadata"))["metadata"]
    info, dims = meta[variable + "/.zarray"], meta[variable + "/.zattrs"]["_ARRAY_DIMENSIONS"]
    lat, lon = coordinate(store, meta, dims[1]), coordinate(store, meta, dims[2])
    attributes = meta["time/.zattrs"]
    dates = cftime.num2date(coordinate(store, meta, "time").astype(float), attributes["units"],
                            attributes.get("calendar", "standard"))
    if ocean is not None and ocean.shape != (len(lat), len(lon)):
        ocean = None
    w = weights(lat, lon, boxes, ocean)
    (nt, ny, nx), (ct, cy, cx) = info["shape"], info["chunks"]
    total, area = np.zeros((nt, len(boxes))), np.zeros((nt, len(boxes)))

    def part(index):
        t, y, x = index
        rows, columns = slice(y * cy, min((y + 1) * cy, ny)), slice(x * cx, min((x + 1) * cx, nx))
        when, here = slice(t * ct, min((t + 1) * ct, nt)), w[:, rows, columns]
        if not here.any():
            return None
        raw = get(f"{store}{variable}/{t}.{y}.{x}")
        if raw is None:
            return None
        values = decode(raw, info).reshape(ct, cy, cx)[:when.stop - when.start, :here.shape[1], :here.shape[2]]
        values = values.reshape(len(values), -1).astype("f8")
        valid = np.isfinite(values) & (np.abs(values) < 1e15)
        flat = here.reshape(len(boxes), -1).T
        return when, np.where(valid, values, 0) @ flat, valid @ flat

    grid = itertools.product(range(-(-nt // ct)), range(-(-ny // cy)), range(-(-nx // cx)))
    with ThreadPoolExecutor(6) as pool:
        for result in pool.map(part, grid):
            if result:
                total[result[0]] += result[1]
                area[result[0]] += result[2]
    with np.errstate(invalid="ignore"):
        return np.array([d.year * 100 + d.month for d in dates]), total / area


def ocean_mask(table, model):
    """Buňky bez pevniny podle pole sftlf. Když ho model nemá, počítá se s celou oblastí."""
    for store in table[(table.table_id == "fx") & (table.variable_id == "sftlf") & (table.source_id == model)].zstore:
        store = store.replace("gs://", STORAGE).rstrip("/") + "/"
        land = coordinate(store, json.loads(get(store + ".zmetadata"))["metadata"], "sftlf").astype("f4")
        land = np.where(np.abs(land) > 1e10, 0, land)
        land = land * 100 if np.nanmax(land) <= 1.01 else land
        empty = land <= 0.5
        return (empty if empty.mean() > 0.3 else land < 50).astype("f4")
    return None


def choose_member(rows):
    """Běh s nejnižším pořadovým číslem z těch, které mají teplotu a tlak pro nejvíc scénářů."""
    have = set(zip(rows.experiment_id, rows.member_id, rows.variable_id))

    def complete(member, experiment):
        return all((experiment, member, v) in have for v in ("ts", "psl"))

    members = sorted(set(rows.member_id), key=lambda m: [int(n) for n in re.findall(r"\d+", m)])
    score = {m: sum(complete(m, e) for e in EXPERIMENTS[1:]) if complete(m, "historical") else 0 for m in members}
    best = max(score, key=score.get, default=None)
    if best is None or score[best] == 0:
        return None, []
    return best, [e for e in EXPERIMENTS if complete(best, e)]


def models(target, only=None):
    table = pd.read_csv(io.BytesIO(get(CATALOGUE)), low_memory=False)
    monthly = table[(table.table_id == "Amon") & table.experiment_id.isin(EXPERIMENTS)
                    & table.variable_id.isin(["ts", "psl", "pr", "tas", "uas"])]
    for folder in ("oblasti", "profil"):
        (target / folder).mkdir(parents=True, exist_ok=True)
    for model, rows in monthly.groupby("source_id"):
        if only and model != only:
            continue
        member, experiments = choose_member(rows)
        if member is None:
            continue
        ocean = ocean_mask(table, model)
        for experiment, variable in itertools.product(experiments, ("ts", "psl", "pr", "tas", "uas")):
            found = rows[(rows.member_id == member) & (rows.experiment_id == experiment) & (rows.variable_id == variable)]
            if found.empty:
                continue
            # Přednost má původní síť modelu a nejnovější vydání dat.
            found = found.assign(other=found.grid_label != "gn").sort_values(["other", "grid_label", "version"],
                                                                             ascending=[True, True, False])
            store, mask = found.zstore.iloc[0], ocean if variable == "ts" else None
            name = f"{model}_{member}_{experiment}_{variable}.npz"
            boxes = {n: BOXES[n] for n in OCEAN} if variable == "ts" else BOXES
            ym, data = regional_means(store, variable, boxes, mask)
            np.savez(target / "oblasti" / name, ym=ym, names=list(boxes), data=data, zstore=store)
            if variable in ("ts", "pr") and experiment in ("historical", "ssp245"):
                ym, data = regional_means(store, variable, PROFILE, mask)
                np.savez(target / "profil" / name, ym=ym, names=list(PROFILE), data=data, zstore=store)
            print(name, flush=True)


def era5(target):
    """Tlak a vítr po 30 hodinách, takže se střídají všechny čtyři denní termíny. Teplota hladiny asi po deseti dnech, v roce 2026 asi po třech."""
    lat, lon = np.linspace(90, -90, 721), np.arange(1440) / 4
    start = datetime.datetime.fromisoformat(
        json.loads(get(ERA5 + "time/.zattrs"))["units"].split("since ")[1].strip()[:10])
    for name, variable, step, boxes in (
            ("era5_tlak", "mean_sea_level_pressure", 30, ("slpE", "slpW")),
            ("era5_vitr", "10m_u_component_of_wind", 30, ("nino4",)),
            ("era5_hladina", "sea_surface_temperature", 246, ("nino34", "sstW2", "sstE2"))):
        info = json.loads(get(f"{ERA5}{variable}/.zarray"))
        w = weights(lat, lon, {b: BOXES[b] for b in boxes}).reshape(len(boxes), -1)
        used = np.flatnonzero(w.sum(0))

        def hour(i):
            raw = get(f"{ERA5}{variable}/{i}.0.0")
            if raw is None:
                return None
            values = decode(raw, info)[used].astype("f8")
            valid = np.isfinite(values)
            when = start + datetime.timedelta(hours=i)
            return when.year * 100 + when.month, (w[:, used] @ np.where(valid, values, 0)) / (w[:, used] @ valid)

        first = int((datetime.datetime(1979, 1, 1) - start).total_seconds() // 3600)
        recent = int((datetime.datetime(2026, 1, 1) - start).total_seconds() // 3600)
        last = int((datetime.datetime(2026, 12, 1) - start).total_seconds() // 3600)
        with ThreadPoolExecutor(32) as pool:
            chosen = (*range(first, recent, step), *range(recent, last, min(step, 78)))
            hours = [h for h in pool.map(hour, chosen) if h]
        save_months(target / f"{name}.npz", hours, boxes)


def oisst(target):
    """Teplota hladiny z 5., 15. a 25. dne každého měsíce."""
    import netCDF4
    boxes = ("nino34", "sstW2", "sstE2")

    def month(ym):
        listing = get(f"{OISST}?list-type=2&prefix=data/v2.1/avhrr/{ym}/").decode()
        days = [k for k in re.findall(r"<Key>([^<]*)</Key>", listing) if re.search(r"\.\d{6}(05|15|25)", k)]
        return [(ym, get(OISST + key)) for key in days]

    months = [100 * y + m for y in range(1982, 2027) for m in range(1, 13) if (y, m) <= (2026, 11)]
    values = []
    with ThreadPoolExecutor(8) as pool:
        for files in pool.map(month, months):
            for ym, raw in files:
                with netCDF4.Dataset("den", memory=raw) as data:
                    field = data["sst"][0, 0].filled(np.nan)
                    w = weights(data["lat"][:].filled(), data["lon"][:].filled(), {b: BOXES[b] for b in boxes})
                valid = np.isfinite(field)
                values.append((ym, (w * np.where(valid, field, 0)).sum((1, 2)) / (w * valid).sum((1, 2))))
    save_months(target / "oisst_hladina.npz", values, boxes)


def save_months(path, values, names):
    ym = np.array([v[0] for v in values])
    data = np.array([v[1] for v in values])
    months = np.unique(ym)
    np.savez(path, ym=months, names=list(names), data=np.array([data[ym == m].mean(0) for m in months]))
    print(path.name, len(months), flush=True)


if __name__ == "__main__":
    what, folder = sys.argv[1], Path(sys.argv[2])
    folder.mkdir(parents=True, exist_ok=True)
    if what == "modely":
        models(folder, *sys.argv[3:4])
    else:
        {"era5": era5, "oisst": oisst}[what](folder)
