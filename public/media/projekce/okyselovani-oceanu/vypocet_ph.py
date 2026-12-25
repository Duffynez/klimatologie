"""Spočítá pH povrchového oceánu z veřejných výstupů modelů CMIP6.

Vstup: soubor vstupy-cmip6.csv s adresami datových polí v úložišti Google Cloud (gs://cmip6).
Skript čte měsíční nebo roční pH svrchní vrstvy, spočítá roční průměry a zapíše
  ph-modely.csv        průměr světového oceánu v každém roce
  oblasti.csv          změnu 2080–2099 oproti 1870–1899 v pásmech šířky a v evropských mořích
  stanice-modely.csv   trend v buňce nejbližší sedmi oceánským stanicím
  mapa.csv             změnu v polích 2° × 2°, medián a krajní modely
  kolisani-ipsl.csv    průměr 2080–2099 ve všech výpočtech modelu IPSL-CM6A-LR pro střední emise
Průměry jsou vážené plochou buněk (areacello), u pravidelných sítí bez této proměnné kosinem šířky.
Soubory co2-scenare.csv a rekonstrukce-copernicus.csv skript nevytváří, jejich původ popisuje data.json.

Vyžaduje numpy, pandas, requests, numcodecs a cftime. Celý běh stáhne desítky gigabajtů.
Spuštění: python3 vypocet_ph.py [složka výstupu] [model]
Jen přirozené kolísání: python3 vypocet_ph.py složka_výstupu kolisani
"""

import concurrent.futures as cf
import itertools
import json
import struct
import sys
import time
from pathlib import Path

import numcodecs
import numpy as np
import pandas as pd
import requests
from numcodecs import blosc

ROOT = Path(__file__).resolve().parent
OUT = Path(sys.argv[1]) if len(sys.argv) > 1 else ROOT
CATALOG = "https://storage.googleapis.com/cmip6/cmip6-zarr-consolidated-stores.csv"
BASELINE, LATE = (1870, 1899), (2080, 2099)
BANDS = {
    "Arktida (nad 70° s. š.)": lambda a, o: a >= 70,
    "45–70° s. š.": lambda a, o: (a >= 45) & (a < 70),
    "20–45° s. š.": lambda a, o: (a >= 20) & (a < 45),
    "20° j. š. až 20° s. š.": lambda a, o: abs(a) < 20,
    "20–45° j. š.": lambda a, o: (a <= -20) & (a > -45),
    "pod 45° j. š.": lambda a, o: a <= -45,
    "Severní moře": lambda a, o: (a >= 51) & (a <= 61) & ((o >= 357) | (o <= 9)),
    "Středozemní moře": lambda a, o: (a >= 30) & (a <= 45.8) & (o <= 36) & ~((a > 40.5) & (o > 27)),
    "Baltské moře": lambda a, o: (a >= 53.5) & (a <= 66) & (o >= 13) & (o <= 30),
}
# Stanice: první rok trendu, šířka, délka. Konec trendu 2012 je volba Klimatologie.eu.
STATIONS = {
    "Islandské moře": (1983, 68, -12.66), "Irmingerovo moře": (1983, 64.3, -28), "Bermudy (BATS)": (1983, 32, -64),
    "Kanárské ostrovy (ESTOC)": (1995, 29.04, -15.5), "Havaj (HOT)": (1988, 22.75, -158),
    "Karibik (CARIACO)": (1995, 10.5, -64.67), "Nový Zéland (Munida)": (1998, -45.7, 171.5),
}


def get(url, start=None, end=None):
    headers = {} if start is None else {"Range": f"bytes={start}-{end}"}
    for attempt in range(6):
        try:
            r = requests.get(url, headers=headers, timeout=180)
            if r.status_code in (200, 206):
                return r.content
        except requests.RequestException:
            pass
        time.sleep(2 * (attempt + 1))
    raise RuntimeError(url)


def http(store):
    return store.replace("gs://", "https://storage.googleapis.com/").rstrip("/")


def metadata(store):
    return json.loads(get(http(store) + "/.zmetadata"))["metadata"]


def decode(raw, a):
    return raw if a["compressor"] is None else numcodecs.get_codec(a["compressor"]).decode(raw)


