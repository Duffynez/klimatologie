"""Vykreslí schéma, grafy a mapu článku o oteplení Evropy do konce století.

Vstupy leží vedle skriptu: odhad.json (výsledky vypocet.py), mereni.csv, mapa.csv a hranice.json.
Vyžaduje ReportLab. Spuštění: python3 graf.py
"""

import csv
import json
from pathlib import Path

from reportlab.graphics import renderSVG
from reportlab.graphics.shapes import Circle, Drawing, Line, Polygon, PolyLine, Rect, String
from reportlab.lib.colors import HexColor

ROOT = Path(__file__).resolve().parent
DATA = json.loads((ROOT / "odhad.json").read_text(encoding="utf-8"))
WHITE = HexColor("#ffffff")
INK, MUTED, GRID = [HexColor(v) for v in ("#16383b", "#455c62", "#dce5e2")]
TEAL, RUST = HexColor("#096e73"), HexColor("#8f2d1a")
HEX = {"SSP1-2.6": "#096e73", "SSP2-4.5": "#a56a12", "SSP3-7.0": "#c2571a", "SSP5-8.5": "#8f2d1a"}
COLOR = {key: HexColor(value) for key, value in HEX.items()}
NAMES = {"SSP1-2.6": "nízké", "SSP2-4.5": "střední", "SSP3-7.0": "vysoké", "SSP5-8.5": "velmi vysoké"}
WIDTH = 440
LATE, MIDDLE = "2081-2100", "2041-2060"
# Oteplení místa na 1 °C globálního oteplení: horní meze tříd a jejich barvy od nejsvětlejší.
CLASSES = [(1.0, "#f6e8c8"), (1.2, "#f0c98d"), (1.4, "#e39f59"), (1.6, "#cb7034"), (1.8, "#a14420"), (99, "#6b2414")]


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


def square(d, x, y, color, r=3.6):
    d.add(Rect(x - r, y - r, 2 * r, 2 * r, fillColor=WHITE, strokeColor=color, strokeWidth=1.8))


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
    for node in svg.doc.getElementsByTagName("rect"):
        node.setAttribute("shape-rendering", "crispEdges")  # mezi buňkami mapy jinak prosvítají spáry
    svg.save(str(ROOT / name))


def degree_axis(d, x, bottom, top, last, step=1):
    for tick in range(0, last + 1, step):
        line(d, x(tick), bottom, x(tick), top)
        text(d, x(tick), bottom - 15, str(tick), 11, MUTED, anchor="middle")


def warming(area, season, scenario, period=LATE):
    return DATA["warming"][f"{area} {season} {scenario} {period}"]


def seen(area, season="rok", period="2015-2024"):
    return DATA["measured"][f"{area} {season}"][period]


def box(d, y, h, head, rows, color):
    d.add(Rect(14, y, 412, h, fillColor=WHITE, strokeColor=color, strokeWidth=1.6, rx=6, ry=6))
    text(d, 24, y + h - 18, head, 12.5, color, True)
    for index, row in enumerate(rows):
        text(d, 24, y + h - 35 - 15 * index, row, 11.5, INK)


