"""Vykreslí grafy článku o příspěvku ledových příkrovů k hladině moře.

Hlavní graf čte ze souboru prispevek-k-hladine.json, ostatní ze souboru data.json.
Každá hodnota má v datech uvedený zdroj. Vyžaduje ReportLab. Spuštění: python3 graf.py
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
TEAL, RUST, SLATE, PALE, SAND = [HexColor(v) for v in ("#096e73", "#a13d25", "#3e5b7a", "#9cc4c4", "#f2efe6")]
LOW, HIGH = SLATE, RUST  # nízké a velmi vysoké emise mají ve všech grafech stejnou barvu
WIDTH = 440


def cz(value, digits=1):
    return f"{value:.{digits}f}".replace(".", ",").replace("-", "−")


def text(d, x, y, value, size=13, color=INK, bold=False, anchor="start"):
    d.add(String(x, y, value, fontName="Helvetica-Bold" if bold else "Helvetica",
                 fontSize=size, fillColor=color, textAnchor=anchor))


def line(d, x1, y1, x2, y2, color=GRID, width=1, dash=None):
    d.add(Line(x1, y1, x2, y2, strokeColor=color, strokeWidth=width, strokeDashArray=dash))


def diamond(d, x, y, color, r=5):
    d.add(Polygon([x, y + r, x + r, y, x, y - r, x - r, y], fillColor=color, strokeColor=None))


def dot(d, x, y, color, r=4.5, filled=True):
    d.add(Circle(x, y, r, fillColor=color if filled else WHITE, strokeColor=color, strokeWidth=1.6))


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
    for node in svg.doc.getElementsByTagName("path"):
        path = node.getAttribute("d")
        if path.count("L") == 1 and path.endswith(" Z"):
            node.setAttribute("d", path[:-2])  # úsečka bez zpětného tahu, aby byla čárkovaná čára vidět
    svg.save(str(ROOT / name))


def axis(d, scale, ticks, bottom, top, label, fmt=lambda v: cz(v, 0)):
    for tick in ticks:
        zero = abs(tick) < 1e-9
        line(d, scale(tick), bottom, scale(tick), top, MUTED if zero else GRID, 1.4 if zero else 1)
        text(d, scale(tick), bottom - 15, fmt(tick), 12, MUTED, anchor="middle")
    text(d, (scale(ticks[0]) + scale(ticks[-1])) / 2, bottom - 31, label, 12, MUTED, anchor="middle")


def bar(d, scale, y, low, high, color, centre=None, width=2.8, labels=True, dash=None, digits=1):
    line(d, scale(low), y, scale(high), y, color, width, dash)
    for tip in (low, high):
        line(d, scale(tip), y - 5, scale(tip), y + 5, color, 2)
    if labels:
        text(d, scale(low) - 5, y - 4, cz(low, digits), 12, color, True, "end")
        text(d, scale(high) + 5, y - 4, cz(high, digits), 12, color, True)
    if centre is not None:
        diamond(d, scale(centre), y, color)


def main_result():
    """Hlavní výsledek: ISMIP6 pro oba příkrovy a dva scénáře."""
    study = json.loads((ROOT / "prispevek-k-hladine.json").read_text(encoding="utf-8"))
    d = canvas(360, "Příspěvek k hladině moře 2015–2100 (cm)")
    x = lambda cm: 48 + 8.6 * (cm + 10)
    axis(d, x, list(range(-10, 31, 10)), 50, 312, "cm průměrné světové hladiny, výpočty ISMIP6")
    groups = (("Grónsko", TEAL, study["greenland"]["rows"], 304),
              ("Antarktida", RUST, study["antarctica"]["rows"], 172))
    for title, color, rows, top in groups:
        d.add(Rect(10, top - 5, 110, 20, fillColor=WHITE, strokeColor=None))
        text(d, 14, top, title, 15, color, True)
        for index, row in enumerate(rows):
            y = top - 24 - 54 * index
            scen = LOW if row["scenario"] == "RCP2.6" else HIGH
            d.add(Rect(10, y - 4, 240, 17, fillColor=WHITE, strokeColor=None))
            text(d, 14, y, f"{row['label']} ({row['scenario']})", 13, scen, True)
            if "mean" in row:
                low, high = row["mean"] - row["twoSigma"], row["mean"] + row["twoSigma"]
                bar(d, x, y - 24, low, high, scen, row["mean"])
                text(d, x(row["mean"]), y - 14, cz(row["mean"]), 12, scen, True, "middle")
            else:
                bar(d, x, y - 24, row["low"], row["high"], scen, dash=[5, 3])
    save(d, "prispevek-k-hladine.svg", "Příspěvek Grónska a Antarktidy k hladině moře do roku 2100",
         "Grónsko: průměr 3,2 cm (1,5 až 4,9) při nízkých emisích a 9,0 cm (4,0 až 14,0) při velmi vysokých. "
         "Antarktida: −1,4 až 15,5 cm při nízkých a −7,8 až 30,0 cm při velmi vysokých emisích.")


def calculation():
    """Schéma cesty od scénáře k číslu v článku na příkladu Grónska."""
    d = canvas(430, "Jak vzniká jedno číslo projekce")
    boxes = [
        ("1  Scénář emisí", "RCP8.5: koncentrace plynů do roku 2100"),
        ("2  Klimatický model (CMIP5)", "teplota vzduchu a oceánu, srážky"),
        ("3  Regionální model atmosféry MAR", "tání a sněžení na povrchu příkrovu"),
        ("4  Model ledového příkrovu", "tok, tloušťka a čelo ledovců, 2015–2100"),
        ("5  Odečtení kontrolního výpočtu", "stejný model s klimatem roku 2015"),
        ("6  Převod na hladinu moře", "jen led nad úrovní plavání"),
    ]
    top = 380
    for index, (head, body) in enumerate(boxes):
        y = top - index * 62
        colour = TEAL if index in (3, 4) else SLATE
        d.add(Rect(30, y - 40, 300, 46, fillColor=SAND, strokeColor=colour, strokeWidth=1.4, rx=6, ry=6))
        text(d, 42, y - 12, head, 13, colour, True)
        text(d, 42, y - 30, body, 12, INK)
        if index < len(boxes) - 1:
            line(d, 180, y - 40, 180, y - 56, MUTED, 1.6)
            d.add(Polygon([175, y - 52, 185, y - 52, 180, y - 58], fillColor=MUTED, strokeColor=None))
    text(d, 345, 228, "příklad", 12, MUTED)
    text(d, 345, 212, "jedné sady:", 12, MUTED)
    text(d, 345, 190, "97, 101", 13, TEAL, True)
    text(d, 345, 174, "a 116 mm", 13, TEAL, True)
    text(d, 345, 156, "podle citlivosti", 11, MUTED)
    text(d, 345, 142, "ledovců", 11, MUTED)
    text(d, 345, 128, "na oceán", 11, MUTED)
    text(d, 30, 14, "Průměr všech 144 výpočtů: 90 ± 50 mm, tedy 9,0 ± 5,0 cm", 13, HIGH, True)
    save(d, "vypocet.svg", "Postup výpočtu příspěvku Grónska v ISMIP6",
         "Šest kroků od scénáře emisí přes klimatický model, model atmosféry MAR a model ledu k odečtení "
         "kontrolního výpočtu a převodu na hladinu. Výsledek při velmi vysokých emisích je 9,0 ± 5,0 cm.")


def spread():
    """Odkud se bere rozptyl: Grónsko podle zdroje, Antarktida podle oblasti a klimatického modelu."""
    d = canvas(470, "Co rozhoduje o rozpětí výsledků")
    text(d, 14, 422, "Grónsko, velmi vysoké emise: rozpětí podle zdroje (cm)", 13, TEAL, True)
    x = lambda cm: 200 + 46 * cm
    for i, row in enumerate(DATA["spread"]["rows"]):
        y = 392 - 28 * i
        text(d, 14, y - 4, row["label"], 12)
        d.add(Rect(x(0), y - 8, x(row["mm"] / 10) - x(0), 14, fillColor=TEAL, strokeColor=None))
        text(d, x(row["mm"] / 10) + 6, y - 4, cz(row["mm"] / 10), 12, TEAL, True)
    for tick in range(0, 5):
        text(d, x(tick), 300, cz(tick, 0), 11, MUTED, anchor="middle")
    text(d, 14, 266, "Antarktida, velmi vysoké emise (cm)", 13, RUST, True)
    a = lambda cm: 205 + 9.5 * (cm + 6)
    for tick in (-5, 0, 5, 10, 15, 20):
        line(d, a(tick), 40, a(tick), 250, MUTED if tick == 0 else GRID, 1.4 if tick == 0 else 1)
        text(d, a(tick), 26, cz(tick, 0), 11, MUTED, anchor="middle")
    text(d, a(7), 8, "cm hladiny, 2015–2100", 12, MUTED, anchor="middle")
    text(d, 14, 236, "Oblast (údaje modelu NorESM1-M):", 12, MUTED)
    for i, row in enumerate(DATA["antarctica"]["regions"]["rows"]):
        y = 212 - 24 * i
        text(d, 14, y - 4, row["label"].replace(" Antarktida", ""), 12)
        text(d, 190, y - 4, f"{cz(row['low'])} až {cz(row['high'])}", 11, RUST, True, "end")
        bar(d, a, y, row["low"], row["high"], RUST, labels=False)
    text(d, 14, 128, "Klimatický model (průměr ± 1 sm. odch.):", 12, MUTED)
    for i, row in enumerate(DATA["antarctica"]["climateModels"]["rows"]):
        y = 104 - 26 * i
        text(d, 14, y - 4, row["label"], 12)
        text(d, 190, y - 4, f"{cz(row['mean'])} ± {cz(row['sd'])}", 11, RUST, True, "end")
        bar(d, a, y, row["mean"] - row["sd"], row["mean"] + row["sd"], RUST, row["mean"], labels=False)
    save(d, "rozptyl.svg", "Zdroje rozpětí výsledků pro Grónsko a Antarktidu",
         "Grónsko: model ledu 4,0 cm, klimatický model 3,6 cm, citlivost ledovců na oceán 1,9 cm. "
         "Antarktida s modelem NorESM1-M: východ −2,5 až −2,0 cm, západ 0 až 15,4 cm, celek −2,6 až 16,6 cm. "
         "Průměr s modelem HadGEM2-ES 9,6 cm, s modelem CCSM4 −3,7 cm.")


def long_term():
    """Vývoj po roce 2100: Grónsko podle Aschwandena, Antarktida podle Seroussi 2024 a DeConta."""
    d = canvas(520, "Příspěvek k hladině do roku 2300 (m)")
    y = lambda m: 135 + 62 * m
    years = (2100, 2200, 2300)

    def panel(x0, title, colour):
        text(d, x0, 470, title, 14, colour, True)
        for tick in range(-1, 6):
            line(d, x0, y(tick), x0 + 180, y(tick), MUTED if tick == 0 else GRID, 1.2 if tick == 0 else 1)
            text(d, x0 - 6, y(tick) - 4, cz(tick, 0), 11, MUTED, anchor="end")
        for i, year in enumerate(years):
            text(d, x0 + 30 + 60 * i, 56, str(year), 12, MUTED, anchor="middle")

    panel(40, "Grónsko (od roku 2008)", TEAL)
    for row in DATA["longTerm"]["greenland"]["rows"]:
        if row["scenario"] == "RCP4.5":
            continue
        colour, shift = (LOW, -8) if row["scenario"] == "RCP2.6" else (HIGH, 8)
        for i, year in enumerate(years):
            lo, hi = [v / 100 for v in row[str(year)]]
            line(d, 70 + 60 * i + shift, y(lo), 70 + 60 * i + shift, y(hi), colour, 5)
    panel(250, "Antarktida (od roku 2015)", RUST)
    for i, row in enumerate(DATA["longTerm"]["antarctica"]["rows"]):
        xx = 280 + 60 * i - 8
        if "low" in row:
            line(d, xx, y(row["low"] / 100), xx, y(row["high"] / 100), HIGH, 5, [6, 3])
        else:
            line(d, xx, y(0), xx, y(row["high"] / 100), HIGH, 5, [6, 3])
    for i, year in enumerate(years):
        values = DATA["longTerm"]["deconto"]["rows"][3].get(str(year))
        if not values:
            continue
        med, lo, hi = [v / 100 for v in values]
        xx = 280 + 60 * i + 8
        if lo < 5:
            line(d, xx, y(lo), xx, y(min(hi, 5.2)), HIGH, 2)
        if med <= 5:
            diamond(d, xx, y(med), HIGH)
        else:
            d.add(Polygon([xx - 5, y(5.0), xx + 5, y(5.0), xx, y(5.25)], fillColor=HIGH, strokeColor=None))
            text(d, xx + 8, y(4.95), "9,6 m", 11, HIGH, True)
    text(d, 14, 38, "Modře nízké, červeně velmi vysoké emise. Grónsko: 16. až 84. percentil.", 11, MUTED)
    text(d, 14, 24, "Antarktida čárkovaně: ISMIP6, pro 2100 a 2200 jen nejvyšší výpočet, pro 2300", 11, MUTED)
    text(d, 14, 10, "celé rozpětí. Plně: model s bortěním útesů od roku 2000, 17.–83. percentil.", 11, MUTED)
    save(d, "po-roce-2100.svg", "Příspěvek ledových příkrovů k hladině do roku 2300",
         "Grónsko při velmi vysokých emisích 0,14–0,33 m v roce 2100, 0,52–1,55 m v roce 2200 a 0,94–3,74 m v roce 2300, "
         "při nízkých emisích 0,17–0,55 m v roce 2300. Antarktida v ISMIP6 nejvýše 0,28 m v roce 2100, 1,7 m v roce 2200 "
         "a −0,6 až 4,4 m v roce 2300. Model s bortěním útesů dává při velmi vysokých emisích 9,6 m v roce 2300.")


def observations():
    """Rychlost příspěvku: měření IMBIE proti průměrnému tempu výpočtů ISMIP6."""
    d = canvas(500, "Tempo příspěvku k hladině (mm za rok)")
    x = lambda v: 210 + 52 * v
    def block(top, title, colour, rows, lo, hi):
        text(d, 14, top, title, 14, colour, True)
        for tick in range(lo, hi + 1):
            line(d, x(tick), top - 20 - 26 * len(rows), x(tick), top - 12, MUTED if tick == 0 else GRID,
                 1.4 if tick == 0 else 1)
            text(d, x(tick), top - 34 - 26 * len(rows), cz(tick, 0), 11, MUTED, anchor="middle")
        for i, row in enumerate(rows):
            yy = top - 26 - 26 * i
            text(d, 14, yy - 4, row["label"].replace(", průměr 2015–2100", ""), 11)
            if row["kind"] == "model":
                c = LOW if "nízké" in row["label"] else HIGH
                dash = [5, 3] if "value" not in row else None
                bar(d, x, yy, row["low"], row["high"], c, row.get("value"), width=2.4, labels=False, dash=dash)
            elif row["kind"] == "older":
                dot(d, x(row["value"]), yy, SLATE, filled=False)
            else:
                if "error" in row:
                    line(d, x(row["value"] - row["error"]), yy, x(row["value"] + row["error"]), yy, INK, 2)
                dot(d, x(row["value"]), yy, INK)
    g = DATA["observations"]["greenland"]
    a = DATA["observations"]["antarctica"]
    block(452, "Grónsko", TEAL, g, 0, 4)
    block(232, "Antarktida", RUST, a, -1, 4)
    text(d, 14, 36, "Plné body: měření. Prázdný bod: starší projekce. Úsečky: výpočty ISMIP6,", 11, MUTED)
    text(d, 14, 22, "průměrné tempo 2015–2100 bez úbytku při neměnném klimatu. Kosočtverec a plná", 11, MUTED)
    text(d, 14, 8, "úsečka: průměr a dvě sm. odchylky. Čárkovaně: nejnižší až nejvyšší výpočet.", 11, MUTED)
    save(d, "mereni.svg", "Naměřené tempo úbytku ledu a průměrné tempo výpočtů",
         "Grónsko: měření 0,50 mm za rok v letech 1992–2020, 0,55 v letech 2020–2023 a 0,69 v letech 2007–2018, "
         "horní odhad IPCC 2013 0,72. Výpočty ISMIP6 v průměru 2015–2100 0,37 mm za rok při nízkých a 1,05 při velmi "
         "vysokých emisích. Antarktida: měření 0,39 a 0,16 mm za rok, výpočty −0,16 až 1,80 a −0,91 až 3,49 mm za rok.")


def studies():
    """Srovnání prací pro rok 2100 v centimetrech, odděleně podle příkrovu."""
    d = canvas(534, "Příspěvek do roku 2100 podle prací (cm)")
    x = lambda cm: 214 + 3.2 * (cm + 8)
    def block(top, title, colour, rows):
        text(d, 14, top, title, 14, colour, True)
        bottom = top - 20 - 30 * len(rows)
        for tick in (0, 10, 20, 30, 40, 50):
            line(d, x(tick), bottom, x(tick), top - 10, MUTED if tick == 0 else GRID, 1.4 if tick == 0 else 1)
            text(d, x(tick), bottom - 13, cz(tick, 0), 11, MUTED, anchor="middle")
        for i, row in enumerate(rows):
            yy = top - 26 - 30 * i
            c = LOW if row["scenario"] in ("RCP2.6", "SSP1-2.6") else HIGH
            label = row["study"].split(" (")[1].rstrip(")")
            if row["study"].startswith("Emulátor, nepříznivé"):
                label = "Edwards, nepříznivé"
            text(d, 14, yy + 1, label, 11, INK, True)
            text(d, 14, yy - 11, f"{row['scenario']}, od roku {row['start']}", 10, MUTED)
            bar(d, x, yy, row["low"], row["high"], c, row.get("centre"), width=2.4, labels=False,
                dash=[5, 3] if row["range"] == "nejnižší a nejvyšší výsledek" else None)
            text(d, x(row["high"]) + 5, yy - 4, cz(row["high"]), 10, c, True)
    block(490, "Grónsko", TEAL, DATA["studies"]["greenland"])
    block(264, "Antarktida", RUST, DATA["studies"]["antarctica"])
    text(d, 14, 22, "Modře nízké, červeně velmi vysoké emise. Kosočtverec: střední hodnota.", 11, MUTED)
    text(d, 14, 8, "Čárkovaně: rozpětí od nejnižšího po nejvyšší výsledek.", 11, MUTED)
    save(d, "srovnani-studii.svg", "Srovnání prací o příspěvku příkrovů do roku 2100",
         "Grónsko při velmi vysokých emisích: ISMIP6 4,0 až 14,0 cm, emulátor 2 až 20 cm, model PISM 14 až 33 cm od roku 2008. "
         "Antarktida: ISMIP6 −7,8 až 30,0 cm, emulátor −5 až 14 cm, nepříznivé předpoklady 8 až 43 cm, "
         "model s bortěním útesů 20 až 53 cm od roku 2000.")


if __name__ == "__main__":
    main_result()
    calculation()
    spread()
    long_term()
    observations()
    studies()
