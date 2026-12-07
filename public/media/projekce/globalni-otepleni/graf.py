"""Vykreslí grafy článku o globálním oteplení do poloviny a konce století.

Vstupy leží vedle skriptu: data.json (čísla ze studií s původem), atlas-modely.csv
a modely-ssp245.csv (vlastní výpočet z Atlasu IPCC, viz atlas.py a prubehy.py),
prubeh-ipcc.csv (data k obrázku SPM.8a) a scenare-cmip7.json (výpočty FaIR).
Vyžaduje ReportLab. Spuštění: python3 graf.py
"""

import csv
import json
from collections import defaultdict
from pathlib import Path
from statistics import median

from reportlab.graphics import renderSVG
from reportlab.graphics.shapes import Circle, Drawing, Line, Polygon, PolyLine, Rect, String
from reportlab.lib.colors import HexColor

ROOT = Path(__file__).resolve().parent
DATA = json.loads((ROOT / "data.json").read_text(encoding="utf-8"))
WHITE = HexColor("#ffffff")
INK, MUTED, GRID = [HexColor(v) for v in ("#16383b", "#455c62", "#dce5e2")]
HEX = {"SSP1-1.9": "#2f6fa8", "SSP1-2.6": "#096e73", "SSP2-4.5": "#a56a12",
       "SSP3-7.0": "#c2571a", "SSP5-8.5": "#8f2d1a"}
COLOR = {key: HexColor(value) for key, value in HEX.items()}
NAMES = DATA["scenarios"]
ORDER = list(NAMES)
WIDTH = 440
OFFSET = DATA["offset"]["value"]


def cz(value, digits=1):
    return f"{value:.{digits}f}".replace(".", ",").replace("-", "−")


def text(d, x, y, value, size=12, color=INK, bold=False, anchor="start"):
    d.add(String(x, y, value, fontName="Helvetica-Bold" if bold else "Helvetica",
                 fontSize=size, fillColor=color, textAnchor=anchor))


def line(d, x1, y1, x2, y2, color=GRID, width=1, dash=None):
    d.add(Line(x1, y1, x2, y2, strokeColor=color, strokeWidth=width, strokeDashArray=dash))


def diamond(d, x, y, color, r=5.5):
    d.add(Polygon([x, y + r, x + r, y, x, y - r, x - r, y], fillColor=color, strokeColor=None))


def ring(d, x, y, color, r=4):
    d.add(Circle(x, y, r, fillColor=WHITE, strokeColor=color, strokeWidth=1.8))


def whisker(d, x1, x2, y, color, width=2.4, tip=5):
    line(d, x1, y, x2, y, color, width)
    for end in (x1, x2):
        line(d, end, y - tip, end, y + tip, color, max(1.4, width - 0.6))


def canvas(height, title):
    d = Drawing(WIDTH, height)
    d.add(Rect(0, 0, WIDTH, height, fillColor=WHITE, strokeColor=None))
    text(d, 14, height - 24, title, 15, bold=True)
    return d


def save(d, name, title, desc):
    svg = renderSVG.SVGCanvas((d.width, d.height))
    renderSVG.draw(d, svg, 0, 0)
    for tag, value in (("title", title), ("desc", desc)):
        svg.doc.getElementsByTagName(tag)[0].firstChild.data = value
    for node in svg.doc.getElementsByTagName("text"):
        style = node.getAttribute("style").replace(
            "font-family: Helvetica-Bold;", "font-family: Arial, sans-serif; font-weight: bold;").replace(
            "font-family: Helvetica;", "font-family: Arial, sans-serif;")
        node.setAttribute("style", style)
    svg.save(str(ROOT / name))


def degree_axis(d, x, bottom, top, last, first=0, step=1):
    for tick in range(first, last + 1, step):
        line(d, x(tick), bottom, x(tick), top)
        text(d, x(tick), bottom - 15, str(tick), 11, MUTED, anchor="middle")


def atlas(region, period):
    """Vrátí {scénář: {model: oteplení}} z vlastního výpočtu."""
    table = defaultdict(dict)
    with (ROOT / "atlas-modely.csv").open(encoding="utf-8") as file:
        for row in csv.DictReader(file):
            if row["region"] == region and row["period"] == period:
                table[row["scenario"]][row["model"]] = float(row["warming_vs_1850_1900_degC"])
    return table


