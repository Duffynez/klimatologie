"""Vykreslí grafy článku Bělení a obnova korálových útesů.

Všechna čísla čte ze souboru data.json, kde je u každé skupiny hodnot uvedená původní práce.
Vyžaduje ReportLab. Spuštění: python3 graf.py
"""

import json
from datetime import date
from pathlib import Path

from reportlab.graphics import renderSVG
from reportlab.graphics.shapes import Circle, Drawing, Line, Polygon, Rect, String
from reportlab.lib.colors import HexColor

ROOT = Path(__file__).resolve().parent
DATA = json.loads((ROOT / "data.json").read_text(encoding="utf-8"))
WHITE = HexColor("#ffffff")
INK, MUTED, GRID = HexColor("#16383b"), HexColor("#455c62"), HexColor("#dce5e2")
LIVE, HEAT, DEAD, BLEACHED = HexColor("#008876"), HexColor("#c2571a"), HexColor("#3f302c"), HexColor("#f3e6cf")
WIDTH = 440


class Figure(Drawing):
    """Kresba, která si pamatuje zarovnání textů."""

    def __init__(self, width, height):
        super().__init__(width, height)
        self.__dict__.update(anchors=[])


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


def reef_regions():
    d = canvas(424, "Živí koráli na Velkém bariérovém útesu")
    text(d, 14, 378, "Podíl dna pokrytý živými korály, v procentech", 13, MUTED)
    bottom, top, scale = 74, 354, 280 / 50
    for v in range(0, 51, 10):
        y = bottom + v * scale
        line(d, 40, y, 428, y)
        text(d, 33, y - 4, str(v), 12, MUTED, anchor="end")
    for i, (key, name) in enumerate((("sever", "Sever"), ("stred", "Střed"), ("jih", "Jih"))):
        r = DATA["utes"][key]
        left = 46 + i * 129
        line(d, left, bottom + r["prumer"] * scale, left + 122, bottom + r["prumer"] * scale, MUTED, 1.5, [5, 4])
        for j, label in enumerate(("nejnizsi", "2024", "2025", "2026")):
            p, x = r[label], left + 16 + j * 30
            color = HEAT if label == "2025" else LIVE
            line(d, x, bottom + p["od"] * scale, x, bottom + p["do"] * scale, color, 2)
            y = bottom + p["stred"] * scale
            if label == "nejnizsi":
                ring(d, x, y, color)
            else:
                dot(d, x, y, color)
            text(d, x, bottom + p["do"] * scale + 6, cz(p["stred"]), 11, anchor="middle")
            text(d, x, bottom - 16, str(p.get("rok", label)), 11, MUTED, anchor="middle")
        text(d, left + 61, bottom - 36, name, 14, bold=True, anchor="middle")
    ring(d, 22, 15, LIVE, 4)
    text(d, 31, 11, "nejnižší rok", 12, MUTED)
    dot(d, 119, 15, HEAT)
    text(d, 128, 11, "po vedru 2024", 12, MUTED)
    line(d, 230, 15, 254, 15, MUTED, 1.5, [5, 4])
    text(d, 260, 11, "dlouhodobý průměr", 12, MUTED)
    save(d, "tri-oblasti.svg", "Pokryv živých korálů ve třech částech Velkého bariérového útesu",
         "Na severu klesl pokryv z 39,8 % v roce 2024 na 30,0 % v roce 2025 a v roce 2026 činil 35,1 %. Uprostřed 33,2 %, 28,6 % a 31,6 %. Na jihu 38,9 %, 26,9 % a 26,4 %.")


