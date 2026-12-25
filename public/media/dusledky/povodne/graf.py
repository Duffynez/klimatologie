"""Vykreslí grafy článku Povodně a jejich následky.

Převzaté hodnoty čte z data.json, kde mají uvedený původ. Vlastní výsledky čte z vypocty.json,
krnov-hladina.csv a krnov-srazky.csv, které vytváří vypocet.py.
Vyžaduje ReportLab. Spuštění: python3 graf.py
"""

import csv
import json
from pathlib import Path

from reportlab.graphics import renderSVG
from reportlab.graphics.shapes import Circle, Drawing, Line, Polygon, PolyLine, Rect, String
from reportlab.lib.colors import HexColor

ROOT = Path(__file__).resolve().parent
DATA = json.loads((ROOT / "data.json").read_text(encoding="utf-8"))
OWN = json.loads((ROOT / "vypocty.json").read_text(encoding="utf-8"))
WHITE = HexColor("#ffffff")
INK, MUTED, GRID = HexColor("#16383b"), HexColor("#455c62"), HexColor("#dce5e2")
WATER, LOSS, CALM = HexColor("#2d5f9a"), HexColor("#c2571a"), HexColor("#2f7d4f")
PALE, PALE_LOSS = HexColor("#a9bfd8"), HexColor("#e9b796")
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


def damages():
    source = OWN["ceskeSkody"]
    d = canvas(400, "Škody při velkých českých povodních")
    text(d, 14, 356, "Miliardy korun v cenách roku 2024", 13, MUTED)
    bottom, scale = 84, 1.6
    for v in (0, 50, 100, 150):
        line(d, 44, bottom + v * scale, 430, bottom + v * scale)
        text(d, 38, bottom + v * scale - 4, str(v), 12, MUTED, anchor="end")
    mean = source["prumerNaRok1997az2024"]
    line(d, 44, bottom + mean * scale, 430, bottom + mean * scale, INK, 1.6, [5, 4])
    for i, row in enumerate(source["povodne"]):
        x = 52 + i * 54
        value = row["ceny2024"]
        bar(d, x, bottom, 40, value * scale, LOSS if row["rok"] == 2024 else PALE_LOSS)
        text(d, x + 20, bottom + max(value, mean) * scale + 6, cz(value, 0), 14, bold=True, anchor="middle")
        text(d, x + 20, bottom - 18, str(row["rok"]), 13, anchor="middle")
        text(d, x + 20, bottom - 38, str(row["zemreli"]), 13, WATER, bold=True, anchor="middle")
    text(d, 14, bottom - 56, "Modré číslo pod rokem je počet zemřelých.", 12.5, WATER)
    line(d, 14, 12, 40, 12, INK, 1.6, [5, 4])
    text(d, 46, 8, f"součet rozpočítaný na všechny roky 1997–2024: {cz(mean)}", 12.5)
    save(d, "skody.svg", "Škody při velkých českých povodních v cenách roku 2024",
         ", ".join(f"{r['rok']} {cz(r['ceny2024'], 0)} miliard korun a {r['zemreli']} zemřelých" for r in source["povodne"])
         + f". V průměru na jeden rok období 1997 až 2024 připadá {cz(mean)} miliardy.")


