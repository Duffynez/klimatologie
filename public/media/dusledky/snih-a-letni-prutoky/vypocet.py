"""Vlastní výpočty článku Zimní sníh a letní průtoky řek.

Čte leta.json (roční údaje z dat ČHMÚ, viz priprav.py) a zapisuje vypocty.json.
Vyžaduje numpy. Spuštění: python3 vypocet.py
"""

import json
import math
from pathlib import Path

import numpy as np

ROOT = Path(__file__).resolve().parent
DATA = json.loads((ROOT / "leta.json").read_text(encoding="utf-8"))
YEARS = np.arange(1981, 2026)
CODES = list(DATA["povodi"])
WEST = [c for c in CODES if DATA["povodi"][c]["oblast"] == "západ"]
EAST = [c for c in CODES if c not in WEST]
KEYS = ["snih_max_mm", "srazky_4_5_mm", "srazky_6_8_mm", "q_4_5", "q_6", "q_7", "q_8", "q_6_8", "q_7dni_min"]
DRAWS = 4000
rng = np.random.default_rng(2026)


def table(key):
    """Řádky povodí, sloupce roky. Chybějící hodnota je nan."""
    rows = [[DATA["roky"][c].get(str(y), {}).get(key) for y in YEARS] for c in CODES]
    return np.array([[np.nan if v is None else v for v in r] for r in rows], float)


RAW = {k: table(k) for k in KEYS}
BASE = (YEARS >= 1991) & (YEARS <= 2020)
# Podíl průměru let 1991–2020 v témže povodí. Teprve tak lze sčítat malé a velké řeky.
SHARE = {k: v / np.nanmean(v[:, BASE], axis=1, keepdims=True) for k, v in RAW.items()}
SNOW = RAW["snih_max_mm"]
LOW = SNOW <= np.nanquantile(SNOW, 0.25, axis=1, keepdims=True)
HIGH = SNOW >= np.nanquantile(SNOW, 0.75, axis=1, keepdims=True)


def interval(values):
    return [round(float(v), 1) for v in np.nanquantile(values, [0.025, 0.975])]


def pct(x):
    return round(100 * float(x), 1)


def poor_vs_rich(key, rows, cols):
    v, lo, hi = SHARE[key][rows][:, cols], LOW[rows][:, cols], HIGH[rows][:, cols]
    return np.nanmean(v[lo]) / np.nanmean(v[hi]) - 1


def summary(function):
    """Výsledek a 95% interval. Losují se celé roky, protože povodí mají společné počasí."""
    every = np.arange(len(YEARS))
    draws = [100 * function(rng.choice(every, len(every))) for _ in range(DRAWS)]
    return {"zmena_procent": pct(function(every)), "interval95": interval(draws)}


def one_basin(row, key):
    lo, hi = SHARE[key][row][LOW[row]], SHARE[key][row][HIGH[row]]
    lo, hi = lo[~np.isnan(lo)], hi[~np.isnan(hi)]
    draws = rng.choice(lo, (DRAWS, len(lo))).mean(1) / rng.choice(hi, (DRAWS, len(hi))).mean(1) - 1
    return {"zmena_procent": pct(lo.mean() / hi.mean() - 1), "interval95": interval(100 * draws), "zim": [len(lo), len(hi)]}


def regression(key, rows, cols, trend=False):
    """Logaritmus průtoku podle sněhu, letních srážek a srážek v dubnu a květnu, uvnitř povodí."""
    xs, ys = [], []
    for r in rows:
        columns = [SHARE["snih_max_mm"][r, cols], SHARE["srazky_6_8_mm"][r, cols], SHARE["srazky_4_5_mm"][r, cols]]
        if trend:
            columns.append(YEARS[cols] / 10)
        x, y = np.column_stack(columns), np.log(RAW[key][r, cols])
        ok = ~np.isnan(x).any(1) & ~np.isnan(y)
        xs.append(x[ok] - x[ok].mean(0))
        ys.append(y[ok] - y[ok].mean())
    x, y = np.concatenate(xs), np.concatenate(ys)
    b = np.linalg.lstsq(x, y, rcond=None)[0]
    return b, 1 - ((y - x @ b) ** 2).sum() / (y ** 2).sum()