def main_result():
    late, mid = DATA["assessed"]["periods"]["2081-2100"], DATA["assessed"]["periods"]["2041-2060"]
    d = canvas(400, "Oteplení v polovině a na konci století")
    x = lambda value: 118 + 51 * value
    text(d, 14, 358, "Oteplení oproti průměru let 1850–1900 (°C)", 11, MUTED)
    degree_axis(d, x, 82, 344, 6)
    seen = x(DATA["observed"]["value"][0])
    line(d, seen, 82, seen, 344, INK, 1.6, [4, 3])
    for index, key in enumerate(ORDER):
        y = 316 - 50 * index
        color = COLOR[key]
        text(d, 14, y - 2, NAMES[key].split(" emise")[0], 12, color, True)
        text(d, 14, y - 16, key, 10, MUTED)
        best, low, high = late[key]
        whisker(d, x(low), x(high), y, color)
        diamond(d, x(best), y, color)
        text(d, x(high) + 7, y - 4, cz(best), 11.5, color, True)
        best, low, high = mid[key]
        whisker(d, x(low), x(high), y - 18, color, 1.3, 3)
        ring(d, x(best), y - 18, color, 3.4)
        text(d, x(high) + 6, y - 22, cz(best), 10, color)
    diamond(d, 22, 50, INK)
    text(d, 34, 46, "průměr let 2081–2100, úsečka: velmi pravděpodobné rozpětí", 11, MUTED)
    ring(d, 22, 32, INK, 3.4)
    text(d, 34, 28, "průměr let 2041–2060 se stejným rozpětím", 11, MUTED)
    line(d, 14, 14, 30, 14, INK, 1.6, [4, 3])
    text(d, 34, 10, "naměřeno v letech 2016–2025: 1,26 °C", 11, MUTED)
    save(d, "odhad.svg", "Oteplení v letech 2041–2060 a 2081–2100 podle pěti emisních scénářů",
         "Nejlepší odhad a velmi pravděpodobné rozpětí podle tabulky SPM.1 zprávy IPCC z roku 2021 a naměřené oteplení podle Forstera a kol. 2026.")


def box(d, y, h, head, rows, color):
    d.add(Rect(14, y, 412, h, fillColor=WHITE, strokeColor=color, strokeWidth=1.6, rx=6, ry=6))
    text(d, 24, y + h - 18, head, 12.5, color, True)
    for index, row in enumerate(rows):
        text(d, 24, y + h - 35 - 15 * index, row, 11.5, INK)


def arrow(d, y1, y2):
    line(d, 220, y1, 220, y2 + 6, MUTED, 1.8)
    d.add(Polygon([215, y2 + 7, 225, y2 + 7, 220, y2], fillColor=MUTED, strokeColor=None))


