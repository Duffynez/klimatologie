"""Vlastní výpočty článku Sucho a voda ve studních. Výsledky ukládá do vypocty.json a vrty.csv.

Vstupem jsou otevřená data Českého hydrometeorologického ústavu (ČHMÚ):
1. Hladiny v mělkých vrtech, soubory jednotlivých vrtů a roků
   https://opendata.chmi.cz/hydrology/groundwater/historical/data/H_0-203-1-<VRT>_<D|W>_<ROK>.json
   https://opendata.chmi.cz/hydrology/groundwater/recent/data/0-203-1-<VRT>_D_<ROKMĚSÍC>.json
2. Měsíční zařazení vrtů a pramenů do kategorií sucha
   https://opendata.chmi.cz/hydrology/product/data/groundwater/m_<ROK>-<MĚSÍC>m_<mvrty|pram|hvrty>_kat_objekty.csv
   (mvrty = mělké vrty, pram = prameny, hvrty = hluboké vrty, v únoru až dubnu 2026 hvrty_m)
3. Polohy objektů: soubor meta1.json ze složky groundwater/historical/metadata

Seznam 278 vrtů je v prvním sloupci souboru vrty.csv. Jsou to všechny mělké vrty, které ČHMÚ hodnotil
v říjnu 2026 a které mají od roku 1971 údaje nejméně v 53 letech.

Vyžaduje numpy. Spuštění: python3 vypocet.py <složka s hladinami> <složka s kategoriemi> <meta1.json>
"""

import collections
import csv
import json
import re
import sys
import warnings
from multiprocessing import Pool
from pathlib import Path

import numpy as np

ROOT = Path(__file__).resolve().parent
YEARS = np.arange(1971, 2027)
REFERENCE = (YEARS >= 1991) & (YEARS <= 2020)
LAST_FULL_MONTH = 11  # Prosinec 2026 nebyl při výpočtu úplný.
# Část souborů ČHMÚ není platný JSON, proto hodnoty čteme přímo z textu. HD/HT je hladina po dnech či týdnech.
VALUE = re.compile(r'\["(\d{4})-(\d\d)-(\d\d)T[^"]*",(-?[\d.]+)\]|"dt":"(\d{4})-(\d\d)-(\d\d)T[^"]*","value":(-?[\d.]+)')

warnings.simplefilter("ignore", RuntimeWarning)  # Některé vrty nemají v některých měsících žádný údaj.


def read(path):
    days = {}
    for block in Path(path).read_text(encoding="utf-8").split('"tsConID":"')[1:]:
        if block[:2] in ("HD", "HT"):
            for match in VALUE.finditer(block):
                year, month, day, value = match.groups()[:4] if match[1] else match.groups()[4:]
                days[int(year), int(month), int(day)] = float(value)
    return days


def levels(folder, wells):
    """Průměrné měsíční hladiny v metrech nad mořem, pole vrt × rok × měsíc."""
    paths = [p for p in sorted(folder.rglob("*.json")) if re.search(r"0-203-1-(\w+?)_", p.name)[1] in wells]
    months = collections.defaultdict(dict)
    with Pool() as pool:
        for path, days in zip(paths, pool.imap(read, paths, chunksize=200)):
            well = wells.index(re.search(r"0-203-1-(\w+?)_", path.name)[1])
            for (year, month, day), value in days.items():
                months[well, year, month][day] = value
    out = np.full((len(wells), len(YEARS), 12), np.nan)
    for (well, year, month), days in months.items():
        if YEARS[0] <= year <= YEARS[-1] and len(days) >= 2:
            out[well, year - YEARS[0], month - 1] = np.mean(list(days.values()))
    out[:, -1, LAST_FULL_MONTH:] = np.nan
    return out


def low_share(level, reference):
    """Procento vrtů s hladinou pod 15% mezí daného měsíce, průměr měsíců v roce."""
    limit = np.nanpercentile(level[:, reference], 15, axis=1)[:, None]
    low = np.where(np.isfinite(level), level < limit, np.nan)
    return 100 * np.nanmean(np.nanmean(low, axis=0), axis=1)


def categories(folder):
    """Procento objektů ČHMÚ v kategorii 1 (mimořádně podnormální) a 2 (silně podnormální)."""
    out = {}
    for kind in ("mvrty", "pram", "hvrty"):
        out[kind] = {}
        for path in sorted(folder.glob(f"m_*m_{kind}*_kat_objekty.csv")):
            month = path.name[2:9]
            if month < "2025-04":
                continue
            with path.open(encoding="utf-8-sig") as file:
                values = [int(v) for r in csv.DictReader(file) if (v := r.get("KAT.N") or r.get("KAT.S.N")) and v.isdigit()]
            out[kind][month] = {"objektu": len(values), "podil": round(100 * np.mean([v <= 2 for v in values]), 1)}
    return out


