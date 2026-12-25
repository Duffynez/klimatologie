"""Připraví roční údaje pro článek Zimní sníh a letní průtoky řek z otevřených dat ČHMÚ.

Stáhne denní průtoky, měření vodní hodnoty sněhu, denní srážky a měsíční přirozené průtoky
do zadané složky a vypočítá z nich soubor leta.json. Soubory, které ve složce už jsou, znovu nestahuje.

Spuštění: python3 priprav.py slozka_pro_data
Vyžaduje jen standardní knihovnu Pythonu. Data ČHMÚ mají licenci CC BY 4.0.
"""

import csv
import datetime as dt
import json
import statistics as st
import sys
import urllib.error
import urllib.request
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

ROOT = Path(__file__).resolve().parent
HYDRO = "https://opendata.chmi.cz/hydrology/historical/data"
METEO = "https://opendata.chmi.cz/meteorology/climate/historical_csv/data/daily"
FIRST, LAST = 1981, 2025
NORMAL = range(1991, 2021)

# Číslo vodoměrné stanice, tok, profil, oblast, meteorologická stanice, její název
BASINS = [
    ("135000", "Vydra", "Modrava", "západ", "0-203-0-10801005002", "Filipova Huť"),
    ("106000", "Teplá Vltava", "Lenora", "západ", "0-203-0-10601011001", "Borová Lada"),
    ("209100", "Rolava", "Chaloupky", "západ", "0-203-0-11302057001", "Abertamy"),
    ("083000", "Mumlava", "Janov-Harrachov", "západ", "0-203-0-11605", "Souš"),
    ("085000", "Jizerka", "Dolní Štěpanice", "západ", "0-203-0-11644", "Benecko"),
    ("013000", "Úpa", "Horní Maršov", "západ", "0-20000-0-11643", "Pec pod Sněžkou"),
    ("344000", "Branná", "Jindřichov", "východ", "0-203-0-20404085001", "Ramzová"),
    ("261200", "Opava", "Karlovice", "východ", "0-203-0-20201004001", "Vidly"),
    ("275300", "Ostravice", "Staré Hamry", "východ", "0-203-0-20301001001", "Bílá, Hlavatá"),
    ("279000", "Čeladenka", "Čeladná", "východ", "0-20000-0-11787", "Lysá hora"),
]
VYDRA_FIRST = 1931
DAM = "109000"  # Vltava, Vyšší Brod, pod soustavou Lipno
DAM_YEARS = range(2003, 2026)


def wanted():
    for code, *_ in BASINS:
        for year in range(VYDRA_FIRST if code == "135000" else FIRST, LAST + 1):
            name = f"H_0-203-1-{code}_DQ_{year}.json"
            yield name, f"{HYDRO}/daily/{name}"
    for *_, wsi, _name in BASINS:
        yield f"dly-{wsi}-SVH.csv", f"{METEO}/snow/dly-{wsi}-SVH.csv"
        yield f"dly-{wsi}-SRA.csv", f"{METEO}/precipitation/dly-{wsi}-SRA.csv"
    for year in DAM_YEARS:
        yield f"H_0-203-1-{DAM}_NATQ_{year}.json", f"{HYDRO}/natural/H_0-203-1-{DAM}_NATQ_{year}.json"
        yield f"H_0-203-1-{DAM}_MQ_{year}.json", f"{HYDRO}/monthly/H_0-203-1-{DAM}_MQ_{year}.json"


def fetch(folder):
    def one(item):
        name, url = item
        target = folder / name
        if target.exists():
            return
        try:
            with urllib.request.urlopen(url, timeout=60) as response:
                target.write_bytes(response.read())
        except urllib.error.HTTPError as error:
            print(name, error.code)  # Za některé roky ČHMÚ soubor nemá.

    with ThreadPoolExecutor(8) as pool:
        list(pool.map(one, wanted()))


def flows(folder, code, years, kind="DQ", series="QD"):
    out = {}
    for year in years:
        path = folder / f"H_0-203-1-{code}_{kind}_{year}.json"
        if not path.exists():
            continue
        for part in json.loads(path.read_text(encoding="utf-8"))["tsList"]:
            if part["tsConID"] == series:
                for stamp, value in part["tsData"]["data"]["values"]:
                    if value is not None:
                        out[stamp[:10]] = value
    return out


def weather(folder, wsi, element):
    out = {}
    with open(folder / f"dly-{wsi}-{element}.csv", encoding="utf-8") as handle:
        for row in csv.reader(handle):
            if row[0] != "STATION" and row[4] != "":
                out[row[3][:10]] = float(row[4])
    return out


def days(year, first, last):
    day, end = dt.date(year, *first), dt.date(year, *last)
    while day <= end:
        yield day.isoformat()
        day += dt.timedelta(1)


def mean_flow(q, year, first, last):
    values = [q.get(d) for d in days(year, first, last)]
    return None if None in values else sum(values) / len(values)


def rain_sum(p, year, first, last):
    values = [p.get(d) for d in days(year, first, last)]
    return None if values.count(None) > 4 else sum(v for v in values if v)