def krnov():
    d = canvas(520, "Déšť v povodí a hladina Opavy", "v Krnově, 12. až 17. září 2024")
    rain, hours = table("krnov-srazky.csv")[1:7], table("krnov-hladina.csv")[:144]
    left, day = 56, 62
    for i in range(7):
        line(d, left + i * day, 46, left + i * day, 262, GRID)
        line(d, left + i * day, 312, left + i * day, 432, GRID)
        if i < 6:
            text(d, left + (i + 0.5) * day, 26, f"{12 + i}. 9.", 13, anchor="middle")
    text(d, 14, 452, "Srážky za den (mm)", 13, MUTED)
    base, scale = 312, 0.4
    for v in (0, 100, 200, 300):
        line(d, left, base + v * scale, left + 6 * day, base + v * scale)
        text(d, left - 6, base + v * scale - 4, str(v), 12, MUTED, anchor="end")
    # Srážkoměrný den trvá od 8 hodin letního času do 8 hodin dne následujícího.
    for i, row in enumerate(rain[:5]):
        x = left + (i + 8 / 24) * day
        for k, (name, color) in enumerate((("Heřmanovice", WATER), ("Krnov", PALE))):
            value = float(row[name])
            bar(d, x + 6 + k * 26, base, 24, value * scale, color)
            if value >= 20:
                text(d, x + 18 + k * 26, base + value * scale + 4, cz(value, 0), 12, bold=True, anchor="middle")
    bar(d, 250, 446, 13, 13, WATER)
    text(d, 268, 448, "Heřmanovice v horách", 12.5)
    bar(d, 250, 427, 13, 13, PALE)
    text(d, 268, 429, "Krnov", 12.5)
    text(d, 14, 278, "Hladina Opavy na vodočtu (cm)", 13, MUTED)
    base, scale = 46, 0.36
    for v in (0, 200, 400, 600):
        line(d, left, base + v * scale, left + 6 * day, base + v * scale)
        text(d, left - 6, base + v * scale - 4, str(v), 12, MUTED, anchor="end")
    for level, label in ((320, "3. stupeň: ohrožení, 320 cm"), (437, "extrémní povodeň, 437 cm")):
        y = base + level * scale
        line(d, left, y, left + 6 * day, y, LOSS, 1.4, [5, 4])
        text(d, left + 4, y + 5, label, 12, LOSS)
    points = []
    for i, row in enumerate(hours):
        points += [left + i / 24 * day, base + float(row["hladina_cm"]) * scale]
    d.add(PolyLine(points, strokeColor=WATER, strokeWidth=2.6))
    top = max(range(len(hours)), key=lambda i: float(hours[i]["hladina_cm"]))
    x, y = left + top / 24 * day, base + 595 * scale
    dot(d, x, y, WATER)
    text(d, x + 10, y + 5, "595 cm, 15. 9.", 13, bold=True)
    save(d, "krnov.svg", "Srážky v povodí Opavy a hladina v Krnově od 12. do 17. září 2024",
         "V Heřmanovicích spadlo od 12. září postupně " + ", ".join(cz(float(r["Heřmanovice"]), 0) for r in rain[:5])
         + " milimetrů za den, v Krnově " + ", ".join(cz(float(r["Krnov"]), 0) for r in rain[:5])
         + ". Hladina Opavy vystoupila ze 104 centimetrů 12. září na 595 centimetrů 15. září odpoledne.")


def path_scheme():
    d = canvas(556, "Jak se z deště stane škoda")
    steps = [
        ("Déšť v povodí", "kolik vody spadne, kde a jak rychle", "srážkoměry a radar"),
        ("Odtok", "kolik pojme půda a nádrže", "výpočet z deště a průtoku"),
        ("Průtok a hladina", "kdy se sejdou přítoky", "vodočet: 595 cm"),
        ("Rozliv", "koryto, hráze a tvar údolí", "mapa zaplaveného území"),
        ("Domy, silnice a lidé v dosahu", "co a kdo v zaplaveném území je", "1 881 domů v Krnově"),
        ("Škoda a oběti", "hloubka, varování a příprava", "prohlídky, hlášení, policie"),
    ]
    for i, (name, decides, record) in enumerate(steps):
        y = 452 - i * 86
        color = WATER if i < 4 else LOSS
        d.add(Rect(14, y, 412, 62, rx=6, ry=6, fillColor=WHITE, strokeColor=color, strokeWidth=1.8))
        bar(d, 14, y + 6, 6, 50, color)
        text(d, 30, y + 41, name, 15, bold=True)
        text(d, 30, y + 24, "Rozhoduje: " + decides, 13)
        text(d, 30, y + 8, "Záznam: " + record, 13, MUTED)
        if i:
            arrow(d, 220, y + 85, 220, y + 64)
    save(d, "cesta.svg", "Cesta od deště ke škodě",
         ". ".join(f"{n}: rozhoduje {a}, záznam: {b}" for n, a, b in steps) + ".")