def main(level_folder, category_folder, metadata):
    with (ROOT / "vrty.csv").open(encoding="utf-8") as file:
        wells = [row["vrt"] for row in csv.DictReader(file)]
    objects = {row[1]: row for row in json.loads(metadata.read_text(encoding="utf-8"))["data"]["data"]["values"]}
    level = levels(level_folder, wells)
    usual = np.nanmedian(level[:, REFERENCE], axis=1)
    october = level[:, -1, 9] - usual[:, 9]
    known = np.isfinite(october)

    with (ROOT / "vrty.csv").open("w", encoding="utf-8", newline="") as file:
        writer = csv.writer(file, lineterminator="\n")
        writer.writerow(["vrt", "nazev", "sirka", "delka", "hladina_rijen_2026_m_n_m", "obvykla_rijnova_hladina_1991_2020_m_n_m", "rozdil_m"])
        for i, well in enumerate(wells):
            values = [f"{v:.2f}" if np.isfinite(v) else "" for v in (level[i, -1, 9], usual[i, 9], october[i])]
            writer.writerow([well, objects[well][2], round(objects[well][4], 4), round(objects[well][5], 4), *values])

    yearly_minimum = np.nanmin(level, axis=2)
    lowest = collections.Counter(int(y) for y in YEARS[np.nanargmin(np.where(np.isfinite(yearly_minimum), yearly_minimum, 1e9), axis=1)])
    shares = {name: low_share(level, period) for name, period in (
        ("1991_2020", REFERENCE), ("1971_2000", YEARS <= 2000), ("1971_2025", YEARS <= 2025))}
    slatiny = wells.index("VP0403")
    swing = np.nanmean(np.nanmax(level[:, REFERENCE], axis=2) - np.nanmin(level[:, REFERENCE], axis=2), axis=1)
    main_share = shares["1991_2020"]
    annual, full = np.nanmean(level[:, :-1], axis=2), YEARS[:-1]
    slopes = np.array([10 * np.polyfit(full[ok], row[ok], 1)[0] for row in annual for ok in [np.isfinite(row)]])
    below = level[known, -1, 9] < np.nanpercentile(level[known][:, REFERENCE, 9], 15, axis=1)

    with (category_folder / "m_2026-10m_mvrty_kat_objekty.csv").open(encoding="utf-8-sig") as file:
        assessed = [(row["DTB"], int(row["KAT.N"])) for row in csv.DictReader(file) if row["KAT.N"].isdigit()]

    result = {
        "popis": "Vlastní výpočty Klimatologie.eu z otevřených dat ČHMÚ skriptem vypocet.py. Rok 2026 zahrnuje leden až listopad.",
        "pocet_vrtu": len(wells),
        "podil_nizkych_hladin_procenta": {str(y): round(float(v), 1) for y, v in zip(YEARS, main_share)},
        "prumer_1971_2014": round(float(main_share[YEARS <= 2014].mean()), 1),
        "prumer_2015_2026": round(float(main_share[YEARS >= 2015].mean()), 1),
        "poradi_let_podle_srovnavaciho_obdobi": {
            name: [int(YEARS[i]) for i in np.argsort(-v)[:6]] for name, v in shares.items()},
        "rok_nejnizsi_hladiny_od_1971_pocet_vrtu": dict(lowest.most_common(6)),
        "rijen_2026": {
            "vrtu_s_udajem": int(known.sum()),
            "pod_15procentni_mezi_procenta": round(float(100 * np.mean(below))),
            "median_rozdilu_m": round(float(np.nanmedian(october)), 2),
            "pod_obvyklou_hladinou_procenta": round(float(100 * np.mean(october[known] < 0))),
            "nejmene_o_pul_metru_nize_procenta": round(float(100 * np.mean(october[known] <= -0.5))),
            "nejmensi_a_nejvetsi_rozdil_m": [round(float(np.nanmin(october)), 2), round(float(np.nanmax(october)), 2)],
        },
        "bezne_kolisani_v_roce_m": dict(zip(("p10", "median", "p90"), (round(float(v), 2) for v in np.percentile(swing, (10, 50, 90))))),
        "sklon_rocnich_prumeru_1971_2025": {
            "median_m_za_desetileti": round(float(np.median(slopes)), 2),
            "klesajicich_vrtu_procenta": round(float(100 * np.mean(slopes < 0))),
        },
        "slatiny_vp0403": {
            "obvykla_hladina_1991_2020": [round(float(v), 2) for v in usual[slatiny]],
            "2025": [round(float(v), 2) for v in level[slatiny, -2]],
            "2026": [round(float(v), 2) for v in level[slatiny, -1, :LAST_FULL_MONTH]],
        },
        "kategorie_chmu": categories(category_folder),
        "mapa_rijen_2026": [[round(objects[w][5], 3), round(objects[w][4], 3), k] for w, k in assessed if w in objects],
    }
    (ROOT / "vypocty.json").write_text(json.dumps(result, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")


if __name__ == "__main__":
    main(*map(Path, sys.argv[1:4]))