def one_tree():
    d = canvas(520, "Teplo a kolonie na útesu One Tree", "v roce 2024")
    text(d, 14, 454, "Nahromaděné teplo ve stupňotýdnech", 13, MUTED)
    start, end = date(2024, 1, 1), date(2024, 7, 31)

    def px(day):
        return 44 + 380 * (day - start).days / (end - start).days

    bottom, scale = 306, 128 / 16
    for v in (0, 4, 8, 12, 16):
        line(d, 44, bottom + v * scale, 424, bottom + v * scale, HEAT if v in (4, 8) else GRID, 1, [4, 3] if v in (4, 8) else None)
        text(d, 37, bottom + v * scale - 4, str(v), 12, MUTED, anchor="end")
    text(d, 424, bottom + 4 * scale + 4, "hrozí bělení", 12, MUTED, anchor="end")
    text(d, 424, bottom + 8 * scale + 4, "hrozí odumírání", 12, MUTED, anchor="end")
    points = [(px(date.fromisoformat(day)), bottom + v * scale) for day, v in DATA["oneTree"]["teplo"]["body"]]
    for a, b in zip(points, points[1:]):
        line(d, *a, *b, HEAT, 1.5, [2, 3])
    for (x, y), label in zip(points, ("16. 1.", "4. 2.", "9. 3.: 14,6")):
        dot(d, x, y, HEAT)
        text(d, x + 9, y - (2 if "14,6" in label else 14), label, 12)
    for m, name in enumerate(("leden", "únor", "březen", "duben", "květen", "červen", "červenec"), 1):
        text(d, px(date(2024, m, 15)), bottom - 17, name, 11, MUTED, anchor="middle")
    text(d, 14, 254, "Co se stalo s 370 vybělenými koloniemi, v procentech", 13, MUTED)
    k = DATA["oneTree"]["kolonie"]
    for i, (key, name) in enumerate((("duben", "duben"), ("kveten", "květen"), ("cervenec", "červenec"))):
        y, x = 196 - i * 52, 84
        text(d, 76, y + 13, name, 13, anchor="end")
        for state, color, ink in (("mrtve", DEAD, WHITE), ("vybelene", BLEACHED, INK), ("zotavene", LIVE, WHITE)):
            w = k[key][state] * 3.4
            if not w:
                continue
            bar(d, x + 1, y, w - 2, 36, color, HexColor("#b79f72") if state == "vybelene" else None)
            text(d, x + w / 2, y + 13, str(k[key][state]), 14, ink, bold=True, anchor="middle")
            x += w
    for x, color, name in ((84, DEAD, "mrtvé"), (170, BLEACHED, "stále vybělené"), (306, LIVE, "zotavené")):
        bar(d, x, 40, 14, 14, color, HexColor("#b79f72") if color is BLEACHED else None)
        text(d, x + 20, 42, name, 13)
    text(d, 14, 14, "Tečkovaná čára jen spojuje zveřejněné hodnoty.", 12, MUTED)
    save(d, "one-tree-2024.svg", "Teplo a stav kolonií na útesu One Tree v roce 2024",
         "Teplo dosáhlo 4 stupňotýdnů 16. ledna, 8 stupňotýdnů 4. února a vrcholu 14,6 dne 9. března. Z kolonií vybělených do dubna bylo v květnu 44 % mrtvých a 12 % zotavených, v červenci 53 % mrtvých, 31 % stále vybělených a 16 % zotavených.")