def owners():
    source = DATA["skodyPodleVlastnika2024"]["hodnoty"]
    d = canvas(322, "Komu vznikla škoda v září 2024")
    text(d, 14, 279, "Miliardy korun v cenách roku 2024", 13, MUTED)
    for i, (name, value) in enumerate(source):
        y = 238 - i * 43
        text(d, 14, y + 19, name, 13.5)
        bar(d, 14, y, value * 13.5, 14, LOSS if name == "Domácnosti" else PALE_LOSS)
        text(d, 20 + value * 13.5, y + 2, cz(value), 13.5, bold=True)
    save(d, "vlastnici.svg", "Škody po povodni v září 2024 podle vlastníka majetku",
         "V miliardách korun: " + ", ".join(f"{n} {cz(v)}" for n, v in source) + ".")


def places():
    d = canvas(262, "Kde lidé při povodních zemřeli")
    text(d, 14, 218, "Podíl úmrtí se známým místem (%)", 13, MUTED)
    names = [("Devět území Evropy a Středomoří,", "1980–2018, 1 270 úmrtí"), ("Údolí Ahru v červenci 2021,", "109 úmrtí")]
    for i, (row, name) in enumerate(zip(DATA["kdeLideZemreli"]["hodnoty"], names, strict=True)):
        y = 128 - i * 82
        text(d, 14, y + 53, name[0], 13)
        text(d, 14, y + 37, name[1], 13)
        inside = row["uvnitrProcent"] * 4.12
        bar(d, 14, y, inside, 28, LOSS)
        bar(d, 14 + inside, y, 412 - inside, 28, PALE)
        text(d, 22, y + 9, f"v budově {row['uvnitrProcent']}", 13.5, WHITE, bold=True)
        text(d, 418, y + 9, f"venku {row['venkuProcent']}", 13.5, INK, bold=True, anchor="end")
    text(d, 14, 16, "Mezi úmrtí venku patří i lidé v autech.", 12.5, MUTED)
    save(d, "obeti-misto.svg", "Podíl úmrtí v budovách a venku",
         "Devět území Evropy a Středomoří: 35 % v budovách, 65 % venku. Údolí Ahru v roce 2021: 65 % v budovách, 35 % venku.")


def mental():
    source = DATA["dusevniZdravi"]
    d = canvas(380, "Duševní potíže rok po povodni")
    text(d, 14, 336, "Podíl dotázaných v jižní Anglii (%)", 13, MUTED)
    bottom, scale = 78, 6
    for v in (0, 10, 20, 30, 40):
        line(d, 40, bottom + v * scale, 430, bottom + v * scale)
        text(d, 34, bottom + v * scale - 4, str(v), 12, MUTED, anchor="end")
    colors = (PALE, WATER, LOSS)
    for i, (name, values) in enumerate(source["hodnoty"].items()):
        x = 48 + i * 130
        for k, value in enumerate(values):
            bar(d, x + k * 38, bottom, 34, value * scale, colors[k])
            text(d, x + k * 38 + 17, bottom + value * scale + 5, cz(value, 0), 13, bold=True, anchor="middle")
        text(d, x + 55, bottom - 18, {"Posttraumatická stresová porucha": "Posttraumatická"}.get(name, name), 13, anchor="middle")
        if name.startswith("Post"):
            text(d, x + 55, bottom - 33, "stresová porucha", 13, anchor="middle")
    for x, color, label in ((14, PALE, "bez zásahu"), (112, WATER, "narušený život v místě"), (290, LOSS, "voda v domě")):
        bar(d, x, 12, 13, 13, color)
        text(d, x + 18, 14, label, 12.5)
    save(d, "dusevni-zdravi.svg", "Duševní potíže rok po povodni podle zasažení",
         ". ".join(f"{n}: bez zásahu {cz(v[0])} %, narušený život v místě {cz(v[1])} %, voda v domě {cz(v[2])} %" for n, v in source["hodnoty"].items()) + ".")


