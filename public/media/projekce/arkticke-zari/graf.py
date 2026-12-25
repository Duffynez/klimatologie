"""Vykreslí grafy článku o prvním září téměř bez arktického mořského ledu ze souboru data.json.

Vyžaduje ReportLab. Spuštění: python3 graf.py
"""

import json
from pathlib import Path

from reportlab.graphics import renderSVG
from reportlab.graphics.shapes import Circle, Drawing, Line, Polygon, Rect, String
from reportlab.lib.colors import HexColor

ROOT = Path(__file__).resolve().parent
DATA = json.loads((ROOT / "data.json").read_text(encoding="utf-8"))
WHITE = HexColor("#ffffff")
INK, MUTED, GRID = [HexColor(v) for v in ("#16383b", "#455c62", "#dce5e2")]
SCENARIO = {
    "SSP1-2.6": HexColor("#096e73"), "SSP2-4.5": HexColor("#a56a12"),
    "SSP3-7.0": HexColor("#c2571a"), "SSP5-8.5": HexColor("#8f2d1a"),
    "RCP4.5": HexColor("#a56a12"), "RCP8.5": HexColor("#8f2d1a"),
}
WIDTH = 440


def minus(value):
    return str(value).replace(".", ",").replace("-", "−")


def thousands(value):
    return f"{value:,}".replace(",", "\u00a0")


def text(d, x, y, value, size=13, color=INK, bold=False, anchor="start"):
    d.add(String(x, y, value, fontName="Helvetica-Bold" if bold else "Helvetica",
                 fontSize=size, fillColor=color, textAnchor=anchor))


def line(d, x1, y1, x2, y2, color=GRID, width=1, dash=None):
    d.add(Line(x1, y1, x2, y2, strokeColor=color, strokeWidth=width, strokeDashArray=dash))


def diamond(d, x, y, color, r=5.5):
    d.add(Polygon([x, y + r, x + r, y, x, y - r, x - r, y], fillColor=color, strokeColor=None))


def ring(d, x, y, color, r=4.5):
    d.add(Circle(x, y, r, fillColor=WHITE, strokeColor=color, strokeWidth=2))


def span(d, x1, x2, y, color, solid=True):
    line(d, x1, y, x2, y, color, 6 if solid else 2.2, None if solid else [5, 3])
    if not solid:
        for tip in (x1, x2):
            line(d, tip, y - 5, tip, y + 5, color, 2)


def canvas(height, title):
    d = Drawing(WIDTH, height)
    d.add(Rect(0, 0, WIDTH, height, fillColor=WHITE, strokeColor=None))
    text(d, 14, height - 24, title, 16, bold=True)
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


def year_axis(d, x, bottom, top, first=2020, last=2100):
    for year in range(first, last + 1, 20):
        line(d, x(year), bottom, x(year), top)
        text(d, x(year), bottom - 16, str(year), 12, MUTED, anchor="middle")


def marker_row(d, x, y, color, constrained, raw, spread, raw_after=False):
    """Kosočtverec po zúžení měřením s úsečkou přirozeného kolísání a o řádek níž kolečko výpočtu bez zúžení."""
    if spread:
        line(d, x(spread[0]), y, x(spread[1]), y, color, 2.4)
        for tip in spread:
            line(d, x(tip), y - 5, x(tip), y + 5, color, 2)
        text(d, x(spread[0]) - 5, y - 4, str(spread[0]), 11, color, anchor="end")
        text(d, x(spread[1]) + 5, y - 4, str(spread[1]), 11, color)
    diamond(d, x(constrained), y, color)
    text(d, x(constrained), y + 10, str(constrained), 12, color, True, "middle")
    if raw_after:
        line(d, x(2090), y - 20, x(2100), y - 20, color, 2, [4, 3])
        d.add(Polygon([x(2100) + 8, y - 20, x(2100), y - 25, x(2100), y - 15], fillColor=color, strokeColor=None))
        text(d, x(2088), y - 24, "po roce 2100", 11, color, anchor="end")
    else:
        ring(d, x(raw), y - 20, color)
        text(d, x(raw) + 9, y - 24, str(raw), 11, color)


def marker_legend(d, y, color, spread_label):
    diamond(d, 22, y + 4, color)
    text(d, 34, y, "po zúžení měřením" + spread_label, 12, MUTED)
    ring(d, 22, y - 14, color)
    text(d, 34, y - 18, "bez zúžení měřením", 12, MUTED)