def group_gap(rows):
    s = SHARE["snih_max_mm"]
    return np.mean([s[r][HIGH[r]].mean() - s[r][LOW[r]].mean() for r in rows])


def same_rain(key, rows):
    gap = group_gap(range(len(CODES)))
    return {
        "snih_chuda_proti_bohate": summary(lambda c: math.exp(-gap * regression(key, rows, c)[0][0]) - 1),
        "letni_dest_polovicni": summary(lambda c: math.exp(-0.5 * regression(key, rows, c)[0][1]) - 1),
        "vysvetleno_podil": round(float(regression(key, rows, np.arange(len(YEARS)))[1]), 2),
    }


def trend(values):
    """Medián sklonů všech dvojic let (Theil a Sen), jeho 95% interval a Mannův–Kendallův test."""
    ok = ~np.isnan(values)
    v, t = 100 * values[ok], YEARS[ok].astype(float)
    n = len(v)
    i, j = np.triu_indices(n, 1)
    slopes = np.sort((v[j] - v[i]) / (t[j] - t[i])) * 10
    sigma = math.sqrt(n * (n - 1) * (2 * n + 5) / 18)
    lo, hi = int((len(slopes) - 1.96 * sigma) / 2), int((len(slopes) + 1.96 * sigma) / 2)
    s = np.sign(v[j] - v[i]).sum()
    p = math.erfc(abs(s - np.sign(s)) / sigma / math.sqrt(2))
    return {"procentni_body_za_desetileti": round(float(np.median(slopes)), 1),
            "interval95": [round(float(slopes[lo]), 1), round(float(slopes[min(hi, len(slopes) - 1)]), 1)],
            "p": round(p, 4)}