def measures():
    source = DATA["opatreniDomacnosti"]["hodnoty"]
    d = canvas(470, "O kolik opatření snížila škodu", "v německých domech")
    text(d, 14, 408, "Tisíce eur na domácnost, 2002 až 2006", 13, MUTED)
    left, scale = 200, 7.4

    def px(v):
        return left + v / 1000 * scale

    for v in (-10, 0, 10, 20, 30):
        line(d, px(v * 1000), 64, px(v * 1000), 392, INK if v == 0 else GRID, 1.2 if v == 0 else 1)
        text(d, px(v * 1000), 46, cz(v, 0), 12.5, MUTED, anchor="middle")
    for i, row in enumerate(source):
        y = 370 - i * 82
        bar(d, 14, y - 6, 250, 20, WHITE)
        text(d, 14, y, row["opatreni"], 13.5, bold=True)
        for k, (part, label, color) in enumerate((("budova", "budova", WATER), ("vybaveni", "vybavení", LOSS))):
            yy = y - 22 - k * 22
            mean, error = row[part]["prumer"], sum(s for _, s in row[part]["odhady"]) / 5
            low, high = mean - 1.96 * error, mean + 1.96 * error
            text(d, 14, yy - 4, f"{label} {cz(mean / 1000)}", 13)
            line(d, px(low), yy, px(high), yy, color, 2)
            (ring if low < 0 < high else dot)(d, px(mean), yy, color, 5.5)
    text(d, 14, 26, "Vpravo od nuly škoda klesla. Prázdný kroužek:", 12.5)
    text(d, 14, 10, "rozpětí zahrnuje nulu a účinek není průkazný.", 12.5)
    save(d, "opatreni.svg", "Snížení škody v domácnostech s opatřením proti povodni",
         ". ".join(f"{r['opatreni']}: budova {cz(r['budova']['prumer'] / 1000)} a vybavení {cz(r['vybaveni']['prumer'] / 1000)} tisíce eur" for r in source) + ".")


def development():
    source = OWN["evropskePovodne"]["desetileti"]
    d = canvas(600, "Evropské povodně po desetiletích")

    def frame(base, scale, ticks):
        for v in ticks:
            line(d, 50, base + v * scale, 430, base + v * scale)
            text(d, 44, base + v * scale - 4, f"{v:,}".replace(",", " "), 12, MUTED, anchor="end")
        for i, row in enumerate(source):
            text(d, 77 + i * 54, base - 17, row["desetileti"][:4] + "–" + row["desetileti"][-2:], 11.5, anchor="middle")

    def label(i, y, value, color=INK):
        text(d, 77 + i * 54, y, f"{value:,.0f}".replace(",", " "), 12.5, color, bold=True, anchor="middle")

    text(d, 14, 552, "Zemřelí", 13.5, MUTED)
    bar(d, 204, 550, 13, 13, WATER)
    text(d, 222, 552, "řeky a přívalové deště", 12.5)
    bar(d, 204, 531, 13, 13, PALE)
    text(d, 222, 533, "záplavy z moře", 12.5)
    base, scale = 318, 0.058
    frame(base, scale, (0, 1000, 2000, 3000))
    for i, row in enumerate(source):
        inland, coast = row["zemreliRekyADeste"] * scale, row["zemreliMorskeZaplavy"] * scale
        bar(d, 56 + i * 54, base, 42, inland, WATER)
        bar(d, 56 + i * 54, base + inland, 42, coast, PALE)
        label(i, base + inland - 15, row["zemreliRekyADeste"], WHITE)
        if row["zemreliMorskeZaplavy"] >= 300:
            label(i, base + inland + coast / 2 - 5, row["zemreliMorskeZaplavy"])
    text(d, 14, 250, "Škody v miliardách eur, ceny roku 2020", 13.5, MUTED)
    base, scale = 48, 2.7
    frame(base, scale, (0, 20, 40, 60))
    for i, row in enumerate(source):
        bar(d, 56 + i * 54, base, 42, row["ztratyMldEur2020"] * scale, LOSS)
        label(i, base + row["ztratyMldEur2020"] * scale + 5, row["ztratyMldEur2020"])
    text(d, 14, 8, "Škody nejsou přepočtené na růst majetku.", 12.5, MUTED)
    save(d, "vyvoj.svg", "Zemřelí a škody při evropských povodních od roku 1950",
         ". ".join(f"{r['desetileti']}: při povodních z řek a dešťů zemřelo {r['zemreliRekyADeste']} lidí, při záplavách z moře "
                   f"{r['zemreliMorskeZaplavy']}, škody {cz(r['ztratyMldEur2020'])} miliardy eur" for r in source) + ".")