def calculation():
    ratio = DATA["ratio"][f"evropa rok SSP2-4.5 {LATE}"]
    low, best, high = DATA["global_since_1995_2014"][LATE]["SSP2-4.5"]
    final = warming("evropa", "rok", "SSP2-4.5")
    offset = seen("evropa", period="1995-2014")
    d = canvas(494, "Jak vzniká odhad pro střední emise")
    box(d, 386, 68, "1. O kolik se ještě oteplí svět",
        ["Hodnocení IPCC pro roky 2081–2100 proti letům 1995–2014:",
         f"{cz(best)} °C ({cz(low)} až {cz(high)}), zúžené naměřeným oteplováním"], TEAL)
    text(d, 220, 366, "×", 20, MUTED, True, "middle")
    box(d, 290, 68, "2. Kolikrát víc se oteplí Evropa",
        [f"Poměr Evropa ku světu v {ratio[3]} modelech CMIP6:",
         f"{cz(ratio[0], 2)} ({cz(ratio[1], 2)} až {cz(ratio[2], 2)})"], TEAL)
    text(d, 220, 270, "+", 20, MUTED, True, "middle")
    box(d, 194, 68, "3. O kolik se Evropa oteplila předtím",
        ["Měření Berkeley Earth, průměr let 1995–2014",
         f"proti letům 1850–1900: {cz(offset, 2)} °C"], RUST)
    text(d, 220, 174, "=", 20, MUTED, True, "middle")
    box(d, 98, 68, "4. Oteplení Evropy v letech 2081–2100",
        [f"{cz(final[0])} °C ({cz(final[1])} až {cz(final[2])}) oproti letům 1850–1900,",
         "v závorce rozpětí 5–95 %"], TEAL)
    text(d, 14, 72, f"Zkouška: {cz(best)} × {cz(ratio[0], 2)} + {cz(offset, 2)} = {cz(best * ratio[0] + offset)} °C", 12, INK, True)
    d.add(Rect(14, 42, 14, 10, fillColor=WHITE, strokeColor=TEAL, strokeWidth=1.6))
    text(d, 34, 43, "výpočet modelů", 11, MUTED)
    d.add(Rect(150, 42, 14, 10, fillColor=WHITE, strokeColor=RUST, strokeWidth=1.6))
    text(d, 170, 43, "měření", 11, MUTED)
    text(d, 14, 22, "V závorkách je rozpětí mezi 5. a 95. percentilem. Rozpětí výsledku", 11, MUTED)
    text(d, 14, 8, "vzniká náhodným výběrem ze všech tří vstupů.", 11, MUTED)
    save(d, "vypocet.svg", "Z čeho se skládá odhad oteplení Evropy na konci století",
         "Schéma výpočtu pro střední emise: další globální oteplení krát poměr Evropy ku světu plus naměřené oteplení.")


def scenario_rows(d, y, key):
    text(d, 14, y - 2, NAMES[key], 12, COLOR[key], True)
    text(d, 14, y - 16, key, 10, MUTED)


def main_result():
    d = canvas(384, "Oteplení Evropy podle emisí")
    x = lambda value: 112 + 38 * value
    text(d, 14, 342, "Oteplení pevniny oproti průměru let 1850–1900 (°C)", 11, MUTED)
    degree_axis(d, x, 88, 328, 8)
    line(d, x(seen("evropa")), 88, x(seen("evropa")), 328, INK, 1.6, [4, 3])
    for index, key in enumerate(HEX):
        y = 300 - 59 * index
        scenario_rows(d, y, key)
        best, low, high = warming("evropa", "rok", key)
        whisker(d, x(low), x(high), y, COLOR[key])
        diamond(d, x(best), y, COLOR[key])
        text(d, x(high) + 7, y - 4, cz(best), 11.5, COLOR[key], True)
        best, low, high = warming("evropa", "rok", key, MIDDLE)
        whisker(d, x(low), x(high), y - 20, COLOR[key], 1.3, 3)
        ring(d, x(best), y - 20, COLOR[key], 3.4)
        text(d, x(high) + 6, y - 24, cz(best), 10, COLOR[key])
    diamond(d, 22, 52, INK)
    text(d, 34, 48, "průměr let 2081–2100, úsečka: rozpětí 5–95 %", 11, MUTED)
    ring(d, 22, 34, INK, 3.4)
    text(d, 34, 30, "průměr let 2041–2060 se stejným rozpětím", 11, MUTED)
    line(d, 14, 16, 30, 16, INK, 1.6, [4, 3])
    text(d, 34, 12, f"naměřeno v letech 2015–2024: {cz(seen('evropa'))} °C", 11, MUTED)
    save(d, "odhad.svg", "Oteplení evropské pevniny v letech 2041–2060 a 2081–2100 podle čtyř emisních scénářů",
         "Medián a rozpětí 5–95 % podle vlastního výpočtu a naměřené oteplení podle Berkeley Earth.")


