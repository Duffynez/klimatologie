"""Vykreslí grafy článku Horko, sucho a výnos pšenice.

Převzaté hodnoty čte z data.json, kde mají uvedený původ, české výnosy z vynosy-csu.csv a vynosy-oblasti.csv
a vlastní výsledky z vypocty.json, roky.csv a ruzyne-2018.csv, které vytváří vypocet.py.
Vyžaduje ReportLab. Spuštění: python3 graf.py
"""

import csv
import json
from datetime import date
from pathlib import Path

from reportlab.graphics import renderSVG
from reportlab.graphics.shapes import Circle, Drawing, Line, Polygon, Rect, String
from reportlab.lib.colors import HexColor

ROOT = Path(__file__).resolve().parent
DATA = json.loads((ROOT / "data.json").read_text(encoding="utf-8"))
OWN = json.loads((ROOT / "vypocty.json").read_text(encoding="utf-8"))
WHITE = HexColor("#ffffff")
INK, MUTED, GRID = HexColor("#16383b"), HexColor("#455c62"), HexColor("#dce5e2")
WATER, LOSS, PALE = HexColor("#2d5f9a"), HexColor("#c2571a"), HexColor("#8fb7a0")
BAND = HexColor("#f1ece0")
WIDTH = 440


class Figure(Drawing):
    """Kresba, která si pamatuje zarovnání textů."""

    def __init__(self, width, height):
        super().__init__(width, height)
        self.__dict__.update(anchors=[])


def table(name):
    with (ROOT / name).open(encoding="utf-8") as file:
        return list(csv.DictReader(file))


def cz(value, digits=1):
    return f"{value:.{digits}f}".replace(".", ",").replace("-", "−")


def text(d, x, y, value, size=13, color=INK, bold=False, anchor="start"):
    # Zarovnání se zapíše až do SVG, aby je prohlížeč počítal podle skutečně použitého písma.
    d.anchors.append(anchor)
    d.add(String(x, y, value, fontName="Helvetica-Bold" if bold else "Helvetica", fontSize=size, fillColor=color))


def line(d, x1, y1, x2, y2, color=GRID, width=1, dash=None):
    d.add(Line(x1, y1, x2, y2, strokeColor=color, strokeWidth=width, strokeDashArray=dash))


def bar(d, x, y, w, h, color, stroke=None):
    d.add(Rect(x, y, w, h, fillColor=color, strokeColor=stroke))


def dot(d, x, y, color, r=5):
    d.add(Circle(x, y, r, fillColor=color, strokeColor=WHITE, strokeWidth=1.5))


def ring(d, x, y, color, r=5):
    d.add(Circle(x, y, r, fillColor=WHITE, strokeColor=color, strokeWidth=2))


def canvas(height, *title):
    d = Figure(WIDTH, height)
    bar(d, 0, 0, WIDTH, height, WHITE)
    for i, row in enumerate(title):
        text(d, 14, height - 24 - 19 * i, row, 16, bold=True)
    return d


def save(d, name, title, desc):
    svg = renderSVG.SVGCanvas((d.width, d.height))
    renderSVG.draw(d, svg, 0, 0)
    for tag, value in (("title", title), ("desc", desc)):
        svg.doc.getElementsByTagName(tag)[0].firstChild.data = value
    for node, anchor in zip(svg.doc.getElementsByTagName("text"), d.anchors, strict=True):
        node.setAttribute("text-anchor", anchor)
        node.setAttribute("style", node.getAttribute("style")
                          .replace("font-family: Helvetica-Bold;", "font-family: Arial, sans-serif; font-weight: bold;")
                          .replace("font-family: Helvetica;", "font-family: Arial, sans-serif;"))
    # ReportLab úsečku vrací zpět do počátku a čárkování by se překrylo do plné čáry.
    for node in svg.doc.getElementsByTagName("path"):
        if node.getAttribute("d").count("L") == 1:
            node.setAttribute("d", node.getAttribute("d").removesuffix(" Z"))
    svg.save(str(ROOT / name))


