"""Spočítá změnu srážek v 58 oblastech světa podle klimatických modelů CMIP6 a CMIP5.

Spuštění: python3 oblasti.py ADRESAR_PRO_STAZENA_DATA (výstup oblasti-modely.csv vznikne vedle skriptu)
Vstup: měsíční tabulky Atlasu IPCC (Iturbide a kol. 2022, CC BY 4.0), jeden běh každého modelu.
Teplota celé Země je sloupec world v souborech tas_landsea. Srážky pevninských oblastí jsou ze souborů
pr_land, oceánských z pr_sea a smíšených (MED, CAR, SEA) i celé Země z pr_landsea.
Úroveň oteplení je prvních 20 let, jejichž průměr přesáhne 1850–1900 o 1,5, 2, 3 nebo 4 °C. Modely CMIP5,
které začínají až v letech 1859 až 1861, mají výchozí období od prvního úplného roku do roku 1900.
Změna je v procentech úhrnu výchozího období, řádky „základ“ obsahují jeho velikost v mm za rok.
"""
import csv
import sys
import time
from concurrent.futures import ProcessPoolExecutor, ThreadPoolExecutor
from pathlib import Path
from urllib.error import HTTPError
from urllib.request import urlopen

import numpy as np

REV = "ed29da33d38ae767d19caafd4cde06042cbe00f4"
RAW = f"https://raw.githubusercontent.com/IPCC-WG1/Atlas/{REV}"
AGG = f"{RAW}/datasets-aggregated-regionally/data"
OUT = Path(__file__).resolve().parent / "oblasti-modely.csv"
SCENARIOS = {"CMIP6": ("ssp126", "ssp245", "ssp370", "ssp585"), "CMIP5": ("rcp26", "rcp45", "rcp85")}
KIND = {"Land": "pr_land", "Ocean": "pr_sea", "Land-Ocean": "pr_landsea"}
SEASONS = {"rok": range(1, 13), "zima": (12, 1, 2), "leto": (6, 7, 8)}
LEVELS = (1.5, 2.0, 3.0, 4.0)


def fetch(url, path):
    if not path.exists():
        for attempt in range(5):
            try:
                with urlopen(url, timeout=90) as response:
                    data = response.read()
                break
            except HTTPError as error:
                if error.code == 404:  # soubor pro tuto dvojici model a scénář v Atlasu není
                    data = b""
                    break
                time.sleep(2 ** attempt)
            except OSError:
                time.sleep(2 ** attempt)
        else:
            raise RuntimeError(f"Nepodařilo se stáhnout {url}")
        path.write_bytes(data)
    return path


def file_name(gen, model, run, exp):
    return f"CMIP6_{model}_{exp}_{run}.csv" if gen == "CMIP6" else f"CMIP5_{model}_{run}_{exp}.csv"


def get(cache, gen, var, model, run, exp):
    name = file_name(gen, model, run, exp)
    return fetch(f"{AGG}/{gen}/{gen}_{var}/{name}", cache / f"{var}_{name}")


def load(path):
    lines = [l for l in path.read_text(encoding="utf-8-sig").splitlines() if l and not l.startswith("#")]
    if not lines:
        return None
    rows = list(csv.reader(lines))
    values = np.array([[float(v) if v not in ("", "NA") else np.nan for v in r[1:]] for r in rows[1:]])
    return rows[0][1:], [r[0][:7] for r in rows[1:]], values


def annual(parts, months):
    """Průměr zvolených měsíců v každém úplném roce, měsíce mají stejnou váhu."""
    by_year = {}
    for _, dates, values in parts:
        for date, row in zip(dates, values):
            if int(date[5:7]) in months:
                by_year.setdefault(int(date[:4]), {})[date] = row
    return {y: np.mean(list(r.values()), axis=0) for y, r in by_year.items() if len(r) == len(months)}


def regions(cache):
    path = fetch(f"{RAW}/reference-regions/IPCC-WGI-reference-regions-v4_coordinates.csv", cache / "regions.csv")
    rows = list(csv.reader(path.read_text(encoding="utf-8-sig").splitlines()))[1:]
    return {r[3]: r[1] for r in rows if r and not r[3].endswith("*")} | {"world": "Land-Ocean"}


