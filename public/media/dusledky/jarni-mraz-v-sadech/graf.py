"""Vykreslí grafy článku Jarní mráz a úroda.

Převzaté hodnoty čte z data.json, kde mají uvedený původ, české úrody na strom z urody-csu.csv
a vlastní výsledky z vypocty.json, mrazy-po-letech.csv a duben-2024.csv, které vytváří vypocet.py.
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
FRUIT, LOSS, COLD = HexColor("#2f7d4f"), HexColor("#c2571a"), HexColor("#2d5f9a")
PALE, PALE_COLD, BLOSSOM = HexColor("#8fb7a0"), HexColor("#a9bfd8"), HexColor("#f4d7dd")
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


def harvest():
    d = canvas(382, "Jablka z českých produkčních sadů")
    text(d, 14, 338, "Roční sklizeň v tisících tun", 13, MUTED)
    source = DATA["jablkaProdukcniSady"]
    bottom, scale = 64, 1.72
    for v in (0, 50, 100, 150):
        line(d, 40, bottom + v * scale, 430, bottom + v * scale)
        text(d, 34, bottom + v * scale - 4, str(v), 12, MUTED, anchor="end")
    rows = [(int(y), t / 1000) for y, t in source["tuny"].items()] + [(2026, source["odhad2026"] / 1000)]
    for i, (year, value) in enumerate(rows):
        x = 44 + i * 35
        if year == 2026:
            hatched(d, x, bottom, 28, value * scale, LOSS)
        else:
            bar(d, x, bottom, 28, value * scale, LOSS if year == 2024 else PALE)
        text(d, x + 14, bottom + value * scale + (6 if year == 2026 else -26), cz(value, 0), 12.5, WHITE if year == 2024 else INK, bold=True, anchor="middle")
        text(d, x + 14, bottom - 17, str(year), 12, MUTED, anchor="middle")
    mean = sum(source["tuny"][str(y)] for y in range(2019, 2024)) / 5000
    line(d, 145, bottom + mean * scale, 430, bottom + mean * scale, INK, 1.6, [5, 4])
    line(d, 14, 24, 38, 24, INK, 1.6, [5, 4])
    text(d, 44, 20, "průměr let 2019–2023", 12.5)
    hatched(d, 214, 16, 24, 15, LOSS)
    text(d, 244, 20, "odhad k 1. září 2026", 12.5)
    save(d, "sklizen.svg", "Sklizeň jablek z českých produkčních sadů v letech 2016 až 2026",
         "V tisících tun: " + ", ".join(f"{y} {cz(v, 0)}" for y, v in rows) + ". Rok 2026 je odhad. Průměr let 2019 až 2023 činí 114.")


def april():
    d = canvas(478, "Duben 2024: květ a mráz")
    rows = table("duben-2024.csv")
    start = date(2024, 3, 25)

    def px(day):
        month, number = (int(v) for v in day.split("-"))
        return 44 + 386 * (date(2024, month, number) - start).days / (len(rows) - 1)

    own = OWN["tresen"]["2024"]
    first, last = ("04-" + own[k].split(".")[0].zfill(2) for k in ("zacatekKvetu", "konecKvetu"))
    for low, high in ((74, 200), (264, 416)):
        bar(d, px(first), low, px(last) - px(first), high - low, BLOSSOM)
    text(d, (px(first) + px(last)) / 2, 402, "kvetly třešně", 12.5, bold=True, anchor="middle")
    text(d, 14, 434, "Nejnižší noční teplota, průměr 75 stanic, ve °C", 13, MUTED)
    bottom, scale = 268, 8
    for v in (-4, 0, 4, 8, 12):
        line(d, 44, bottom + (v + 4) * scale, 430, bottom + (v + 4) * scale, MUTED if v == 0 else GRID)
        text(d, 38, bottom + (v + 4) * scale - 4, cz(v, 0), 12, MUTED, anchor="end")
    for column, color, width in (("prumer_1991_2020_c", MUTED, 1.6), ("prumerne_minimum_2024_c", COLD, 2.6)):
        points = [(px(r["den"]), bottom + (float(r[column]) + 4) * scale) for r in rows]
        for a, b in zip(points, points[1:]):
            line(d, *a, *b, color, width)
    line(d, 14, 247, 38, 247, COLD, 2.6)
    text(d, 44, 243, "rok 2024", 12.5)
    line(d, 130, 247, 154, 247, MUTED, 1.6)
    text(d, 160, 243, "průměr let 1991–2020", 12.5)
    text(d, 14, 212, "Podíl stanic s mrazem −2,2 °C a nižším, v %", 13, MUTED)
    bottom, scale = 74, 2
    for v in (0, 20, 40, 60):
        line(d, 44, bottom + v * scale, 430, bottom + v * scale)
        text(d, 38, bottom + v * scale - 4, str(v), 12, MUTED, anchor="end")
    for r in rows:
        share = 100 * float(r["podil_stanic_s_mrazem"])
        if share:
            bar(d, px(r["den"]) - 3.5, bottom, 7, share * scale, COLD)
    peak = max(rows, key=lambda r: float(r["podil_stanic_s_mrazem"]))
    text(d, px(peak["den"]) + 8, bottom + 100 * float(peak["podil_stanic_s_mrazem"]) * scale - 8,
         f"23. 4.: {cz(100 * float(peak['podil_stanic_s_mrazem']), 0)} %", 12.5, bold=True)
    for day, label in (("03-25", "25. 3."), ("04-05", "5. 4."), ("04-15", "15. 4."), ("04-25", "25. 4."), ("05-05", "5. 5.")):
        text(d, px(day), 55, label, 12, MUTED, anchor="start" if day == "03-25" else "end" if day == "05-05" else "middle")
    text(d, 14, 26, "Kvetení: průměr 24 míst se sledovanou třešní ptačí,", 12.5)
    text(d, 14, 10, "první květy 3. dubna, konec 19. dubna.", 12.5)
    save(d, "duben-2024.svg", "Noční teploty a kvetení třešní v Česku od 25. března do 5. května 2024",
         "Třešně kvetly v průměru od 3. do 19. dubna. Začátkem dubna bylo v noci v průměru až 12 °C. Mráz −2,2 °C a nižší přišel 26. března na 44 % stanic a pak až po rozkvětu, 18. až 23. dubna. Nejvíc stanic zasáhl 23. dubna, 56 %.")


def path_scheme():
    d = canvas(600, "Cesta od jarního počasí k úrodě")
    top = ((14, "Teplý březen a duben", ("strom dřív vyraší", "a vykvete"), FRUIT), (232, "Jasná bezvětrná noc", ("země vyzáří teplo, chladný", "vzduch steče do dolin"), COLD))
    for x, head, rows, color in top:
        bar(d, x, 472, 194, 76, WHITE, color)
        text(d, x + 97, 525, head, 14, bold=True, anchor="middle")
        for i, row in enumerate(rows):
            text(d, x + 97, 505 - 16 * i, row, 12.5, MUTED, anchor="middle")
        arrow(d, x + 97, 471, 220 + (x - 123) * 0.35, 441)
    bar(d, 14, 308, 412, 130, WHITE, LOSS)
    text(d, 220, 416, "Snese květ takový mráz?", 14, bold=True, anchor="middle")
    text(d, 34, 394, "fáze jabloně", 12, MUTED)
    text(d, 292, 394, "zničí 10 %", 12, MUTED, anchor="end")
    text(d, 406, 394, "zničí 90 % pupenů", 12, MUTED, anchor="end")
    for i, (phase, tenth, most) in enumerate(DATA["kritickeTeploty"]["hodnoty"]):
        y = 370 - 22 * i
        line(d, 34, y + 16, 406, y + 16)
        text(d, 34, y, phase, 13)
        text(d, 292, y, cz(tenth) + " °C", 13, bold=True, anchor="end")
        text(d, 406, y, cz(most) + " °C", 13, bold=True, anchor="end")
    arrow(d, 220, 307, 220, 279)
    bar(d, 60, 224, 320, 52, WHITE, LOSS)
    text(d, 220, 254, "Zahyne květ nebo mladý plůdek", 14, bold=True, anchor="middle")
    text(d, 220, 235, "z takového květu už plod nevyroste", 12.5, MUTED, anchor="middle")
    arrow(d, 130, 223, 111, 193)
    arrow(d, 310, 223, 329, 193)
    for x, head, rows, color in ((14, "Úroda se udrží", ("zbylo dost květů, rostlina", "má náhradní pupeny", "nebo se dá znovu zasít"), FRUIT),
                                 (232, "Úroda chybí", ("mráz zničil skoro vše,", "zbylé plody bývají", "poškozené a levnější"), LOSS)):
        bar(d, x, 98, 194, 92, WHITE, color)
        text(d, x + 97, 168, head, 14, bold=True, anchor="middle")
        for i, row in enumerate(rows):
            text(d, x + 97, 148 - 16 * i, row, 12.5, MUTED, anchor="middle")
    for i, row in enumerate(("Oteplování mění oba horní rámečky.", "Květ uspíší a mrazivé noci zmírní.", "Výsledek závisí na tom, co převáží.")):
        text(d, 14, 62 - 18 * i, row, 13, bold=i == 0)
    save(d, "cesta.svg", "Jak se jarní počasí promítne do úrody",
         "Teplý březen a duben uspíší kvetení. Za jasné bezvětrné noci země vyzáří teplo a chladný vzduch steče do dolin. Při rašení zničí desetinu pupenů jabloně −7,8 °C a devět desetin −12,2 °C, u sevřených poupat −2,8 a −6,1 °C, v plném květu −2,2 a −3,9 °C. Ze zničeného květu plod nevyroste. Úroda se udrží, když zbylo dost květů, rostlina má náhradní pupeny nebo se dá znovu zasít.")


def species():
    d = canvas(384, "Která úroda v roce 2024 chyběla nejvíc")
    text(d, 14, 340, "Sklizeň v % průměru let 2019–2023, produkční sady", 13, MUTED)
    left, scale = 96, 3.2
    for v in (0, 25, 50, 75, 100):
        line(d, left + v * scale, 52, left + v * scale, 326, INK if v == 100 else GRID, 1.5 if v == 100 else 1, [5, 4] if v == 100 else None)
        text(d, left + v * scale, 34, str(v), 12, MUTED, anchor="middle")
    for i, r in enumerate(DATA["druhy2024"]["hodnoty"]):
        y = 296 - i * 38
        text(d, left - 8, y + 4, r["druh"], 13.5, bold=True, anchor="end")
        bar(d, left, y - 5, r["podil"] * scale, 24, LOSS if r["podil"] < 50 else PALE)
        text(d, left + r["podil"] * scale + 6, y + 3, f"{r['podil']} %", 13, bold=True)
    text(d, 14, 9, "Přerušovaná čára: obvyklá sklizeň, 100 %.", 12, MUTED)
    save(d, "druhy.svg", "Sklizeň ovocných druhů v Česku v roce 2024 vůči průměru let 2019 až 2023",
         ", ".join(f"{r['druh']} {r['podil']} %" for r in DATA["druhy2024"]["hodnoty"]) + ".")


def replacement():
    d = canvas(410, "Plodiny bez náhrady a s náhradou")
    text(d, 14, 366, "Výnos v roce s jarním mrazem, v % obvyklého výnosu", 13, MUTED)
    left, scale = 178, 2.2
    for v in (0, 25, 50, 75, 100):
        line(d, left + v * scale, 58, left + v * scale, 350, INK if v == 100 else GRID, 1.5 if v == 100 else 1, [5, 4] if v == 100 else None)
        text(d, left + v * scale, 40, str(v), 12, MUTED, anchor="middle")
    for i, r in enumerate(DATA["nahrada"]["hodnoty"]):
        y = 318 - i * 48
        name, place = r["plodina"].split(", ")
        text(d, 14, y + 8, name, 13.5, bold=True)
        text(d, 14, y - 8, place, 12.5, MUTED)
        share = 100 * r["vynos"] / r["obvykle"]
        bar(d, left, y - 8, share * scale, 26, FRUIT if r["nahrada"] else LOSS)
        inside = share > 60
        text(d, left + share * scale + (-6 if inside else 6), y, f"{share:.0f} %", 13, WHITE if inside else INK, bold=True, anchor="end" if inside else "start")
    bar(d, 14, 9, 13, 13, LOSS)
    text(d, 33, 10, "strom kvete jednou za rok", 12.5)
    bar(d, 206, 9, 13, 13, FRUIT)
    text(d, 225, 10, "náhradní pupeny nebo nová setba", 12.5)
    save(d, "nahrada.svg", "Výnos plodin v roce s jarním mrazem vůči obvyklému výnosu",
         ", ".join(f"{r['plodina']} {100 * r['vynos'] / r['obvykle']:.0f} %" for r in DATA["nahrada"]["hodnoty"]) + ".")


def wheat():
    d = canvas(412, "Mráz v kvetoucí pšenici")
    text(d, 14, 368, "Výnos zrna v tunách na hektar, polní pokusy", 13, MUTED)
    left, scale = 168, 34
    for v in (0, 2, 4, 6):
        line(d, left + v * scale, 30, left + v * scale, 356)
        text(d, left + v * scale, 12, str(v), 12, MUTED, anchor="middle")
    y = 338
    for r in DATA["psenice"]["hodnoty"]:
        text(d, 14, y, r["misto"], 13.5, bold=True)
        worst = min(v for _, v in r["varianty"])
        for name, value in r["varianty"]:
            y -= 30
            text(d, left - 8, y + 2, name, 12.5, anchor="end")
            bar(d, left, y - 5, value * scale, 22, LOSS if value == worst else PALE)
            text(d, left + value * scale + 6, y + 2, cz(value), 13, bold=True)
        y -= 38
    save(d, "psenice.svg", "Výnos kvetoucí pšenice s mrazem a bez něj ve třech australských pokusech",
         "Horsham 2016: bez ochlazení 6,8 tuny na hektar, po jedné noci s −2,2 °C 6,8, po dvou nocích 4,7. Dale 2019, setí v půli dubna: přihřívaná 2,3, nechráněná 0,8. Setí v půli května: 5,0 a 4,5.")


def protection():
    d = canvas(330, "Kropení při mrazu v polském sadu")
    text(d, 14, 286, "Sklizeň jablek v kg na strom, podzim 2015", 13, MUTED)
    left, scale = 118, 12.4
    for v in (0, 5, 10, 15, 20, 25):
        line(d, left + v * scale, 36, left + v * scale, 272)
        text(d, left + v * scale, 18, str(v), 12, MUTED, anchor="middle")
    for i, r in enumerate(DATA["ochrana"]["hodnoty"]):
        y = 250 - i * 118
        text(d, 14, y, r["cast"][0].upper() + r["cast"][1:], 13.5, bold=True)
        for dy, key, name, color in ((-34, "kropene", "kropené", COLD), (-68, "nekropene", "nekropené", LOSS)):
            text(d, left - 8, y + dy + 3, name, 13, anchor="end")
            bar(d, left, y + dy - 6, r[key] * scale, 26, color)
            text(d, left + r[key] * scale + 6, y + dy + 2, cz(r[key]), 13, bold=True)
    save(d, "ochrana.svg", "Sklizeň kropených a nekropených jabloní po mrazu 16. května 2015",
         "Úrodnější část sadu: kropené stromy 22,2 kg, nekropené 3,3 kg na strom. Méně úrodná část: 8,3 a 0,6 kg.")


def development():
    d = canvas(660, "Mrazy po rozkvětu a úroda jablek")
    text(d, 14, 616, "Podíl stanic, kde po rozkvětu klesla teplota", 13, MUTED)
    text(d, 14, 600, "na −2,2 °C nebo níž, v %", 13, MUTED)
    rows = table("mrazy-po-letech.csv")

    def px(year):
        return 46 + (year - 1961) * 5.86

    averages = {"podil": OWN["dlouhaRada"], "podil_jablone": OWN["dlouhaRada"]["varianty"]["odhadovaný květ jabloní"]}
    for bottom, column, name, color in ((456, "podil", "třešně", COLD), (302, "podil_jablone", "jabloně", FRUIT)):
        scale = 1.15
        for v in (0, 50, 100):
            line(d, 44, bottom + v * scale, 432, bottom + v * scale)
            text(d, 38, bottom + v * scale - 4, str(v), 12, MUTED, anchor="end")
        for r in rows:
            year, share = int(r["rok"]), 100 * float(r[column])
            bar(d, px(year), bottom, 4.4, share * scale, LOSS if year in (2024, 2026) else color)
        for a, b in ((1961, 1990), (1996, 2025)):
            y = bottom + 100 * averages[column][f"podil{a}_{b}"] * scale
            line(d, px(a), y, px(b) + 4.4, y, INK, 2, [5, 4])
        text(d, 48, bottom + 100 * scale - 14, name, 13.5, bold=True)
        for year in (1961, 1970, 1980, 1990, 2000, 2010, 2020):
            text(d, px(year) + 2, bottom - 16, str(year), 12, MUTED, anchor="middle" if year > 1961 else "start")
    line(d, 14, 266, 38, 266, INK, 2, [5, 4])
    text(d, 44, 262, "průměr 30 let", 12.5)
    bar(d, 160, 260, 13, 13, LOSS)
    text(d, 179, 262, "roky 2024 a 2026", 12.5)
    text(d, 14, 222, "Jablka podle ČSÚ, kg na strom", 13, MUTED)
    bottom, scale = 46, 10.6
    for v in (0, 5, 10, 15):
        line(d, 44, bottom + v * scale, 432, bottom + v * scale)
        text(d, 38, bottom + v * scale - 4, str(v), 12, MUTED, anchor="end")
    yields = {int(r["rok"]): float(r["jablka_kg_na_strom"]) for r in table("urody-csu.csv")}
    for i, year in enumerate(range(2009, 2026)):
        x = 47 + i * 22.7
        if year in yields:
            bar(d, x, bottom, 17, yields[year] * scale, LOSS if year == 2024 else PALE)
        else:
            text(d, x + 8.5, bottom + 5, "?", 14, MUTED, anchor="middle")
        text(d, x + 8.5, bottom - 16, str(year)[2:], 12, MUTED, anchor="middle")
    text(d, 14, 8, "Roky dole jsou zkrácené, 24 je 2024. Pro rok 2012 údaj chybí.", 12, MUTED)
    save(d, "vyvoj.svg", "Mrazy po rozkvětu třešní a jabloní v letech 1961 až 2026 a úroda jablek v letech 2009 až 2025",
         "U třešní podíl stanic s mrazem po rozkvětu kolísá od nuly do 93 % v roce 1981, průměr let 1961 až 1990 je 23 %, průměr let 1996 až 2025 21 %. U jabloní je mráz po rozkvětu vzácnější, průměr obou období činí 3 a 9 %. Nejvíc stanic zasáhl v letech 2024 (64 %), 2011 (50 %) a 2017 (41 %). Úroda jablek kolísala mezi 7,4 a 14,3 kg na strom, v roce 2024 klesla na 4,0 kg.")


def relation():
    d = canvas(400, "Mráz po rozkvětu a úroda jablek")
    text(d, 14, 356, "Úroda jablek v kg na strom, jeden bod je jeden rok", 13, MUTED)
    frost = {r["rok"]: 100 * float(r["podil_jablone"]) for r in table("mrazy-po-letech.csv")}
    left, bottom, sx, sy = 48, 66, 5.3, 18
    for v in (0, 5, 10, 15):
        line(d, left, bottom + v * sy, 428, bottom + v * sy)
        text(d, left - 10, bottom + v * sy - 4, str(v), 12, MUTED, anchor="end")
    for v in (0, 20, 40, 60):
        line(d, left + v * sx, bottom, left + v * sx, bottom + 15 * sy)
        text(d, left + v * sx, bottom - 18, str(v), 12, MUTED, anchor="middle")
    side = {"2024": (-10, -4, "end"), "2017": (10, -4, "start"), "2011": (10, -4, "start"), "2019": (10, -4, "start"), "2025": (10, -4, "start"), "2016": (10, -4, "start"), "2010": (10, -4, "start")}
    for r in table("urody-csu.csv"):
        year, x, y = r["rok"], left + frost[r["rok"]] * sx, bottom + float(r["jablka_kg_na_strom"]) * sy
        dot(d, x, y, LOSS if year == "2024" else FRUIT, 6)
        if year in side:
            dx, dy, anchor = side[year]
            text(d, x + dx, y + dy, year, 12.5, bold=year == "2024", anchor=anchor)
    text(d, 14, 26, "Vodorovně: podíl stanic s mrazem −2,2 °C a nižším", 12.5)
    text(d, 14, 10, "po odhadovaném rozkvětu jabloní, v procentech.", 12.5)
    save(d, "vztah.svg", "Úroda jablek v Česku podle rozšíření mrazu po rozkvětu jabloní, 2009 až 2025",
         "Šestnáct let. Roky téměř bez mrazu po rozkvětu daly 8 až 14 kg na strom. V roce 2017 s mrazem na 41 % stanic 9,7 kg, v roce 2011 s mrazem na 50 % stanic 7,4 kg a v roce 2024 s mrazem na 64 % stanic 4,0 kg.")


def human_part():
    d = canvas(500, "Přidalo oteplování mrazu po rozkvětu?")
    text(d, 14, 456, "Česko: podíl stanic a let s mrazem po rozkvětu, v %,", 13, MUTED)
    text(d, 14, 440, "roky 2001–2020", 13, MUTED)
    left, scale, parts = 170, 6, []
    for v in (0, 10, 20, 30, 40):
        line(d, left + v * scale, 236, left + v * scale, 424)
        text(d, left + v * scale, 219, str(v), 12, MUTED, anchor="middle")
    for y, key, name in ((366, "hlavni", "Třešně"), (274, "jablone", "Jabloně")):
        share = OWN["podilCloveka"][key]
        text(d, 14, y + 32, name, 13.5, bold=True)
        text(d, 14, y + 10, "skutečné klima", 12.5)
        actual, middle = 100 * share["podilS"], 100 * share["souhrn"]["podilBez"]["median"]
        dot(d, left + actual * scale, y + 14, INK, 7)
        text(d, left + actual * scale + 12, y + 10, f"{actual:.0f} %", 13, bold=True)
        text(d, 14, y - 20, "bez vlivu člověka", 12.5)
        values = [100 * m["podilBez"] for m in share["modely"].values()]
        line(d, left + min(values) * scale, y - 16, left + max(values) * scale, y - 16, HexColor("#c3cfcb"), 2)
        for v in values:
            ring(d, left + v * scale, y - 16, COLD, 4)
        line(d, left + middle * scale, y - 26, left + middle * scale, y - 6, LOSS, 3)
        text(d, left + max(values) * scale + 10, y - 20, f"{middle:.0f} %", 13, bold=True)
        parts.append(f"{name}: skutečné klima {actual:.0f} %, bez vlivu člověka podle prostředního modelu {middle:.0f} %, rozpětí {min(values):.0f} až {max(values):.0f} %.")
    line(d, 14, 200, 426, 200, MUTED)
    text(d, 14, 176, "Střední Francie: pravděpodobnost mrazu síly", 13, MUTED)
    text(d, 14, 160, "z dubna 2021 po vyrašení révy, bez oteplení = 1", 13, MUTED)
    france = DATA["francie2021"]
    scale = 104
    for v in (0, 0.5, 1, 1.5, 2):
        line(d, left + v * scale, 78, left + v * scale, 146, INK if v == 1 else GRID, 1.5 if v == 1 else 1, [5, 4] if v == 1 else None)
        text(d, left + v * scale, 61, cz(v), 12, MUTED, anchor="middle")
    text(d, 14, 116, "Oteplené klima", 13, bold=True)
    text(d, 14, 100, "výpočet, 95% interval", 12.5, MUTED)
    low, mid, high = (1 + france[k] / 100 for k in ("dolni", "stred", "horni"))
    line(d, left + low * scale, 106, left + high * scale, 106, LOSS, 3)
    ring(d, left + mid * scale, 106, LOSS, 7)
    text(d, left + mid * scale, 121, "1,5krát", 13.5, bold=True, anchor="middle")
    ring(d, 22, 26, COLD, 4)
    text(d, 32, 22, "jeden klimatický model", 12.5)
    line(d, 200, 18, 200, 34, LOSS, 3)
    text(d, 209, 22, "prostřední výsledek 15 modelů", 12.5)
    save(d, "podil-oteplovani.svg", "Vliv oteplování na mrazy po rozkvětu v Česku a po vyrašení révy ve Francii",
         "Česko 2001 až 2020, podíl stanic a let s mrazem. " + " ".join(parts) + " Střední Francie: mráz síly z dubna 2021 po vyrašení révy je v klimatu s dnešním oteplením 1,5krát pravděpodobnější, interval 1,1 až 2,1.")


def outlook():
    d = canvas(446, "Výhled mrazů v německých jabloních")
    text(d, 14, 402, "Podíl let, kdy mráz zničí víc než 10 % nebo víc", 13, MUTED)
    text(d, 14, 386, "než 50 % květních pupenů, v %. Období 2070–2100.", 13, MUTED)
    left, scale = 146, 3.6
    for v in (0, 20, 40):
        line(d, left + v * scale, 76, left + v * scale, 372)
        text(d, left + v * scale, 58, str(v), 12, MUTED, anchor="middle")
    text(d, 432, 363, "rozdíl modelů", 12, MUTED, anchor="end")
    now = DATA["vyhled"]["soucasnost"]
    rows = [("Současnost", now["obdobi"], now["nad10"], now["nad50"], None)] + [(r["scenar"], r["oznaceni"], r["nad10"], r["nad50"], r["rozdil"]) for r in DATA["vyhled"]["hodnoty"]]
    for i, (name, note, more, most, gap) in enumerate(rows):
        y = 334 - i * 60
        text(d, 14, y + 6, name, 12.5, bold=True)
        text(d, 14, y - 9, note, 12, MUTED)
        for dy, value, color in ((2, more, COLD), (-20, most, LOSS)):
            if gap is None:
                bar(d, left, y + dy, value * scale, 18, color)
            else:
                hatched(d, left, y + dy, value * scale, 18, color)
            text(d, left + value * scale + 5, y + dy + 4, str(value), 13, bold=True)
        if gap is not None:
            line(d, 432 - gap * scale, y + 10, 432, y + 10, INK, 3)
            text(d, 432, y - 9, f"{gap} bodů", 12.5, bold=True, anchor="end")
    for x, color, name in ((14, COLD, "nad 10 % pupenů"), (158, LOSS, "nad 50 % pupenů")):
        bar(d, x, 29, 13, 13, color)
        text(d, x + 19, 30, name, 12.5)
    text(d, 14, 8, "Plné sloupce: spočteno z naměřených teplot. Šrafované: výhled.", 12, MUTED)
    save(d, "vyhled.svg", "Podíl let se škodlivým mrazem v květu jabloní v Německu podle emisních scénářů",
         "Nad 10 % pupenů: v letech 1993 až 2022 49 % let, v letech 2070 až 2100 při nízkých emisích 47 %, středních 42 %, vysokých 37 % a velmi vysokých 25 %. Nad 50 % pupenů: 24 %, 30 %, 26 %, 23 % a 15 %. Rozdíl mezi modely 9, 12, 18 a 24 procentních bodů.")


if __name__ == "__main__":
    for draw in (harvest, april, path_scheme, species, replacement, wheat, protection, development, relation, human_part, outlook):
        draw()