def first_september():
    study = DATA["firstSeptember"]
    d = canvas(330, "První září s plochou ledu pod 1 mil. km²")
    x = lambda year: 150 + 3.2 * (year - 2020)
    text(d, 14, 288, "Rok, do kterého nastane s pravděpodobností 66 %", 12, MUTED)
    band = study["kim2023"]["rows"][0]["constrained"]
    d.add(Rect(x(band[0]), 84, x(band[1]) - x(band[0]), 190, fillColor=HexColor("#e7efe9"), strokeColor=None))
    year_axis(d, x, 84, 274)
    for index, row in enumerate(study["bonan2021"]["rows"]):
        y = 244 - 58 * index
        color = SCENARIO[row["scenario"]]
        text(d, 14, y - 4, DATA["scenarios"][row["scenario"]], 12, color, True)
        marker_row(d, x, y, color, row["constrained"], row["raw"], row["range"], row["raw"] > 2100)
    marker_legend(d, 46, INK, ", úsečka: rozpětí ze studie")
    d.add(Rect(14, 4, 16, 12, fillColor=HexColor("#e7efe9"), strokeColor=GRID))
    text(d, 34, 6, "druhá studie: 30. až 50. léta ve všech scénářích", 12, MUTED)
    save(d, "prvni-zari.svg", "Rok prvního září s plochou arktického mořského ledu pod milion kilometrů čtverečních",
         "Výsledky studie Bonan a kol. 2021 podle emisních scénářů před zúžením měřením a po něm a pás desetiletí ze studie Kim a kol. 2023.")


def box(d, x, y, w, h, head, rows, color):
    d.add(Rect(x, y, w, h, fillColor=WHITE, strokeColor=color, strokeWidth=1.6, rx=6, ry=6))
    text(d, x + 10, y + h - 18, head, 13, color, True)
    for index, row in enumerate(rows):
        text(d, x + 10, y + h - 35 - 15 * index, row, 12, INK)


def arrow(d, x, y1, y2, color=MUTED):
    line(d, x, y1, x, y2 + 6, color, 1.8)
    d.add(Polygon([x - 5, y2 + 7, x + 5, y2 + 7, x, y2], fillColor=color, strokeColor=None))


def calculation():
    d = canvas(640, "Cesta od scénáře k roku pod prahem")
    teal, rust = HexColor("#096e73"), HexColor("#8f2d1a")
    box(d, 14, 532, 412, 68, "1. Zadání: emisní scénář",
        ["Jeden z možných průběhů emisí", "a využití půdy v 21. století"], teal)
    arrow(d, 220, 532, 512)
    box(d, 14, 428, 412, 84, "2. Nástroj: klimatický model",
        ["V každé buňce sítě vyjde podíl hladiny", "krytý ledem. Opakované výpočty se liší",
         "nepatrnou změnou počátečního stavu."], teal)
    arrow(d, 220, 428, 408)
    box(d, 14, 340, 412, 68, "3. Zářijová plocha ledu",
        ["Podíl ledu krát plocha buňky, sečteno přes severní polokouli,", "měsíční průměr za září každého roku"], teal)
    arrow(d, 220, 340, 320)
    box(d, 14, 236, 412, 84, "4. Zúžení měřením od roku 1979",
        ["Výběr modelů, které odpovídají družicím,", "oprava výchozí plochy a přepočet podle toho,",
         "jak rychle led ubýval ve skutečnosti"], rust)
    arrow(d, 220, 236, 216)
    d.add(Rect(14, 28, 412, 188, fillColor=WHITE, strokeColor=teal, strokeWidth=1.6, rx=6, ry=6))
    text(d, 24, 198, "5. Výsledek: první rok pod prahem v každém výpočtu", 13, teal, True)
    # Ilustrační průběh jednoho výpočtu. Hodnoty nejsou data, jen ukazují, jak se rok hledá.
    wiggle = [0.3, -0.4, 0.5, -0.2, -0.6, 0.4, 0.1, -0.5, 0.6, -0.3, 0.2, -0.7, 0.5, -0.1, -0.4, 0.3, -0.6, 0.2, -0.2, 0.1]
    values = [4.3 - 0.2 * i + wiggle[i] for i in range(len(wiggle))]
    px = lambda i: 70 + 15 * i
    py = lambda value: 62 + 26 * value
    line(d, 60, py(0), 400, py(0), MUTED, 1.2)
    line(d, 60, py(0), 60, py(4.8), MUTED, 1.2)
    line(d, 60, py(1), 400, py(1), rust, 1.4, [5, 3])
    text(d, 398, py(1) + 5, "práh 1 mil. km²", 11, rust, anchor="end")
    for i in range(len(values) - 1):
        line(d, px(i), py(values[i]), px(i + 1), py(values[i + 1]), teal, 2)
    first = next(i for i, value in enumerate(values) if value < 1)
    line(d, px(first), py(values[first]), px(first), py(0), teal, 1.2, [3, 3])
    d.add(Circle(px(first), py(values[first]), 4.5, fillColor=teal, strokeColor=None))
    text(d, px(first), py(0) - 14, "první rok pod prahem", 11, teal, True, "middle")
    text(d, 66, py(4.8) - 2, "zářijová plocha ledu", 11, MUTED)
    text(d, 400, py(0) - 14, "roky", 11, MUTED, anchor="end")
    text(d, 14, 8, "Křivka v kroku 5 je ilustrační, nejde o data. Krok 4 zapojuje měření.", 12, MUTED)
    save(d, "vypocet.svg", "Schéma výpočtu prvního září téměř bez mořského ledu",
         "Emisní scénář vstupuje do klimatického modelu, z jeho výstupu se počítá zářijová plocha ledu, ta se zužuje měřením a v každém výpočtu se hledá první rok pod prahem.")