def calculation():
    c = DATA["calculation"]
    raw, mid, final = c["cmip6_vs_1995_2014"], c["assessed_vs_1995_2014"], c["assessed_vs_1850_1900"]
    span = lambda v: f"{cz(v[0])} °C ({cz(v[1])} až {cz(v[2])})"
    d = canvas(600, "Jak vzniká odhad pro střední emise")
    teal, rust = HexColor("#096e73"), HexColor("#8f2d1a")
    box(d, 492, 68, "1. Zadání: scénář středních emisí (SSP2-4.5)",
        ["Předepsaný vývoj skleníkových plynů, aerosolů", "a využití půdy od roku 2015 do roku 2100"], teal)
    arrow(d, 492, 472)
    box(d, 388, 84, "2. Nástroj: klimatické modely CMIP6",
        ["Každý model spočítá teplotu vzduchu u povrchu.",
         "Průměr let 2081–2100 proti letům 1995–2014:", span(raw) + ", rozpětí 5–95 % modelů"], teal)
    arrow(d, 388, 368)
    box(d, 254, 114, "3. Zúžení měřením a citlivostí klimatu",
        ["Tři studie zúží modely podle naměřeného oteplování.",
         "Jednoduchý model energetické bilance spočítá totéž",
         "z citlivosti klimatu určené z více druhů důkazů.",
         "Obě větve mají poloviční váhu: " + span(mid)], rust)
    arrow(d, 254, 234)
    box(d, 150, 84, "4. Převod na výchozí období 1850–1900",
        ["Přičte se naměřené oteplení mezi obdobími",
         "1850–1900 a 1995–2014: 0,85 °C. Do rozpětí vstoupí",
         "i nejistota tohoto měření a přirozené kolísání."], rust)
    arrow(d, 150, 130)
    box(d, 62, 68, "5. Výsledek pro roky 2081–2100",
        [span(final) + " oproti letům 1850–1900,", "v závorce velmi pravděpodobné rozpětí"], teal)
    d.add(Rect(14, 30, 14, 10, fillColor=WHITE, strokeColor=teal, strokeWidth=1.6))
    text(d, 34, 31, "výpočet modelů", 11, MUTED)
    d.add(Rect(150, 30, 14, 10, fillColor=WHITE, strokeColor=rust, strokeWidth=1.6))
    text(d, 170, 31, "krok, do kterého vstupuje měření", 11, MUTED)
    text(d, 14, 10, "Čísla podle IPCC 2021, kapitola 4, tabulky 4.2 a 4.5", 11, MUTED)
    save(d, "vypocet.svg", "Cesta od emisního scénáře k odhadu oteplení na konci století",
         "Schéma pěti kroků pro scénář středních emisí podle kapitoly 4 zprávy IPCC z roku 2021.")


def time_course():
    series = defaultdict(list)
    with (ROOT / "prubeh-ipcc.csv").open(encoding="utf-8") as file:
        for row in csv.DictReader(file):
            series[row["scenario"]].append(
                (int(row["year"]), float(row["p05_degC"]), float(row["mean_degC"]), float(row["p95_degC"])))
    d = canvas(380, "Průběh oteplení v pěti scénářích")
    x = lambda year: 44 + 3.25 * (year - 2015)
    y = lambda value: 70 + 42 * value
    text(d, 14, 338, "Oteplení oproti průměru let 1850–1900 (°C), výpočet", 11, MUTED)
    for tick in range(0, 7):
        line(d, 44, y(tick), 322, y(tick))
        text(d, 36, y(tick) - 4, str(tick), 11, MUTED, anchor="end")
    for year in range(2020, 2101, 20):
        text(d, x(year), 52, str(year), 11, MUTED, anchor="middle")
        line(d, x(year), 66, x(year), 70, MUTED)
    for key in ("SSP1-2.6", "SSP5-8.5"):
        rows = series[key]
        points = [c for year, low, _, _ in rows for c in (x(year), y(low))]
        points += [c for year, _, _, high in reversed(rows) for c in (x(year), y(high))]
        shade = HexColor(HEX[key])
        shade.alpha = 0.16
        d.add(Polygon(points, fillColor=shade, strokeColor=None))
    labels = {}
    for key in ORDER:
        rows = series[key]
        d.add(PolyLine([c for year, _, mean, _ in rows for c in (x(year), y(mean))],
                       strokeColor=COLOR[key], strokeWidth=2.2))
        labels[key] = rows[-1][2]
    for key, value in labels.items():
        nudge = -6 if key == "SSP1-1.9" else 4 if key == "SSP1-2.6" else 0
        text(d, 324, y(value) - 4 + nudge, f"{cz(value)} {NAMES[key].split(' emise')[0]}", 10.5, COLOR[key], True)
    d.add(Rect(14, 22, 16, 10, fillColor=HexColor("#e6d5d1"), strokeColor=None))
    text(d, 34, 23, "pás: rozpětí 5–95 % u nízkých a velmi vysokých emisí", 11, MUTED)
    text(d, 14, 6, "čísla vpravo: hodnota pro poslední bod, rok 2099", 11, MUTED)
    save(d, "prubeh.svg", "Průběh globálního oteplení od roku 2015 do konce století v pěti scénářích",
         "Střední odhad pro pět scénářů a rozpětí 5–95 % pro nízké a velmi vysoké emise podle dat k obrázku SPM.8a zprávy IPCC.")