def runs(cache):
    for gen in SCENARIOS:
        path = fetch(f"{RAW}/warming-levels/{gen}_Atlas_WarmingLevels.csv", cache / f"{gen}_levels.csv")
        for row in list(csv.reader(path.read_text().splitlines()))[1:]:
            model, run = row[0].rsplit("_", 1)
            yield gen, model, run


def one_model(args):
    cache, gen, model, run, area = args
    names = list(area)
    hist = {v: load(get(cache, gen, v, model, run, "historical")) for v in ("tas_landsea", *KIND.values())}
    if any(h is None for h in hist.values()):
        return []
    out, bases = [], {}
    for exp in SCENARIOS[gen]:
        fut = {v: load(get(cache, gen, v, model, run, exp)) for v in hist}
        if any(f is None for f in fut.values()):
            continue
        world = hist["tas_landsea"][0].index("world")
        t = {y: v[world] for y, v in annual([hist["tas_landsea"], fut["tas_landsea"]], range(1, 13)).items()}
        first = max(1850, min(t))
        base_t = np.mean([t[y] for y in range(first, 1901)])
        windows = {"2081-2100": (2081, 2100)}
        for level in LEVELS:
            for start in range(first, 2082):
                if all(y in t for y in range(start, start + 20)) and np.mean([t[y] for y in range(start, start + 20)]) - base_t > level:
                    windows[f"{level}"] = (start, start + 19)
                    break
        for season, months in SEASONS.items():
            p = {v: annual([hist[v], fut[v]], months) for v in KIND.values()}
            base = {n: np.mean([p[KIND[area[n]]][y][hist[KIND[area[n]]][0].index(n)] for y in range(first, 1901)]) for n in names}
            bases[season] = [gen, model, run, "historical", season, "základ", first, 1900,
                             *[f"{base[n] * 365.25 * len(months) / 12:.1f}" for n in names]]
            for what, (a, b) in windows.items():
                if season != "rok" and what not in ("2.0", "4.0"):
                    continue
                if any(y not in p["pr_land"] for y in range(a, b + 1)):
                    continue
                change = [100 * (np.mean([p[KIND[area[n]]][y][hist[KIND[area[n]]][0].index(n)] for y in range(a, b + 1)]) / base[n] - 1) for n in names]
                out.append([gen, model, run, exp, season, what, a, b, *[f"{c:.1f}" for c in change]])
    return list(bases.values()) + out


def main(cache):
    cache.mkdir(parents=True, exist_ok=True)
    area = regions(cache)
    todo = list(runs(cache))
    with ThreadPoolExecutor(12) as pool:  # stažení předem, výpočet potom čte z disku
        list(pool.map(lambda j: get(cache, *j), [(g, v, m, r, e) for g, m, r in todo
             for v in ("tas_landsea", *KIND.values()) for e in ("historical", *SCENARIOS[g])]))
    with ProcessPoolExecutor() as pool:
        rows = [r for part in pool.map(one_model, [(cache, *t, area) for t in todo]) for r in part]
    with OUT.open("w", newline="", encoding="utf-8") as f:
        f.write("# Srážky podle oblastí IPCC AR6. Řádek „základ“: průměrný úhrn výchozího období v mm za rok nebo za tříměsíční sezonu.\n"
                "# Ostatní řádky: změna v % oproti výchozímu období při oteplení o 1,5, 2, 3 a 4 °C nebo v letech 2081–2100.\n"
                f"# Vlastní výpočet Klimatologie.eu skriptem oblasti.py z Atlasu IPCC (Iturbide a kol. 2022, CC BY 4.0), revize {REV}.\n")
        w = csv.writer(f, lineterminator="\n")
        w.writerow(["gen", "model", "run", "exp", "season", "what", "start_year", "end_year", *area])
        w.writerows(rows)


if __name__ == "__main__":
    main(Path(sys.argv[1]))
