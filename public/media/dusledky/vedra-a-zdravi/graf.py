"""Vykreslí obrazy článku Vedra a návštěvy pohotovostí.

Převzaté hodnoty čte z data.json, kde mají uvedený původ. Vlastní výpočty čte z vypocty.json,
mosnov-2026.csv, tropicke-dny.csv a severozapad-2021.csv, které vytváří vypocet.py.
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
HEAT, COOL, PALE = HexColor("#b8431f"), HexColor("#2d5f9a"), HexColor("#b9c9c6")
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


def interval(d, x1, x2, y, color):
    """Vodorovné rozpětí s krátkými konci."""
    line(d, x1, y, x2, y, color, 2)
    for x in (x1, x2):
        line(d, x, y - 4, x, y + 4, color, 2)


def upright(d, x, y1, y2, color=INK):
    """Svislé rozpětí s krátkými konci."""
    line(d, x, y1, x, y2, color, 1.6)
    for y in (y1, y2):
        line(d, x - 4, y, x + 4, y, color, 1.6)


def levels(d, bottom, scale, values, left=44, right=430, start=0):
    for v in values:
        line(d, left, bottom + (v - start) * scale, right, bottom + (v - start) * scale)
        text(d, left - 6, bottom + (v - start) * scale - 4, f"{v:,}".replace(",", " "), 12, MUTED, anchor="end")


def curve(d, points, color, width=2.4, dash=None):
    for a, b in zip(points, points[1:]):
        line(d, *a, *b, color, width, dash)


def ostrava():
    d = canvas(462, "Ostravsko v červnu 2026")
    days = table("mosnov-2026.csv")
    source = DATA["ostravsko2026"]
    start = date.fromisoformat(days[0]["den"])
    step = 386 / len(days)

    def px(day):
        return 44 + (date.fromisoformat(day) - start).days * step

    text(d, 14, 412, "Denní maximum v Mošnově, ve °C", 13, MUTED)
    bottom, scale = 262, 5
    levels(d, bottom, scale, (15, 20, 25, 30, 35), start=15)
    for column, color, width, dash in (("obvykle_1991_2020_c", MUTED, 1.8, [5, 4]), ("maximum_c", HEAT, 2.6, None)):
        curve(d, [(px(r["den"]) + step / 2, bottom + (float(r[column]) - 15) * scale) for r in days], color, width, dash)
    text(d, px("2026-06-29") + step, bottom + 23 * scale, "37,4 °C", 13, HEAT, bold=True)
    text(d, 428, bottom + 5.2 * scale, "obvyklá hodnota let 1991–2020", 12.5, MUTED, anchor="end")
    text(d, 14, 226, "Pacienti záchranky s kolapsem v kraji, za den", 13, MUTED)
    bottom, scale = 62, 1.18
    levels(d, bottom, scale, (0, 40, 80, 120))
    for part in source["useky"]:
        value, x = part["pacientu"] / part["dnu"], px(part["od"])
        bar(d, x + 1, bottom, step * part["dnu"] - 2, value * scale, HEAT)
        label = {33: "přes 33", 57: "přes 56", 120: "téměř 120"}[round(value)]
        text(d, x + step * part["dnu"] / 2, bottom + value * scale + 6, label, 12.5, bold=True, anchor="middle")
    normal = source["bezneNejvyse"]
    line(d, 44, bottom + normal * scale, 430, bottom + normal * scale, INK, 1.6, [5, 4])
    text(d, 48, bottom + normal * scale + 5, "běžně nejvýš 10", 12.5)
    for day, label in (("2026-06-10", "10. 6."), ("2026-06-19", "19. 6."), ("2026-06-29", "29. 6."), ("2026-07-08", "8. 7.")):
        text(d, px(day) + step / 2, 44, label, 12, MUTED, anchor="middle" if day != "2026-06-10" else "start")
    text(d, 14, 18, "Za ostatní dny záchranka počty nezveřejnila.", 12.5)
    save(d, "ostravsko-2026.svg", "Teplota v Mošnově a pacienti záchranky s kolapsem v červnu 2026",
         "Od 19. do 21. června dosáhla maxima 30 až 33 °C a záchranka ošetřila v průměru přes 33 lidí denně. Od 26. do 28. června při 34 až 37 °C přes 56 denně. Dne 29. června při 37,4 °C téměř 120. V běžný den jich bývá nejvýše deset.")


def seattle():
    d = canvas(478, "Tři nemocnice v Seattlu, červen 2021")
    source = DATA["seattle"]
    text(d, 14, 428, "Návštěvy dospělých za tři dny, sobota až pondělí", 13, MUTED)
    scale = 0.4
    for i, (label, total, heat) in enumerate(zip(("5.–7. června, 13 až 19 °C", "26.–28. června, 39 až 42 °C"), source["vsechny"], source["horko"])):
        y = 372 - i * 62
        text(d, 14, y + 34, label, 13, bold=True)
        bar(d, 14, y, heat * scale, 26, HEAT)
        bar(d, 14 + heat * scale, y, (total - heat) * scale, 26, PALE)
        text(d, 14 + total * scale + 8, y + 8, str(total), 14, bold=True)
        text(d, 14 + heat * scale + 8, y + 8, f"z toho {heat} kvůli horku", 13)
    text(d, 14, 272, "Návštěvy kvůli horku v jednotlivých dnech", 13, MUTED)
    bottom, scale = 58, 2.8
    levels(d, bottom, scale, (0, 20, 40, 60))
    places = (56, 112, 168, 256, 312, 368)
    for i, ((day, visits), x) in enumerate(zip(source["dny"], places)):
        bar(d, x, bottom, 44, visits * scale, HEAT if i > 2 else PALE)
        text(d, x + 22, bottom + visits * scale + 6, str(visits), 13.5, bold=True, anchor="middle")
        text(d, x + 22, 40, day, 12.5, MUTED, anchor="middle")
        text(d, x + 22, 22, ("19 °C", "13 °C", "17 °C", "39 °C", "40 °C", "42 °C")[i], 12.5, bold=True, anchor="middle")
    save(d, "seattle-2021.svg", "Všechny návštěvy a návštěvy kvůli horku ve třech nemocnicích v Seattlu",
         "Za tři chladnější dny přišlo 888 dospělých, z toho 33 kvůli horku. Za tři dny veder 909, z toho 113 kvůli horku. Po dnech 12, 12 a 9 návštěv proti 20, 29 a 64.")


def scheme():
    d = canvas(620, "Jak se horko promění v ošetření")
    boxes = (
        (516, 58, "Horký den nad místní zvyk", ("nejvyšší teplota, teplá noc, délka vlny",), HEAT),
        (424, 58, "Zátěž těla", ("horký byt, slunce, práce, sport, alkohol",), HEAT),
    )
    for y, h, head, body, color in boxes:
        bar(d, 60, y, 320, h, WHITE, color)
        text(d, 220, y + h - 23, head, 14.5, bold=True, anchor="middle")
        for i, row in enumerate(body):
            text(d, 220, y + h - 42 - 16 * i, row, 12.5, MUTED, anchor="middle")
    arrow(d, 220, 515, 220, 485)
    for x, dx in ((110, 82), (220, 220), (330, 358)):
        arrow(d, x, 423, dx, 395)
    columns = ((14, "Přehřátí", ("mdloba, křeče,", "vyčerpání, úpal"), "týž den"),
               (154, "Ztráta vody a solí", ("dehydratace,", "zátěž ledvin"), "dny"),
               (294, "Zhoršení nemoci", ("ledvinová kolika,", "duševní potíže"), "hned i po dnech"))
    for x, head, body, when in columns:
        bar(d, x, 292, 132, 100, WHITE, INK)
        text(d, x + 66, 370, head, 13.5, bold=True, anchor="middle")
        for i, row in enumerate(body):
            text(d, x + 66, 350 - 16 * i, row, 12.5, MUTED, anchor="middle")
        text(d, x + 66, 305, when, 12.5, HEAT, bold=True, anchor="middle")
        arrow(d, x + 66, 291, 220 + (x - 154) * 0.72, 263)
    bar(d, 60, 206, 320, 54, WHITE, INK)
    text(d, 220, 238, "Někdo zavolá pomoc", 14.5, bold=True, anchor="middle")
    text(d, 220, 219, "osamělý nebo zmatený člověk to nemusí stihnout", 12.5, MUTED, anchor="middle")
    for x, dx in ((120, 82), (220, 220), (320, 358)):
        arrow(d, x, 205, dx, 175)
    for x, head, body in ((14, "Ošetření na místě", ("počítá se", "jen výjezd")), (154, "Pohotovost", ("počítá se", "návštěva")), (294, "Přijetí na lůžko", ("počítá se", "hospitalizace"))):
        bar(d, x, 98, 132, 74, WHITE, COOL)
        text(d, x + 66, 150, head, 13.5, bold=True, anchor="middle")
        for i, row in enumerate(body):
            text(d, x + 66, 130 - 16 * i, row, 12.5, MUTED, anchor="middle")
    for i, row in enumerate(("Výstraha a chladný prostor působí v horních krocích.", "Každá evidence vidí jen svou část dolní řady.")):
        text(d, 14, 62 - 20 * i, row, 13)
    save(d, "cesta.svg", "Kroky mezi horkým dnem a záznamem o ošetření",
         "Horký den nad místní zvyk zatíží tělo podle prostředí a námahy. Následuje přehřátí týž den, ztráta vody a solí během dnů nebo zhoršení nemoci hned i po dnech. Když někdo zavolá pomoc, záznam vznikne jako výjezd, návštěva pohotovosti nebo hospitalizace.")


def ages():
    d = canvas(430, "Česká záchranka: věk pacientů")
    text(d, 14, 388, "O kolik procent častější jsou výjezdy ve velmi", 13, MUTED)
    text(d, 14, 371, "horkém dni než při průměrných 7,9 °C", 13, MUTED)
    left, scale = 92, 3.6
    for v in (0, 20, 40, 60, 80):
        line(d, left + v * scale, 48, left + v * scale, 352, INK if v == 0 else GRID, 1.4 if v == 0 else 1)
        text(d, left + v * scale, 30, ("+" if v else "") + str(v), 12, MUTED, anchor="middle")
    source = DATA["janos"]
    for i, (label, *values) in enumerate([*source["vek"], ["všichni", *source["celkem"]]]):
        y = 336 - i * 30
        value, low, high = (100 * (v - 1) for v in values)
        color = INK if label == "všichni" else HEAT
        text(d, left - 14, y - 4, label, 13, bold=label == "všichni", anchor="end")
        interval(d, left + low * scale, left + high * scale, y, color)
        ring(d, left + value * scale, y, color, 5.5)
        end = left + high * scale + 10
        text(d, end, y - 4, "+" + cz(value, 0) if round(value) else "0", 13, bold=True)
    text(d, 14, 10, "Kroužek je odhad, čára 95% interval.", 12.5)
    save(d, "vek-cesko.svg", "Vliv velmi horkého dne na výjezdy české záchranky podle věku pacientů",
         "Při teplotě na hranici nejteplejšího procenta dnů proti 7,9 °C: " + ", ".join(f"{a} let o {cz(100 * (v - 1), 0)} %" for a, v, *_ in source["vek"]) + f", všichni o {cz(100 * (source['celkem'][0] - 1), 0)} %.")


def diagnoses():
    d = canvas(376, "S čím lidé v USA za horka přicházejí")
    text(d, 14, 334, "Změna počtu návštěv v horkém dni proti chladnému, v %", 13, MUTED)
    left, scale = 200, 2.7
    for v in (-20, 0, 20, 40, 60, 80):
        line(d, left + v * scale, 48, left + v * scale, 316, INK if v == 0 else GRID, 1.4 if v == 0 else 1)
        text(d, left + v * scale, 30, cz(v, 0) if v <= 0 else f"+{v}", 12, MUTED, anchor="middle")
    for i, (label, value, low, high) in enumerate(DATA["usa"]["hodnoty"]):
        y = 298 - i * 38
        color = INK if label == "Všechny návštěvy" else HEAT if value > 0 else COOL
        bar(d, 0, y - 10, 140, 22, WHITE)
        text(d, 14, y - 4, label, 13, bold=label == "Všechny návštěvy")
        interval(d, left + low * scale, left + high * scale, y, color)
        ring(d, left + value * scale, y, color, 5.5)
        shown = ("+" if value > 0 else "") + cz(value)
        if value > 60:
            text(d, left + low * scale - 10, y - 4, shown, 13, bold=True, anchor="end")
        elif value < 0:
            text(d, left + low * scale - 10, y - 4, shown, 13, bold=True, anchor="end")
        else:
            text(d, left + high * scale + 10, y - 4, shown, 13, bold=True)
    text(d, 14, 10, "Kroužek je odhad, čára 95% interval.", 12.5)
    save(d, "diagnozy-usa.svg", "Návštěvy amerických pohotovostí podle diagnózy v horkém a chladném dni",
         ", ".join(f"{a} {'+' if v > 0 else ''}{cz(v)} %" for a, v, *_ in DATA["usa"]["hodnoty"]) + ".")


def protection():
    d = canvas(494, "Adelaide před výstrahami a po nich")
    source = DATA["adelaide"]
    text(d, 14, 450, "Návštěvy za vlny veder proti ostatním dnům, v %", 13, MUTED)
    left, scale = 150, 3.5
    for v in (0, 20, 40, 60):
        line(d, left + v * scale, 216, left + v * scale, 432, INK if v == 0 else GRID, 1.4 if v == 0 else 1)
        text(d, left + v * scale, 199, f"+{v}" if v else "0", 12, MUTED, anchor="middle")
    for i, row in enumerate(source["hodnoty"]):
        y = 402 - i * 70
        text(d, 14, y - 14, row["skupina"], 13, bold=True)
        for j, (year, color) in enumerate((("2009", HEAT), ("2014", COOL))):
            value, low, high = (100 * (v - 1) for v in row[year])
            interval(d, left + low * scale, left + high * scale, y - j * 26, color)
            (dot if j == 0 else ring)(d, left + value * scale, y - j * 26, color, 6)
            text(d, left + high * scale + 10, y - j * 26 - 4, f"{year}: {'+' if value > 0 else ''}{cz(value, 0)}", 13, bold=True)
    text(d, 14, 166, "Návštěvy kvůli horku během vlny", 13, MUTED)
    scale = 0.86
    for i, (year, color) in enumerate((("2009", HEAT), ("2014", COOL))):
        entry, y = source["primeUcinkyHorka"][year], 118 - i * 48
        usual = entry["zaznamenano"] - entry["navic"]
        text(d, 14, y + 9, year, 13.5, bold=True)
        bar(d, 56, y, usual * scale, 28, PALE)
        hatched(d, 56 + usual * scale, y, entry["navic"] * scale, 28, color)
        text(d, 56 + entry["zaznamenano"] * scale + 8, y + 9, str(entry["zaznamenano"]), 14, bold=True)
    bar(d, 14, 26, 24, 14, PALE)
    text(d, 44, 28, "obvyklý počet", 12.5)
    hatched(d, 164, 26, 24, 14, MUTED)
    text(d, 194, 28, "odhad návštěv navíc", 12.5)
    save(d, "ochrana.svg", "Pohotovosti v Adelaide za veder v letech 2009 a 2014",
         "Lidé od 75 let: o 17 % víc návštěv v roce 2009, o 1 % méně v roce 2014. Nemoci ledvin +39 % a −2 %. Všechny návštěvy +2 % a −3 %. Návštěv kvůli horku bylo 332, z toho 304 navíc, a později 197, z toho 160 navíc.")


def japan():
    d = canvas(388, "Japonsko: převozy lidí s úpalem")
    text(d, 14, 344, "Tisíce lidí od července do září", 13, MUTED)
    values = OWN["japonsko"]["cervenecAzZari"]
    bottom, scale, step = 66, 2.6, 20.3
    levels(d, bottom, scale, (0, 25, 50, 75, 100))
    for i, (year, count) in enumerate(values.items()):
        bar(d, 46 + i * step, bottom, 15, count / 1000 * scale, HEAT if int(year) >= 2022 else PALE)
        if int(year) % 4 == 2 or year == "2026":
            text(d, 53.5 + i * step, bottom - 18, year, 12, MUTED, anchor="middle")
    for first, last, key in ((2010, 2014, "prumer2010_2014"), (2022, 2026, "prumer2022_2026")):
        mean = OWN["japonsko"][key] / 1000
        x1, x2 = 42 + (first - 2008) * step, 65 + (last - 2008) * step
        line(d, x1, bottom + mean * scale, x2, bottom + mean * scale, INK, 2.2, [5, 3])
        text(d, (x1 + x2) / 2, bottom + (97 if first == 2022 else 60) * scale, f"průměr {cz(mean, 0)}", 13, bold=True, anchor="middle")
    text(d, 14, 20, "Čárkovaně průměr let 2010–2014 a 2022–2026", 12.5)
    save(d, "japonsko.svg", "Lidé převezení japonskou záchrankou s úpalem od července do září v letech 2008 až 2026",
         ", ".join(f"{y} {cz(v / 1000, 0)}" for y, v in values.items()) + " tisíc. Průměr let 2010–2014 je 45 tisíc, let 2022–2026 74 tisíc.")


def insured():
    d = canvas(430, "Česko: horká léta a pacienti")
    source = DATA["vzp"]
    warm = {r["rok"]: float(r["tropickych_dnu"]) for r in table("tropicke-dny.csv")}
    years = list(source["leceni"])
    text(d, 14, 386, "Tropické dny, průměr 68 stanic do 600 m n. m.", 13, MUTED)
    bottom, scale = 254, 4.1
    levels(d, bottom, scale, (0, 10, 20))
    line(d, 44, bottom + 12.8 * scale, 430, bottom + 12.8 * scale, INK, 1.6, [5, 4])
    for i, year in enumerate(years):
        x = 56 + i * 54
        bar(d, x, bottom, 36, warm[year] * scale, PALE)
        text(d, x + 18, bottom + 8, cz(warm[year], 0), 13, bold=True, anchor="middle")
    text(d, 14, 230, "čárkovaně průměr let 1991–2020: 13 dnů", 12.5)
    text(d, 14, 204, "Pojištěnci VZP léčení kvůli horku", 13, MUTED)
    bottom, scale = 46, 0.078
    levels(d, bottom, scale, (0, 500, 1000, 1500))
    for i, year in enumerate(years):
        x, value = 56 + i * 54, source["leceni"][year]
        bar(d, x, bottom, 36, value * scale, HEAT)
        text(d, x + 18, bottom + value * scale + 5, f"{value:,}".replace(",", " "), 13, bold=True, anchor="middle")
        text(d, x + 18, bottom - 18, year, 12.5, MUTED, anchor="middle")
    save(d, "cesko-roky.svg", "Tropické dny v Česku a pojištěnci VZP léčení kvůli horku v letech 2019 až 2025",
         ", ".join(f"{y}: {cz(warm[y], 0)} tropických dnů, {v} pacientů" for y, v in source["leceni"].items()) + ".")


def northwest():
    d = canvas(494, "Severozápad USA s oteplením a bez něj")
    days = [r for r in table("severozapad-2021.csv") if "2021-06-20" <= r["den"] <= "2021-07-05"]
    step = 378 / len(days)
    text(d, 14, 450, "Denní maximum, ve °C", 13, MUTED)
    bottom, scale = 312, 7
    levels(d, bottom, scale, (25, 30, 35), left=52, start=22)
    for column, color, dash in (("maximum_bez_oteplovani_c", COOL, [5, 4]), ("maximum_c", HEAT, None)):
        curve(d, [(52 + (i + 0.5) * step, bottom + (float(r[column]) - 22) * scale) for i, r in enumerate(days)], color, 2.6, dash)
    text(d, 14, 284, "Návštěvy kvůli horku na 100 000 návštěv pohotovostí", 13, MUTED)
    bottom, scale = 74, 0.0282
    levels(d, bottom, scale, (0, 2000, 4000, 6000), left=52)
    for i, r in enumerate(days):
        x = 52 + i * step
        real, without = float(r["navstevy_na_100000"]), float(r["bez_oteplovani"])
        bar(d, x + 1, bottom, 10, real * scale, HEAT)
        hatched(d, x + 11, bottom, 10, without * scale, COOL)
        if real > 1500:
            upright(d, x + 16, bottom + float(r["bez_oteplovani_dolni"]) * scale, bottom + float(r["bez_oteplovani_horni"]) * scale)
        if r["den"] == "2021-06-28":
            text(d, x - 4, bottom + real * scale - 10, "6 763", 13.5, HEAT, bold=True, anchor="end")
            text(d, x + 26, bottom + without * scale - 4, "4 929", 13.5, COOL, bold=True)
        if r["den"][-2:] in ("20", "24", "28", "02"):
            text(d, x + 11, bottom - 18, f"{int(r['den'][-2:])}. {int(r['den'][5:7])}.", 12, MUTED, anchor="middle")
    bar(d, 14, 22, 24, 14, HEAT)
    text(d, 44, 24, "skutečnost", 12.5)
    hatched(d, 140, 22, 24, 14, COOL)
    text(d, 170, 24, "výpočet bez oteplování člověkem", 12.5)
    save(d, "severozapad-2021.svg", "Teplota a návštěvy kvůli horku na severozápadě USA s oteplováním způsobeným člověkem a bez něj",
         "Dne 28. června 2021 bylo skutečné maximum 37,1 °C a bez oteplování by vyšlo 36,0 °C. Návštěv kvůli horku bylo 6 763 na 100 000 návštěv, bez oteplování jich vychází 4 929, rozpětí 4 767 až 5 086.")


def outlook():
    d = canvas(500, "Výhled návštěv kvůli horku")
    britain, island = DATA["vyhled"]["britanie"], DATA["vyhled"]["rhodeIsland"]
    text(d, 14, 456, "Spojené království, tisíce návštěv za rok", 13, MUTED)
    bottom, scale = 266, 1.35
    levels(d, bottom, scale, (0, 40, 80, 120))
    for i, (label, value) in enumerate(britain["hodnoty"]):
        x = 74 + i * 120
        hatched(d, x, bottom, 70, value / 1000 * scale, HEAT if i else MUTED)
        text(d, x + 35, bottom + value / 1000 * scale + 6, cz(value / 1000, 0), 14, bold=True, anchor="middle")
        text(d, x + 35, bottom - 18, label, 12.5, MUTED, anchor="middle")
        text(d, x + 35, bottom - 34, ("výchozí stav", "oteplení o 1,5 °C", "oteplení o 2 °C")[i], 12.5, anchor="middle")
    worst = bottom + britain["nejhorsi50leta"] / 1000 * scale
    line(d, 314, worst, 384, worst, INK, 2.4, [5, 3])
    text(d, 306, worst - 4, "nejhorší rok při 2,5 °C: 123", 13, bold=True, anchor="end")
    text(d, 14, 196, "Rhode Island, USA: změna při velmi vysokých emisích, v %", 13, MUTED)
    left, scale = 104, 7
    for v in (0, 10, 20, 30, 40):
        line(d, left + v * scale, 66, left + v * scale, 176, INK if v == 0 else GRID, 1.4 if v == 0 else 1)
        text(d, left + v * scale, 48, f"+{v}" if v else "0", 12, MUTED, anchor="middle")
    for i, (label, value, low, high) in enumerate(island["hodnoty"]):
        y = 150 - i * 50
        text(d, 14, y - 4, label, 13, bold=True)
        interval(d, left + low * scale, left + high * scale, y, HEAT)
        ring(d, left + value * scale, y, HEAT, 6)
        text(d, left + value * scale, y + 12, "+" + cz(value, 0), 13, bold=True, anchor="middle")
    text(d, 14, 16, "Kroužek je střed, čára rozpětí 41 klimatických modelů.", 12.5)
    save(d, "vyhled.svg", "Budoucí návštěvy pohotovostí kvůli horku ve Spojeném království a na Rhode Islandu",
         "Spojené království: 17 tisíc ročně v letech 1991–2020, 39 tisíc při oteplení o 1,5 °C, 53 tisíc při oteplení o 2 °C, nejhorší rok při 2,5 °C 123 tisíc. Rhode Island: +7 % kolem roku 2050 s rozpětím 1,5 až 12,5 a +24 % na konci století s rozpětím 6,9 až 41,8.")


if __name__ == "__main__":
    for figure in (ostrava, seattle, scheme, ages, diagnoses, protection, japan, insured, northwest, outlook):
        figure()