def models_and_assessment():
    world = atlas("world", "2081-2100")
    late = DATA["assessed"]["periods"]["2081-2100"]
    keys = [key for key in ORDER if key in world]
    d = canvas(380, "Jednotlivé modely a hodnocení IPCC")
    x = lambda value: 118 + 41 * value
    text(d, 14, 338, "Oteplení v letech 2081–2100 oproti 1850–1900 (°C)", 11, MUTED)
    degree_axis(d, x, 70, 324, 7)
    for index, key in enumerate(keys):
        y = 296 - 60 * index
        color = COLOR[key]
        text(d, 14, y - 6, NAMES[key].split(" emise")[0], 12, color, True)
        text(d, 14, y - 20, f"{len(world[key])} modelů", 10, MUTED)
        for value in world[key].values():
            mark = HexColor(HEX[key])
            mark.alpha = 0.55
            d.add(Circle(x(value), y, 3.2, fillColor=mark, strokeColor=None))
        best, low, high = late[key]
        whisker(d, x(low), x(high), y - 22, color)
        diamond(d, x(best), y - 22, color)
        text(d, x(high) + 7, y - 26, f"{cz(low)} až {cz(high)}", 10, color)
    d.add(Circle(22, 44, 3.2, fillColor=MUTED, strokeColor=None))
    text(d, 34, 40, "jeden běh jednoho modelu CMIP6, náš výpočet", 11, MUTED)
    diamond(d, 22, 26, INK)
    text(d, 34, 22, "hodnocení IPCC: nejlepší odhad a velmi pravděpodobné", 11, MUTED)
    text(d, 34, 8, "rozpětí po zúžení měřením", 11, MUTED)
    save(d, "modely.svg", "Oteplení na konci století v jednotlivých modelech CMIP6 a v hodnocení IPCC",
         "Vlastní výpočet z dat Atlasu IPCC pro čtyři scénáře a hodnocené rozpětí z tabulky SPM.1.")


def trend_scatter():
    annual = defaultdict(dict)
    with (ROOT / "modely-ssp245.csv").open(encoding="utf-8") as file:
        for row in csv.DictReader(file):
            annual[row["model"]][int(row["year"])] = float(row["annual_anomaly_degC"])
    late = atlas("world", "2081-2100")["SSP2-4.5"]
    years = list(range(1981, 2018))
    mean_year = sum(years) / len(years)

    def slope(values):
        mean_value = sum(values) / len(values)
        top = sum((a - mean_year) * (b - mean_value) for a, b in zip(years, values))
        return 10 * top / sum((a - mean_year) ** 2 for a in years)

    points = [(slope([annual[model][year] for year in years]), late[model], model) for model in late]
    obs, sigma = DATA["trend"]["observed_degC_per_decade"], DATA["trend"]["internal_variability_1sigma"]
    d = canvas(380, "Tempo oteplování a oteplení na konci století")
    x = lambda value: 52 + 900 * (value - 0.10)
    y = lambda value: 78 + 80 * (value - 1.5)
    text(d, 14, 338, "Oteplení v letech 2081–2100 při středních emisích (°C)", 11, MUTED)
    d.add(Rect(x(obs - 2 * sigma), y(1.5), x(obs + 2 * sigma) - x(obs - 2 * sigma), y(4.5) - y(1.5),
               fillColor=HexColor("#e7efe9"), strokeColor=None))
    for tick in (2, 3, 4):
        line(d, 52, y(tick), 422, y(tick))
        text(d, 44, y(tick) - 4, str(tick), 11, MUTED, anchor="end")
    for tick in (0.1, 0.2, 0.3, 0.4, 0.5):
        text(d, x(tick), 60, cz(tick), 11, MUTED, anchor="middle")
        line(d, x(tick), 74, x(tick), 78, MUTED)
    line(d, 52, 78, 422, 78, MUTED)
    line(d, x(obs), y(1.5), x(obs), y(4.5), INK, 1.6, [4, 3])
    text(d, x(obs) + 5, y(4.5) - 12, "měření 0,19", 11, INK, True)
    for trend, warming, model in points:
        mark = HexColor(HEX["SSP2-4.5"])
        mark.alpha = 0.75
        d.add(Circle(x(trend), y(warming), 4, fillColor=mark, strokeColor=None))
        if model in ("MIROC6", "CanESM5", "UKESM1-0-LL"):
            text(d, x(trend) + 7, y(warming) - 4, model, 10, MUTED)
    text(d, 237, 42, "Tempo oteplování v letech 1981–2017 (°C za desetiletí)", 11, MUTED, anchor="middle")
    d.add(Circle(20, 22, 4, fillColor=COLOR["SSP2-4.5"], strokeColor=None))
    text(d, 30, 18, "jeden běh modelu, náš výpočet", 11, MUTED)
    d.add(Rect(214, 16, 14, 10, fillColor=HexColor("#e7efe9"), strokeColor=GRID))
    text(d, 233, 18, "měření ± dvě směrodatné odchylky", 11, MUTED)
    save(d, "trend.svg", "Tempo oteplování v letech 1981–2017 a oteplení na konci století ve 32 modelech",
         "Vlastní výpočet z dat Atlasu IPCC a naměřené tempo podle Tokarské a kol. 2020.")
    return points