def path_scheme():
    d = canvas(560, "Cesta od teplé vody k mrtvému útesu")
    steps = [("Voda je teplejší, než koráli znají", "aspoň o 1 °C nad nejteplejším měsícem", HEAT),
             ("Soužití s řasami se rozpadá", "řasy si nechávají cukr pro sebe", HEAT),
             ("Korál řasy ztratí a zbělá", "žije, ale hladoví", HexColor("#9a7b3f"))]
    y = 466
    for head, sub, color in steps:
        bar(d, 60, y, 320, 50, WHITE, color)
        text(d, 220, y + 29, head, 14, bold=True, anchor="middle")
        text(d, 220, y + 11, sub, 12, MUTED, anchor="middle")
        y -= 78
        if color is not steps[-1][2]:
            arrow(d, 220, y + 76, 220, y + 53)
    arrow(d, 150, 308, 112, 277)
    arrow(d, 290, 308, 328, 277)
    text(d, 118, 296, "teplo ustoupí", 12, MUTED, anchor="end")
    text(d, 322, 296, "teplo trvá", 12, MUTED)
    boxes = [(14, 222, "Řasy se vrátí", "kolonie přežije", LIVE), (232, 222, "Kolonie odumře", "kostru porostou řasy", DEAD),
             (14, 112, "Útes se obnoví", "asi za 6 až 12 let", LIVE), (232, 112, "Útes zůstane chudý", "nebo zaroste řasami", DEAD)]
    for x, by, head, sub, color in boxes:
        bar(d, x, by, 194, 52, WHITE, color)
        text(d, x + 97, by + 30, head, 14, bold=True, anchor="middle")
        text(d, x + 97, by + 12, sub, 12, MUTED, anchor="middle")
    arrow(d, 111, 221, 111, 167)
    arrow(d, 329, 221, 329, 167)
    arrow(d, 270, 221, 180, 167)
    text(d, 104, 190, "přeživší rostou", 12, MUTED, anchor="end")
    text(d, 336, 190, "další vedro", 12, MUTED)
    text(d, 213, 206, "larvy", 12, MUTED, anchor="end")
    for i, row in enumerate(("O výsledku rozhoduje, kolik tepla se nahromadí, které druhy na útesu",
                             "rostou, kolik kolonií přežije a kdy přijde další vedro.")):
        text(d, 14, 62 - 18 * i, row, 12.5)
    save(d, "cesta.svg", "Cesta od teplé vody k mrtvému nebo obnovenému útesu",
         "Příliš teplá voda rozruší soužití korálu s řasami, korál zbělá a hladoví. Když teplo ustoupí, řasy se mohou vrátit. Když trvá, kolonie odumře. Útes se obnoví z přeživších kolonií a larev, pokud mezitím nepřijde další vedro.")


def arrow(d, x1, y1, x2, y2, color=MUTED):
    line(d, x1, y1, x2, y2, color, 1.6)
    length = ((x2 - x1) ** 2 + (y2 - y1) ** 2) ** 0.5
    ux, uy = (x2 - x1) / length, (y2 - y1) / length
    bx, by = x2 - 8 * ux, y2 - 8 * uy
    d.add(Polygon([x2, y2, bx - 4 * uy, by + 4 * ux, bx + 4 * uy, by - 4 * ux], fillColor=color, strokeColor=None))


def dose():
    d = canvas(330, "Čím víc tepla, tím větší ztráta korálů")
    text(d, 14, 284, "Úbytek živých korálů za osm měsíců roku 2016, v procentech", 13, MUTED)
    bottom, scale = 66, 1.96
    for v in range(0, 101, 25):
        line(d, 44, bottom + v * scale, 428, bottom + v * scale)
        text(d, 37, bottom + v * scale - 4, str(v), 12, MUTED, anchor="end")
    for i, p in enumerate(DATA["davka"]["hodnoty"]):
        x, h = 64 + i * 94, p["ztrata"] * scale
        if h:
            bar(d, x, bottom, 62, h, HEAT)
        if p["teplo"] == "nad 9":
            arrow(d, x + 31, bottom + h + 20, x + 31, bottom + h + 36, HEAT)
        text(d, x + 31, bottom + h + 6, p["popis"], 12.5, bold=True, anchor="middle")
        text(d, x + 31, bottom - 19, p["teplo"], 13, anchor="middle")
    text(d, 236, 22, "Nahromaděné teplo ve stupňotýdnech", 13, MUTED, anchor="middle")
    save(d, "teplo-a-ztraty.svg", "Ztráta korálů podle nahromaděného tepla",
         "Při 0 až 3 stupňotýdnech téměř žádná ztráta, při 4 asi 40 %, při 8 asi 66 % a nad 9 víc než 80 %.")


