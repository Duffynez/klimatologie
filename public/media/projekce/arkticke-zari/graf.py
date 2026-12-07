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


def legend(d, y, solid_label, open_label):
    span(d, 14, 40, y + 4, INK)
    text(d, 46, y, solid_label, 12, MUTED)
    span(d, 14, 40, y - 14, INK, False)
    text(d, 46, y - 18, open_label, 12, MUTED)


def first_september():
    study = DATA["firstSeptember"]
    d = canvas(520, "První září s plochou ledu pod 1 mil. km²")
    x = lambda year: 162 + 3.1 * (year - 2020)
    text(d, 14, 472, "Rok, kdy pod práh klesne průměr modelů", 13, bold=True)
    text(d, 14, 456, "Kim a kol. 2023, deset modelů, přesnost na desetiletí", 12, MUTED)
    year_axis(d, x, 286, 444)
    for index, row in enumerate(study["kim2023"]["rows"]):
        y = 424 - 36 * index
        color = SCENARIO[row["scenario"]]
        text(d, 14, y - 8, DATA["scenarios"][row["scenario"]], 12, color, True)
        if row["raw"]:
            span(d, x(row["raw"][0]), x(row["raw"][1]), y + 4, color, False)
        else:
            text(d, x(2064), y, "do 2100 nenastane", 11, color)
        span(d, x(row["constrained"][0]), x(row["constrained"][1]), y - 10, color)
    text(d, 14, 238, "Rok, do kterého nastane s pravděpodobností 66 %", 13, bold=True)
    text(d, 14, 222, "Bonan a kol. 2021, 29 modelů", 12, MUTED)
    year_axis(d, x, 90, 210)
    for index, row in enumerate(study["bonan2021"]["rows"]):
        y = 186 - 38 * index
        color = SCENARIO[row["scenario"]]
        text(d, 14, y - 4, DATA["scenarios"][row["scenario"]], 12, color, True)
        if row["range"]:
            line(d, x(row["range"][0]), y, x(row["range"][1]), y, color, 2.4)
            for tip in row["range"]:
                line(d, x(tip), y - 5, x(tip), y + 5, color, 2)
        ring(d, x(min(row["raw"], 2100)), y, color)
        diamond(d, x(row["constrained"]), y, color)
        text(d, x(row["constrained"]), y + 10, str(row["constrained"]), 12, color, True, "middle")
        raw_label = "po 2100" if row["raw"] > 2100 else str(row["raw"])
        text(d, x(min(row["raw"], 2100)), y - 19, raw_label, 12, color, anchor="end" if row["raw"] > 2100 else "middle")
    span(d, 14, 40, 52, INK)
    diamond(d, 52, 52, INK)
    text(d, 64, 48, "po zúžení měřením", 12, MUTED)
    span(d, 14, 40, 30, INK, False)
    ring(d, 52, 30, INK)
    text(d, 64, 26, "samotné modely", 12, MUTED)
    text(d, 426, 8, "rok", 12, MUTED, anchor="end")
    save(d, "prvni-zari.svg", "Rok prvního září s plochou arktického mořského ledu pod milion kilometrů čtverečních",
         "Výsledky dvou studií podle emisních scénářů před zúžením měřením a po něm.")


def box(d, x, y, w, h, head, rows, color):
    d.add(Rect(x, y, w, h, fillColor=WHITE, strokeColor=color, strokeWidth=1.6, rx=6, ry=6))
    text(d, x + 10, y + h - 18, head, 13, color, True)
    for index, row in enumerate(rows):
        text(d, x + 10, y + h - 35 - 15 * index, row, 12, INK)


def arrow(d, x, y1, y2, color=MUTED):
    line(d, x, y1, x, y2 + 6, color, 1.8)
    d.add(Polygon([x - 5, y2 + 7, x + 5, y2 + 7, x, y2], fillColor=color, strokeColor=None))