def arrow(d, x1, y1, x2, y2, color=MUTED):
    line(d, x1, y1, x2, y2, color, 1.6)
    length = ((x2 - x1) ** 2 + (y2 - y1) ** 2) ** 0.5
    ux, uy = (x2 - x1) / length, (y2 - y1) / length
    bx, by = x2 - 8 * ux, y2 - 8 * uy
    d.add(Polygon([x2, y2, bx - 4 * uy, by + 4 * ux, bx + 4 * uy, by - 4 * ux], fillColor=color, strokeColor=None))


def hatched(d, x, y, w, h, color):
    """Sloupec odhadu: bílá výplň se šikmými čarami, aby se od záznamu lišil i bez barvy."""
    bar(d, x, y, w, h, WHITE)
    for step in range(0, int(w + h), 8):
        x1, y1 = (x + step, y) if step <= w else (x + w, y + step - w)
        x2, y2 = (x, y + step) if step <= h else (x + step - h, y + h)
        line(d, x1, y1, x2, y2, color, 1)
    d.add(Rect(x, y, w, h, fillColor=None, strokeColor=color, strokeWidth=1.8))


def signed(value, digits=0):
    return ("+" if value > 0 else "") + cz(value, digits)


def span(d, x1, x2, y, color=INK, width=2):
    """Vodorovné rozpětí s koncovými značkami."""
    line(d, x1, y, x2, y, color, width)
    for x in (x1, x2):
        line(d, x, y - 5, x, y + 5, color, width)


def square(d, x, y, color, r=5):
    d.add(Rect(x - r, y - r, 2 * r, 2 * r, fillColor=color, strokeColor=WHITE, strokeWidth=1))


def yields():
    d = canvas(610, "Výnos pšenice v Česku 1961 až 2026")
    text(d, 14, 566, "Tuny zrna na hektar, ozimá i jarní pšenice", 13, MUTED)
    rows = table("roky.csv")
    px = lambda year: 46 + (int(year) - 1961) * 5.86
    bottom, scale = 316, 33
    for v in range(0, 8, 2):
        line(d, 44, bottom + v * scale, 432, bottom + v * scale)
        text(d, 38, bottom + v * scale - 4, str(v), 12, MUTED, anchor="end")
    points = [(px(r["rok"]), bottom + float(r["obvykly_vynos_t_ha"]) * scale) for r in rows]
    for a, b in zip(points, points[1:]):
        line(d, *a, *b, MUTED, 1.8, [5, 4])
    marked = {"1979", "2003", "2012", "2018", "2026"}
    for r in rows:
        x, y = px(r["rok"]), bottom + float(r["vynos_t_ha"]) * scale
        if r["rok"] == "2026":
            ring(d, x, y, LOSS, 4.5)
        else:
            dot(d, x, y, LOSS if r["rok"] in marked else PALE, 4.5)
    line(d, 60, 532, 84, 532, MUTED, 1.8, [5, 4])
    text(d, 90, 528, "obvyklý výnos podle okolních let", 12.5)
    text(d, 14, 278, "Odchylka od obvyklého výnosu v %", 13, MUTED)
    bottom, scale = 156, 4
    for v in (-20, -10, 0, 10, 20):
        line(d, 44, bottom + v * scale, 432, bottom + v * scale, MUTED if v == 0 else GRID)
        text(d, 38, bottom + v * scale - 4, cz(v, 0), 12, MUTED, anchor="end")
    for r in rows:
        value, x = float(r["odchylka_procent"]), px(r["rok"]) - 2.2
        y, h = bottom + min(value, 0) * scale, abs(value) * scale
        if r["rok"] == "2026":
            hatched(d, x, y, 5.4, h, LOSS)
        else:
            bar(d, x, y, 4.4, h, LOSS if r["rok"] in marked else PALE)
        if r["rok"] in marked:
            text(d, x + 2 + (4 if r["rok"] == "2026" else 0), y - 14, r["rok"], 12, bold=True, anchor="end" if r["rok"] == "2026" else "middle")
    for year in (1961, 1970, 1980, 1990, 2000, 2010, 2020):
        text(d, px(year), 30, str(year), 12, MUTED, anchor="middle" if year > 1961 else "start")
    text(d, 14, 8, "Prázdný bod a šrafovaný sloupec 2026: odhad ke konci září.", 12, MUTED)
    save(d, "vynosy.svg", "Výnos pšenice v Česku v letech 1961 až 2026 a jeho odchylka od obvyklé úrovně",
         "Výnos vzrostl z 2,9 tuny na hektar v roce 1961 na 6,7 tuny v roce 2025. Nejhlubší propady pod obvyklou úroveň: 2012 −23 %, 1979 −18 %, 2003 −17 %. Rok 2018 −9 %, odhad pro rok 2026 −12 %.")


