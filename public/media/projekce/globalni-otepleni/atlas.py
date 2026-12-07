"""Spočítá oteplení světa a střední Evropy v jednotlivých modelech CMIP6 z dat Atlasu IPCC.

Spuštění: python3 atlas.py ADRESAR_PRO_STAZENA_DATA
Vstupem jsou měsíční tabulky Atlasu IPCC (Iturbide a kol. 2022, CC BY 4.0), sloupec world
(celý svět) a WCE (západní a střední Evropa), vzduch nad pevninou i oceánem. Výstupem je
atlas-modely.csv vedle tohoto skriptu. Grafy z něj kreslí graf.py.
"""

import csv
import sys
from pathlib import Path
from statistics import mean
from urllib.error import HTTPError
from urllib.request import Request, urlopen

OUT = Path(__file__).resolve().parent
REV = "ed29da33d38ae767d19caafd4cde06042cbe00f4"
RAW = f"https://raw.githubusercontent.com/IPCC-WG1/Atlas/{REV}/datasets-aggregated-regionally/data/CMIP6/CMIP6_tas_landsea"
SCENARIOS = {"ssp126": "SSP1-2.6", "ssp245": "SSP2-4.5", "ssp370": "SSP3-7.0", "ssp585": "SSP5-8.5"}
REGIONS = ("world", "WCE")
BASE = range(1850, 1901)
PERIODS = {"1995-2014": range(1995, 2015), "2041-2060": range(2041, 2061), "2081-2100": range(2081, 2101)}
# Jeden běh každého modelu, stejný jako v souboru modely-ssp245.csv.
MODELS = sorted({(row["model"], row["variant"]) for row in
                 csv.DictReader((OUT / "modely-ssp245.csv").open(encoding="utf-8"))})


def months(name, cache):
    path = cache / name
    if not path.exists():
        try:
            with urlopen(Request(f"{RAW}/{name}", headers={"User-Agent": "Klimatologie.eu"}), timeout=90) as reply:
                path.write_bytes(reply.read())
        except HTTPError:
            return None  # Model tento scénář nepočítal nebo jej Atlas neobsahuje.
    with path.open(encoding="utf-8-sig") as file:
        return {row["date"]: row for row in csv.DictReader(line for line in file if not line.startswith("#"))}


def annual(table, region, year):
    values = [float(table[f"{year}-{month:02d}"][region]) for month in range(1, 13)]
    return mean(values)


def main(cache):
    cache.mkdir(parents=True, exist_ok=True)
    rows = []
    for model, variant in MODELS:
        historical = months(f"CMIP6_{model}_historical_{variant}.csv", cache)
        for key, scenario in SCENARIOS.items():
            future = months(f"CMIP6_{model}_{key}_{variant}.csv", cache)
            if historical is None or future is None:
                continue
            table = {**historical, **future}
            try:
                for region in REGIONS:
                    base = mean(annual(table, region, year) for year in BASE)
                    for label, years in PERIODS.items():
                        change = mean(annual(table, region, year) for year in years) - base
                        rows.append([scenario, model, variant, region, label, f"{change:.3f}"])
            except (KeyError, ValueError):
                rows = [row for row in rows if row[:2] != [scenario, model]]  # neúplný běh vynecháme celý
    with (OUT / "atlas-modely.csv").open("w", encoding="utf-8", newline="") as output:
        writer = csv.writer(output, lineterminator="\n")
        writer.writerow(["scenario", "model", "variant", "region", "period", "warming_vs_1850_1900_degC"])
        writer.writerows(rows)


if __name__ == "__main__":
    main(Path(sys.argv[1]))
