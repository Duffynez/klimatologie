"""Spočítá změnu průměrných ročních srážek v západní a střední Evropě (WCE) při úrovních globálního oteplení.

Spuštění: python3 atlas_srazky.py rx1day-modely.csv ADRESAR_PRO_STAZENA_DATA srazky-prumer.csv
Vstupem jsou měsíční tabulky Atlasu IPCC (Iturbide a kol. 2022, CC BY 4.0): teplota vzduchu celé Země
(sloupec world, CMIP6_tas_landsea) a srážky nad pevninou oblasti WCE (CMIP6_pr_land). Použijí se stejné
modely, běhy a scénáře jako v souboru rx1day-modely.csv. Úroveň oteplení je prvních 20 let, jejichž průměr
přesáhne 1850–1900 o 1,5, 2, 3 nebo 4 °C, stejně jako v repozitáři cmip_warming_levels (Hauser a kol.).
Změna srážek je v procentech průměru let 1850–1900.
"""
import csv, sys
from pathlib import Path
from statistics import mean
from urllib.error import HTTPError
from urllib.request import Request, urlopen

REV = "ed29da33d38ae767d19caafd4cde06042cbe00f4"
RAW = f"https://raw.githubusercontent.com/IPCC-WG1/Atlas/{REV}/datasets-aggregated-regionally/data/CMIP6"
LEVELS = (1.5, 2.0, 3.0, 4.0)

def months(var, name, cache):
    path = cache / f"{var}_{name}"
    if not path.exists():
        try:
            with urlopen(Request(f"{RAW}/CMIP6_{var}/{name}", headers={"User-Agent": "Klimatologie.eu"}), timeout=90) as r:
                path.write_bytes(r.read())
        except HTTPError:
            path.write_text("")
    text = path.read_text(encoding="utf-8-sig")
    if not text:
        return None
    return {row["date"][:7]: row for row in csv.DictReader(l for l in text.splitlines() if not l.startswith("#"))}

def annual(table, region, year):
    return mean(float(table[f"{year}-{m:02d}"][region]) for m in range(1, 13))

def main(rx1day_csv, cache, out):
    cache.mkdir(parents=True, exist_ok=True)
    runs = set()
    for row in csv.DictReader(l for l in open(rx1day_csv, encoding="utf-8") if not l.startswith("#")):
        if row["abbrevs"] == "WCE":
            runs.add((row["model"], row["ens"], row["exp"]))
    rows = []
    for model, ens, exp in sorted(runs):
        th = months("tas_landsea", f"CMIP6_{model}_historical_{ens}.csv", cache)
        tf = months("tas_landsea", f"CMIP6_{model}_{exp}_{ens}.csv", cache)
        ph = months("pr_land", f"CMIP6_{model}_historical_{ens}.csv", cache)
        pf = months("pr_land", f"CMIP6_{model}_{exp}_{ens}.csv", cache)
        if None in (th, tf, ph, pf):
            print("chybí", model, ens, exp); continue
        t = {**th, **tf}; p = {**ph, **pf}
        try:
            years = sorted({int(k[:4]) for k in t if all(f"{int(k[:4])}-{m:02d}" in t for m in range(1, 13))})
            years = [y for y in years if y <= 2100]
            gt = {y: annual(t, "world", y) for y in years}
            base = mean(gt[y] for y in range(1850, 1901))
            pbase = mean(annual(p, "WCE", y) for y in range(1850, 1901))
        except (KeyError, ValueError) as e:
            print("neúplné", model, exp, e); continue
        for level in LEVELS:
            central = None
            for c in range(1860, 2091):
                win = range(c - 10, c + 10)
                if all(y in gt for y in win) and mean(gt[y] for y in win) - base > level:
                    central = c; break
            if central is None:
                continue
            win = range(central - 10, central + 10)
            try:
                pw = mean(annual(p, "WCE", y) for y in win)
            except KeyError:
                continue
            rows.append([model, ens, exp, level, win.start, win.stop - 1, f"{100*(pw/pbase-1):.2f}", f"{pbase:.4f}"])
    with open(out, "w", newline="", encoding="utf-8") as f:
        w = csv.writer(f, lineterminator="\n")
        w.writerow(["model", "ens", "exp", "warming_level", "start_year", "end_year", "pr_change_pct", "pr_1850_1900_mm_day"])
        w.writerows(rows)

if __name__ == "__main__":
    main(sys.argv[1], Path(sys.argv[2]), sys.argv[3])