def range_rows(d, rows, x, top, colors, fmt, open_label=None):
    for index, row in enumerate(rows):
        y = top - 46 * index
        color = colors[index]
        text(d, 14, y + 2, row["label"], 12, color, True)
        text(d, 14, y - 13, f"{row['reached']} {'ze' if str(row['runs']).startswith('1') else 'z'} {row['runs']} výpočtů", 12, MUTED)
        line(d, x(row["low"]), y, x(row["high"]), y, color, 3)
        line(d, x(row["low"]), y - 6, x(row["low"]), y + 6, color, 2)
        text(d, x(row["low"]), y + 10, fmt(row["low"]), 12, color, True, "middle")
        if row.get("openEnded"):
            d.add(Polygon([x(row["high"]) + 9, y, x(row["high"]), y - 6, x(row["high"]), y + 6], fillColor=color, strokeColor=None))
            text(d, x(row["high"]) + 6, y + 10, open_label, 12, color, True, "end")
        else:
            line(d, x(row["high"]), y - 6, x(row["high"]), y + 6, color, 2)
            text(d, x(row["high"]), y + 10, fmt(row["high"]), 12, color, True, "middle")


def threshold_conditions():
    study = DATA["thresholdConditions"]
    d = canvas(400, "Za jakých podmínek výpočty klesnou pod práh")
    colors = (HexColor("#096e73"), HexColor("#8f2d1a"))
    text(d, 14, 352, "Globální oteplení oproti předprůmyslové době (°C)", 13, bold=True)
    x = lambda value: 150 + 70 * value
    for tick in range(0, 5):
        line(d, x(tick), 238, x(tick), 338)
        text(d, x(tick), 222, str(tick), 12, MUTED, anchor="middle")
    range_rows(d, study["warming"], x, 306, colors, minus)
    text(d, 14, 186, "Další emise CO₂ po roce 2019 (miliardy tun)", 13, bold=True)
    x = lambda value: 172 + 0.047 * value
    low, high = study["combinedEstimate"]
    d.add(Rect(x(low), 66, x(high) - x(low), 106, fillColor=HexColor("#e7efe9"), strokeColor=None))
    for tick in range(0, 5001, 1000):
        line(d, x(tick), 66, x(tick), 172, MUTED if tick == 0 else GRID, 1.3 if tick == 0 else 1)
        text(d, x(tick), 50, thousands(tick), 12, MUTED, anchor="middle")
    range_rows(d, study["emissions"], x, 140, colors, lambda value: minus(thousands(value)), "více než 5 000")
    d.add(Rect(14, 22, 16, 12, fillColor=HexColor("#e7efe9"), strokeColor=GRID))
    text(d, 34, 24, "odhad autorů studie, 200 až 1 100 miliard tun", 12, MUTED)
    text(d, 14, 6, "Úsečky zahrnují výpočty, které do roku 2100 klesly pod práh.", 12, MUTED)
    save(d, "otepleni-a-emise.svg", "Oteplení a emise, při kterých zářijová plocha ledu poprvé klesne pod milion kilometrů čtverečních",
         "Rozpětí výpočtů CMIP6, které do roku 2100 klesly pod práh, a to v celém souboru a u modelů vybraných podle shody s měřením.")