def yearly(q, snow, rain):
    out = {}
    for year in range(FIRST, LAST + 1):
        depth = [snow[d] for d in days(year, (2, 1), (5, 31)) if d in snow]
        summer = [q.get(d) for d in days(year, (6, 1), (8, 31))]
        if len(depth) < 8 or None in summer:
            continue
        week = [sum(summer[i:i + 7]) / 7 for i in range(len(summer) - 6)]
        row = {
            "snih_max_mm": max(depth),
            "srazky_4_5_mm": rain_sum(rain, year, (4, 1), (5, 31)),
            "srazky_6_8_mm": rain_sum(rain, year, (6, 1), (8, 31)),
            "q_4_5": mean_flow(q, year, (4, 1), (5, 31)),
            "q_6": mean_flow(q, year, (6, 1), (6, 30)),
            "q_7": mean_flow(q, year, (7, 1), (7, 31)),
            "q_8": mean_flow(q, year, (8, 1), (8, 31)),
            "q_6_8": sum(summer) / len(summer),
            "q_7dni_min": min(week),
        }
        out[year] = {k: None if v is None else round(v, 4) for k, v in row.items()}
    return out


def quartiles(values):
    q = st.quantiles(values, n=4, method="inclusive")
    return [round(v, 3) for v in q]


def vydra_event(q, snow, rain):
    """Zima 2024/25 a léto 2025 na Vydře proti obvyklému průběhu v letech 1991–2020."""
    shown = []
    for stamp, value in sorted(snow.items()):
        if not "2024-11-01" <= stamp <= "2025-05-31":
            continue
        day, usual = dt.date.fromisoformat(stamp), []
        for year in NORMAL:
            base = dt.date(year - 1 if day.month > 8 else year, day.month, day.day)
            near = [(abs(k), (base + dt.timedelta(k)).isoformat()) for k in range(-3, 4)]
            hit = [snow[d] for _, d in sorted(near) if d in snow]
            if hit:
                usual.append(hit[0])
        shown.append([stamp, value, *quartiles(usual), len(usual)])
    flow = []
    for month in range(1, 9):
        for day in range(1, 32):
            try:
                stamp = dt.date(2025, month, day).isoformat()
            except ValueError:
                continue
            usual = [q[f"{y}{stamp[4:]}"] for y in NORMAL if f"{y}{stamp[4:]}" in q]
            flow.append([stamp, q[stamp], *quartiles(usual)])
    months = []
    for year, month in [(2024, 11), (2024, 12), *[(2025, m) for m in range(1, 9)]]:
        def total(y):
            end = (dt.date(y + month // 12, month % 12 + 1, 1) - dt.timedelta(1)).day
            return rain_sum(rain, y, (month, 1), (month, end))
        usual = [v for v in (total(y - 1 if month > 8 else y) for y in NORMAL) if v is not None]
        months.append([f"{year}-{month:02d}", round(total(year), 1), round(sum(usual) / len(usual), 1)])
    return {
        "snih_sloupce": ["datum", "zásoba vody ve sněhu mm", "dolní kvartil", "medián", "horní kvartil", "počet zim"],
        "snih": shown,
        "prutok_sloupce": ["datum", "průtok m³/s", "dolní kvartil", "medián", "horní kvartil"],
        "prutok": flow,
        "srazky_sloupce": ["měsíc", "úhrn mm", "průměr 1991–2020 mm"],
        "srazky": months,
    }


def main():
    folder = Path(sys.argv[1])
    folder.mkdir(parents=True, exist_ok=True)
    fetch(folder)
    result = {
        "popis": "Roční údaje deseti horských povodí a doprovodná měření pro článek Zimní sníh a letní průtoky řek na webu Klimatologie.eu. Vypočítal je skript priprav.py z otevřených dat ČHMÚ.",
        "zdroj": "Český hydrometeorologický ústav, https://opendata.chmi.cz/hydrology/historical/ a https://opendata.chmi.cz/meteorology/climate/historical_csv/",
        "licence": "CC BY 4.0",
        "vysvetlivky": {
            "snih_max_mm": "největší naměřená zásoba vody ve sněhu od února do května, mm",
            "srazky_4_5_mm": "úhrn srážek v dubnu a květnu, mm",
            "srazky_6_8_mm": "úhrn srážek od června do srpna, mm",
            "q_4_5, q_6, q_7, q_8, q_6_8": "průměrný denní průtok v uvedených měsících, m³/s",
            "q_7dni_min": "nejmenší průměr sedmi po sobě jdoucích dní od června do srpna, m³/s",
        },
        "povodi": {},
        "roky": {},
    }
    for code, river, gauge, region, wsi, station in BASINS:
        first = VYDRA_FIRST if code == "135000" else FIRST
        q = flows(folder, code, range(first, LAST + 1))
        snow, rain = weather(folder, wsi, "SVH"), weather(folder, wsi, "SRA")
        result["povodi"][code] = {"tok": river, "profil": gauge, "oblast": region, "stanice": station, "wsi": wsi}
        result["roky"][code] = yearly(q, snow, rain)
        if code == "135000":
            summers = {y: mean_flow(q, y, (6, 1), (8, 31)) for y in range(first, LAST + 1)}
            result["vydra_leta_m3s"] = {y: round(v, 4) for y, v in summers.items() if v is not None}
            result["vydra_2025"] = vydra_event(q, snow, rain)
    natural = flows(folder, DAM, DAM_YEARS, "NATQ", "QNEX")
    measured = flows(folder, DAM, DAM_YEARS, "MQ", "QM")
    result["lipno"] = {
        "popis": "Vltava, Vyšší Brod (109000). Měsíční průtok přirozený (QNEX, výpočet ČHMÚ bez vlivu nádrží a odběrů) a skutečný (QM), m³/s.",
        "mesice": {d[:7]: [natural[d], measured[d]] for d in sorted(natural) if d in measured},
    }
    (ROOT / "leta.json").write_text(json.dumps(result, ensure_ascii=False, indent=1), encoding="utf-8")


if __name__ == "__main__":
    main()