def time_course():
    with (ROOT / "mereni.csv").open(encoding="utf-8") as file:
        observed = {int(row["year"]): float(row["anomaly_vs_1850_1900_degC"]) for row in csv.DictReader(file)
                    if row["area"] == "evropa" and row["season"] == "rok"}
    d = canvas(400, "Naměřený a vypočtený průběh")
    x = lambda year: 40 + 2.0 * (year - 1950)
    y = lambda value: 102 + 29 * value
    text(d, 14, 358, "Oteplení evropské pevniny oproti letům 1850–1900 (°C)", 11, MUTED)
    for tick in range(0, 9):
        line(d, 40, y(tick), x(2100), y(tick))
        text(d, 32, y(tick) - 4, str(tick), 11, MUTED, anchor="end")
    for year in range(1960, 2101, 20):
        text(d, x(year), 66, str(year), 11, MUTED, anchor="middle")
        line(d, x(year), 80, x(year), 85, MUTED)
    for key in ("SSP5-8.5", "SSP1-2.6"):
        rows = DATA["course"][key]
        points = [c for year, _, low, _ in rows for c in (x(year), y(low))]
        points += [c for year, _, _, high in reversed(rows) for c in (x(year), y(high))]
        shade = HexColor(HEX[key])
        shade.alpha = 0.15
        d.add(Polygon(points, fillColor=shade, strokeColor=None))
    for key in HEX:
        rows = DATA["course"][key]
        d.add(PolyLine([c for year, best, _, _ in rows for c in (x(year), y(best))],
                       strokeColor=COLOR[key], strokeWidth=2.2, strokeDashArray=[6, 4]))
        text(d, x(2099), y(rows[-1][1]) - 4, NAMES[key], 10.5, COLOR[key], True)
    d.add(PolyLine([c for year in range(1950, 2025) for c in (x(year), y(observed[year]))],
                   strokeColor=HexColor("#9fb0b0"), strokeWidth=1.1))
    smooth = {year: sum(observed[year + step] for step in range(-9, 1)) / 10 for year in range(1950, 2025)}
    d.add(PolyLine([c for year in smooth for c in (x(year), y(smooth[year]))], strokeColor=INK, strokeWidth=2.6))
    line(d, 14, 48, 32, 48, INK, 2.6)
    text(d, 38, 44, "měření, průměr daného roku a devíti předchozích", 11, MUTED)
    line(d, 14, 33, 32, 33, HexColor("#9fb0b0"), 1.1)
    text(d, 38, 29, "měření, jednotlivé roky do 2024", 11, MUTED)
    line(d, 14, 18, 34, 18, MUTED, 2.2, [5, 5])
    text(d, 38, 14, "výpočet od roku 2016, pás: 5–95 % u nízkých a velmi vysokých", 11, MUTED)
    save(d, "prubeh.svg", "Naměřené oteplení evropské pevniny od roku 1950 a výpočet do konce století",
         "Roční hodnoty Berkeley Earth, jejich desetileté průměry a medián výpočtu pro čtyři emisní scénáře.")