def main():
    everywhere = range(len(CODES))
    index = {c: i for i, c in enumerate(CODES)}
    vydra = {int(y): v for y, v in DATA["vydra_leta_m3s"].items()}
    normal = np.mean([vydra[y] for y in range(1991, 2021)])
    row = {k: RAW[k][index["135000"]] for k in KEYS}
    cases = {}
    for year in (2003, 2007, 2014, 2015, 2018, 2019, 2020, 2024, 2025):
        c = year - 1981
        cases[year] = {"snih_max_mm": row["snih_max_mm"][c], "snih_procent": pct(SHARE["snih_max_mm"][0, c]),
                       "srazky_4_5_mm": row["srazky_4_5_mm"][c], "srazky_4_5_procent": pct(SHARE["srazky_4_5_mm"][0, c]),
                       "srazky_6_8_mm": row["srazky_6_8_mm"][c], "srazky_6_8_procent": pct(SHARE["srazky_6_8_mm"][0, c]),
                       "q_4_5_procent": pct(SHARE["q_4_5"][0, c]), "q_6_8_m3s": round(vydra[year], 3),
                       "q_6_8_procent": pct(vydra[year] / normal)}
    mean = {k: np.nanmean(SHARE[k], axis=0) for k in KEYS}
    total = summary(lambda c: math.exp(regression_year(c)) - 1)
    left = summary(lambda c: math.exp(regression("q_6_8", everywhere, c, True)[0][3]) - 1)
    lipno = {}
    for year in range(2003, 2026):
        pair = [DATA["lipno"]["mesice"][f"{year}-{m:02d}"] for m in (6, 7, 8)]
        lipno[year] = {"prirozeny": round(np.mean([p[0] for p in pair]), 2), "skutecny": round(np.mean([p[1] for p in pair]), 2)}
    result = {
        "popis": "Vlastní výpočty Klimatologie.eu ze souboru leta.json. Podíly se vztahují k průměru let 1991–2020 v témže povodí. Intervaly jsou 95% a vznikly opakovaným losováním roků, u jednotlivých povodí losováním zim.",
        "vydra": {
            "prumer_1991_2020_m3s": round(float(normal), 3),
            "pocet_uplnych_let": len(vydra),
            "nejnizsi_leta": sorted(([y, round(v, 3)] for y, v in vydra.items()), key=lambda r: r[1])[:10],
            "snih_median_1981_2025_mm": round(float(np.nanmedian(row["snih_max_mm"])), 1),
            "snih_prumer_1991_2020_mm": round(float(np.nanmean(row["snih_max_mm"][BASE])), 1),
            "srazky_6_8_prumer_mm": round(float(np.nanmean(row["srazky_6_8_mm"][BASE])), 1),
            "srazky_4_5_prumer_mm": round(float(np.nanmean(row["srazky_4_5_mm"][BASE])), 1),
            "mesice_2025_a_prumer_1991_2020_m3s": {m: [round(float(row[k][2025 - 1981]), 3), round(float(np.nanmean(row[k][BASE])), 3)] for m, k in (("červen", "q_6"), ("červenec", "q_7"), ("srpen", "q_8"))},
            "chybejici_voda_leto_2025_mil_m3": round((float(normal) - vydra[2025]) * 92 * 86400 / 1e6, 1),
            "vybrane_roky": cases,
        },
        "skupiny": {
            "popis": "Chudá zima: nejchudší čtvrtina let podle zásoby sněhu v povodí. Bohatá zima: nejbohatší čtvrtina.",
            "snih_chuda_procent_prumeru": pct(np.mean([SHARE["snih_max_mm"][r][LOW[r]].mean() for r in everywhere])),
            "snih_bohata_procent_prumeru": pct(np.mean([SHARE["snih_max_mm"][r][HIGH[r]].mean() for r in everywhere])),
            "vsechna_povodi": {k: summary(lambda c, k=k: poor_vs_rich(k, slice(None), c)) for k in KEYS[1:]},
            "povodi": {c: {k: one_basin(index[c], k) for k in ("q_4_5", "q_6_8", "srazky_6_8_mm")} for c in CODES},
        },
        "pri_stejnem_desti": {
            "popis": "Odhad regresí: o kolik se liší průtok po chudé zimě proti bohaté při stejném dešti a co udělá poloviční letní déšť při stejném sněhu.",
            "vsechna_povodi": {k: same_rain(k, everywhere) for k in ("q_4_5", "q_6", "q_6_8", "q_7dni_min")},
            "zapad": same_rain("q_6_8", [index[c] for c in WEST]),
            "vychod": same_rain("q_6_8", [index[c] for c in EAST]),
        },
        "trendy_1981_2025": {k: trend(mean[k]) for k in KEYS},
        "prumer_povodi_podle_roku": {k: {int(y): pct(v) for y, v in zip(YEARS, mean[k])} for k in ("snih_max_mm", "srazky_6_8_mm", "q_4_5", "q_6_8")},
        "obdobi": {k: {f"{a}-{b}": pct(np.nanmean(mean[k][(YEARS >= a) & (YEARS <= b)])) for a, b in ((1981, 1990), (1991, 2000), (2001, 2010), (2011, 2020), (2021, 2025))} for k in ("snih_max_mm", "srazky_6_8_mm", "q_4_5", "q_6_8")},
        "rozklad_letniho_poklesu": {
            "popis": "Změna letního průtoku za deset let podle regrese s časem. Celkem: jen čas. Zbytek: čas při stejném sněhu, jarním a letním dešti.",
            "celkem": total, "pri_stejnem_snehu_a_desti": left},
        "lipno_leto_m3s": lipno,
    }
    (ROOT / "vypocty.json").write_text(json.dumps(result, ensure_ascii=False, indent=1), encoding="utf-8")


def regression_year(cols):
    xs, ys = [], []
    for r in range(len(CODES)):
        y, t = np.log(RAW["q_6_8"][r, cols]), YEARS[cols] / 10
        ok = ~np.isnan(y) & ~np.isnan(SHARE["srazky_6_8_mm"][r, cols]) & ~np.isnan(SHARE["srazky_4_5_mm"][r, cols])
        xs.append(t[ok] - t[ok].mean())
        ys.append(y[ok] - y[ok].mean())
    x, y = np.concatenate(xs), np.concatenate(ys)
    return float((x * y).sum() / (x * x).sum())


if __name__ == "__main__":
    main()
