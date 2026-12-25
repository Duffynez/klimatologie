"""Vykreslí grafy článku Úmrtí v horkých dnech.

Převzaté hodnoty čte z data.json, kde mají uvedený původ, vlny veder z vlny.csv, denní počty úmrtí
ze srpen-2015.csv, teploty z teploty-denni.csv a vlastní výsledky z vypocty.json a odhad-po-letech.csv,
které vytváří vypocet.py. Vyžaduje ReportLab. Spuštění: python3 graf.py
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
HEAT, RECORD, CALM = HexColor("#b8481a"), HexColor("#1f6068"), HexColor("#2d5f9a")
PALE, PALE_HEAT, WAVE = HexColor("#9fbcc0"), HexColor("#dba98f"), HexColor("#fbeadd")
WIDTH = 440


class Figure(Drawing):
    """Kresba, která si pamatuje zarovnání textů."""

    def __init__(self, width, height):
        super().__init__(width, height)
        self.__dict__.update(anchors=[])


def table(name):
    with (ROOT / name).open(encoding="utf-8") as file:
        return list(csv.DictReader(file))


def cz(value, digits=0):
    return f"{value:,.{digits}f}".replace(",", " ").replace(".", ",").replace("-", "−")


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


def whisker(d, x1, y1, x2, y2, color, width=2):
    """Rozpětí odhadu: úsečka zakončená příčnými čárkami."""
    line(d, x1, y1, x2, y2, color, width)
    for x, y in ((x1, y1), (x2, y2)):
        line(d, x - 4 * (x1 == x2), y - 4 * (y1 == y2), x + 4 * (x1 == x2), y + 4 * (y1 == y2), color, width)


def hatched(d, x, y, w, h, color):
    """Sloupec odhadu: bílá výplň se šikmými čarami, aby se od záznamu lišil i bez barvy."""
    bar(d, x, y, w, h, WHITE)
    for step in range(0, int(w + h), 8):
        x1, y1 = (x + step, y) if step <= w else (x + w, y + step - w)
        x2, y2 = (x, y + step) if step <= h else (x + step - h, y + h)
        line(d, x1, y1, x2, y2, color, 1)
    d.add(Rect(x, y, w, h, fillColor=None, strokeColor=color, strokeWidth=1.8))


def arrow(d, x1, y1, x2, y2, color=MUTED):
    line(d, x1, y1, x2, y2, color, 1.6)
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


def august():
    d = canvas(464, "Srpen 2015: teplota a úmrtí v Česku")
    deaths = [int(r["zem_celkem"]) for r in table("srpen-2015.csv")]
    heat = {r["datum"]: float(r["prumer_c"]) for r in table("teploty-denni.csv")}
    heat = [heat[date(2015, 8, day).isoformat()] for day in range(1, 32)]
    px = lambda day: 46 + (day - 1) * 12.6
    for low, high in ((56, 236), (268, 398)):
        bar(d, px(3) - 6, low, 13 * 12.6, high - low, WAVE)
    text(d, px(9), 402, "vlna veder 3.–15. srpna", 12.5, bold=True, anchor="middle")
    text(d, 14, 420, "Průměrná denní teplota čtrnácti stanic, ve °C", 13, MUTED)
    bottom, scale = 268, 6.2
    y = lambda v: bottom + (v - 10) * scale
    for v in (10, 15, 20, 25, 30):
        line(d, 40, y(v), 430, y(v))
        text(d, 34, y(v) - 4, str(v), 12, MUTED, anchor="end")
    line(d, 40, y(21.2), 430, y(21.2), INK, 1.4, [5, 4])
    text(d, px(16.6), y(21.2) + 6, "hranice 21,2 °C", 12)
    for day in range(1, 31):
        line(d, px(day), y(heat[day - 1]), px(day + 1), y(heat[day]), HEAT, 2.4)
    for day in range(1, 32):
        dot(d, px(day), y(heat[day - 1]), HEAT, 3.2)
    text(d, 14, 246, "Počet zemřelých za den", 13, MUTED)
    bottom, scale = 56, 0.42
    for v in (0, 100, 200, 300, 400):
        line(d, 40, bottom + v * scale, 430, bottom + v * scale)
        text(d, 34, bottom + v * scale - 4, str(v), 12, MUTED, anchor="end")
    for day, n in enumerate(deaths, 1):
        bar(d, px(day) - 4.6, bottom, 9.2, n * scale, HEAT if 3 <= day <= 15 else PALE)
    text(d, px(14), bottom + 385 * scale + 4, "385", 12.5, bold=True, anchor="middle")
    text(d, px(17), bottom + 243 * scale + 4, "243", 12.5, bold=True, anchor="middle")
    for day in (1, 5, 10, 14, 17, 20, 25, 31):
        text(d, px(day), 40, f"{day}.", 12, MUTED, anchor="middle")
    text(d, 14, 14, "Tmavé sloupce: třináct dnů vlny, celkem 4 351 úmrtí.", 12.5)
    save(d, "srpen-2015.svg", "Denní teplota a denní počet zemřelých v Česku v srpnu 2015",
         "Od 3. do 15. srpna byla průměrná denní teplota čtrnácti stanic nejméně 21,2 °C. "
         f"Teploty po dnech: {', '.join(cz(v, 1) for v in heat)}. Úmrtí po dnech: {', '.join(map(str, deaths))}.")


def summer():
    d = canvas(376, "Léto 2015: zemřelí po týdnech")
    text(d, 14, 332, "Počet zemřelých v Česku za týden", 13, MUTED)
    rows = OWN["leto_2015"]
    bottom, scale = 78, 0.093
    x = lambda i: 50 + i * 27.4
    for v in (0, 500, 1000, 1500, 2000, 2500):
        line(d, 44, bottom + v * scale, 430, bottom + v * scale)
        text(d, 40, bottom + v * scale - 4, cz(v), 12, MUTED, anchor="end")
    for i, r in enumerate(rows):
        bar(d, x(i), bottom, 22, r["umrti"] * scale, HEAT if r["tyden"] in ("2015-W32", "2015-W33") else PALE)
    for i, r in enumerate(rows):
        whisker(d, x(i) + 11, bottom + r["dolni"] * scale, x(i) + 11, bottom + r["horni"] * scale, INK, 1.2)
        line(d, x(i) - 1, bottom + r["ocekavane"] * scale, x(i) + 23, bottom + r["ocekavane"] * scale, INK, 2.6)
    for i, r in enumerate(rows):
        monday = date.fromisocalendar(2015, int(r["tyden"][6:]), 1)
        if r["tyden"] in ("2015-W32", "2015-W33"):
            text(d, x(i) + (8 if r["tyden"][6:] == "32" else 12), bottom + r["umrti"] * scale + 5, cz(r["umrti"]), 12.5, bold=True, anchor="middle")
        if i % 3 == 0:
            text(d, x(i) + 11, 60, f"{monday.day}. {monday.month}.", 12, MUTED, anchor="middle")
    text(d, 430, 43, "pondělí, kterým týden začíná", 12, MUTED, anchor="end")
    bar(d, 14, 14, 13, 13, HEAT)
    text(d, 33, 15, "dva týdny vlny", 12.5)
    bar(d, 134, 14, 13, 13, PALE)
    text(d, 153, 15, "ostatní týdny", 12.5)
    line(d, 246, 20, 270, 20, INK, 2.6)
    text(d, 276, 15, "odhad bez horka", 12.5)
    save(d, "leto-2015.svg", "Týdenní počty zemřelých v Česku v létě 2015 a odhad pro stejné týdny bez horka",
         "; ".join(f"týden {r['tyden'][6:]}: zemřelo {cz(r['umrti'])}, odhad bez horka {cz(r['ocekavane'])} ({cz(r['dolni'])} až {cz(r['horni'])})" for r in rows) + ".")


def waves():
    d = canvas(414, "Velikost 49 českých vln veder", "a jejich následek, 1994–2015")
    text(d, 14, 354, "Úmrtí navíc na milion obyvatel", 13, MUTED)
    load = OWN["vlny_urban"]["zatez"]
    left, bottom = 46, 66
    x, y = (lambda v: left + v * 5.8), (lambda v: bottom + (v + 10) * 1.68)
    for v in (0, 50, 100, 150):
        line(d, left, y(v), 430, y(v), MUTED if v == 0 else GRID)
        text(d, 40, y(v) - 4, str(v), 12, MUTED, anchor="end")
    for v in range(0, 61, 10):
        text(d, x(v), 42, str(v), 12, MUTED, anchor="middle")
    text(d, 430, 22, "stupně nad 21,2 °C sečtené za všechny dny vlny", 12.5, MUTED, anchor="end")
    rows = table("vlny.csv")
    line(d, x(0), y(load["posun"] / 10), x(65), y((load["posun"] + 65 * load["sklon"]) / 10), INK, 1.4, [5, 4])
    named = {"2015_3": ("srpen 2015", 14, -40, "end"), "1994_4": ("přelom července a srpna 1994", -12, -4, "end"), "2007_1": ("červenec 2007", -12, 24, "middle")}
    for r in rows:
        whisker(d, x(load["stupne_nad_21_2"][r["vlna"]]), y(float(r["dolni"]) / 10), x(load["stupne_nad_21_2"][r["vlna"]]), y(float(r["horni"]) / 10),
                HEAT if r["vlna"] in named else PALE, 1.4)
    for r in rows:
        px, py = x(load["stupne_nad_21_2"][r["vlna"]]), y(float(r["navic"]) / 10)
        dot(d, px, py, HEAT if r["vlna"] in named else RECORD, 5 if r["vlna"] in named else 4)
        if r["vlna"] in named:
            label, dx, dy, anchor = named[r["vlna"]]
            text(d, px + dx, py + dy, label, 12.5, bold=True, anchor=anchor)
    save(d, "vlny.svg", "Úmrtí navíc během 49 českých vln veder podle jejich celkového tepla",
         "Vodorovná osa sčítá, o kolik stupňů byl každý den vlny teplejší než 21,2 °C. Nejtěžší tři vlny: "
         + "; ".join(f"{named[r['vlna']][0]}: {cz(load['stupne_nad_21_2'][r['vlna']], 1)} stupně, {cz(float(r['navic']) / 10)} úmrtí navíc na milion ({cz(float(r['dolni']) / 10)} až {cz(float(r['horni']) / 10)})" for r in rows if r["vlna"] in named)
         + ". Součet tepla vysvětluje 62 % rozdílů mezi vlnami.")


def box(d, x, y, w, h, head, rows, color):
    bar(d, x, y, w, h, WHITE, color)
    text(d, x + w / 2, y + h - 20, head, 14, bold=True, anchor="middle")
    for i, row in enumerate(rows):
        text(d, x + w / 2, y + h - 38 - 16 * i, row, 12.5, MUTED, anchor="middle")


def path_scheme():
    d = canvas(614, "Cesta od horkého dne k úmrtí")
    box(d, 14, 514, 412, 54, "Několik horkých dnů za sebou", ("horko pronikne i do bytů a domů",), HEAT)
    arrow(d, 220, 513, 220, 489)
    box(d, 14, 384, 412, 102, "Tělo se brání přehřátí",
        ("potí se, takže ztrácí vodu", "do kůže posílá víc krve, srdce bije rychleji", "po osmi hodinách v 36 °C: tělo o 0,9 °C teplejší,", "srdce o 13 tepů za minutu rychlejší"), HEAT)
    arrow(d, 130, 383, 111, 353)
    arrow(d, 310, 383, 329, 353)
    box(d, 14, 258, 194, 92, "Obrana nestačí", ("tělo se přehřeje", "nebo ztratí příliš vody:", "úpal, dehydratace"), HEAT)
    box(d, 232, 258, 194, 92, "Obrana vyčerpá", ("nemocné srdce, plíce,", "ledviny nebo mozek", "zátěž nezvládnou"), HEAT)
    arrow(d, 111, 257, 111, 227)
    arrow(d, 329, 257, 329, 227)
    box(d, 14, 132, 194, 92, "Zapsáno jako horko", ("v evidenci příčin úmrtí", "se jako horko pozná", "jen tato menší část"), RECORD)
    box(d, 232, 132, 194, 92, "Zapsáno jako nemoc", ("příčinou je infarkt nebo", "zápal plic, vliv horka se", "pozná až ze součtů"), RECORD)
    for i, row in enumerate(("Riziko zvyšuje vysoký věk, nemocné srdce, osamělý život", "a první vedro v roce, na které tělo ještě není zvyklé.",
                             "Riziko snižuje chlazená místnost a varování,", "na které naváže pomoc ohroženým lidem.")):
        text(d, 14, 98 - (20 * i + 8 * (i > 1)), row, 13)
    save(d, "cesta.svg", "Jak horké dny vedou k úmrtí",
         "Horko několika dnů za sebou pronikne do bytů a domů. Tělo se brání pocením a větším průtokem krve kůží, srdce bije rychleji. Když obrana nestačí, nastane úpal nebo dehydratace a evidence je zapíše jako horko. Když obrana vyčerpá nemocný orgán, zapíše se jako příčina nemoc a vliv horka se pozná až ze součtů.")


def groups():
    d = canvas(430, "Koho horko v Česku ohrožuje nejvíc")
    text(d, 14, 386, "O kolik % vyšší je riziko úmrtí v den s průměrem 25,5 °C", 13, MUTED)
    left, scale = 110, 5.8
    x = lambda v: left + (v + 5) * scale
    for v in range(0, 51, 10):
        line(d, x(v), 62, x(v), 368, INK if v == 0 else GRID, 1.4 if v == 0 else 1)
        text(d, x(v), 44, str(v), 12, MUTED, anchor="middle")
    for i, r in enumerate(DATA["skupiny"]["hodnoty"]):
        base = 336 - i * 76
        text(d, 14, base - 14, r["vek"], 13.5, bold=True)
        for key, dy, color, mark in (("zeny", 0, HEAT, dot), ("muzi", -26, RECORD, ring)):
            value, low, high = r[key]
            whisker(d, x(low), base + dy, x(high), base + dy, color)
            mark(d, x(value), base + dy, color, 6)
            text(d, x(value), base + dy + 9, f"{value} %", 12.5, bold=True, anchor="middle")
    dot(d, 20, 20, HEAT, 6)
    text(d, 32, 16, "ženy", 12.5)
    ring(d, 84, 20, RECORD, 6)
    text(d, 96, 16, "muži", 12.5)
    text(d, 150, 16, "úsečka: 95% interval spolehlivosti", 12.5, MUTED)
    save(d, "skupiny.svg", "Zvýšení rizika úmrtí v horkém dni podle věku a pohlaví, Česko 1995–2019",
         "; ".join(f"{r['vek']}: ženy {r['zeny'][0]} % ({cz(r['zeny'][1])} až {r['zeny'][2]}), muži {r['muzi'][0]} % ({cz(r['muzi'][1])} až {r['muzi'][2]})" for r in DATA["skupiny"]["hodnoty"]) + ".")


def europe():
    rows, earlier = DATA["evropa"]["rok2024"], DATA["evropa"]["rok2022"]
    d = canvas(534, "Úmrtí připsaná horku v Evropě")
    text(d, 14, 490, "Na milion obyvatel, červen až září", 13, MUTED)
    left, scale = 104, 0.45
    x = lambda v: left + v * scale
    for v in range(0, 701, 100):
        line(d, x(v), 62, x(v), 474, INK if v == 0 else GRID, 1.4 if v == 0 else 1)
        text(d, x(v), 44, str(v), 12, MUTED, anchor="middle")
    for i, (name, (value, low, high)) in enumerate(rows.items()):
        y = 458 - i * 31.5
        czech = name == "Česko"
        text(d, left - 10, y - 4, name, 13.5, bold=czech, anchor="end")
        color = HEAT if czech else RECORD
        ring(d, x(earlier[name]), y - 7, MUTED, 4)
        whisker(d, x(low), y + 4, x(high), y + 4, color)
        dot(d, x(value), y + 4, color, 6)
    dot(d, 20, 20, RECORD, 6)
    text(d, 32, 16, "léto 2024 a jeho 95% interval", 12.5)
    ring(d, 244, 20, MUTED, 4.5)
    text(d, 256, 16, "léto 2022", 12.5)
    save(d, "evropa.svg", "Úmrtí připsaná horku ve vybraných evropských zemích v létě 2022 a 2024 na milion obyvatel",
         "; ".join(f"{n}: rok 2024 {v[0]} ({cz(v[1])} až {v[2]}), rok 2022 {earlier[n]}" for n, v in rows.items()) + ".")


def protection():
    d = canvas(362, "Francie v červenci 2006")
    text(d, 14, 318, "Úmrtí navíc během osmnácti dnů veder", 13, MUTED)
    bottom, scale = 66, 0.033
    for v in range(0, 7001, 1000):
        line(d, 56, bottom + v * scale, 430, bottom + v * scale)
        text(d, 50, bottom + v * scale - 4, cz(v), 12, MUTED, anchor="end")
    source = DATA["francie2006"]
    for px, key, first, second in ((100, "ocekavano", "výpočet podle úmrtnosti", "v letech 1975–2003"), (290, "skutecnost", "skutečnost po zavedení", "národního plánu")):
        value, low, high = source[key]
        if key == "ocekavano":
            hatched(d, px, bottom, 90, value * scale, PALE_HEAT)
        else:
            bar(d, px, bottom, 90, value * scale, HEAT)
        whisker(d, px + 45, bottom + low * scale, px + 45, bottom + high * scale, INK, 1.8)
        text(d, px + 45, bottom + high * scale + 7, cz(value), 14, bold=True, anchor="middle")
        text(d, px + 45, 46, first, 12.5, anchor="middle")
        text(d, px + 45, 30, second, 12.5, anchor="middle")
    text(d, 14, 8, "Úsečky: 95% intervaly.", 12, MUTED)
    save(d, "francie-2006.svg", "Vypočtená a skutečná úmrtí navíc za veder ve Francii od 11. do 28. července 2006",
         "Podle vztahu mezi teplotou a úmrtností v letech 1975 až 2003 vycházelo 6 452 úmrtí navíc (6 178 až 6 726), skutečně jich bylo 2 065 (1 630 až 2 499).")


def plans():
    rows = DATA["plany"]["hodnoty"]
    d = canvas(404, "Účinek plánů ochrany před horkem")
    text(d, 14, 360, "Změna podílu úmrtí připsaných horku, v %", 13, MUTED)
    left, scale = 118, 6
    x = lambda v: left + (v + 50) * scale
    for v in range(-50, 1, 10):
        line(d, x(v), 40, x(v), 346, INK if v == 0 else GRID, 1.4 if v == 0 else 1)
        text(d, x(v), 22, cz(v), 12, MUTED, anchor="middle")
    for i, (name, (value, low, high)) in enumerate(rows.items()):
        y = 326 - i * 34
        color = HEAT if name == "Česko" else INK if name.startswith("Všech") else RECORD
        text(d, left - 6, y - 4, name, 13.5 if name[0] != "V" else 12.5, bold=color != RECORD, anchor="end")
        whisker(d, x(low), y, x(high), y, color)
        dot(d, x(value), y, color, 6)
    text(d, 14, 4, "Bod: střední odhad. Úsečka: 95% interval spolehlivosti.", 12, MUTED)
    save(d, "plany.svg", "Změna podílu úmrtí připsaných horku po zavedení plánu ochrany v evropských městech",
         "; ".join(f"{n} {cz(v[0], 1)} % ({cz(v[1], 1)} až {cz(v[2], 1)})" for n, v in rows.items()) + ".")


def development():
    d = canvas(520, "Úmrtí z horka v Česku po letech")
    x = lambda year: 46 + (year - 1994) * 11.6
    text(d, 14, 476, "Během vln veder, úmrtí navíc na milion obyvatel", 13, MUTED)
    published = {int(k): v / 10 for k, v in OWN["vlny_urban"]["po_letech_na_10_mil"].items()}
    own = {int(r["rok"]): [float(r[k]) / 10 for k in ("odhad_na_10_mil", "dolni_na_10_mil", "horni_na_10_mil")] for r in table("odhad-po-letech.csv")}
    for bottom, title in ((302, None), (70, "Za všechny teplé dny, vlastní odhad na milion obyvatel")):
        for v in (0, 50, 100, 150) + (() if title is None else (200,)):
            scale = 0.75
            line(d, 44, bottom + v * scale, 430, bottom + v * scale, MUTED if v == 0 else GRID)
            text(d, 38, bottom + v * scale - 4, str(v), 12, MUTED, anchor="end")
        if title:
            text(d, 14, 256, title, 13, MUTED)
    for year, value in published.items():
        bar(d, x(year), 302, 9, value * 0.75, RECORD)
    for year in (1994, 2015):
        text(d, x(year) + 4.5, 302 + published[year] * 0.75 + 4, cz(published[year]), 12.5, bold=True, anchor="middle")
    text(d, x(2021), 350, "studie končí", 12, MUTED, anchor="middle")
    text(d, x(2021), 335, "rokem 2015", 12, MUTED, anchor="middle")
    for year, (value, low, high) in own.items():
        hatched(d, x(year), 70, 9, value * 0.75, HEAT)
        line(d, x(year) + 4.5, 70 + low * 0.75, x(year) + 4.5, 70 + high * 0.75, INK, 1.8)
    for year in (2015, 2024, 2026):
        text(d, x(year) + {2015: 4.5, 2024: 1, 2026: 7}[year], 70 + own[year][2] * 0.75 + 5, cz(own[year][0]), 12.5, bold=True, anchor="middle")
    text(d, x(1999), 130, "týdenní data", 12, MUTED, anchor="middle")
    text(d, x(1999), 115, "začínají rokem 2005", 12, MUTED, anchor="middle")
    for bottom in (302, 70):
        for year in range(1995, 2026, 5):
            text(d, x(year) + 4.5, bottom - 17, str(year), 12, MUTED, anchor="middle")
    text(d, 14, 27, "Svislá čára ve sloupci: 95% interval odhadu.", 12.5)
    text(d, 14, 10, "Horní a dolní graf sledují různě široký výběr dnů.", 12.5)
    save(d, "vyvoj.svg", "Úmrtí spojená s horkem v Česku v letech 1994–2026 na milion obyvatel",
         "Během vln veder: " + ", ".join(f"{y} {cz(v)}" for y, v in published.items()) + ". Vlastní odhad za všechny teplé dny: "
         + ", ".join(f"{y} {cz(v[0])} ({cz(v[1])} až {cz(v[2])})" for y, v in own.items()) + ".")


def prague():
    d = canvas(350, "Praha po desetiletích")
    text(d, 14, 306, "Úmrtí připsaná horku za sezónu, květen až září", 13, MUTED)
    bottom, scale = 82, 1.85
    for v in (0, 25, 50, 75, 100):
        line(d, 44, bottom + v * scale, 430, bottom + v * scale)
        text(d, 38, bottom + v * scale - 4, str(v), 12, MUTED, anchor="end")
    for i, r in enumerate(DATA["praha"]["hodnoty"]):
        px, (value, low, high) = 62 + i * 94, r["umrti"]
        hatched(d, px, bottom, 60, value * scale, HEAT)
        whisker(d, px + 30, bottom + low * scale, px + 30, bottom + high * scale, INK, 1.8)
        text(d, px + 30, bottom + high * scale + 6, str(value), 13.5, bold=True, anchor="middle")
        text(d, px + 30, 62, r["obdobi"], 12.5, bold=True, anchor="middle")
        text(d, px + 30, 44, cz(r["dnyVeder"], 1), 12.5, anchor="middle")
    text(d, 14, 26, "Spodní číslo: průměrný počet dnů ve vlnách veder za rok.", 12.5)
    text(d, 14, 9, "Úsečka: 95% interval spolehlivosti.", 12, MUTED)
    save(d, "praha.svg", "Úmrtí připsaná horku v Praze po desetiletích",
         "; ".join(f"{r['obdobi']}: {r['umrti'][0]} úmrtí ({r['umrti'][1]} až {r['umrti'][2]}), {cz(r['dnyVeder'], 1)} dne ve vlnách veder" for r in DATA["praha"]["hodnoty"]) + ".")


def human_share():
    d = canvas(412, "Úmrtí z horka v českých městech")
    text(d, 14, 366, "Úmrtí připsaná horku za jedno léto", 13, MUTED)
    bottom, scale = 104, 0.27
    for v in range(0, 901, 200):
        line(d, 44, bottom + v * scale, 430, bottom + v * scale)
        text(d, 38, bottom + v * scale - 4, str(v), 12, MUTED, anchor="end")
    for i, r in enumerate(DATA["podil"]["hodnoty"]):
        px = 58 + i * 128
        total, share = r["celkem"], r["clovek"]
        rest = total[0] - share[0]
        bar(d, px, bottom, 42, total[0] * scale, HEAT)
        hatched(d, px + 54, bottom, 42, rest * scale, CALM)
        whisker(d, px + 21, bottom + total[1] * scale, px + 21, bottom + total[2] * scale, INK, 1.6)
        text(d, px + 21, bottom + total[2] * scale + 6, str(total[0]), 13.5, bold=True, anchor="middle")
        text(d, px + 75, bottom + rest * scale + 6, str(rest), 13.5, bold=True, anchor="middle")
        text(d, px + 48, 84, r["misto"], 13, bold=True, anchor="middle")
        text(d, px + 48, 67, r["obdobi"].replace("průměr let ", "léta "), 12.5, MUTED, anchor="middle")
    bar(d, 14, 38, 13, 13, HEAT)
    text(d, 33, 39, "skutečné klima, úsečka 95% interval", 12.5)
    hatched(d, 14, 14, 13, 13, CALM)
    text(d, 33, 15, "klima bez člověkem způsobeného oteplení (rozdíl)", 12.5)
    save(d, "podil-oteplovani.svg", "Úmrtí připsaná horku v českých městech ve skutečném klimatu a v klimatu bez člověkem způsobeného oteplení",
         "; ".join(f"{r['misto']}, {r['obdobi']}: {r['celkem'][0]} úmrtí ({r['celkem'][1]} až {r['celkem'][2]}), z toho oteplení připsáno {r['clovek'][0]} ({r['clovek'][1]} až {r['clovek'][2]}), bez něj zbývá {r['celkem'][0] - r['clovek'][0]}" for r in DATA["podil"]["hodnoty"]) + ".")


def outlook():
    d = canvas(552, "Výhled úmrtí z horka v Česku")
    text(d, 14, 508, "Na milion obyvatel za rok, bez dalšího přizpůsobení", 13, MUTED)
    source = DATA["vyhled"]
    x = lambda i: 72 + i * 82
    for (name, values), bottom in zip(source["scenare"].items(), (304, 78)):
        text(d, 14, bottom + 178, name, 13.5, bold=True)
        for v in (0, 100, 200, 300):
            line(d, 44, bottom + v * 0.54, 430, bottom + v * 0.54, MUTED if v == 0 else GRID)
            text(d, 38, bottom + v * 0.54 - 4, str(v), 12, MUTED, anchor="end")
        value, low, high = source["vychozi"]["hodnota"]
        whisker(d, x(0), bottom + low * 0.54, x(0), bottom + high * 0.54, MUTED)
        d.add(Rect(x(0) - 5, bottom + value * 0.54 - 5, 10, 10, fillColor=MUTED, strokeColor=WHITE))
        text(d, x(0), bottom + high * 0.54 + 7, str(value), 12.5, bold=True, anchor="middle")
        text(d, x(0), bottom - 17, source["vychozi"]["obdobi"], 12, MUTED, anchor="middle")
        for i, period in enumerate(source["obdobi"], 1):
            text(d, x(i), bottom - 17, period, 12, MUTED, anchor="middle")
            for key, dx, color, mark in (("stejna", -13, CALM, ring), ("starnouci", 13, HEAT, dot)):
                value, low, high = values[key][i - 1]
                whisker(d, x(i) + dx, bottom + low * 0.54, x(i) + dx, bottom + high * 0.54, color)
                mark(d, x(i) + dx, bottom + value * 0.54, color, 6)
                text(d, x(i) + dx, bottom + high * 0.54 + 7, str(value), 12.5, bold=True, anchor="middle")
    d.add(Rect(14, 34, 10, 10, fillColor=MUTED, strokeColor=WHITE))
    text(d, 32, 35, "výchozí období", 12.5)
    ring(d, 158, 39, CALM, 6)
    text(d, 170, 35, "dnešní počet a věk lidí", 12.5)
    dot(d, 20, 16, HEAT, 6)
    text(d, 32, 12, "stárnoucí obyvatelstvo", 12.5)
    text(d, 200, 12, "úsečka: 95% interval", 12.5, MUTED)
    save(d, "vyhled.svg", "Výhled úmrtí připsaných horku v Česku do konce století při středních a velmi vysokých emisích",
         "Výchozí období 1994–2005: 20 (10 až 40). " + " ".join(
             f"{name}: " + "; ".join(f"{p}: beze změny obyvatelstva {values['stejna'][i][0]} ({values['stejna'][i][1]} až {values['stejna'][i][2]}), se stárnutím {values['starnouci'][i][0]} ({values['starnouci'][i][1]} až {values['starnouci'][i][2]})" for i, p in enumerate(source["obdobi"])) + "."
             for name, values in source["scenare"].items()))


for draw in (august, summer, waves, path_scheme, groups, europe, protection, plans, development, prague, human_share, outlook):
    draw()