def warming_map():
    with (ROOT / "mapa.csv").open(encoding="utf-8") as file:
        cells = [{key: float(value) for key, value in row.items()} for row in csv.DictReader(file)]
    borders = json.loads((ROOT / "hranice.json").read_text(encoding="utf-8"))["lines"]
    d = canvas(478, "Kde se Evropa oteplí víc než svět")
    text(d, 14, 436, "Oteplení na 1 °C globálního oteplení, medián 31 modelů", 11, MUTED)
    for column, row, head, name in ((0, 0, "Celý rok", "rok"), (1, 0, "Zima", "zima"), (0, 1, "Léto", "leto")):
        left, bottom = 14 + 212 * column, 226 - 212 * row
        x = lambda lon: left + (lon + 25) * 200 / 65
        y = lambda lat: bottom + (lat - 34) * 186 / 38
        d.add(Rect(left, bottom, 200, 186, fillColor=HexColor("#eef4f5"), strokeColor=None))
        run = None
        for cell in cells:
            color = next(shade for limit, shade in CLASSES if cell[f"{name}_median"] < limit)
            if run and run[0] == cell["lat"] and run[2] == cell["lon"] - 1 and run[3] == color:
                run[2] = cell["lon"]
            else:
                if run:
                    strip(d, x, y, run)
                run = [cell["lat"], cell["lon"], cell["lon"], color]
        strip(d, x, y, run)
        for border in borders:
            czech = border["country"] == "CZE"
            d.add(PolyLine([c for lon, lat in border["line"] for c in (round(x(lon), 1), round(y(lat), 1))],
                           strokeColor=INK if czech else HexColor("#6f8388"), strokeWidth=1.8 if czech else 0.45))
        d.add(Rect(left, bottom + 168, 62, 19, fillColor=WHITE, strokeColor=None))
        text(d, left + 5, bottom + 173, head, 12, INK, True)
    text(d, 230, 184, "O kolik °C se místo oteplí,", 11.5, INK)
    text(d, 230, 169, "když se svět oteplí o 1 °C", 11.5, INK)
    lower = None
    for index, (limit, shade) in enumerate(CLASSES):
        y = 142 - 20 * index
        d.add(Rect(230, y, 26, 14, fillColor=HexColor(shade), strokeColor=MUTED, strokeWidth=0.5))
        label = f"méně než {cz(limit)}" if lower is None else f"{cz(lower)} a více" if limit > 9 else f"{cz(lower)} až {cz(limit)}"
        text(d, 264, y + 3, label, 11.5, INK)
        lower = limit
    line(d, 230, 26, 256, 26, INK, 1.8)
    text(d, 264, 22, "hranice Česka", 11.5, INK)
    save(d, "mapa.svg", "Mapa oteplení Evropy na jeden stupeň globálního oteplení",
         "Medián 31 modelů CMIP6 při středních emisích pro celý rok, zimu a léto. Vlastní výpočet, obrysy států Natural Earth.")


def strip(d, x, y, run):
    lat, first, last, color = run
    d.add(Rect(round(x(first - 0.5), 2), round(y(lat - 0.5), 2), round(x(last + 0.5) - x(first - 0.5) + 0.2, 2),
               round(y(1) - y(0) + 0.2, 2), fillColor=HexColor(color), strokeColor=None))


def seasons(d, x, y, area, scenario, color):
    best, low, high = warming(area, "zima", scenario)
    whisker(d, x(low), x(high), y, HexColor("#2f6fa8"), 1.6, 4)
    ring(d, x(best), y, HexColor("#2f6fa8"))
    text(d, x(high) + 7, y - 4, cz(best), 11, HexColor("#2f6fa8"), True)
    best, low, high = warming(area, "léto", scenario)
    whisker(d, x(low), x(high), y - 18, color, 1.6, 4)
    square(d, x(best), y - 18, color)
    text(d, x(high) + 7, y - 22, cz(best), 11, color, True)