def drivers():
    source = OWN["vlivyOdRoku1950"]["evropa"]
    d = canvas(404, "Co od roku 1950 změnilo počet", "obětí evropských povodní")
    text(d, 14, 342, "Rozdíl v % proti výpočtu se stavem roku 1950", 13, MUTED)
    zero, scale = 262, 3.8
    names = [("rustMajetkuAObyvatel", "Více obyvatel", LOSS), ("zmenyPovodi", "Změny krajiny a nádrže", LOSS),
             ("klima", "Změna klimatu", LOSS), ("ochrana", "Hráze a další stavby", CALM), ("zranitelnost", "Menší zranitelnost", CALM)]
    for i, (key, name, color) in enumerate(names):
        y = 280 - i * 56
        value = source["umrti"][key]
        text(d, 14, y + 26, name, 13.5)
        x = zero if value > 0 else zero + value * scale
        hatched(d, x, y, abs(value) * scale, 18, color)
        text(d, zero + value * scale + (8 if value > 0 else -8), y + 4, ("+" if value > 0 else "") + cz(value), 14, bold=True, anchor="start" if value > 0 else "end")
    line(d, zero, 44, zero, 326, INK, 1.4)
    text(d, 14, 14, "Šrafování značí výpočet modelu, nikoli záznam.", 12.5, MUTED)
    save(d, "vlivy.svg", "Vlivy, které od roku 1950 změnily počet obětí evropských povodní",
         ", ".join(f"{n} {'+' if source['umrti'][k] > 0 else ''}{cz(source['umrti'][k])} %" for k, n, _ in names) + ".")