def array(store, meta, name):
    """Načte celé pole, používá se pro souřadnice a plochy buněk."""
    a = meta[name + "/.zarray"]
    shape, chunks = a["shape"], a["chunks"]
    out = np.empty(shape, a["dtype"])
    for ix in itertools.product(*[range(-(-s // c)) for s, c in zip(shape, chunks)]):
        x = np.frombuffer(decode(get(f"{http(store)}/{name}/" + ".".join(map(str, ix))), a), a["dtype"]).reshape(chunks)
        where = tuple(slice(i * c, min((i + 1) * c, s)) for i, c, s in zip(ix, chunks, shape))
        out[where] = x[tuple(slice(0, w.stop - w.start) for w in where)]
    return out


def surface(url, a, steps):
    """Z bloku čas × hloubka × šířka × délka stáhne jen části s nejsvrchnější vrstvou.

    Blosc dělí data na samostatně komprimované bloky. Skript si přečte jejich adresy, stáhne potřebné
    a sestaví z nich menší platný soubor Blosc.
    """
    _, levels, ny, nx = a["chunks"]
    dtype = np.dtype(a["dtype"])
    size = ny * nx * dtype.itemsize
    head = get(url, 0, 65535)
    nbytes, block, total = struct.unpack("<iii", head[4:16])
    count = -(-nbytes // block)
    if len(head) < 16 + 4 * count:
        head = get(url, 0, 16 + 4 * count)
    begin = np.frombuffer(head[16:16 + 4 * count], "<i4")
    limits = np.sort(np.append(begin, total))
    need = sorted({b for t in steps for b in range(t * levels * size // block, ((t * levels + 1) * size - 1) // block + 1)})
    ranges = {b: (int(begin[b]), int(limits[np.searchsorted(limits, begin[b], "right")])) for b in need}
    merged = []
    for s, e in sorted(ranges.values()):
        if merged and s - merged[-1][1] < 200000:
            merged[-1][1] = max(e, merged[-1][1])
        else:
            merged.append([s, e])
    got = [(s, e, get(url, s, e - 1)) for s, e in merged]
    pieces = []
    for b in need:
        s, e = ranges[b]
        pieces.append(next(d[s - p:e - p] for p, q, d in got if p <= s and e <= q))
    starts, position = [], 16 + 4 * len(need)
    for piece in pieces:
        starts.append(position)
        position += len(piece)
    length = sum(min(block, nbytes - b * block) for b in need)
    mini = head[:4] + struct.pack("<iii", length, block, position) + struct.pack(f"<{len(need)}i", *starts) + b"".join(pieces)
    raw, index = blosc.decompress(mini), {b: i for i, b in enumerate(need)}
    for t in steps:
        s, e, field = t * levels * size, (t * levels + 1) * size, bytearray()
        while s < e:
            b = s // block
            offset = s - b * block
            n = min(block - offset, e - s)
            field += raw[index[b] * block + offset:index[b] * block + offset + n]
            s += n
        yield np.frombuffer(bytes(field), dtype).reshape(ny, nx)


def annual(row):
    """Roční průměry pH u hladiny, pole rok × šířka × délka."""
    meta, v = metadata(row.uloziste), row.promenna
    a = meta[v + "/.zarray"]
    steps, chunk, per = a["shape"][0], a["chunks"][0], 12 if row.tabulka == "Omon" else 1
    out = np.zeros((steps // per, *a["shape"][-2:]), np.float32)

    def part(i):
        n = min(chunk, steps - i * chunk)
        url = f"{http(row.uloziste)}/{v}/{i}.0.0"
        fields = surface(url + ".0", a, range(n)) if v == "ph" else np.frombuffer(decode(get(url), a), a["dtype"]).reshape(a["chunks"])[:n]
        return i, [np.where(np.abs(f) < 100, f, np.nan).astype(np.float32) for f in fields]
    with cf.ThreadPoolExecutor(6) as pool:
        for i, fields in pool.map(part, range(-(-steps // chunk))):
            for t, field in enumerate(fields):
                out[(i * chunk + t) // per] += field
    out /= per
    out[out < 3] = np.nan
    return out


def grid(row, shape, catalog):
    meta = metadata(row.uloziste)
    lat, lon = [next(array(row.uloziste, meta, n) for n in names if n + "/.zarray" in meta).astype(float)
                for names in (("latitude", "nav_lat", "lat"), ("longitude", "nav_lon", "lon"))]
    if lat.ndim == 1:
        lat, lon = np.meshgrid(lat, lon, indexing="ij")
    areas = catalog[(catalog.source_id == row.model) & (catalog.variable_id == "areacello")]
    for store in areas.assign(other=areas.grid_label != row.mrizka).sort_values("other").zstore[:12]:
        m = metadata(store)
        if tuple(m["areacello/.zarray"]["shape"][-2:]) == shape:
            area = array(store, m, "areacello").astype(float).reshape(shape)
            area[~(area < 1e19) | (area < 0)] = 0
            return lat, lon % 360, area
    if not np.allclose(lat[:, 0], lat[:, 1]):
        raise RuntimeError(f"{row.model}: chybí plocha buněk")
    return lat, lon % 360, np.cos(np.deg2rad(lat))


def cells(field, lat, lon, area):
    """Průměr v polích 2° × 2° vážený plochou."""
    ok = np.isfinite(field) & (np.abs(lat) <= 90) & (area > 0)
    k = (np.clip((lat[ok] + 90) // 2, 0, 89) * 180 + lon[ok] // 2 % 180).astype(int)
    with np.errstate(all="ignore"):
        return (np.bincount(k, field[ok] * area[ok], 16200) / np.bincount(k, area[ok], 16200)).reshape(90, 180)


def variability(catalog):
    """Výpočty jednoho modelu, které se liší jen počátečním stavem, ukazují velikost náhodného kolísání."""
    runs = catalog[(catalog.source_id == "IPSL-CM6A-LR") & (catalog.experiment_id == "ssp245") & (catalog.variable_id == "phos")]
    result = []
    for row in runs.drop_duplicates("member_id").sort_values("zstore").itertuples():
        a = metadata(row.zstore)["phos/.zarray"]
        first, last, chunk = (LATE[0] - 2015) * 12, (LATE[1] - 2014) * 12, a["chunks"][0]
        months = []
        for i in range(first // chunk, (last - 1) // chunk + 1):
            block = np.frombuffer(decode(get(f"{http(row.zstore)}/phos/{i}.0.0"), a), a["dtype"]).reshape(a["chunks"])
            months.append(block[max(0, first - i * chunk):last - i * chunk].astype(float))
        field = np.concatenate(months).mean(0)
        source = pd.Series({"model": row.source_id, "uloziste": row.zstore, "mrizka": row.grid_label})
        area = grid(source, field.shape, catalog)[2]
        ok = (field > 3) & (field < 20) & (area > 0)
        result.append((row.source_id, "ssp245", row.member_id, round((field[ok] * area[ok]).sum() / area[ok].sum(), 5), row.zstore))
    pd.DataFrame(result, columns=["model", "scenar", "clen", "pH_2080_2099", "uloziste"]).to_csv(OUT / "kolisani-ipsl.csv", index=False)


def main():
    inputs = pd.read_csv(ROOT / "vstupy-cmip6.csv")
    catalog = pd.read_csv(CATALOG, usecols=["source_id", "experiment_id", "variable_id", "member_id", "grid_label", "zstore"], low_memory=False)
    OUT.mkdir(parents=True, exist_ok=True)
    if len(sys.argv) <= 2 or sys.argv[2] == "kolisani":
        variability(catalog)
        if len(sys.argv) > 2:
            return
    if len(sys.argv) > 2:
        inputs = inputs[inputs.model == sys.argv[2]]
    world, bands, stations, maps, base = [], [], [], {}, {}
    order = inputs.assign(first=~inputs.scenar.isin(["historical"])).sort_values(["model", "first"])
    for row in order.itertuples():
        y = annual(row)
        lat, lon, area = grid(row, y.shape[1:], catalog)
        ok = np.isfinite(y[0]) & (np.abs(lat) <= 90) & (area > 0)
        data, w, la, lo = y[:, ok], area[ok], lat[ok], lon[ok]
        years = row.od + np.arange(len(y))
        world += [(row.model, row.scenar, yr, round(v, 5)) for yr, v in zip(years, (data * w).sum(1) / w.sum())]
        period = BASELINE if row.scenar == "historical" else LATE
        if row.model == "MRI-ESM2-0" or row.scenar not in ("historical", "ssp126", "ssp245", "ssp585"):
            continue
        chosen = (years >= period[0]) & (years <= period[1])
        average = data[chosen].mean(0)
        means = {n: (average[f(la, lo)] * w[f(la, lo)]).sum() / w[f(la, lo)].sum() for n, f in BANDS.items()}
        gridded = cells(y[chosen].mean(0), lat, lon, area)
        if row.scenar == "historical":
            base[row.model] = means, gridded
            for name, (start, a, o) in STATIONS.items():
                distance = (la - a) ** 2 + (((lo - o + 180) % 360 - 180) * np.cos(np.deg2rad(a))) ** 2
                i = np.argmin(distance.round(6))  # zaokrouhlení zajistí stejnou volbu u dvou stejně vzdálených buněk
                s = (years >= start) & (years <= 2012)
                stations.append((name, row.model, start, 2012, round(np.polyfit(years[s].astype(float), data[s, i], 1)[0] * 10, 5)))
        else:
            bands += [(row.model, row.scenar, n, round(means[n] - base[row.model][0][n], 4)) for n in BANDS]
            maps.setdefault(row.scenar, []).append(gridded - base[row.model][1])
        print(row.model, row.scenar, flush=True)
    pd.DataFrame(world, columns=["model", "scenar", "rok", "pH"]).to_csv(OUT / "ph-modely.csv", index=False)
    pd.DataFrame(bands, columns=["model", "scenar", "oblast", "zmena_pH"]).to_csv(OUT / "oblasti.csv", index=False)
    pd.DataFrame(stations, columns=["stanice", "model", "od", "do", "trend_pH_za_desetileti"]).to_csv(OUT / "stanice-modely.csv", index=False)
    if len(sys.argv) > 2:
        return
    columns = {}
    for exp, values in maps.items():
        v = np.array(values)
        enough = np.isfinite(v).sum(0) >= 10  # pole musí mít data aspoň v deseti modelech
        with np.errstate(all="ignore"):
            columns[exp] = np.where(enough, np.nanmedian(v, 0), np.nan)
            if exp == "ssp245":
                columns["ssp245_min"], columns["ssp245_max"] = np.nanmin(v, 0), np.nanmax(v, 0)
    rows = [[-89 + 2 * i, (1 + 2 * j + 180) % 360 - 180] + [round(float(c[i, j]), 3) for c in columns.values()]
            for i in range(90) for j in range(180) if np.isfinite(columns["ssp245"][i, j])]
    pd.DataFrame(rows, columns=["sirka", "delka", *columns]).to_csv(OUT / "mapa.csv", index=False)


if __name__ == "__main__":
    main()