def regions():
    d = canvas(390, "Zima a léto v částech Evropy")
    x = lambda value: 128 + 35 * value
    text(d, 14, 348, "Oteplení v letech 2081–2100, střední emise (°C)", 11, MUTED)
    degree_axis(d, x, 70, 334, 8)
    for index, (area, head, sub) in enumerate((("NEU", "severní", "Skandinávie, Britské ostrovy"),
                                              ("EEU", "východní", ""), ("WCE", "západní a střední", ""), ("MED", "Středomoří", ""))):
        y = 306 - 65 * index
        text(d, 14, y - 13, head, 12, INK, True)
        seasons(d, x, y, area, "SSP2-4.5", RUST)
        for season, dy in (("zima", 0), ("léto", -18)):
            line(d, x(seen(area, season)), y + dy - 7, x(seen(area, season)), y + dy + 7, INK, 2.2)
    ring(d, 22, 42, HexColor("#2f6fa8"))
    text(d, 34, 38, "zima", 11, MUTED)
    square(d, 82, 42, RUST)
    text(d, 94, 38, "léto, úsečky: rozpětí 5–95 % výpočtu", 11, MUTED)
    line(d, 22, 14, 22, 28, INK, 2.2)
    text(d, 34, 17, "naměřeno v téže části roku v letech 2015–2024", 11, MUTED)
    save(d, "oblasti.svg", "Zimní a letní oteplení čtyř částí Evropy při středních emisích",
         "Medián a rozpětí 5–95 % pro roky 2081–2100 podle vlastního výpočtu a naměřené oteplení podle Berkeley Earth.")


def czechia():
    d = canvas(384, "Oteplení Česka podle emisí")
    x = lambda value: 112 + 32 * value
    text(d, 14, 342, "Oteplení v letech 2081–2100 oproti letům 1850–1900 (°C)", 11, MUTED)
    degree_axis(d, x, 88, 328, 9)
    line(d, x(seen("cesko")), 88, x(seen("cesko")), 328, INK, 1.6, [4, 3])
    for index, key in enumerate(HEX):
        y = 308 - 59 * index
        scenario_rows(d, y - 6, key)
        for season, dy, mark, width in (("rok", 0, diamond, 2.4), ("zima", -17, ring, 1.3), ("léto", -34, square, 1.3)):
            best, low, high = warming("cesko", season, key)
            whisker(d, x(low), x(high), y + dy, COLOR[key], width, 5 if season == "rok" else 3)
            mark(d, x(best), y + dy, COLOR[key])
            text(d, x(high) + 6, y + dy - 4, cz(best), 11 if season == "rok" else 10, COLOR[key], season == "rok")
    diamond(d, 22, 52, INK)
    text(d, 34, 48, "celý rok", 11, MUTED)
    ring(d, 102, 52, INK)
    text(d, 114, 48, "zima", 11, MUTED)
    square(d, 162, 52, INK)
    text(d, 174, 48, "léto", 11, MUTED)
    text(d, 14, 30, "úsečky: rozpětí 5–95 % výpočtu", 11, MUTED)
    line(d, 14, 16, 30, 16, INK, 1.6, [4, 3])
    text(d, 34, 12, f"naměřeno v letech 2015–2024 v ročním průměru: {cz(seen('cesko'))} °C", 11, MUTED)
    save(d, "cesko.svg", "Oteplení Česka v letech 2081–2100 podle čtyř emisních scénářů",
         "Medián a rozpětí 5–95 % pro celý rok, zimu a léto podle vlastního výpočtu.")