def season():
    d = canvas(690, "Praha-Ruzyně 2018: počasí a sklizeň")
    rows = table("ruzyne-2018.csv")
    day = lambda s: (date(2018, *map(int, s.split("-"))) - date(2018, 3, 1)).days
    px = lambda s: 48 + 380 * day(s) / 152
    bar(d, px("04-25"), 262, px("06-15") - px("04-25"), 368, BAND)
    text(d, (px("04-25") + px("06-15")) / 2, 616, "největší potřeba vody", 12, bold=True, anchor="middle")
    text(d, 14, 642, "Teplota vzduchu, týdenní průměr ve °C", 13, MUTED)
    bottom, scale = 480, 5.2
    for v in (0, 10, 20):
        line(d, 48, bottom + v * scale, 428, bottom + v * scale, MUTED if v == 0 else GRID)
        text(d, 42, bottom + v * scale - 4, str(v), 12, MUTED, anchor="end")
    def curve(column, y, color, width, dash=None):
        points = [(px(r["den"]), y(float(r[column]))) for r in rows if r[column]]
        for a, b in zip(points, points[1:]):
            line(d, *a, *b, color, width, dash)
    curve("teplota_7dni_1991_2020_c", lambda v: bottom + v * scale, MUTED, 1.6)
    curve("teplota_7dni_2018_c", lambda v: bottom + v * scale, LOSS, 2.6)
    text(d, 14, 424, "Srážky minus možný výpar od 1. března, v mm", 13, MUTED)
    low = lambda v: 410 + v * 0.38
    for v in (0, -100, -200, -300):
        line(d, 48, low(v), 428, low(v), MUTED if v == 0 else GRID)
        text(d, 42, low(v) - 4, cz(v, 0), 12, MUTED, anchor="end")
    curve("bilance_od_1_brezna_1991_2020_mm", low, MUTED, 1.6)
    curve("bilance_od_1_brezna_2018_mm", low, LOSS, 2.6)
    for s, name in (("03-01", "březen"), ("04-01", "duben"), ("05-01", "květen"), ("06-01", "červen"), ("07-01", "červenec")):
        text(d, px(s) + 38, 244, name, 12, MUTED, anchor="middle")
    line(d, 48, 222, 72, 222, LOSS, 2.6)
    text(d, 78, 218, "rok 2018", 12.5)
    line(d, 164, 222, 188, 222, MUTED, 1.6)
    text(d, 194, 218, "průměr let 1991–2020", 12.5)
    text(d, 14, 184, "Sklizeň odrůdy Rebel v tunách na hektar", 13, MUTED)
    r = DATA["ruzyne"]["hodnoty"][0]
    left, scale = 150, 30
    for v in (0, 2, 4, 6, 8):
        line(d, left + v * scale, 30, left + v * scale, 170)
        text(d, left + v * scale, 12, str(v), 12, MUTED, anchor="middle")
    for i, (key, name, color) in enumerate((("bezDeste", "déšť zachycený", LOSS), ("jenDest", "jen déšť", PALE), ("zavlaha", "déšť a závlaha", WATER))):
        y = 138 - i * 46
        text(d, left - 8, y + 2, name, 12.5, anchor="end")
        bar(d, left, y - 8, r[key][0] * scale, 28, color)
        text(d, left + r[key][0] * scale + 6, y + 2, cz(r[key][0], 2), 13, bold=True)
    own = OWN["ruzyne2018"]
    save(d, "ruzyne-2018.svg", "Teplota, vláhová bilance a sklizeň v Praze-Ruzyni v roce 2018",
         f"Duben 2018 měl průměrně {cz(own['teplota']['4'])} °C proti obvyklým {cz(own['teplota1991_2020']['4'])} °C. Srážky minus možný výpar dosáhly do konce května {cz(own['bilanceDo31Kvetna'], 0)} mm, obvykle {cz(own['bilanceDo31Kvetna1991_2020'], 0)} mm, do konce července {cz(own['bilanceDo31Cervence'], 0)} mm, obvykle {cz(own['bilanceDo31Cervence1991_2020'], 0)} mm. Pšenice Rebel dala bez vydatnějšího deště 4,12 tuny na hektar, jen s deštěm 7,03 a se závlahou 8,19 tuny.")


