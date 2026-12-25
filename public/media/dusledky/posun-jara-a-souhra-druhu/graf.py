"""Vykreslí grafy článku Posun jara a souhra druhů.

Převzaté hodnoty čte z data.json, kde mají uvedenou původní práci, vlastní výsledky z vypocty.json,
ceske-teploty.csv, hoge-veluwe.csv a cesti-ptaci.csv, které vytváří vypocet.py.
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
FOOD, NEED, BIRD = HexColor("#2f7d4f"), HexColor("#c2571a"), HexColor("#2d5f9a")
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


def spring_2018():
    d = canvas(452, "Jaro 2018 v Česku den po dni")
    text(d, 14, 408, "Průměrná denní teplota na 39 stanicích, ve °C", 13, MUTED)
    start, end, bottom, scale = date(2018, 3, 1), date(2018, 5, 31), 224, 5

    def px(day):
        return 40 + 386 * (day - start).days / (end - start).days

    def py(value):
        return bottom + (value + 10) * scale

    for v in (-10, 0, 10, 20):
        line(d, 40, py(v), 426, py(v), MUTED if v == 0 else GRID)
        text(d, 34, py(v) - 4, cz(v, 0), 12, MUTED, anchor="end")
    for month, name in ((3, "březen"), (4, "duben"), (5, "květen")):
        if month > 3:
            for low, high in ((58, 160), (224, 380)):
                line(d, px(date(2018, month, 1)), low, px(date(2018, month, 1)), high)
        text(d, px(date(2018, month, 16)), 202, name, 12.5, MUTED, anchor="middle")
    rows = table("ceske-teploty.csv")
    for column, color, width in (("prumer2014_2025_c", MUTED, 1.6), ("rok2018_c", NEED, 2.4)):
        points = [(px(date.fromisoformat("2018-" + r["den"])), py(float(r[column]))) for r in rows]
        for a, b in zip(points, points[1:]):
            line(d, *a, *b, color, width)
    line(d, 44, 389, 68, 389, NEED, 2.4)
    text(d, 74, 385, "rok 2018", 12.5)
    line(d, 150, 389, 174, 389, MUTED, 1.6)
    text(d, 180, 385, "průměr let 2014–2025", 12.5)
    text(d, 14, 172, "Světlé období pro sasanky pod buky", 13, MUTED)
    beech = OWN["okno"]["buk"]
    for y, label, flower, leaf in ((132, "2018", beech["sasanka2018"], beech["strom2018"]), (80, "průměr", beech["sasankaPrumer"], beech["stromPrumer"])):
        a, b = (px(date(2018, 1, 1)) + (day - 1) * 386 / (end - start).days for day in (flower, leaf))
        bar(d, a, y - 9, b - a, 18, HexColor("#f0dfa3") if label == "2018" else WHITE, HexColor("#a8862a"))
        dot(d, a, y, HexColor("#8a5aa8"), 6)
        dot(d, b, y, FOOD, 6)
        text(d, a - 12, y - 4, label, 13, bold=True, anchor="end")
        text(d, b + 12, y - 4, f"{cz(leaf - flower, 0)} dní", 13, bold=True)
    dot(d, 22, 26, HexColor("#8a5aa8"), 6)
    text(d, 33, 22, "rozkvetla polovina sasanek", 12.5)
    dot(d, 218, 26, FOOD, 6)
    text(d, 229, 22, "olistila se polovina buku", 12.5)
    save(d, "jaro-2018.svg", "Teplota jara 2018 v Česku a doba mezi květem sasanek a olistěním buku",
         "Březen 2018 byl chladnější než průměr let 2014 až 2025, duben mnohem teplejší. Sasanky rozkvetly 13. dubna a buky se olistily 22. dubna, tedy po 9 dnech. V průměru let 2014 až 2025 to bylo 6. a 29. dubna, tedy po 23 dnech.")


def windows():
    d = canvas(470, "Kolik dní mají jarní byliny na světle")
    text(d, 14, 426, "Dny od rozkvětu sasanky do olistění stromu", 13, MUTED)
    for bottom, tree, name in ((248, "buk", "Pod buky (27 míst)"), (44, "dub", "Pod duby (26 míst)")):
        r, scale = OWN["okno"][tree], 3.5
        text(d, 40, bottom + 152, name, 14, bold=True)
        for v in (0, 10, 20, 30, 40):
            line(d, 40, bottom + v * scale, 428, bottom + v * scale)
            text(d, 34, bottom + v * scale - 4, str(v), 12, MUTED, anchor="end")
        for i, (year, value) in enumerate(r["rocne"].items()):
            x = 45 + i * 32
            bar(d, x, bottom, 25, value * scale, NEED if year == "2018" else HexColor("#8fb7a0"))
            text(d, x + 12.5, bottom + 5, cz(value, 0), 12, WHITE if year == "2018" else INK, bold=True, anchor="middle")
            text(d, x + 12.5, bottom - 16, year[2:], 12, MUTED, anchor="middle")
        line(d, 40, bottom + r["prumerLet"] * scale, 428, bottom + r["prumerLet"] * scale, INK, 1.5, [5, 4])
    line(d, 60, 12, 84, 12, INK, 1.5, [5, 4])
    text(d, 90, 8, "průměr let 2014–2025", 12, MUTED)
    text(d, 240, 8, "roky jsou zkrácené, 18 je 2018", 12, MUTED)
    save(d, "svetla-obdobi.svg", "Počet dní mezi rozkvětem sasanky a olistěním buku a dubu v Česku",
         "Pod buky 27, 19, 21, 30, 9, 19, 23, 28, 26, 26, 27 a 20 dní v letech 2014 až 2025, nejméně v roce 2018. Pod duby 36, 28, 34, 39, 14, 30, 32, 38, 36, 36, 33 a 28 dní.")


def path_scheme():
    d = canvas(560, "Cesta od teplejšího jara k mláďatům")
    bar(d, 90, 474, 260, 42, WHITE, NEED)
    text(d, 220, 490, "Jaro se oteplí o 1 °C", 14, bold=True, anchor="middle")
    top = ((14, "Stromy a housenky", ("řídí je teplota", "až do května"), "asi o 6 dní dřív", FOOD), (155, "Hnízdění sýkor", ("teplota do dubna", "a délka dne"), "asi o 3 dny dřív", BIRD),
           (296, "Porody srn", ("řídí je hlavně", "délka dne"), "beze změny", MUTED))
    for x, head, rows, result, color in top:
        arrow(d, 220 + (x - 155) * 0.45, 473, x + 65, 439)
        bar(d, x, 344, 130, 92, WHITE, color)
        text(d, x + 65, 416, head, 13, bold=True, anchor="middle")
        for i, row in enumerate(rows):
            text(d, x + 65, 398 - 15 * i, row, 12, MUTED, anchor="middle")
        text(d, x + 65, 357, result, 13, color, bold=True, anchor="middle")
        arrow(d, x + 65, 343, 220 + (x - 155) * 0.45, 315)
    bar(d, 60, 260, 320, 52, WHITE, NEED)
    text(d, 220, 290, "Potrava vrcholí dřív, než je jí nejvíc třeba", 13.5, bold=True, anchor="middle")
    text(d, 220, 271, "mláďata mají méně potravy nebo horší pastvu", 12, MUTED, anchor="middle")
    arrow(d, 220, 259, 220, 235)
    bar(d, 60, 190, 320, 42, WHITE, NEED)
    text(d, 220, 206, "Z opožděných mláďat přežije méně", 14, bold=True, anchor="middle")
    arrow(d, 150, 189, 112, 159)
    arrow(d, 290, 189, 328, 159)
    for x, head, rows, color in ((14, "Počet zvířat se drží", ("zbylá mláďata mají", "méně soupeřů"), FOOD), (232, "Zvířat ubývá", ("chybí náhradní potrava", "nebo druhá snůška"), NEED)):
        bar(d, x, 84, 194, 72, WHITE, color)
        text(d, x + 97, 135, head, 14, bold=True, anchor="middle")
        for i, row in enumerate(rows):
            text(d, x + 97, 116 - 16 * i, row, 12.5, MUTED, anchor="middle")
    for i, row in enumerate(("Posuny o 6 a 3 dny platí pro nizozemský park Hoge Veluwe.", "Jinde se citlivost liší a potrava může růst souběžně s potřebou.")):
        text(d, 14, 50 - 18 * i, row, 12.5)
    save(d, "cesta.svg", "Jak se teplejší jaro dostane k mláďatům",
         "Oteplení jara o 1 °C uspíší v parku Hoge Veluwe vrchol housenek asi o 6 dní a hnízdění sýkor asi o 3 dny. Porody srn se neposunou, protože je řídí hlavně délka dne. Potrava pak vrcholí dřív, než je jí nejvíc třeba, a z opožděných mláďat přežije méně. Počet zvířat se přesto udrží, když zbylá mláďata mají méně soupeřů. Klesá, když chybí náhradní potrava nebo druhá snůška.")


def recruits():
    d = canvas(478, "Kdy se sýkorám vyplatilo hnízdit")
    text(d, 14, 434, "Počet potomků, kteří později sami zahnízdili,", 13, MUTED)
    text(d, 14, 417, "proti průměru všech hnízd téhož roku", 13, MUTED)
    left, scale, bottom = 172, 152, 62
    for v in (0, 0.5, 1, 1.5):
        x = left + v * scale
        line(d, x, bottom, x, 398, INK if v == 1 else GRID, 1.5 if v == 1 else 1, [5, 4] if v == 1 else None)
        text(d, x, bottom - 17, cz(v, 1), 12, MUTED, anchor="middle")
    labels = ("10 a víc dní napřed", "5–10 dní napřed", "do 5 dní napřed", "do 5 dní pozdě", "5–10 dní pozdě", "10–15 dní pozdě", "15–20 dní pozdě", "20–25 dní pozdě", "25 a víc dní pozdě")
    for i, (label, r) in enumerate(zip(labels, OWN["potomci"]["tridy"], strict=True)):
        y = 380 - i * 36
        color = NEED if r["horni"] < 1 else FOOD if r["dolni"] > 1 else MUTED
        text(d, 14, y + 1, label, 12.5, bold=True)
        text(d, 14, y - 13, f"{r['hnizd']} hnízd", 11, MUTED)
        line(d, left + r["dolni"] * scale, y, left + r["horni"] * scale, y, color, 2.5)
        dot(d, left + r["pomer"] * scale, y, color, 6)
        text(d, left + r["pomer"] * scale, y + 9, cz(r["pomer"], 2), 12, bold=True, anchor="middle")
    text(d, 14, 22, "1,0 je průměr roku. Vodorovná čára: 95% interval.", 12, MUTED)
    text(d, 14, 6, "Napřed a pozdě: potřeba mláďat vůči vrcholu housenek.", 12, MUTED)
    values = ", ".join(f"{label} {cz(r['pomer'], 2)}" for label, r in zip(labels, OWN["potomci"]["tridy"]))
    save(d, "potomci-sykor.svg", "Úspěch hnízd sýkory koňadry podle načasování vůči housenkám", f"Poměr k průměru roku: {values}.")


def success():
    d = canvas(400, "Souhra a nesoulad u čtyř druhů")
    text(d, 14, 356, "Podíl jedinců nebo květů, které uspěly, v procentech", 13, MUTED)
    left, scale = 190, 2.3
    for v in (0, 25, 50, 75, 100):
        line(d, left + v * scale, 54, left + v * scale, 344)
        text(d, left + v * scale, 37, str(v), 12, MUTED, anchor="middle")
    for i, r in enumerate(DATA["uspech"]["hodnoty"]):
        y = 312 - i * 72
        text(d, 14, y + 16, r["druh"], 13, bold=True)
        for dy, key, label, color in ((-7, "souhra", "popisSouhra", FOOD), (-29, "nesoulad", "popisNesoulad", NEED)):
            text(d, left - 8, y + dy + 3, r[label], 12, anchor="end")
            bar(d, left, y + dy - 3, r[key] * scale, 18, color)
            inside = r[key] > 15
            text(d, left + r[key] * scale + (-6 if inside else 6), y + dy + 2, cz(r[key], 0), 12.5, WHITE if inside else INK, bold=True, anchor="end" if inside else "start")
        text(d, left + 4, y + 16, r["vysledek"], 12, MUTED)
    bar(d, 14, 9, 13, 13, FOOD)
    text(d, 33, 10, "dobré načasování", 12.5)
    bar(d, 170, 9, 13, 13, NEED)
    text(d, 189, 10, "špatné načasování", 12.5)
    save(d, "ctyri-druhy.svg", "Úspěch čtyř druhů při dobrém a špatném načasování",
         "Housenky píďalky: 60 % přežilo při vylíhnutí po vyrašení dubu, 2 % při vylíhnutí čtyři dny před ním. Srnčata: 50 % a 24 %. Semena dymnivky: 60 % a 30 %. Týdenní přežití zajíce měnivého: 96 % a 89 %.")


def shifts():
    d = canvas(400, "Potrava a její spotřebitelé", "se neposouvají stejně")
    text(d, 14, 334, "O kolik dní za desetiletí nastávají dřív", 13, MUTED)
    left, scale = 190, 27
    for v in (0, 2, 4, 6, 8):
        line(d, left + v * scale, 58, left + v * scale, 322, MUTED if v == 0 else GRID)
        text(d, left + v * scale, 41, str(v), 12, MUTED, anchor="middle")
    veluwe = OWN["hogeVeluwe"]["posunZaDesetileti1985_2020"]
    for i, r in enumerate(DATA["posuny"]["hodnoty"]):
        y = 296 - i * 53
        food, eater = r["potravaPosun"], r["spotrebitelPosun"]
        if food is None:
            food, eater = -veluwe["housenky"]["smernice"][0], -veluwe["potreba"]["smernice"][0]
        text(d, 14, y + 3, r["misto"], 13, bold=True)
        text(d, 14, y - 13, r["obdobi"], 12, MUTED)
        a, b = left + food * scale, left + eater * scale
        line(d, a, y, b, y, HexColor("#c3cfcb"), 4)
        dot(d, a, y, FOOD, 7)
        dot(d, b, y, BIRD, 7)
        right = food > eater
        text(d, a, y + (11 if right else -21), r["potrava"], 12, FOOD, bold=True, anchor="middle" if food < 7 else "end")
        text(d, b if eater else b + 6, y + (-21 if right else 11), r["spotrebitel"], 12, BIRD, bold=True, anchor="middle" if eater else "start")
    dot(d, 22, 14, FOOD, 6)
    text(d, 33, 10, "potrava nebo její ukazatel", 12.5)
    dot(d, 218, 14, BIRD, 6)
    text(d, 229, 10, "spotřebitel", 12.5)
    save(d, "posuny-dvojic.svg", "Posun jara u potravy a u jejích spotřebitelů na pěti místech",
         "Lužní les na Dyji: rašení dubu o 2,0 dne za desetiletí dřív, sýkory o 1,4. Wytham: housenky 2,5, sýkory 2,7. Hoge Veluwe: housenky 4,1, sýkory 3,1. Champagne: květ révy 6, porody srn beze změny. Jezero Washington: řasy 8, perloočky beze změny.")


def development():
    d = canvas(520, "Nesoulad kolísá a sýkor neubývá")
    text(d, 14, 476, "Hoge Veluwe: o kolik dní přišla potřeba mláďat", 13, MUTED)
    text(d, 14, 460, "později než vrchol housenek", 13, MUTED)

    def px(year):
        return 42 + (year - 1982) * 8.8

    bottom, scale = 266, 5
    zero = bottom + 15 * scale
    for v in (-10, 0, 10, 20):
        line(d, 42, zero + v * scale, 430, zero + v * scale, INK if v == 0 else GRID)
        text(d, 36, zero + v * scale - 4, cz(v, 0), 12, MUTED, anchor="end")
    for year, value in OWN["hogeVeluwe"]["nesoulad"].items():
        x = px(int(year))
        line(d, x, zero, x, zero + value * scale, NEED if value > 0 else BIRD, 4)
        if year in ("2007", "2017"):
            text(d, x, zero + value * scale + (5 if value > 0 else -14), f"{year}: {cz(value)}", 12, bold=True, anchor="middle")
    text(d, 14, 230, "Česko: početnost sýkory koňadry, rok 1982 = 100", 13, MUTED)
    bottom, scale = 46, 1.1
    for v in (0, 50, 100, 150):
        line(d, 42, bottom + v * scale, 430, bottom + v * scale)
        text(d, 36, bottom + v * scale - 4, str(v), 12, MUTED, anchor="end")
    points = []
    for r in table("cesti-ptaci.csv"):
        value, error = float(r["sýkora koňadra"]), 1.96 * float(r["sýkora koňadra, směrodatná chyba"])
        x, y = px(int(r["rok"])), bottom + value * scale
        line(d, x, y - error * scale, x, y + error * scale, HexColor("#a9bfd8"), 3)
        points.append((x, y))
    for a, b in zip(points, points[1:]):
        line(d, *a, *b, BIRD, 2)
    for year in (1985, 1995, 2005, 2015, 2025):
        text(d, px(year), 27, str(year), 12, MUTED, anchor="middle")
    text(d, 14, 8, "Svislé čáry dole: 95% interval odhadu.", 12, MUTED)
    save(d, "vyvoj.svg", "Nesoulad v Hoge Veluwe a početnost sýkory koňadry v Česku",
         "Nesoulad v letech 1985 až 2020 kolísal od −12,5 dne v roce 2017 do 17,6 dne v roce 2007. Průměr činil 3 dny v letech 1985 až 1994, 8 dní v letech 1995 až 2014 a 6 dní v letech 2011 až 2020. Český index sýkory koňadry od roku 1982 v průměru rostl o 0,7 % za rok a v roce 2025 dosáhl 111.")


def human_part():
    d = canvas(330, "Oč lidský vliv posunul jaro v Hoge Veluwe")
    text(d, 14, 286, "Vypočtené dny, průměr let 2001–2020", 13, MUTED)
    left, scale = 156, 30
    for v in (0, 2, 4, 6, 8):
        line(d, left + v * scale, 62, left + v * scale, 268, MUTED if v == 0 else GRID)
        text(d, left + v * scale, 45, str(v), 12, MUTED, anchor="middle")
    share = OWN["podilCloveka"]
    for i, (key, name, note, color) in enumerate((("housenky dřív", "Vrchol housenek", "nastává dřív o", FOOD), ("snůška dřív", "Hnízdění sýkor", "začíná dřív o", BIRD), ("nesoulad navíc", "Nesoulad", "se zvětšil o", NEED))):
        y = 236 - i * 66
        text(d, 14, y + 3, name, 13, bold=True)
        text(d, 14, y - 13, note, 12, MUTED)
        values = [m[key] for m in share["modely"].values()]
        line(d, left + min(values) * scale, y, left + max(values) * scale, y, HexColor("#c3cfcb"), 2)
        for v in values:
            ring(d, left + v * scale, y, color, 4)
        middle = left + share["souhrn"][key]["median"] * scale
        line(d, middle, y - 13, middle, y + 13, INK, 3)
        text(d, middle, y + 18, cz(share["souhrn"][key]["median"]), 13, bold=True, anchor="middle")
    ring(d, 22, 16, MUTED, 4)
    text(d, 32, 12, "jeden klimatický model", 12.5)
    line(d, 200, 8, 200, 24, INK, 3)
    text(d, 209, 12, "prostřední výsledek 15 modelů", 12.5)
    save(d, "podil-oteplovani.svg", "Vypočtený podíl lidského vlivu na posunu jara v Hoge Veluwe",
         "Vrchol housenek je podle prostředního modelu o 4,2 dne dřív, rozpětí 0,3 až 8,4. Hnízdění sýkor o 2,8 dne dřív, rozpětí 0,4 až 4,7. Nesoulad je o 2,0 dne větší, rozpětí −0,1 až 3,7.")


def outlook():
    d = canvas(380, "Výhled nesouladu v Hoge Veluwe")
    text(d, 14, 336, "O kolik dní přijde potřeba později než potrava", 13, MUTED)
    left, scale = 196, 12.4
    for v in (0, 5, 10, 15):
        line(d, left + v * scale, 58, left + v * scale, 322, MUTED if v == 0 else GRID)
        text(d, left + v * scale, 41, str(v), 12, MUTED, anchor="middle")
    veluwe = OWN["hogeVeluwe"]
    rows = [("Průměr let 2001–2020", "měření", veluwe["prumer2001_2020"], False), ("Rok 2007", "měření, největší rozdíl", veluwe["nesoulad"]["2007"], False)]
    rows += [(r["scenar"], f"výpočet pro rok {r['rok']}", r["stred"], True) for r in DATA["vyhled"]["hodnoty"]]
    for i, (name, note, value, calculated) in enumerate(rows):
        y = 298 - i * 44
        text(d, 14, y + 3, name, 12.5, bold=True)
        text(d, 14, y - 12, note, 12, MUTED)
        x = left + value * scale
        if calculated:
            ring(d, x, y, NEED, 6)
        else:
            dot(d, x, y, INK, 7)
        text(d, x - 12, y - 4, cz(value), 13, bold=True, anchor="end")
    line(d, 14, 230, 426, 230, MUTED)
    dot(d, 22, 14, INK, 6)
    text(d, 33, 10, "měření", 12.5)
    ring(d, 106, 14, NEED, 6)
    text(d, 118, 10, "výpočet, jeho 90% interval se vejde do kroužku", 12.5)
    save(d, "vyhled.svg", "Vypočtený nesoulad mezi potřebou sýkor a housenkami do konce století",
         "Průměr let 2001 až 2020 činil 7,1 dne, rok 2007 17,6 dne. Pro rok 2095 vychází 8,0 dne při oteplení o 1,5 °C, 8,7 dne při oteplení o 2 °C a 14,6 dne při velmi vysokých emisích. Pro rok 2075 při středních emisích 10,0 dne.")


if __name__ == "__main__":
    for draw in (spring_2018, windows, path_scheme, recruits, success, shifts, development, human_part, outlook):
        draw()