def calculation():
    d = canvas(560, "Cesta od scénáře k roku pod prahem")
    teal, rust = HexColor("#096e73"), HexColor("#8f2d1a")
    box(d, 14, 452, 412, 68, "1. Zadání: emisní scénář",
        ["Předepsané koncentrace skleníkových plynů,", "aerosoly a využití půdy do roku 2100"], teal)
    arrow(d, 220, 452, 432)
    box(d, 14, 348, 412, 84, "2. Nástroj: klimatický model",
        ["Počítá ovzduší, oceán a led v síti buněk.", "V každé buňce vyjde podíl hladiny krytý ledem.",
         "Opakované výpočty začínají z jiného počasí."], teal)
    arrow(d, 220, 348, 328)
    box(d, 14, 260, 412, 68, "3. Zářijová plocha ledu",
        ["Podíl ledu krát plocha buňky, sečteno přes Arktidu,", "měsíční průměr za září každého roku"], teal)
    arrow(d, 220, 260, 240)
    box(d, 14, 156, 412, 84, "4. Zúžení měřením od roku 1979",
        ["Výběr modelů, které odpovídají družicím,", "oprava výchozí plochy a přepočet podle toho,",
         "jak rychle led ubýval ve skutečnosti"], rust)
    arrow(d, 220, 156, 136)
    box(d, 14, 52, 412, 84, "5. Výsledek",
        ["První rok se zářijovou plochou pod 1 mil. km²", "v každém výpočtu. Ze souboru výpočtů vznikne",
         "rozpětí let nebo pravděpodobnost."], teal)
    text(d, 14, 22, "Kroky 1 až 3 a 5 jsou výpočet, krok 4 do něj zapojuje měření.", 12, MUTED)
    save(d, "vypocet.svg", "Schéma výpočtu prvního září téměř bez mořského ledu",
         "Emisní scénář vstupuje do klimatického modelu, z jeho výstupu se počítá zářijová plocha ledu, ta se zužuje měřením a porovnává s prahem.")


def threshold_conditions():
    study = DATA["thresholdConditions"]
    d = canvas(420, "Za jakých podmínek výpočty klesnou pod práh")
    teal, rust = HexColor("#096e73"), HexColor("#8f2d1a")
    text(d, 14, 372, "Globální oteplení oproti předprůmyslové době (°C)", 13, bold=True)
    x = lambda value: 60 + 100 * value
    for tick in range(0, 4):
        line(d, x(tick), 262, x(tick), 356)
        text(d, x(tick), 246, str(tick), 12, MUTED, anchor="middle")
    for index, row in enumerate(study["warming"]):
        y = 332 - 44 * index
        color = (teal, rust)[index]
        text(d, 14, y + 12, f"{row['label']} ({row['runs']})", 12, color, True)
        line(d, x(row["low"]), y - 6, x(row["high"]), y - 6, color, 3)
        for tip in (row["low"], row["high"]):
            line(d, x(tip), y - 12, x(tip), y, color, 2)
        text(d, x(row["low"]) - 6, y - 10, minus(row["low"]), 12, color, True, "end")
        text(d, x(row["high"]) + 6, y - 10, minus(row["high"]), 12, color, True)
    text(d, 14, 208, "Další emise CO₂ po roce 2019 (miliardy tun)", 13, bold=True)
    x = lambda value: 76 + 0.06 * (value + 500)
    for tick in range(0, 5001, 1000):
        line(d, x(tick), 66, x(tick), 192, MUTED if tick == 0 else GRID, 1.3 if tick == 0 else 1)
        text(d, x(tick), 50, thousands(tick), 12, MUTED, anchor="middle")
    low, high = study["combinedEstimate"]
    d.add(Rect(x(low), 66, x(high) - x(low), 126, fillColor=HexColor("#e7efe9"), strokeColor=None))
    for index, row in enumerate(study["emissions"]):
        y = 166 - 44 * index
        color = (teal, rust)[index]
        text(d, 14, y + 12, f"{row['label']} ({row['runs']})", 12, color, True)
        line(d, x(row["low"]), y - 6, x(row["high"]), y - 6, color, 3)
        line(d, x(row["low"]), y - 12, x(row["low"]), y, color, 2)
        if row["openEnded"]:
            d.add(Polygon([x(row["high"]) + 8, y - 6, x(row["high"]), y - 12, x(row["high"]), y], fillColor=color, strokeColor=None))
        else:
            line(d, x(row["high"]), y - 12, x(row["high"]), y, color, 2)
        text(d, x(row["low"]) - 6, y - 10, minus(row["low"]), 12, color, True, "end")
        label = f"více než {thousands(row['high'])}" if row["openEnded"] else thousands(row["high"])
        text(d, x(row["high"]) - 4, y - 24, label, 12, color, True, "end")
    text(d, 14, 22, "Šedý pás: souhrnný odhad studie, 200 až 1 100 miliard tun.", 12, MUTED)
    text(d, 14, 6, "Úsečky sahají od nejnižšího po nejvyšší výpočet, v závorce počet výpočtů.", 12, MUTED)
    save(d, "otepleni-a-emise.svg", "Oteplení a emise, při kterých zářijová plocha ledu poprvé klesne pod milion kilometrů čtverečních",
         "Rozpětí všech výpočtů CMIP6 a výpočtů modelů vybraných podle shody s měřením.")