def genera():
    d = canvas(330, "Které vybělené kolonie na One Tree zemřely")
    text(d, 14, 284, "Podíl mrtvých v červenci 2024, v procentech", 13, MUTED)
    for v in (0, 25, 50, 75, 100):
        line(d, 150 + v * 2.4, 44, 150 + v * 2.4, 268)
        text(d, 150 + v * 2.4, 27, str(v), 12, MUTED, anchor="middle")
    for i, g in enumerate(DATA["oneTree"]["rody"]["hodnoty"]):
        y = 236 - i * 37
        text(d, 142, y + 10, g["rod"], 13, bold=True, anchor="end")
        text(d, 142, y - 4, f"{g['n']} kolonií" if g["n"] else "počet neuveden", 11, MUTED, anchor="end")
        bar(d, 150, y - 4, g["podil"] * 2.4, 24, DEAD)
        text(d, 150 + g["podil"] * 2.4 - 7, y + 4, str(g["podil"]), 13, WHITE, bold=True, anchor="end")
    save(d, "rody.svg", "Úmrtnost vybělených kolonií podle rodu",
         "Seriatopora 100 %, Acropora 95 %, Goniopora 73 %, Isopora 63 %, Porites 31 %, Pocillopora 23 %.")


def recovery():
    d = canvas(420, "Obnova trvá déle než klid mezi vedry")
    left, scale = 172, 8.4
    text(d, 14, 374, "Roky od velké ztráty do obnovení pokryvu", 13, MUTED)
    for v in (0, 10, 20, 30):
        line(d, left + v * scale, 40, left + v * scale, 362)
        text(d, left + v * scale, 23, str(v), 12, MUTED, anchor="middle")
    for i, r in enumerate(DATA["obnova"]["doby"]):
        y = 340 - i * 33
        text(d, left - 10, y - 4, r["misto"], 12.5, anchor="end")
        a, b = left + r["od"] * scale, left + r["do"] * scale
        calculated = r["druh"] == "vypocet"
        if a != b:
            line(d, a, y, b, y, LIVE, 3, [4, 3] if calculated else None)
        for x in {a, b}:
            (ring if calculated else dot)(d, x, y, LIVE)
        label = str(r["od"]) if a == b else f"{r['od']}–{r['do']}"
        if calculated:
            text(d, (a + b) / 2, y + 9, f"{label}, výpočet", 12, anchor="middle")
        else:
            text(d, b + 10, y - 4, label, 12.5, bold=True)
    line(d, 14, 143, 426, 143, MUTED, 1)
    text(d, 14, 122, "Roky mezi dvěma těžkými vyběleními téhož místa", 13, MUTED)
    gaps = DATA["obnova"]["odstupy"]
    for y, name, v, label in ((88, "Začátek 80. let", gaps["zacatek80"], "27"), (54, "Rok 2016", gaps["rok2016"], "5,9")):
        text(d, left - 10, y - 1, name, 12.5, anchor="end")
        bar(d, left, y - 6, v * scale, 20, HEAT)
        text(d, left + v * scale - 7, y - 1, label, 13, WHITE, bold=True, anchor="end")
    save(d, "doba-obnovy.svg", "Doba obnovy a odstup mezi těžkými vyběleními",
         "Obnova pokryvu trvala 6 let u ostrova Lizard, 7 let na severu Velkého bariérového útesu, 7 až 10 let na pěti jeho místech, 7 až 12 let na šesti seychelských útesech a 12 let na Scottově útesu. Pro dalších šest seychelských útesů vychází 17 až 29 let. Odstup mezi těžkými vyběleními se zkrátil z 27 na 5,9 roku.")