def scheme():
    d = canvas(640, "Cesta od počasí k zrnu")
    def box(x, y, w, h, head, rows, color):
        bar(d, x, y, w, h, WHITE, color)
        text(d, x + w / 2, y + h - 22, head, 14, bold=True, anchor="middle")
        for i, row in enumerate(rows):
            text(d, x + w / 2, y + h - 41 - 16 * i, row, 12.5, MUTED, anchor="middle")
    box(14, 516, 200, 82, "Málo deště", ("zásobu vody v půdě", "doplňuje jen zčásti"), WATER)
    box(226, 516, 200, 82, "Teplý a suchý vzduch", ("bere z porostu", "víc vody"), LOSS)
    arrow(d, 114, 515, 170, 484)
    arrow(d, 326, 515, 270, 484)
    box(70, 400, 300, 82, "Kořeny nestačí dodávat vodu", ("dřív na písčité a mělké půdě,", "později na hluboké černozemi"), WATER)
    arrow(d, 150, 399, 114, 368)
    arrow(d, 290, 399, 326, 368)
    box(14, 268, 200, 98, "Listy zavřou průduchy", ("neuniká voda, ale ani", "nevstupuje CO₂", "potřebný k růstu"), PALE)
    box(226, 268, 200, 98, "Porost se zahřívá", ("chybí chlazení výparem,", "Ruzyně 2018: 36,1 °C", "proti 26,9 °C se závlahou"), LOSS)
    arrow(d, 114, 267, 114, 238)
    arrow(d, 326, 267, 326, 238)
    box(14, 138, 200, 98, "Před kvetením", ("méně klasů a kvítků,", "horko poškodí pyl", "a zrno se nezaloží"), INK)
    box(226, 138, 200, 98, "Po odkvětu", ("růst zrna skončí dřív", "a zrno zůstane", "malé a lehké"), INK)
    arrow(d, 114, 137, 170, 106)
    arrow(d, 326, 137, 270, 106)
    box(70, 40, 300, 64, "Nižší výnos", ("méně zrn nebo lehčí zrna",), LOSS)
    text(d, 14, 12, "Závlaha přerušuje cestu u kořenů, ranější odrůda u kvetení.", 12.5)
    save(d, "cesta.svg", "Jak se sucho a horko promítnou do výnosu pšenice",
         "Málo deště nedoplní zásobu vody v půdě, teplý a suchý vzduch bere z porostu víc vody. Když kořeny nestačí dodávat vodu, listy zavřou průduchy a porost se zahřívá, v Ruzyni v roce 2018 na 36,1 °C proti 26,9 °C se závlahou. Před kvetením ubude klasů a kvítků a horko poškodí pyl, po odkvětu skončí růst zrna dřív. Výsledkem je méně zrn nebo lehčí zrna.")


GROUPS = (("teplo i sucho", "teplo i sucho", LOSS), ("jen teplo", "jen teplo", HexColor("#e0a37c")), ("jen sucho", "jen sucho", WATER), ("ostatní", "ostatní roky", PALE))