def months():
    study = DATA["months"]
    d = canvas(330, "Další měsíce bez ledu při velmi vysokých emisích")
    color = SCENARIO["SSP5-8.5"]
    x = lambda year: 110 + 3.9 * (year - 2020)
    year_axis(d, x, 84, 286)
    for index, row in enumerate(study["rows"]):
        y = 256 - 46 * index
        text(d, 14, y - 4, row["month"], 13, INK, True)
        if row["range"]:
            line(d, x(row["range"][0]), y, x(row["range"][1]), y, color, 2.4)
            for tip in row["range"]:
                line(d, x(tip), y - 5, x(tip), y + 5, color, 2)
        ring(d, x(row["raw"]), y, color)
        diamond(d, x(row["constrained"]), y, color)
        text(d, x(row["constrained"]), y + 10, str(row["constrained"]), 12, color, True, "middle")
        text(d, x(row["raw"]), y - 19, str(row["raw"]), 12, color, anchor="middle")
    diamond(d, 22, 44, color)
    text(d, 34, 40, "po zúžení měřením, úsečka: přirozené kolísání", 12, MUTED)
    ring(d, 22, 24, color)
    text(d, 34, 20, "samotné modely", 12, MUTED)
    text(d, 426, 52, "rok", 12, MUTED, anchor="end")
    save(d, "mesice.svg", "Rok, do kterého plocha ledu v červenci až říjnu pravděpodobně klesne pod milion kilometrů čtverečních",
         "Výsledky studie Bonan a kol. 2021 pro velmi vysoké emise před zúžením měřením a po něm.")


def trends():
    study = DATA["trends"]
    d = canvas(350, "Úbytek zářijového ledu: měření a tehdejší modely")
    measured, modelled = INK, HexColor("#a56a12")
    x = lambda value: 120 + 8 * abs(value)
    for tick in range(0, 26, 5):
        line(d, x(tick), 92, x(tick), 300, MUTED if tick == 0 else GRID, 1.3 if tick == 0 else 1)
        text(d, x(tick), 76, minus(-tick) if tick else "0", 12, MUTED, anchor="middle")
    for index, row in enumerate(study["rows"]):
        y = 270 - 66 * index
        text(d, 14, y - 16, row["period"], 13, INK, True)
        for offset, key, color, filled in ((0, "observed", measured, True), (-26, "models", modelled, False)):
            value, error = abs(row[key]), row[key + "Error"]
            d.add(Rect(x(0), y + offset - 8, x(value) - x(0), 16, fillColor=color if filled else WHITE,
                       strokeColor=color, strokeWidth=1.8, strokeDashArray=None if filled else [4, 2]))
            line(d, x(value - error), y + offset, x(value + error), y + offset, HexColor("#8f2d1a"), 2)
            for tip in (value - error, value + error):
                line(d, x(tip), y + offset - 4, x(tip), y + offset + 4, HexColor("#8f2d1a"), 2)
            text(d, x(value + error) + 6, y + offset - 4, f"{minus(row[key])} ± {minus(error)}", 12, color, True)
    d.add(Rect(14, 38, 22, 12, fillColor=measured, strokeColor=measured))
    text(d, 42, 40, "měření", 12, MUTED)
    d.add(Rect(110, 38, 22, 12, fillColor=WHITE, strokeColor=modelled, strokeWidth=1.8, strokeDashArray=[4, 2]))
    text(d, 138, 40, "průměr 13 modelů", 12, MUTED)
    text(d, 14, 14, "Trend rozsahu ledu v % za desetiletí", 12, MUTED)
    save(d, "trendy.svg", "Trend zářijového rozsahu arktického mořského ledu podle měření a podle modelů z roku 2007",
         "Naměřený úbytek byl ve všech třech obdobích dvakrát až třikrát rychlejší než průměr modelů.")


def variability():
    study = DATA["internalVariability"]
    d = canvas(230, "Jeden model, stejné emise, různé roky")
    x = lambda year: 162 + 3.1 * (year - 2020)
    year_axis(d, x, 62, 186)
    for index, row in enumerate(study["rows"]):
        y = 156 - 52 * index
        color = SCENARIO[row["scenario"]]
        text(d, 14, y + 2, row["label"], 12, color, True)
        text(d, 14, y - 13, f"{row['runs']} výpočtů", 12, MUTED)
        line(d, x(row["first"]), y, x(row["last"]), y, color, 3)
        for tip in (row["first"], row["last"]):
            line(d, x(tip), y - 6, x(tip), y + 6, color, 2)
        text(d, x(row["first"]) - 5, y - 4, str(row["first"]), 12, color, True, "end")
        text(d, x(row["last"]) + 5, y - 4, str(row["last"]), 12, color, True)
    text(d, 14, 14, "Nejčasnější a nejpozdější rok prvního září pod prahem", 12, MUTED)
    save(d, "kolisani.svg", "Rozptyl roku prvního září pod prahem v opakovaných výpočtech jednoho modelu",
         "Při velmi vysokých emisích vyšly roky 2032 až 2053, při středních 2043 až 2058.")


if __name__ == "__main__":
    for draw in (first_september, calculation, threshold_conditions, months, trends, variability):
        draw()
