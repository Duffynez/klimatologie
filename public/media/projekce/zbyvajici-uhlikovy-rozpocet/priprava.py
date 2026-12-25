"""Sestaví emise-a-otepleni.csv a cesko-emise.csv z veřejných souborů.

Soubory stáhněte ze Zenodo a cesty k nim předejte v tomto pořadí:
1. GCB2026v11_MtCO2_flat.csv (10.5281/zenodo.23667912), fosilní emise CO2
2. EMISSIONS_ANNUAL_1830-2024.csv (10.5281/zenodo.16640595), emise CO2 z využití půdy
3. annual_averages.csv (10.5281/zenodo.21494229), naměřené globální oteplení
4. multi_method_timeseries.csv (tamtéž), oteplení způsobené člověkem
Spuštění: python3 priprava.py soubor1 soubor2 soubor3 soubor4
"""

import csv
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent
DATA = json.loads((ROOT / "data.json").read_text(encoding="utf-8"))


def rows(path):
    with open(path, encoding="utf-8-sig") as file:
        yield from csv.DictReader(file)


fossil_path, land_path, observed_path, human_path = sys.argv[1:]
fossil, czechia = {}, {}
for row in rows(fossil_path):
    if row["Country"] == "Global":
        fossil[int(row["Year"])] = float(row["Total"] or 0) / 1000
    elif row["ISO 3166-1 alpha-3"] == "CZE":
        czechia[int(row["Year"])] = float(row["Total"] or 0)
land = {int(row["Year"]): float(row["Data"]) for row in rows(land_path)
        if row["ISO3"] == "GLOBAL" and row["Gas"] == "CO[2]" and row["Component"] == "LULUCF"}
# Soubor o využití půdy končí rokem 2024, rok 2025 je odhad z práce Forster a kol. 2026.
land[2025] = DATA["currentEmissions"]["landUse2025"]
observed = {int(float(row["time"])): float(row["GMST"]) for row in rows(observed_path)}
human = {int(float(row["time"])): float(row["Multi-method mean"]) for row in rows(human_path)}

total = 0
with (ROOT / "emise-a-otepleni.csv").open("w", encoding="utf-8", newline="") as file:
    out = csv.writer(file, lineterminator="\n")
    out.writerow(["year", "fossil_GtCO2", "land_use_GtCO2", "cumulative_since_1850_GtCO2",
                  "observed_warming_degC", "human_induced_warming_degC"])
    for year in range(1850, 2026):
        total += fossil[year] + land[year]
        out.writerow([year, f"{fossil[year]:.3f}", f"{land[year]:.3f}", f"{total:.1f}",
                      f"{observed[year]:.3f}", f"{human[year]:.3f}" if year in human else ""])
with (ROOT / "cesko-emise.csv").open("w", encoding="utf-8", newline="") as file:
    out = csv.writer(file, lineterminator="\n")
    out.writerow(["year", "fossil_MtCO2"])
    out.writerows([year, f"{czechia[year]:.2f}"] for year in range(1990, 2026))