def grouped():
    d = canvas(436, "Kdy v Česku chybí nejvíc pšenice")
    text(d, 14, 392, "Odchylka výnosu od obvyklé úrovně v %, 1961–2025", 13, MUTED)
    text(d, 14, 376, "Roky dělí počasí května a června.", 13, MUTED)
    px = lambda v: 268 + v * 6.4
    for v in (-20, -10, 0, 10, 20):
        line(d, px(v), 56, px(v), 356, MUTED if v == 0 else GRID)
        text(d, px(v), 38, cz(v, 0), 12, MUTED, anchor="middle")
    rows = table("roky.csv")
    for i, (key, name, color) in enumerate(GROUPS):
        y, own = 318 - i * 76, OWN["skupiny"][key]
        text(d, 14, y + 6, name, 13, bold=True)
        text(d, 14, y - 11, f"{own['let']} let", 12.5, MUTED)
        values = [float(r["odchylka_procent"]) for r in rows if r["skupina"] == key and r["rok"] != "2026"]
        for v in values:
            dot(d, px(v), y + 12, color, 5)
        span(d, px(own["rozpeti95"][0]), px(own["rozpeti95"][1]), y - 10)
        square(d, px(own["prumer"]), y - 10, INK, 5)
        text(d, px(own["rozpeti95"][1]) + 9, y - 14, signed(own["prumer"], 0) + " %", 13, bold=True)
    this = next(float(r["odchylka_procent"]) for r in rows if r["rok"] == "2026")
    ring(d, px(this), 330, LOSS, 5)
    text(d, px(this), 342, "2026", 12, anchor="middle")
    square(d, 22, 14, INK, 5)
    text(d, 34, 10, "průměr skupiny s 95% rozpětím", 12.5)
    ring(d, 262, 14, LOSS, 5)
    text(d, 273, 10, "odhad roku 2026", 12.5)
    save(d, "skupiny.svg", "Odchylka českého výnosu pšenice podle počasí května a června",
         "; ".join(f"{name}: {OWN['skupiny'][key]['let']} let, průměr {signed(OWN['skupiny'][key]['prumer'], 1)} %, rozpětí {cz(OWN['skupiny'][key]['rozpeti95'][0])} až {cz(OWN['skupiny'][key]['rozpeti95'][1])} %" for key, name, _ in GROUPS) + f". Odhad roku 2026, teplého i suchého, {cz(this)} %.")


def regions():
    d = canvas(420, "Suché roky v českých oblastech")
    text(d, 14, 376, "Výnos pšenice proti průměru pěti předchozích let, v %", 13, MUTED)
    rows = {int(r["rok"]): r for r in table("vynosy-oblasti.csv")}
    px = lambda v: 424 + v * 9.4
    for v in (-30, -20, -10, 0):
        line(d, px(v), 56, px(v), 360, MUTED if v == 0 else GRID)
        text(d, px(v), 38, cz(v, 0), 12, MUTED, anchor="middle")
    change = {y: {k: 100 * (float(rows[y][k]) / (sum(float(rows[p][k]) for p in range(y - 5, y)) / 5) - 1) for k in rows[y] if k not in ("rok", "Praha")} for y in (2012, 2018)}
    for i, name in enumerate(sorted(change[2012], key=change[2012].get)):
        y = 338 - i * 42
        text(d, 14, y - 4, name, 13)
        a, b = change[2012][name], change[2018][name]
        line(d, px(a), y, px(b), y, GRID, 3)
        dot(d, px(a), y, LOSS, 7)
        square(d, px(b), y, WATER, 6)
        text(d, px(a) + (-11 if a < b else 11), y - 4, cz(a, 0), 12.5, bold=True, anchor="end" if a < b else "start")
        text(d, px(b) + (11 if a < b else -11), y - 4, cz(b, 0), 12.5, bold=True, anchor="start" if a < b else "end")
    dot(d, 22, 14, LOSS, 7)
    text(d, 35, 10, "rok 2012", 12.5)
    square(d, 122, 14, WATER, 6)
    text(d, 135, 10, "rok 2018", 12.5)
    save(d, "oblasti.svg", "Výnos pšenice v sedmi českých oblastech v letech 2012 a 2018 proti pěti předchozím rokům",
         ", ".join(f"{k}: 2012 {cz(change[2012][k], 0)} %, 2018 {cz(change[2018][k], 0)} %" for k in sorted(change[2012], key=change[2012].get)) + ".")