def protection():
    d = canvas(320, "Zásahy proti hvězdicím a změna pokryvu")
    text(d, 14, 274, "Změna pokryvu živých korálů, v procentech za rok", 13, MUTED)
    zero, scale = 330, 33
    for v in range(-6, 3, 2):
        x = zero + v * scale
        line(d, x, 48, x, 258, MUTED if v == 0 else GRID, 1.5 if v == 0 else 1)
        text(d, x, 29, cz(v, 0), 12, MUTED, anchor="middle")
    for i, r in enumerate(DATA["ochrana"]["hodnoty"]):
        y = 226 - i * 48
        color = LIVE if r["stred"] > 0 else HEAT
        line(d, zero + r["od"] * scale, y, zero + r["do"] * scale, y, color, 2.5)
        dot(d, zero + r["stred"] * scale, y, color, 6)
        text(d, 14, y + 11, r["skupina"], 13, bold=True)
        text(d, zero + r["stred"] * scale, y + 11, cz(r["stred"], 2 if r["stred"] == 0.54 else 1), 12, anchor="middle")
    save(d, "ochrana.svg", "Změna pokryvu korálů podle zásahů proti trnovým hvězdicím",
         "Bez přemnožení přibývalo 1,1 % za rok, při hojných zásazích 0,54 %, při nemnoha zásazích ubývalo 1,6 % a bez zásahů 3,6 %.")


def world():
    d = canvas(500, "Teplo na útesech a živí koráli ve světě")
    text(d, 14, 454, "Podíl míst s útesem, kde se nahromadilo tolik tepla, v %", 13, MUTED)
    bottom, scale = 284, 2
    for v in (0, 25, 50, 75):
        line(d, 44, bottom + v * scale, 428, bottom + v * scale)
        text(d, 37, bottom + v * scale - 4, str(v), 12, MUTED, anchor="end")
    for i, p in enumerate(DATA["svet"]["teplo"]["hodnoty"]):
        x = 66 + i * 124
        for dx, key, color in ((0, "aspon4", HexColor("#e2a074")), (46, "aspon8", HexColor("#8f2d1a"))):
            h = p[key] * scale
            bar(d, x + dx, bottom, 43, h, color)
            text(d, x + dx + 21, bottom + h + 5, cz(p[key]), 12, bold=True, anchor="middle")
        text(d, x + 44, bottom - 18, p["obdobi"], 13, anchor="middle")
    for x, color, name in ((44, HexColor("#e2a074"), "aspoň 4 stupňotýdny"), (232, HexColor("#8f2d1a"), "aspoň 8 stupňotýdnů")):
        bar(d, x, 240, 13, 13, color)
        text(d, x + 19, 241, name, 13)
    text(d, 14, 206, "Průměrný pokryv živých korálů na světě, v %", 13, MUTED)
    bottom, scale = 44, 4
    for v in (0, 10, 20, 30):
        line(d, 44, bottom + v * scale, 428, bottom + v * scale)
        text(d, 37, bottom + v * scale - 4, str(v), 12, MUTED, anchor="end")
    for i, p in enumerate(DATA["svet"]["pokryv"]["hodnoty"]):
        x = 66 + i * 124
        h = p["stred"] * scale
        bar(d, x, bottom, 89, h, LIVE)
        if "od" in p:
            line(d, x + 70, bottom + p["od"] * scale - 1, x + 70, bottom + p["do"] * scale + 1, WHITE, 5)
            line(d, x + 70, bottom + p["od"] * scale, x + 70, bottom + p["do"] * scale, INK, 2)
        text(d, x + 40, bottom + h - 19, cz(p["stred"]), 13, WHITE, bold=True, anchor="middle")
        text(d, x + 44, bottom - 18, p["obdobi"], 13, anchor="middle")
    save(d, "svet.svg", "Tepelná zátěž útesů a světový pokryv živých korálů",
         "Aspoň 4 stupňotýdny zasáhly 20,9 % míst v letech 1997 až 1999, 37,2 % v letech 2009 až 2011 a 65,8 % v letech 2014 až 2017. Aspoň 8 stupňotýdnů zasáhlo 2,5 %, 9,5 % a 23,6 %. Světový pokryv činil 30,2 % v letech 1980 až 2009, 27,3 % v letech 2020 až 2024 a 25,8 % v roce 2024.")


