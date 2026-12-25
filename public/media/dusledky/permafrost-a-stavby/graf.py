"""Vykreslí grafy a mapu článku Stavby na rozmrzající půdě.

Převzaté hodnoty čte z data.json, kde mají uvedenou původní práci, vlastní výsledky z vypocty.json a obrysy
z mapa-point-lay.json, které vytváří vypocet.py. Vyžaduje ReportLab. Spuštění: python3 graf.py
"""

import json
from pathlib import Path

from reportlab.graphics import renderSVG
from reportlab.graphics.shapes import Circle, Drawing, Line, Path as Shape, Polygon, Rect, String
from reportlab.lib.colors import HexColor

ROOT = Path(__file__).resolve().parent
load = lambda name: json.loads((ROOT / name).read_text(encoding="utf-8"))
DATA, OWN, MAP = load("data.json"), load("vypocty.json"), load("mapa-point-lay.json")
WHITE = HexColor("#ffffff")
INK, MUTED, GRID, PALE = HexColor("#16383b"), HexColor("#455c62"), HexColor("#dce5e2"), HexColor("#aebfc0")
THAW, WARM, COLD, SOIL = HexColor("#b3401f"), HexColor("#e3a587"), HexColor("#2d5f9a"), HexColor("#f3ece3")
WIDTH = 440


class Figure(Drawing):
    """Kresba, která si pamatuje zarovnání textů."""

    def __init__(self, width, height):
        super().__init__(width, height)
        self.__dict__.update(anchors=[])


def cz(value, digits=1):
    return f"{value + 1e-9:.{digits}f}".replace(".", ",").replace("-", "−")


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


def arrow(d, x1, y1, x2, y2, color=MUTED):
    line(d, x1, y1, x2, y2, color, 1.8)
    length = ((x2 - x1) ** 2 + (y2 - y1) ** 2) ** 0.5
    ux, uy = (x2 - x1) / length, (y2 - y1) / length
    bx, by = x2 - 8 * ux, y2 - 8 * uy
    d.add(Polygon([x2, y2, bx - 4 * uy, by + 4 * ux, bx + 4 * uy, by - 4 * ux], fillColor=color, strokeColor=None))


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