def months():
    study = DATA["months"]
    d = canvas(350, "Další měsíce bez ledu při velmi vysokých emisích")
    color = SCENARIO["SSP5-8.5"]
    x = lambda year: 110 + 3.8 * (year - 2020)
    text(d, 14, 308, "Rok, do kterého nastane s pravděpodobností 66 %", 12, MUTED)
    year_axis(d, x, 72, 294)
    for index, row in enumerate(study["rows"]):
        y = 268 - 52 * index
        text(d, 14, y - 4, row["month"], 13, INK, True)
        marker_row(d, x, y, color, row["constrained"], row["raw"], row["range"])
    marker_legend(d, 30, color, ", úsečka: přirozené kolísání")
    save(d, "mesice.svg", "Rok, do kterého plocha ledu v červenci až říjnu pravděpodobně klesne pod milion kilometrů čtverečních",
         "Výsledky studie Bonan a kol. 2021 pro velmi vysoké emise před zúžením měřením a po něm.")


def trends():
    study = DATA["trends"]
    d = canvas(350, "Tempo úbytku zářijového ledu: měření a modely")
    measured, modelled = INK, HexColor("#a56a12")
    x = lambda value: 120 + 9 * value
    text(d, 14, 308, "Úbytek rozsahu ledu v % za desetiletí", 12, MUTED)
    for tick in range(0, 26, 5):
        line(d, x(tick), 82, x(tick), 292, MUTED if tick == 0 else GRID, 1.3 if tick == 0 else 1)
        text(d, x(tick), 66, str(tick), 12, MUTED, anchor="middle")
    for index, row in enumerate(study["rows"]):
        y = 262 - 66 * index
        text(d, 14, y - 16, row["period"], 13, INK, True)
        for offset, key, color, filled in ((0, "observed", measured, True), (-28, "models", modelled, False)):
            value, error = abs(row[key]), row[key + "Error"]
            d.add(Rect(x(0), y + offset - 6, x(value) - x(0), 12, fillColor=color if filled else WHITE,
                       strokeColor=color, strokeWidth=1.8, strokeDashArray=None if filled else [4, 2]))
            line(d, x(value - error), y + offset + 11, x(value + error), y + offset + 11, color, 1.6)
            for tip in (value - error, value + error):
                line(d, x(tip), y + offset + 7, x(tip), y + offset + 15, color, 1.6)
            text(d, x(max(value, value + error)) + 7, y + offset - 4, f"{minus(value)} ± {minus(error)}", 12, color, True)
    d.add(Rect(14, 34, 22, 12, fillColor=measured, strokeColor=measured))
    text(d, 42, 36, "měření", 12, MUTED)
    d.add(Rect(104, 34, 22, 12, fillColor=WHITE, strokeColor=modelled, strokeWidth=1.8, strokeDashArray=[4, 2]))
    text(d, 132, 36, "průměr 13 modelů z roku 2007", 12, MUTED)
    text(d, 14, 12, "Úsečka nad sloupcem: nejistota trendu", 12, MUTED)
    save(d, "trendy.svg", "Tempo úbytku zářijového rozsahu arktického mořského ledu podle měření a podle modelů z roku 2007",
         "Naměřený úbytek byl ve všech třech obdobích zhruba dvakrát až třikrát rychlejší než průměr modelů.")


def variability():
    study = DATA["internalVariability"]
    d = canvas(230, "Jeden model, stejné emise, různé roky")
    x = lambda year: 162 + 3.1 * (year - 2020)
    text(d, 14, 188, "První září s rozsahem ledu pod 1 mil. km², model CESM", 12, MUTED)
    year_axis(d, x, 56, 174)
    for index, row in enumerate(study["rows"]):
        y = 146 - 50 * index
        color = SCENARIO[row["scenario"]]
        text(d, 14, y + 2, row["label"], 12, color, True)
        text(d, 14, y - 13, f"{row['runs']} výpočtů", 12, MUTED)
        line(d, x(row["first"]), y, x(row["last"]), y, color, 3)
        for tip in (row["first"], row["last"]):
            line(d, x(tip), y - 6, x(tip), y + 6, color, 2)
        text(d, x(row["first"]) - 5, y - 4, str(row["first"]), 12, color, True, "end")
        text(d, x(row["last"]) + 5, y - 4, str(row["last"]), 12, color, True)
    text(d, 14, 12, "Úsečka: od nejčasnějšího po nejpozdější výpočet", 12, MUTED)
    save(d, "kolisani.svg", "Rozptyl roku prvního září pod prahem v opakovaných výpočtech jednoho modelu",
         "Při velmi vysokých emisích vyšly roky 2032 až 2053, při středních 2043 až 2058.")


if __name__ == "__main__":
    for draw in (first_september, calculation, threshold_conditions, months, trends, variability):
        draw()