def human_part():
    source, own = DATA["borisModely"], OWN["vrcholPrutokuBezVlivuCloveka"]
    d = canvas(452, "Září 2024 bez oteplování", "způsobeného člověkem")
    text(d, 14, 390, "Změna proti skutečnému klimatu (%)", 13, MUTED)
    left, scale = 414, 9.6
    for v in (0, -5, -10, -15, -20, -25):
        x = left + v * scale
        line(d, x, 66, x, 374, INK if v == 0 else GRID, 1.3 if v == 0 else 1)
        text(d, x, 48, cz(v, 0), 12.5, MUTED, anchor="middle")
    rows = [
        ("Déšť, střední Evropa", (source["srazky"]["CESM2"], source["srazky"]["AWI-CM1"])),
        ("Vrcholy řek, průměr 484 povodí", (sum(source["vrcholy"]["CESM2"]) / 2, sum(source["vrcholy"]["AWI-CM1"]) / 2)),
        ("Opava v Krnově", tuple(own["Opava"][m]["prumer"] for m in ("CESM2", "AWI-CM1"))),
        ("Opavice v Krnově", tuple(own["Opavice"][m]["prumer"] for m in ("CESM2", "AWI-CM1"))),
    ]
    spans = [None, (source["vrcholy"]["CESM2"], source["vrcholy"]["AWI-CM1"]),
             (None, (own["Opava"]["AWI-CM1"]["nejmensi"], own["Opava"]["AWI-CM1"]["nejvetsi"])),
             (None, (own["Opavice"]["AWI-CM1"]["nejmensi"], own["Opavice"]["AWI-CM1"]["nejvetsi"]))]
    for i, ((name, values), span) in enumerate(zip(rows, spans, strict=True)):
        y = 352 - i * 76
        text(d, 14, y, name, 13.5, bold=True)
        for k, (value, color) in enumerate(zip(values, (WATER, LOSS), strict=True)):
            yy = y - 20 - k * 20
            x = left + value * scale
            line(d, x, yy, left, yy, color, 1.4, [3, 3])
            low = x
            if span and span[k]:
                line(d, left + span[k][0] * scale, yy, left + span[k][1] * scale, yy, color, 4)
                low = left + min(span[k]) * scale
            (dot if k else ring)(d, x, yy, color, 5.5)
            text(d, low - 10, yy - 4, cz(value, 0), 13, bold=True, anchor="end")
    ring(d, 22, 26, WATER)
    text(d, 34, 22, "klimatický model CESM2", 12.5)
    dot(d, 222, 26, LOSS)
    text(d, 234, 22, "klimatický model AWI-CM1", 12.5)
    text(d, 14, 5, "Silná čára: rozpětí modelů odtoku nebo běhů.", 12, MUTED)
    save(d, "vliv-oteplovani.svg", "O kolik slabší by byla povodeň v září 2024 bez oteplování způsobeného člověkem",
         ". ".join(f"{n}: {cz(v[0], 0)} % podle modelu CESM2, {cz(v[1], 0)} % podle modelu AWI-CM1" for n, v in rows) + ".")


def outlook():
    source = DATA["vyhledCesko"]["cesko"]
    d = canvas(590, "Výhled říčních povodní v Česku", "bez nových opatření")
    for title, key, base, scale, ticks, color, factor, digits in (
        ("Škoda za průměrný rok, mld. eur v cenách 2015", "skody", 322, 60, (0, 1, 2, 3), LOSS, 1000, 1),
        ("Zasažení lidé za průměrný rok, tisíce", "lide", 62, 6, (0, 10, 20, 30), WATER, 1, 0),
    ):
        text(d, 14, base + 206, title, 13.5, MUTED)
        for v in ticks:
            line(d, 44, base + v * scale, 430, base + v * scale)
            text(d, 38, base + v * scale - 4, str(v), 12, MUTED, anchor="end")
        for i, (name, values) in enumerate(source[key].items()):
            x = 58 + i * 96
            middle, low, high = (v / factor * scale for v in values)
            if i == 0:
                hatched(d, x, base, 56, middle, MUTED)
            else:
                hatched(d, x, base, 56, middle, color)
            line(d, x + 28, base + low, x + 28, base + high, INK, 2)
            for edge in (low, high):
                line(d, x + 21, base + edge, x + 35, base + edge, INK, 2)
            text(d, x + 60, base + middle - 4, cz(values[0] / factor, digits), 14, bold=True)
            text(d, x + 28, base - 18, name, 13, anchor="middle")
    text(d, 14, 22, "Sloupec: střední výpočet. Svislá čára: prostřední", 12.5, MUTED)
    text(d, 14, 6, "polovina výpočtů. Vše jsou výsledky modelů.", 12.5, MUTED)
    save(d, "vyhled.svg", "Výhled škod a zasažených lidí při říčních povodních v Česku",
         ". ".join(f"{n}: škoda {cz(source['skody'][n][0] / 1000)} miliardy eur, zasažených {cz(source['lide'][n][0])} tisíce" for n in source["skody"]) + ".")


if __name__ == "__main__":
    for draw in (damages, krnov, path_scheme, owners, places, mental, measures, development, drivers, human_part, outlook):
        draw()