def studies():
    rows = DATA["studies"]["rows"]
    late = DATA["assessed"]["periods"]["2081-2100"]
    d = canvas(440, "Odhady pro konec století podle studií")
    x = lambda value: 190 + 34 * value
    text(d, 14, 398, "Oteplení v letech 2081–2100 oproti 1850–1900 (°C)", 11, MUTED)
    degree_axis(d, x, 62, 384, 7)
    top = 364
    for key in ("SSP1-2.6", "SSP5-8.5"):
        color = COLOR[key]
        text(d, 14, top - 4, NAMES[key], 12, color, True)
        top -= 24
        for row in rows:
            if key not in row["published"]:
                continue
            best, low, high = row["published"][key]
            constrained = row["id"] in ("liang", "tokarska")
            text(d, 14, top - 4, row["label"], 10.5, INK if constrained else MUTED)
            if constrained:
                whisker(d, x(low + OFFSET), x(high + OFFSET), top, color)
            else:
                whisker(d, x(low + OFFSET), x(high + OFFSET), top, color, 1.3, 3)
            if best is not None:
                (diamond if constrained else ring)(d, x(best + OFFSET), top, color)
            top -= 24
        best, low, high = late[key]
        text(d, 14, top - 4, "hodnocení IPCC", 10.5, INK, True)
        whisker(d, x(low), x(high), top, color, 3.4)
        diamond(d, x(best), top, color, 6.5)
        text(d, x(high) + 7, top - 4, cz(best), 11, color, True)
        top -= 38
    ring(d, 22, 36, INK)
    text(d, 34, 32, "modely bez zúžení, tenká úsečka: rozpětí 5–95 %", 11, MUTED)
    diamond(d, 22, 18, INK)
    text(d, 34, 14, "po zúžení měřením, silná úsečka: rozpětí 5–95 %", 11, MUTED)
    save(d, "studie.svg", "Oteplení na konci století podle jednotlivých studií a hodnocení IPCC",
         "Rozpětí 5–95 % pro nízké a velmi vysoké emise podle Tebaldi a kol. 2021, Lianga a kol. 2020, Tokarské a kol. 2020 a tabulky SPM.1.")