def timing():
    d = canvas(366, "Stejné horko v různé době")
    text(d, 14, 322, "Změna proti neohřáté pšenici v %", 13, MUTED)
    px = lambda v: 424 + v * 5.4
    for v in (-40, -30, -20, -10, 0):
        line(d, px(v), 56, px(v), 306, MUTED if v == 0 else GRID)
        text(d, px(v), 38, cz(v, 0), 12, MUTED, anchor="middle")
    for i, r in enumerate(DATA["dobaHorka"]["hodnoty"]):
        y = 278 - i * 62
        text(d, 14, y + 8, r["doba"], 12.5, bold=True)
        text(d, 14, y - 8, r["pokus"], 12, MUTED)
        color = LOSS if r["velicina"] == "výnos" else WATER
        if r["od"] == r["do"]:
            (ring if "není" in r["zdroj"] else dot)(d, px(r["do"]), y, color, 7)
            text(d, px(r["do"]) - 12, y - 5, f"{cz(r['do'], 0)} %", 13, bold=True, anchor="end")
        else:
            bar(d, px(r["od"]), y - 8, px(r["do"]) - px(r["od"]), 16, color)
            text(d, px(r["do"]) + 7, y - 5, f"{cz(r['od'], 0)} až {cz(r['do'], 0)} %", 13, bold=True)
    bar(d, 14, 8, 16, 12, LOSS)
    text(d, 36, 9, "výnos čtyř odrůd", 12.5)
    dot(d, 166, 14, WATER, 6)
    text(d, 178, 9, "hmotnost zrna jedné odrůdy", 12.5)
    save(d, "doba-horka.svg", "Účinek krátkého horka na pšenici podle vývojové fáze",
         "Výnos čtyř odrůd po jednom dni s 35 °C: těsně před kvetením −35 až −18 %, 7 až 10 dní po kvetení −30 až −19 %. Hmotnost zrna po čtyřech dnech s 38 °C: 5 dní po odkvětu −4 %, neprůkazně, 23 dní po odkvětu −15 %.")


def irrigation():
    d = canvas(470, "Voda od kvetení a výnos v Ruzyni")
    text(d, 14, 426, "Tuny zrna na hektar, průměr parcel a jejich odchylka", 13, MUTED)
    bottom, scale = 86, 35
    for v in (0, 2, 4, 6, 8):
        line(d, 40, bottom + v * scale, 430, bottom + v * scale)
        text(d, 34, bottom + v * scale - 4, str(v), 12, MUTED, anchor="end")
    parts = []
    for i, r in enumerate(DATA["ruzyne"]["hodnoty"]):
        x = 48 + i * 97
        for j, (key, color) in enumerate((("bezDeste", LOSS), ("jenDest", PALE), ("zavlaha", WATER))):
            value, spread = r[key]
            bar(d, x + j * 28, bottom, 26, value * scale, color)
            line(d, x + j * 28 + 13, bottom + (value - spread) * scale, x + j * 28 + 13, bottom + (value + spread) * scale, INK, 2)
            text(d, x + j * 28 + 13, bottom + (value + spread) * scale + 6, cz(value), 12, bold=True, anchor="middle")
        text(d, x + 41, bottom - 18, r["odruda"], 12.5, anchor="middle")
        text(d, x + 41, bottom - 34, str(r["rok"]), 12.5, MUTED, anchor="middle")
        parts.append(f"{r['odruda']} {r['rok']}: déšť zachycený {cz(r['bezDeste'][0], 2)}, jen déšť {cz(r['jenDest'][0], 2)}, déšť a závlaha {cz(r['zavlaha'][0], 2)}")
    for x, color, name in ((14, LOSS, "déšť zachycený"), (152, PALE, "jen déšť"), (250, WATER, "déšť a závlaha")):
        bar(d, x, 14, 13, 13, color)
        text(d, x + 19, 15, name, 12.5)
    save(d, "zavlaha.svg", "Výnos ozimé pšenice v Praze-Ruzyni podle množství vody od kvetení", "Tuny na hektar. " + ". ".join(parts) + ".")


