"""Porovná oteplení evropských oblastí v globálních modelech CMIP6 a CMIP5 a v regionálních modelech EURO-CORDEX.

Spuštění: python3 oblasti.py ADRESAR_S_KOPII_ATLASU
Vstupem jsou měsíční tabulky Atlasu IPCC (Iturbide a kol. 2022, CC BY 4.0) z repozitáře
https://github.com/IPCC-WG1/Atlas, revize ed29da33d38ae767d19caafd4cde06042cbe00f4, adresář
datasets-aggregated-regionally/data. Oblasti: NEU severní, WCE západní a střední, MED Středomoří,
EEU východní Evropa, vždy jen pevnina. Globální teplota je sloupec world z tabulek landsea.
Regionální modely pokrývají EEU jen zčásti, a proto pro ni nejsou uvedené.
Výstupem je oblasti.csv: změna mezi roky 1995-2014 a 2081-2100, táž změna globální teploty v témže
modelu, lineární trend 1980-2024 a změna mezi roky 1986-2005 a 2015-2024. Některým výpočtům
(například modelu HadGEM2-ES) chybí konec roku 2099 nebo rok 2100, a jejich poslední období je proto o rok
až dva kratší.
"""

import csv
import re
import sys
from pathlib import Path

import numpy as np

OUT = Path(__file__).resolve().parent
REGIONS = ("NEU", "WCE", "MED", "EEU")
SEASONS = {"rok": range(12), "zima": (0, 1, 11), "léto": (5, 6, 7)}


def read(path, columns):
    with path.open(encoding="utf-8-sig") as file:
        rows = list(csv.DictReader(line for line in file if not line.startswith("#")))
    first, last = int(rows[0]["date"][:4]), int(rows[-1]["date"][:4])
    values = np.full((last - first + 1, 12, len(columns)), np.nan)
    for row in rows:
        year, month = int(row["date"][:4]), int(row["date"][5:7])
        values[year - first, month - 1] = [float(row[c]) if row.get(c) not in (None, "", "NA") else np.nan for c in columns]
    return np.arange(first, last + 1), values


def join(past, future):
    years = np.arange(past[0][0], future[0][-1] + 1)
    values = np.full((years.size, *past[1].shape[1:]), np.nan)
    for source in (future, past):  # chybějící měsíc historického běhu doplní navazující scénář
        rows = np.isin(years, source[0])
        values[rows] = np.where(np.isfinite(source[1]), source[1], values[rows])
    return years, values


def period(years, values, first, last):
    chosen = (years >= first) & (years <= last) & np.isfinite(values)
    return values[chosen].mean() if chosen.sum() >= last - first - 1 else np.nan


def measures(ensemble, name, scenario, series, world, rows):
    years, values = series
    warming = ""
    if world is not None:
        annual = world[1][:, :, 0].mean(1)
        warming = f"{period(world[0], annual, 2081, 2100) - period(world[0], annual, 1995, 2014):.3f}"
    for index, region in enumerate(REGIONS):
        if ensemble == "EURO-CORDEX" and region == "EEU":
            continue
        for season, months in SEASONS.items():
            line = values[:, list(months), index].mean(1)
            change = period(years, line, 2081, 2100) - period(years, line, 1995, 2014)
            recent = (years >= 1980) & (years <= 2024) & np.isfinite(line)
            if not np.isfinite(change) or recent.sum() < 45:
                continue
            trend = 10 * np.polyfit(years[recent], line[recent], 1)[0]
            decade = period(years, line, 2015, 2024) - period(years, line, 1986, 2005)
            rows.append([ensemble, name, scenario, region, season, f"{change:.3f}", warming, f"{trend:.3f}", f"{decade:.3f}"])


def main(root):
    rows = []
    folder = root / "CORDEX" / "CORDEX-EUR_tas_land"
    past, pattern = {}, re.compile(r"(.+)_(r\d+i\d+p\d+)_(historical|rcp\d\d)_(.+)_(v\w+)")
    runs = sorted((pattern.fullmatch(path.stem).groups(), path) for path in folder.glob("*.csv"))
    for (driver, member, experiment, model, _), path in runs:
        if experiment == "historical":
            past[driver, member, model] = read(path, REGIONS)
    for (driver, member, experiment, model, _), path in runs:
        if experiment != "historical" and (driver, member, model) in past:
            measures("EURO-CORDEX", f"{driver} {member} {model}", experiment, join(past[driver, member, model], read(path, REGIONS)), None, rows)
    for ensemble in ("CMIP5", "CMIP6"):
        land, sea = (root / ensemble / f"{ensemble}_tas_{kind}" for kind in ("land", "landsea"))
        for path in sorted(land.glob("*.csv")):
            _, model, *rest = path.stem.split("_")  # CMIP5 má člen před scénářem, CMIP6 naopak
            experiment, member = rest if ensemble == "CMIP6" else reversed(rest)
            before = path.name.replace(experiment, "historical")
            if experiment == "historical" or not (land / before).exists():
                continue
            series = join(read(land / before, REGIONS), read(path, REGIONS))
            world = join(read(sea / before, ("world",)), read(sea / path.name, ("world",)))
            measures(ensemble, f"{model} {member}", experiment, series, world, rows)
    with (OUT / "oblasti.csv").open("w", encoding="utf-8", newline="") as file:
        writer = csv.writer(file, lineterminator="\n")
        writer.writerow(["ensemble", "run", "scenario", "region", "season", "change_1995_2014_to_2081_2100",
                         "world_change", "trend_1980_2024_per_decade", "change_1986_2005_to_2015_2024"])
        writer.writerows(rows)


if __name__ == "__main__":
    main(Path(sys.argv[1]))