def central_europe():
    world, region = atlas("world", "2081-2100"), atlas("WCE", "2081-2100")
    keys = [key for key in ORDER if key in world]
    d = canvas(380, "Svět a západní a střední Evropa")
    x = lambda value: 118 + 31 * value
    text(d, 14, 338, "Oteplení v letech 2081–2100 oproti 1850–1900 (°C), modely", 11, MUTED)
    degree_axis(d, x, 70, 324, 10, step=2)
    summary = {}
    for index, key in enumerate(keys):
        y = 296 - 60 * index
        color = COLOR[key]
        text(d, 14, y - 6, NAMES[key].split(" emise")[0], 12, color, True)
        text(d, 14, y - 20, f"{len(world[key])} modelů", 10, MUTED)
        for table, dy, mark in ((region, 0, diamond), (world, -22, ring)):
            values = sorted(table[key].values())
            mid = median(values)
            whisker(d, x(values[0]), x(values[-1]), y + dy, color, 2.4 if dy == 0 else 1.3, 5 if dy == 0 else 3)
            mark(d, x(mid), y + dy, color)
            text(d, x(values[-1]) + 7, y + dy - 4, cz(mid), 11 if dy == 0 else 10, color, dy == 0)
            summary[(key, "WCE" if dy == 0 else "world")] = (mid, values[0], values[-1])
    diamond(d, 22, 44, INK)
    text(d, 34, 40, "západní a střední Evropa: medián modelů", 11, MUTED)
    ring(d, 22, 26, INK)
    text(d, 34, 22, "celý svět v týchž modelech: medián modelů", 11, MUTED)
    text(d, 34, 8, "úsečky: nejnižší a nejvyšší model, bez zúžení měřením", 11, MUTED)
    save(d, "evropa.svg", "Oteplení západní a střední Evropy a celého světa v modelech CMIP6",
         "Vlastní výpočet z dat Atlasu IPCC pro čtyři scénáře, medián a krajní modely.")
    return summary


def new_pathways():
    data = json.loads((ROOT / "scenare-cmip7.json").read_text(encoding="utf-8"))
    names = {"VL": "velmi nízké", "LN": "nízké se zápornými", "L": "nízké", "ML": "střední s poklesem",
             "M": "střední", "H": "vysoké", "HL": "vysoké s obratem"}
    shades = {"VL": "#2f6fa8", "LN": "#5b7f95", "L": "#096e73", "ML": "#7a7a2e",
              "M": "#a56a12", "H": "#8f2d1a", "HL": "#b0527a"}
    nudges = {"VL": -9, "LN": 0, "L": 9, "ML": 0, "M": 5, "H": 0, "HL": -6}
    years = data["years"]
    d = canvas(380, "Sedm nových emisních drah v modelu FaIR")
    x = lambda year: 44 + 3.55 * (year - 2025)
    y = lambda value: 70 + 50 * value
    text(d, 14, 338, "Oteplení oproti průměru let 1850–1900 (°C), výpočet", 11, MUTED)
    for tick in range(0, 6):
        line(d, 44, y(tick), 312, y(tick))
        text(d, 36, y(tick) - 4, str(tick), 11, MUTED, anchor="end")
    for year in range(2040, 2101, 20):
        text(d, x(year), 52, str(year), 11, MUTED, anchor="middle")
        line(d, x(year), 66, x(year), 70, MUTED)
    by_id = {row["id"]: row for row in data["scenarios"]}
    for key in ("VL", "H"):
        row = by_id[key]
        points = [c for year, low in zip(years, row["p05"]) for c in (x(year), y(low))]
        points += [c for year, high in reversed(list(zip(years, row["p95"]))) for c in (x(year), y(high))]
        shade = HexColor(shades[key])
        shade.alpha = 0.14
        d.add(Polygon(points, fillColor=shade, strokeColor=None))
    for key, row in by_id.items():
        color = HexColor(shades[key])
        dash = [5, 3] if key in ("HL", "LN", "ML") else None
        d.add(PolyLine([c for year, value in zip(years, row["median"]) for c in (x(year), y(value))],
                       strokeColor=color, strokeWidth=2.1, strokeDashArray=dash))
        end = row["median"][-1]
        text(d, 316, y(end) - 4 + nudges[key], f"{cz(end)} {names[key]}", 10, color, True)
    d.add(Rect(14, 22, 16, 10, fillColor=HexColor("#e6d5d1"), strokeColor=None))
    text(d, 34, 23, "pás: rozpětí 5–95 % u velmi nízké a vysoké dráhy", 11, MUTED)
    text(d, 14, 6, "čárkovaně: dráhy s pozdějším poklesem emisí, čísla: rok 2100", 11, MUTED)
    save(d, "cmip7.svg", "Oteplení na sedmi emisních drahách připravených pro CMIP7 v modelu FaIR",
         "Medián 841 nastavení modelu FaIR pro sedm drah a rozpětí 5–95 % pro velmi nízkou a vysokou dráhu.")


if __name__ == "__main__":
    main_result()
    calculation()
    time_course()
    models_and_assessment()
    trend_scatter()
    studies()
    central_europe()
    new_pathways()