def climate():
    d = canvas(552, "Květen a červen v Česku 1961 až 2026")
    rows = table("roky.csv")
    px = lambda year: 50 + (int(year) - 1961) * 5.8
    for title, column, bottom, scale, low, ticks, digits in (
            ("Průměrná teplota ve °C", "teplota_kveten_cerven", 298, 27, 12, (12, 14, 16, 18), 1),
            ("Srážky minus možný výpar v mm", "bilance_kveten_cerven", 62, 0.6, -230, (-200, -100, 0), 0)):
        y = lambda v: bottom + (v - low) * scale
        means = OWN["pocasi"][column]
        text(d, 14, y(ticks[-1]) + (44 if digits else 52), title, 13, MUTED)
        text(d, 14, y(ticks[-1]) + (26 if digits else 34), "Průměr: " + ", ".join(f"{k} {cz(means[k], digits)}" for k in ("1961–1990", "1996–2025")), 12.5, bold=True)
        for v in ticks:
            line(d, 48, y(v), 432, y(v))
            text(d, 42, y(v) - 4, cz(v, 0), 12, MUTED, anchor="end")
        points = [(px(r["rok"]), y(float(r[column]))) for r in rows]
        for a, b in zip(points, points[1:]):
            line(d, *a, *b, PALE, 1.4)
        for r, (x, height) in zip(rows, points):
            hit = r["skupina"] == "teplo i sucho"
            (dot if not hit else square)(d, x, height, LOSS if hit else PALE, 4.4 if hit else 3.6)
        for name, a, b in (("1961–1990", 1961, 1990), ("1996–2025", 1996, 2025)):
            line(d, px(a), y(means[name]), px(b), y(means[name]), INK, 2, [5, 4])
    for year in (1961, 1970, 1980, 1990, 2000, 2010, 2020):
        text(d, px(year), 40, str(year), 12, MUTED, anchor="middle" if year > 1961 else "start")
    square(d, 22, 14, LOSS, 5)
    text(d, 34, 10, "teplo i sucho", 12.5)
    line(d, 150, 14, 174, 14, INK, 2, [5, 4])
    text(d, 180, 10, "průměr 30 let", 12.5)
    w = OWN["pocasi"]
    save(d, "vyvoj-pocasi.svg", "Teplota a vláhová bilance května a června v Česku v letech 1961 až 2026",
         f"Průměrná teplota vzrostla z {cz(w['teplota_kveten_cerven']['1961–1990'])} °C v letech 1961 až 1990 na {cz(w['teplota_kveten_cerven']['1996–2025'])} °C v letech 1996 až 2025. Srážky minus možný výpar klesly z {cz(w['bilance_kveten_cerven']['1961–1990'], 0)} na {cz(w['bilance_kveten_cerven']['1996–2025'], 0)} mm.")


def human():
    d = canvas(478, "Kolik přidal lidský vliv na klima")
    text(d, 14, 434, "Květen a červen v Česku 2001–2020, rozdíl ve °C", 13, MUTED)
    own = OWN["lidskyVlivKvetenCerven"]
    px = lambda v: 100 + v * 170
    for v in (0, 0.5, 1, 1.5):
        line(d, px(v), 336, px(v), 418, MUTED if v == 0 else GRID)
        text(d, px(v), 318, cz(v), 12, MUTED, anchor="middle")
    line(d, px(own["nejmene"]), 370, px(own["nejvice"]), 370, GRID, 3)
    for v in own["modely"].values():
        ring(d, px(v), 370, WATER, 5)
    line(d, px(own["prumer"]), 356, px(own["prumer"]), 384, LOSS, 3)
    text(d, px(own["prumer"]), 394, f"průměr +{cz(own['prumer'])} °C", 13, bold=True, anchor="middle")
    line(d, 14, 296, 426, 296, MUTED)
    text(d, 14, 272, "Změna výnosu nebo produkce pšenice v %", 13, MUTED)
    qx = lambda v: 424 + v * 21
    for v in (-10, -8, -6, -4, -2, 0):
        line(d, qx(v), 70, qx(v), 256, MUTED if v == 0 else GRID)
        text(d, qx(v), 52, cz(v, 0), 12, MUTED, anchor="middle")
    for i, r in enumerate(DATA["podilCloveka"]["hodnoty"]):
        y = 224 - i * 60
        for j, row in enumerate((r["misto"].replace("Severní ", ""), r["plodina"].split(", ")[-1])):
            text(d, 14, y + 8 - 16 * j, row, 12.5 if j == 0 else 12, INK if j == 0 else MUTED, bold=j == 0)
        if "od" in r:
            span(d, qx(r["od"]), qx(r["do"]), y, LOSS, 2)
        dot(d, qx(r["stred"]), y, LOSS, 6)
        text(d, qx(r["stred"]) - (18 if "od" in r else 12), y - 5, f"{cz(r['stred'])} %", 13, bold=True, anchor="end")
    ring(d, 22, 20, WATER, 5)
    text(d, 33, 16, "jeden klimatický model", 12.5)
    dot(d, 212, 20, LOSS, 6)
    text(d, 224, 16, "výsledek studie výnosů", 12.5)
    save(d, "podil-cloveka.svg", "Lidský vliv na teplotu května a června v Česku a na výnos pšenice v Německu a Kazachstánu",
         f"Patnáct klimatických modelů: květen a červen 2001 až 2020 v Česku jsou s lidským vlivem v průměru o {cz(own['prumer'])} °C teplejší, rozpětí {cz(own['nejmene'])} až {cz(own['nejvice'])} °C. Výnos ozimé pšenice v Německu 2018 až 2020 −0,4 %, rozpětí −0,7 až −0,1 %. Severní Kazachstán 2000 až 2019 −6,2 a −8,2 % podle dvou modelů.")


