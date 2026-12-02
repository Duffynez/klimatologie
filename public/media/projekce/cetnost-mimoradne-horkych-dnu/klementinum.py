"""Vytvoří klementinum.csv z denního souboru TMA staženého od ČHMÚ.

python klementinum.py dly-0-203-0-11514-TMA.csv
Vstup: https://opendata.chmi.cz/meteorology/climate/historical_csv/data/daily/temperature/dly-0-203-0-11514-TMA.csv
Zdroj dat: Český hydrometeorologický ústav, CC BY 4.0.
"""

import argparse
import calendar
import csv
from collections import defaultdict
from datetime import date
from pathlib import Path


def annual_maxima(source):
    years = defaultdict(dict)
    for row in csv.DictReader(source):
        day = date.fromisoformat(row["DT"][:10])
        if not 1961 <= day.year <= 2020:
            continue
        if row["STATION"] != "0-203-0-11514" or row["ELEMENT"] != "TMA":
            raise ValueError(f"Nesprávná stanice nebo veličina pro {day}")
        if day in years[day.year] or not row["VALUE"] or row["FLAG"]:
            raise ValueError(f"Duplicitní, chybějící nebo označená hodnota pro {day}")
        years[day.year][day] = float(row["VALUE"])

    for year in range(1961, 2021):
        days = years[year]
        if len(days) != 365 + calendar.isleap(year):
            raise ValueError(f"Neúplný rok {year}")
        maximum = max(days.values())
        first = min(day for day, value in days.items() if value == maximum)
        yield year, first.isoformat(), f"{maximum:.1f}", len(days)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("denni_csv", type=Path)
    args = parser.parse_args()
    with args.denni_csv.open(encoding="utf-8-sig", newline="") as source:
        rows = list(annual_maxima(source))
    with Path(__file__).with_name("klementinum.csv").open("w", encoding="utf-8", newline="") as target:
        writer = csv.writer(target, lineterminator="\n")
        writer.writerow(["rok", "prvni_datum_maxima", "maximum_C", "pocet_dnu"])
        writer.writerows(rows)