def comparison():
    ensembles = lambda name, season: DATA["ensembles"][f"{name} {season} {'velmi vysoké' if 'C' in name and name != 'CMIP6' else 'střední'}"]
    groups = [("Celý svět, celý rok", seen("svet", period="trend_1980_2024"), [("CMIP6", DATA["trend"]["CMIP6 svet rok"])]),
              ("Evropa, celý rok", seen("evropa", period="trend_1980_2024"), [("CMIP6", DATA["trend"]["CMIP6 evropa rok"])])]
    for season, head in (("zima", "Západní a střední Evropa, zima"), ("léto", "Západní a střední Evropa, léto")):
        groups.append((head, seen("WCE", season, "trend_1980_2024"),
                       [(name, ensembles(name, season)["trend_1980_2024"]) for name in ("CMIP6", "CMIP5", "EURO-CORDEX")]))
    d = canvas(400, "Tempo oteplování v letech 1980–2024")
    x = lambda value: 178 + 258 * value
    text(d, 14, 358, "Oteplení za deset let (°C)", 11, MUTED)
    for tick in (-0.2, 0, 0.2, 0.4, 0.6, 0.8):
        line(d, x(tick), 74, x(tick), 344)
        text(d, x(tick), 58, cz(tick), 11, MUTED, anchor="middle")
    y = 336
    for head, value, rows in groups:
        d.add(Rect(12, y - 6, 206, 15, fillColor=WHITE, strokeColor=None))
        text(d, 14, y - 3, head, 11.5, INK, True)
        top = y - 10
        for name, (best, low, high) in rows:
            y -= 20
            color = RUST if name == "EURO-CORDEX" else HexColor("#a56a12")
            text(d, 14, y - 4, name, 11, MUTED)
            whisker(d, x(low), x(high), y, color, 1.8, 4)
            ring(d, x(best), y, color)
        line(d, x(value), top, x(value), y - 9, INK, 3)
        text(d, x(value) + 5, top - 4 if len(rows) > 1 else y + 9, cz(value, 2), 10.5, INK, True)
        y -= 25
    line(d, 22, 24, 22, 40, INK, 3)
    text(d, 34, 28, "měření", 11, MUTED)
    ring(d, 100, 32, HexColor("#a56a12"))
    text(d, 112, 28, "medián modelů, úsečka: rozpětí 5–95 % modelů", 11, MUTED)
    text(d, 14, 8, "CMIP6 a CMIP5: globální modely, EURO-CORDEX: regionální", 11, MUTED)
    save(d, "mereni.svg", "Naměřené a vypočtené tempo oteplování v letech 1980–2024",
         "Lineární trendy Berkeley Earth, globálních modelů CMIP6 a CMIP5 a regionálních modelů EURO-CORDEX.")


def studies():
    d = canvas(400, "Táž oblast v různých souborech modelů")
    x = lambda value: 150 + 30 * value
    text(d, 14, 358, "Oteplení do let 2081–2100 proti letům 1995–2014 (°C)", 11, MUTED)
    degree_axis(d, x, 78, 344, 9)
    rows = (("CMIP6", "globální CMIP6"), ("CMIP5", "globální CMIP5"),
            ("řídicí CMIP5", "vybrané CMIP5"), ("EURO-CORDEX", "EURO-CORDEX"))
    y = 330
    for season, head in (("rok", "Celý rok"), ("léto", "Léto")):
        text(d, 14, y - 4, head, 12, INK, True)
        for name, label in rows:
            y -= 25
            entry = DATA["ensembles"][f"{name} {season} velmi vysoké"]
            best, low, high = entry["change"]
            color = RUST if name == "EURO-CORDEX" else HexColor("#a56a12")
            text(d, 14, y - 1, label, 11, INK)
            text(d, 14, y - 11, f"{entry['count']} výpočtů", 9.5, MUTED)
            whisker(d, x(low), x(high), y - 4, color, 2, 4)
            (diamond if name == "EURO-CORDEX" else ring)(d, x(best), y - 4, color)
            text(d, x(high) + 7, y - 8, cz(best), 11, color, True)
        y -= 32
    ring(d, 22, 44, HexColor("#a56a12"))
    text(d, 34, 40, "medián globálních modelů", 11, MUTED)
    diamond(d, 212, 44, RUST)
    text(d, 224, 40, "medián regionálních modelů", 11, MUTED)
    text(d, 14, 22, "úsečky: rozpětí 5–95 % výpočtů, velmi vysoké emise", 11, MUTED)
    text(d, 14, 8, "západní a střední Evropa, výpočty bez zúžení měřením", 11, MUTED)
    save(d, "studie.svg", "Oteplení západní a střední Evropy v globálních a regionálních modelech",
         "Medián a rozpětí 5–95 % při velmi vysokých emisích podle vlastního výpočtu z dat Atlasu IPCC.")


if __name__ == "__main__":
    calculation()
    main_result()
    time_course()
    warming_map()
    regions()
    czechia()
    comparison()
    studies()