def outlook():
    d = canvas(560, "Výhled pro pšenici")
    text(d, 14, 516, "Podíl světových polí pšenice, která během tří let", 13, MUTED)
    text(d, 14, 500, "zasáhne velmi vážný nedostatek vody, v %", 13, MUTED)
    left, scale = 184, 2.75
    for v in (0, 20, 40, 60, 80):
        line(d, left + v * scale, 196, left + v * scale, 486)
        text(d, left + v * scale, 178, str(v), 12, MUTED, anchor="middle")
    names = {"nízké emise (RCP2.6)": "nízké emise", "střední emise (RCP4.5)": "střední emise", "velmi vysoké emise (RCP8.5)": "velmi vysoké emise"}
    parts = []
    for i, r in enumerate(DATA["vyhled"]["sucho"]["hodnoty"]):
        y = 452 - i * 58
        text(d, 14, y + 8, names.get(r["scenar"], r["scenar"]), 12.5, bold=True)
        text(d, 14, y - 8, r["obdobi"] + (", " + r["scenar"].split("(")[1][:-1] if "(" in r["scenar"] else ""), 12, MUTED)
        (bar if i == 0 else hatched)(d, left, y - 11, r["stred"] * scale, 22, PALE if i == 0 else LOSS)
        span(d, left + (r["stred"] - r["odchylka"]) * scale, left + (r["stred"] + r["odchylka"]) * scale, y)
        text(d, left + (r["stred"] + r["odchylka"]) * scale + 7, y - 5, cz(r["stred"]), 13, bold=True)
        parts.append(f"{r['obdobi']}, {r['scenar']}: {cz(r['stred'])} ± {cz(r['odchylka'])} %")
    line(d, 14, 158, 426, 158, MUTED)
    text(d, 14, 134, "Průměrný výnos ozimé pšenice v EU, změna v %", 13, MUTED)
    px = lambda v: 330 + v * 14
    for v in (-10, -5, 0, 5):
        line(d, px(v), 46, px(v), 120, MUTED if v == 0 else GRID)
        text(d, px(v), 28, cz(v, 0), 12, MUTED, anchor="middle")
    for i, (name, value) in enumerate(DATA["vyhled"]["vynos"]["hodnoty"]):
        y = 90 - i * 36
        text(d, 14, y + 4, name, 12.5)
        hatched(d, px(min(value, 0)), y - 2, abs(value) * 14, 20, WATER if value > 0 else LOSS)
        text(d, px(value) + (7 if value > 0 else -7), y + 3, signed(value), 13, bold=True, anchor="start" if value > 0 else "end")
    text(d, 14, 6, "Šrafovaně výpočty modelů. EU: 2040–2069 proti 1981–2010.", 12, MUTED)
    save(d, "vyhled.svg", "Výhled nedostatku vody na světových polích pšenice a evropského výnosu",
         "Podíl plochy s velmi vážným nedostatkem vody během tří let. " + ". ".join(parts) + ". Průměrný výnos ozimé pšenice v Evropské unii v letech 2040 až 2069: +4 % s účinkem oxidu uhličitého na růst, −9 % bez něj.")


if __name__ == "__main__":
    for draw in (yields, season, scheme, grouped, regions, timing, irrigation, climate, human, outlook):
        draw()