def attribution():
    d = canvas(480, "Kolik tepla by útesy zasáhlo", "bez oteplení způsobeného člověkem")
    text(d, 14, 414, "Nejvyšší tepelná zátěž 2018–2025, stupňotýdny", 13, MUTED)
    left, scale = 188, 9.6
    for v in (0, 4, 8, 12, 16, 20, 24):
        x = left + v * scale
        line(d, x, 62, x, 402, HEAT if v in (4, 8) else GRID, 1, [4, 3] if v in (4, 8) else None)
        text(d, x, 45, str(v), 12, MUTED, anchor="middle")
    for i, r in enumerate(DATA["podil"]["hodnoty"]):
        y = 384 - i * 33.5
        a, b = left + r["bezOtepleni"] * scale, left + r["skutecnost"] * scale
        text(d, left - 12, y - 4, r["oblast"], 12, anchor="end")
        line(d, a, y, b, y, HexColor("#c9b8ae"), 2)
        ring(d, a, y, LIVE, 5)
        dot(d, b, y, HEAT, 6)
    ring(d, 22, 20, LIVE)
    text(d, 32, 16, "výpočet bez oteplení", 13)
    dot(d, 190, 20, HEAT, 6)
    text(d, 201, 16, "skutečnost podle měření", 13)
    save(d, "podil-oteplovani.svg", "Tepelná zátěž útesů ve skutečnosti a bez oteplení způsobeného člověkem",
         "V devíti z deseti vybraných oblastí leží vypočtená hodnota bez oteplení pod 2 stupňotýdny, zatímco skutečná dosáhla 7,1 až 23,4. Výjimkou je střední Kurošio s 5,4 bez oteplení a 17,4 ve skutečnosti.")


def outlook():
    d = canvas(350, "Výhled pro Velký bariérový útes")
    text(d, 14, 304, "Průměrný pokryv živých korálů, v procentech", 13, MUTED)
    bottom, scale = 70, 5
    for v in range(0, 41, 10):
        line(d, 44, bottom + v * scale, 428, bottom + v * scale)
        text(d, 37, bottom + v * scale - 4, str(v), 12, MUTED, anchor="end")
    colors = (MUTED, HexColor("#6b4a8a"), HexColor("#a56a12"), HexColor("#a56a12"))
    for i, (p, color) in enumerate(zip(DATA["vyhled"]["hodnoty"], colors)):
        x = 92 + i * 96
        line(d, x, bottom + p["od"] * scale, x, bottom + p["do"] * scale, color, 3, None if i == 0 else [5, 3])
        (dot if i == 0 else ring)(d, x, bottom + p["stred"] * scale, color, 6)
        text(d, x + 11, bottom + p["stred"] * scale - 4, cz(p["stred"], 1 if i == 0 else 0), 14, bold=True)
        text(d, x, bottom - 20, p["popis"], 13, bold=True, anchor="middle")
        text(d, x, bottom - 37, p["scenar"], 12, MUTED, anchor="middle")
    text(d, 14, 10, "Svislá čára: 95 % výsledků modelu.", 12, MUTED)
    save(d, "vyhled.svg", "Vypočtený pokryv živých korálů na Velkém bariérovém útesu",
         "Zpětný výpočet pro roky 2008 až 2023 dává 25,4 % s rozpětím 13,8 až 37,1. Pro rok 2040 vychází 17 % (0 až 39), při středních emisích 16 % v roce 2050 (0 až 40) a 8 % v roce 2100 (0 až 26).")


if __name__ == "__main__":
    for draw in (reef_regions, one_tree, path_scheme, dose, genera, recovery, protection, world, attribution, outlook):
        draw()