def survey():
    v = DATA["prehledDomu"]
    d = canvas(478, "Domy v Point Lay v dubnu 2022")
    text(d, 14, 432, "Každý čtverec je jeden z 54 prohlédnutých domů", 13, MUTED)
    colors = [THAW] * v["zavazne"] + [WARM] * v["mensi"] + [WHITE] * v["bezPotizi"]
    for i, color in enumerate(colors):
        bar(d, 14 + (i // 3) * 23, 402 - (i % 3) * 23, 18, 18, color, MUTED if color is WHITE else None)
    for x, color, label in ((14, THAW, "40 závažné potíže"), (174, WARM, "11 menší"), (274, WHITE, "3 bez potíží")):
        bar(d, x, 324, 13, 13, color, MUTED if color is WHITE else None)
        text(d, x + 19, 326, label, 13, bold=True)
    text(d, 14, 290, "Podíl bytů s danou potíží, v % ze 48", 13, MUTED)
    for i, row in enumerate(v["potize"]):
        y, share = 262 - i * 34, 100 * row["pocet"] / v["bytu"]
        text(d, 210, y - 5, row["nazev"], 13, anchor="end")
        bar(d, 218, y - 10, share * 1.85, 20, THAW)
        text(d, 224 + share * 1.85, y - 5, cz(share, 0), 13, bold=True)
    line(d, 218, 42, 218, 278, MUTED)
    text(d, 14, 14, "Podíly uvádějí obyvatelé nebo správci domů.", 12.5, MUTED)
    save(d, "prehled-domu.svg", "Potíže domů v Point Lay v dubnu 2022",
         "Z 54 domů mělo 40 závažné a 11 menší potíže související s permafrostem, 3 byly bez nich. Ze 48 bytů se 79 procent ve větru hýbe, 77 procent má vadná okna, 73 procent nedovírající dveře, 60 procent plíseň, 50 procent praskliny a zamrzající potrubí, 25 procent prasklou kanalizaci.")


def village_map():
    scale = 206 / MAP["sirkaM"]
    top = MAP["vyskaM"] * scale
    d = canvas(round(top) + 118, "Propady země v Point Lay")
    for x, year in ((8, "1974"), (226, "2019")):
        bar(d, x, 62, 206, top, SOIL)
        for shapes, color in ((MAP["stavby"][year], HexColor("#8d9c9e")), (MAP["propady"][year], THAW)):
            path = Shape(fillColor=color, strokeColor=None)
            for points in shapes:
                path.moveTo(x + points[0][0] * scale, 62 + points[0][1] * scale)
                for px, py in points[1:]:
                    path.lineTo(x + px * scale, 62 + py * scale)
                path.closePath()
            d.add(path)
        text(d, x + 6, 62 + top + 8, year, 15, bold=True)
        text(d, x + 200, 62 + top + 8, f"{cz(OWN['pointLay']['propadyHa'][year], 1)} ha propadů", 13, THAW, bold=True, anchor="end")
    line(d, 14, 44, 14 + 200 * scale, 44, INK, 3)
    text(d, 22 + 200 * scale, 40, "200 m, sever je nahoře", 12.5, MUTED)
    bar(d, 14, 14, 13, 13, THAW)
    text(d, 33, 16, "propady nad ledem", 12.5)
    bar(d, 180, 14, 13, 13, HexColor("#8d9c9e"))
    text(d, 199, 16, "silnice, násypy a budovy", 12.5)
    save(d, "mapa-point-lay.svg", "Propady nad ledovými klíny v Point Lay v letech 1974 a 2019",
         "V roce 1974, před stavbou nové osady, zabíraly propady 1,5 hektaru v drobných skvrnách. V roce 2019 to bylo 4,6 hektaru a největší souvislé propady leží mezi silnicemi a domy osady.")


def distance():
    rows = OWN["pointLay"]["pasy"]
    d = canvas(396, "Propadlá půda podle vzdálenosti", "od silnic a domů v Point Lay")
    text(d, 14, 330, "Podíl plochy, v %", 13, MUTED)
    for v in (0, 10, 20, 30, 40):
        line(d, 40, 92 + v * 5.4, 428, 92 + v * 5.4, MUTED if v == 0 else GRID)
        text(d, 34, 88 + v * 5.4, str(v), 12.5, MUTED, anchor="end")
    for i, row in enumerate(rows):
        x = 46 + i * 64
        bar(d, x, 92, 25, row["1974"] * 5.4, PALE)
        bar(d, x + 27, 92, 25, row["2019"] * 5.4, THAW)
        text(d, x + 12.5, 97 + row["1974"] * 5.4, cz(row["1974"], 0), 12.5, MUTED, anchor="middle")
        text(d, x + 39.5, 97 + row["2019"] * 5.4, cz(row["2019"], 0), 13, THAW, bold=True, anchor="middle")
        text(d, x + 26, 74, f"{row['odM']}–{row['doM']}" if row["doM"] < 400 else "nad 100", 12.5, anchor="middle")
    text(d, 236, 52, "metrů od okraje silnice, násypu nebo budovy", 12.5, MUTED, anchor="middle")
    bar(d, 40, 18, 13, 13, PALE)
    text(d, 59, 20, "1974, před stavbou osady", 12.5)
    bar(d, 240, 18, 13, 13, THAW)
    text(d, 259, 20, "2019", 12.5)
    save(d, "vzdalenost.svg", "Podíl propadlé půdy podle vzdálenosti od zástavby v Point Lay",
         "Do 10 metrů od zástavby se propadlo 5 procent plochy v roce 1974 a 36 procent v roce 2019. Mezi 10 a 20 metry 6 a 27 procent, mezi 20 a 30 metry 8 a 19, mezi 30 a 50 metry 6 a 12, mezi 50 a 100 metry 6 a 9, nad 100 metrů 6 a 11 procent.")


def scheme():
    d = canvas(560, "Jak se dům na zmrzlé půdě nakloní")
    ice = HexColor("#cfe0ee")
    for x, label, color in ((8, "Půda zůstává zmrzlá", COLD), (226, "Půda pod domem taje", THAW)):
        text(d, x + 103, 506, label, 14, color, bold=True, anchor="middle")
        bar(d, x, 226, 206, 150, HexColor("#c9b79f"))
    # Vlevo: vodorovná hranice rozmrzání, vpravo hlubší a nerovná.
    bar(d, 8, 226, 206, 118, ice)
    d.add(Polygon([226, 226, 432, 226, 432, 340, 400, 330, 360, 262, 300, 258, 262, 326, 226, 338], fillColor=ice, strokeColor=None))
    for x in (28, 172):
        d.add(Polygon([x, 336, x + 24, 336, x + 12, 240], fillColor=COLD, strokeColor=None))
    d.add(Polygon([240, 330, 260, 326, 250, 240], fillColor=COLD, strokeColor=None))
    d.add(Polygon([398, 326, 420, 332, 410, 240], fillColor=COLD, strokeColor=None))
    d.add(Polygon([298, 376, 372, 376, 352, 352, 316, 352], fillColor=WHITE, strokeColor=None))
    d.add(Polygon([303, 370, 367, 370, 352, 353, 317, 353], fillColor=HexColor("#7fb0d0"), strokeColor=None))
    for x in (66, 111, 156):
        bar(d, x - 4, 262, 8, 146, HexColor("#8a5a2b"))
    bar(d, 52, 408, 118, 54, HexColor("#f7f3ec"), INK)
    d.add(Polygon([44, 462, 178, 462, 111, 492], fillColor=MUTED, strokeColor=None))
    text(d, 12, 398, "vzduch", 12.5, COLD, bold=True)
    for x in (14, 76, 121, 166):
        arrow(d, x, 388, x + 28, 388, COLD)
    for x, low, up in ((284, 262, 402), (329, 262, 392), (374, 262, 382)):
        d.add(Polygon([x - 4, low, x + 4, low, x + 4, up, x - 4, up], fillColor=HexColor("#8a5a2b"), strokeColor=None))
    d.add(Polygon([270, 405, 388, 378, 400, 431, 282, 458], fillColor=HexColor("#f7f3ec"), strokeColor=INK))
    d.add(Polygon([274, 460, 405, 430, 346, 473], fillColor=MUTED, strokeColor=None))
    d.add(Polygon([392, 376, 432, 376, 432, 402, 416, 398], fillColor=HexColor("#eef4f7"), strokeColor=PALE))
    text(d, 430, 406, "sníh", 12.5, MUTED, bold=True, anchor="end")
    text(d, 351, 338, "voda", 12.5, INK, bold=True, anchor="middle")
    for x in (111, 330):
        text(d, x, 232, "zmrzlá půda", 12.5, COLD, bold=True, anchor="middle")
    steps = (("1", "Teplejší vzduch, dům, potrubí, sníh nebo voda půdu ohřejí."), ("2", "Léto ji rozmrazí hlouběji a roztaje i led v ní."),
             ("3", "Voda odteče a povrch klesne, nejvíc tam, kde ledu bylo nejvíc."), ("4", "Piloty ztratí oporu, dům se nakloní a popraská."))
    for i, (number, label) in enumerate(steps):
        y = 190 - i * 38
        d.add(Circle(24, y, 11, fillColor=INK, strokeColor=None))
        text(d, 24, y - 4.5, number, 13, WHITE, bold=True, anchor="middle")
        text(d, 44, y - 4.5, label, 13)
    text(d, 14, 34, "Tmavě modré klíny jsou podzemní led. Řez je zjednodušený,", 12.5, MUTED)
    text(d, 14, 17, "rozměry neodpovídají skutečnosti.", 12.5, MUTED)
    save(d, "cesta.svg", "Schéma poruchy domu na permafrostu",
         "Vlevo proudí pod domem na pilotách studený vzduch a půda zůstává zmrzlá. Vpravo sníh a voda půdu ohřívají, hranice rozmrzání klesá, led taje, povrch se propadá a dům se naklání.")


def norilsk():
    rows = DATA["norilskPovrch"]["hodnoty"]
    d = canvas(396, "Teplota povrchu půdy v Norilsku")
    text(d, 14, 350, "Bod je průměr, úsečka rozmezí různých míst, ve °C", 13, MUTED)
    px = lambda v: 214 + (v + 6) * 11.6
    for v in (-6, -3, 0, 3, 6, 9, 12):
        line(d, px(v), 56, px(v), 334, INK if v == 0 else GRID, 1.4 if v == 0 else 1)
        text(d, px(v), 38, cz(v, 0), 12.5, MUTED, anchor="middle")
    for i, row in enumerate(rows):
        y, color = 312 - i * 46, COLD if row["prumer"] < -2 else THAW
        text(d, 200, y - 5, row["nazev"], 13, anchor="end")
        line(d, px(row["od"]), y, px(row["do"]), y, color, 3)
        dot(d, px(row["prumer"]), y, color, 6)
        # Bílý podklad oddělí číslo od svislé čáry nuly.
        bar(d, px(row["prumer"]) - 14, y + 9, 28, 14, HexColor("#ffffff"))
        text(d, px(row["prumer"]), y + 11, cz(row["prumer"]), 13, color, bold=True, anchor="middle")
    text(d, px(0), 14, "nad nulou půda taje", 12.5, MUTED, anchor="start")
    save(d, "norilsk-povrch.svg", "Průměrná teplota povrchu půdy na různých plochách v Norilsku",
         "Větraný dům bez závad −3,5 °C, dvory bez hromad sněhu −3,0, větraný dům s poruchami −2,5, dvory se svezeným sněhem −0,5, kanály s teplým potrubím 3,0 a vytápěná podlaha na zemi 7,5 °C.")


def settlements():
    rows = DATA["sidla"]["hodnoty"]
    d = canvas(432, "Klesající stavby v sedmi sídlech")
    text(d, 14, 386, "Podíl bodů na stavbách podle družic 2016–2024, v %", 13, MUTED)
    for i, row in enumerate(rows):
        y, scale = 338 - i * 44, 2.75
        text(d, 134, y + 3, row["misto"], 13.5, bold=True, anchor="end")
        text(d, 134, y - 12, row["zeme"], 12.5, MUTED, anchor="end")
        bar(d, 142, y - 12, 100 * scale, 26, HexColor("#eef2f1"))
        bar(d, 142, y - 12, row["klesa"] * scale, 26, THAW)
        bar(d, 142 + (100 - row["stabilni"]) * scale, y - 12, row["stabilni"] * scale, 26, PALE)
        text(d, 149, y - 4, str(row["klesa"]), 14, WHITE, bold=True)
        text(d, 410, y - 4, str(row["stabilni"]), 14, bold=True, anchor="end")
    for x, color, label in ((14, THAW, "klesá"), (88, HexColor("#eef2f1"), "stoupá nebo nelze určit"), (272, PALE, "beze změny")):
        bar(d, x, 24, 13, 13, color, MUTED)
        text(d, x + 19, 26, label, 13)
    save(d, "sidla.svg", "Podíl klesajících a stabilních bodů na stavbách v sedmi arktických sídlech",
         "Klesá 74 procent bodů v Paulatuku, 63 v Bovaněnkovu, 47 v Inuviku, 42 v Longyearbyenu, 24 v Kangerlussuaqu, 21 v Tuktoyaktuku a 18 v Aklaviku. Stabilních je 23, 9, 34, 28, 47, 48 a 71 procent.")


def development():
    rows = DATA["norilskVyvoj"]["hodnoty"]
    d = canvas(330, "Norilské budovy s tající půdou")
    text(d, 14, 284, "Počet budov podle měření teploty pod nimi", 13, MUTED)
    for v in (0, 100, 200, 300, 400):
        line(d, 48, 48 + v * 0.53, 426, 48 + v * 0.53, MUTED if v == 0 else GRID)
        text(d, 42, 44 + v * 0.53, str(v), 12.5, MUTED, anchor="end")
    for row in rows:
        x = 90 + (row["rok"] - 1989) * 25
        bar(d, x - 26, 48, 52, row["budov"] * 0.53, THAW)
        text(d, x, 54 + row["budov"] * 0.53, str(row["budov"]), 14, bold=True, anchor="middle")
        text(d, x, 28, str(row["rok"]), 13, anchor="middle")
    save(d, "norilsk-vyvoj.svg", "Počet budov v Norilsku, pod nimiž permafrost degradoval",
         "V roce 1989 šlo o 39 budov, v roce 1995 o 145 a v roce 2000 o 393.")


def protection():
    rows = DATA["ochrana"]["hodnoty"]
    d = canvas(400, "Hloubka letního rozmrznutí")
    text(d, 14, 354, "V metrech pod povrchem, bez ochrany a s ochranou", 13, MUTED)
    top, scale = 300, 54
    for v in range(5):
        line(d, 34, top - v * scale, 428, top - v * scale, INK if v == 0 else GRID, 1.6 if v == 0 else 1)
        text(d, 27, top - 4 - v * scale, str(v), 12.5, MUTED, anchor="end")
    for i, row in enumerate(rows):
        x = 48 + i * 196
        text(d, x + 88, 316, row["misto"], 13.5, bold=True, anchor="middle")
        for k, (value, color) in enumerate(((row["bez"], THAW), (row["s"], COLD))):
            bar(d, x + k * 90, top - value * scale, 78, value * scale, color)
            text(d, x + k * 90 + 39, top - value * scale + 9, f"{cz(value)} m", 14, WHITE, bold=True, anchor="middle")
        text(d, x, 52, row["bezNazev"], 12.5, THAW, bold=True)
        text(d, x, 34, row["sNazev"], 12.5, COLD, bold=True)
    text(d, 14, 10, "Červeně bez ochrany, modře s ochranou.", 12.5, MUTED)
    save(d, "ochrana.svg", "Hloubka letního rozmrznutí půdy s ochranou a bez ní",
         "V Pej-lu-che v Tibetu rozmrzala volná půda do 3,7 metru a pod domem se vzduchovou mezerou do 1,2 metru. V Prudhoe Bay sahalo rozmrznutí pod halou před opravou do 4,0 metru, po instalaci chladicích trubek nejvýš do 1,4 metru.")


def influence():
    sites = OWN["vlivCloveka"]["mista"]
    d = canvas(350, "O kolik sídla oteplil lidský vliv")
    text(d, 14, 304, "Průměr let 2011–2020 proti klimatu bez lidského vlivu, ve °C", 13, MUTED)
    px = lambda v: 130 + v * 48
    for v in range(7):
        line(d, px(v), 62, px(v), 288, INK if v == 0 else GRID)
        text(d, px(v), 42, f"+{v}" if v else "0", 12.5, MUTED, anchor="middle")
    for i, name in enumerate(("Point Lay", "Longyearbyen", "Norilsk", "Jakutsk")):
        y, (low, middle, high) = 260 - i * 54, sites[name]["teplota_c"]["rozdil"]
        text(d, 118, y - 5, name, 13.5, bold=True, anchor="end")
        line(d, px(low), y, px(high), y, THAW, 2.5, [5, 4])
        ring(d, px(middle), y, THAW, 6)
        text(d, px(middle), y + 12, cz(middle), 13.5, THAW, bold=True, anchor="middle")
    text(d, 14, 14, "Kroužek je medián 15 modelů, úsečka 10. až 90. percentil.", 12.5, MUTED)
    save(d, "vliv-cloveka.svg", "Oteplení vzduchu ve čtyřech sídlech připadající na lidský vliv",
         "Point Lay 2,9 °C s rozmezím 2,1 až 4,4, Longyearbyen 2,4 s rozmezím 1,5 až 5,5, Norilsk 2,1 s rozmezím 1,4 až 3,4 a Jakutsk 2,0 s rozmezím 1,5 až 3,0.")


def outlook():
    d = canvas(420, "Škody na budovách v Arktidě", "do let 2055–2064")
    text(d, 14, 354, "Miliardy dolarů v cenách roku 2024", 13, MUTED)
    py = lambda v: 66 + v * 0.66
    for v in (0, 100, 200, 300, 400):
        line(d, 48, py(v), 428, py(v), MUTED if v == 0 else GRID)
        text(d, 42, py(v) - 4, str(v), 12.5, MUTED, anchor="end")
    names = {"celkem": "Celkem", "RUS": "Rusko", "USA": "Aljaška", "CAN": "Kanada"}
    for i, key in enumerate(names):
        for k, (scenario, color) in enumerate((("SSP245", COLD), ("SSP585", THAW))):
            values = OWN["vyhled"][scenario]
            low, middle, high = values["celkemMldUsd2024"] if key == "celkem" else values["zeme"][key]
            x = 72 + i * 96 + k * 36
            line(d, x, py(low), x, py(high), color, 2.5, [5, 4])
            for v in (low, high):
                line(d, x - 6, py(v), x + 6, py(v), color, 2.5)
            ring(d, x, py(middle), color, 6)
            if middle > 10:
                text(d, x + (-10 if k == 0 else 10), py(middle) - 5, cz(middle, 0), 13, color, bold=True, anchor="end" if k == 0 else "start")
        text(d, 90 + i * 96, 46, names[key], 13.5, bold=True, anchor="middle")
    ring(d, 22, 20, COLD, 6)
    text(d, 34, 16, "střední emise", 13)
    ring(d, 148, 20, THAW, 6)
    text(d, 160, 16, "velmi vysoké emise", 13)
    save(d, "vyhled.svg", "Odhad škod na budovách kvůli tání permafrostu v polovině století",
         "Při středních emisích 76 miliard dolarů celkem s rozmezím 3 až 260, z toho Rusko 69. Při velmi vysokých emisích 261 miliard s rozmezím 17 až 379, z toho Rusko 205, Aljaška 22 a Kanada 17.")


if __name__ == "__main__":
    for figure in (survey, village_map, distance, scheme, norilsk, settlements, development, protection, influence, outlook):
        figure()
