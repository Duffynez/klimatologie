"""Vykreslí grafy článku O kolik může hladina moře stoupnout do roku 2150?

Všechna čísla čte ze souboru data.json, který připraví priprava.py z veřejných dat.
Vyžaduje ReportLab. Spuštění: python3 graf.py
"""

import json
from pathlib import Path

from reportlab.graphics import renderSVG
from reportlab.graphics.shapes import Circle, Drawing, Line, Polygon, PolyLine, Rect, String
from reportlab.lib.colors import Color, HexColor
from reportlab.pdfbase.pdfmetrics import stringWidth

ROOT = Path(__file__).resolve().parent
DATA = json.loads((ROOT / "data.json").read_text(encoding="utf-8"))
AR6 = DATA["ar6"]
WHITE = HexColor("#ffffff")
INK, MUTED, GRID, PALE = [HexColor(v) for v in ("#16383b", "#455c62", "#dce5e2", "#eef3f1")]
# Stejný scénář má ve všech grafech stejnou barvu a stejný název jako v textu.
COLOR = {"ssp119": HexColor("#2f6fa8"), "ssp126": HexColor("#096e73"), "ssp245": HexColor("#a56a12"),
         "ssp370": HexColor("#c2571a"), "ssp585": HexColor("#8f2d1a")}
NAME = {"ssp119": "Velmi nízké emise", "ssp126": "Nízké emise", "ssp245": "Střední emise",
        "ssp370": "Vysoké emise", "ssp585": "Velmi vysoké emise"}
CODE = {"ssp119": "SSP1-1.9", "ssp126": "SSP1-2.6", "ssp245": "SSP2-4.5", "ssp370": "SSP3-7.0", "ssp585": "SSP5-8.5"}
THREE = ("ssp126", "ssp245", "ssp585")
WIDTH = 440
AR6_CREDIT = "Data: Garner a kol. 2021 (CC BY 4.0). Graf: Klimatologie.eu."


def cz(value, digits=0):
    return f"{value:.{digits}f}".replace(".", ",").replace("-", "−")


def whole(value):
    """Zaokrouhlí polovinu nahoru, aby graf a text uváděly stejné celé číslo."""
    return cz(int(value + 0.5) if value >= 0 else -int(-value + 0.5))


def text(d, x, y, value, size=12, color=INK, bold=False, anchor="start"):
    d.add(String(x, y, value, fontName="Helvetica-Bold" if bold else "Helvetica",
                 fontSize=size, fillColor=color, textAnchor=anchor))


def heading(d, x, y, value, size, color=INK):
    """Tučný popisek na bílém podkladu, aby jím neprocházely čáry osy."""
    width = stringWidth(value, "Helvetica-Bold", size)
    d.add(Rect(x - 2, y - 3, width + 6, size + 2, fillColor=WHITE, strokeColor=None))
    text(d, x, y, value, size, color, True)


def line(d, x1, y1, x2, y2, color=GRID, width=1, dash=None):
    if dash:  # Přímku vykreslí ReportLab v SVG tam i zpět, mezery by se zaplnily.
        d.add(PolyLine([x1, y1, x2, y2], strokeColor=color, strokeWidth=width, strokeDashArray=dash))
    else:
        d.add(Line(x1, y1, x2, y2, strokeColor=color, strokeWidth=width))


def dot(d, x, y, color, r=5):
    d.add(Circle(x, y, r, fillColor=color, strokeColor=None))


def diamond(d, x, y, color, r=6):
    d.add(Polygon([x, y + r, x + r, y, x, y - r, x - r, y], fillColor=color, strokeColor=WHITE, strokeWidth=1))


def canvas(height, title, subtitle=""):
    d = Drawing(WIDTH, height)
    d.add(Rect(0, 0, WIDTH, height, fillColor=WHITE, strokeColor=None))
    text(d, 14, height - 24, title, 16, bold=True)
    if subtitle:
        text(d, 14, height - 43, subtitle, 12, MUTED)
    return d


def notes(d, *rows):
    """Vysvětlivky pod grafem, poslední řádek je nejníž."""
    for i, row in enumerate(reversed(rows)):
        text(d, 14, 10 + 14 * i, row, 10, MUTED)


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
    svg.save(str(ROOT / f"{name}.svg"))


def scale(lo, hi, left, right):
    return lambda v: left + (v - lo) * (right - left) / (hi - lo)


def axis(d, x, ticks, bottom, top, unit="", digits=0):
    for tick in ticks:
        line(d, x(tick), bottom, x(tick), top, MUTED if tick == 0 else GRID, 1.4 if tick == 0 else 1)
        text(d, x(tick), bottom - 14, f"{cz(tick, digits)}{unit}", 11, MUTED, anchor="middle")


def spread(d, x, y, s, color, height=12, hollow=False):
    """Čára 5.–95. percentil (pokud je), sloupec 17.–83. percentil, svislá čárka medián."""
    if s.get("p5") is not None:
        line(d, x(s["p5"]), y, x(s["p95"]), y, color, 1.8)
        for end in ("p5", "p95"):
            line(d, x(s[end]), y - 4, x(s[end]), y + 4, color, 1.8)
    d.add(Rect(x(s["p17"]), y - height / 2, x(s["p83"]) - x(s["p17"]), height, fillColor=WHITE if hollow else color,
               strokeColor=color, strokeWidth=1.6, strokeDashArray=[4, 2] if hollow else None))
    if s.get("p50") is not None:
        line(d, x(s["p50"]), y - height / 2 - 2, x(s["p50"]), y + height / 2 + 2, color if hollow else WHITE, 3)


def label(s):
    return f"{whole(s['p50'])} cm ({whole(s['p17'])} až {whole(s['p83'])})"


def at(rows, year):
    return next(r for r in rows if r["year"] == year)


def main_result():
    d = canvas(566, "O kolik centimetrů hladina stoupne", "Světový průměr proti letům 1995–2014 podle scénáře emisí")
    x = scale(0, 240, 20, 420)
    for year, top in ((2100, 494), (2150, 268)):
        text(d, 14, top, f"Rok {year}", 14, bold=True)
        axis(d, x, range(0, 241, 40), top - 194, top - 8)
        for i, s in enumerate(COLOR):
            row = at(AR6["mediumConfidence"][s], year)
            y = top - 24 - 37 * i
            text(d, x(0) + 5, y, f"{NAME[s]}", 11.5, COLOR[s], True)
            text(d, 420, y, label(row), 11.5, INK, True, "end")
            spread(d, x, y - 13, row, COLOR[s], 10)
    notes(d, "Sloupec: 17. až 83. percentil. Tenká čára: 5. až 95. percentil. Bílá čárka: medián.",
          "V závorce je rozpětí sloupce. Osa je v centimetrech.", AR6_CREDIT)
    a, b = AR6["mediumConfidence"]["ssp126"], AR6["mediumConfidence"]["ssp585"]
    save(d, "hlavni-vysledek", "Vzestup průměrné světové hladiny moře do let 2100 a 2150",
         f"Proti letům 1995–2014 vychází do roku 2150 při nízkých emisích {label(at(a, 2150))}, při velmi vysokých {label(at(b, 2150))}. "
         f"Do roku 2100 jde o {label(at(a, 2100))} a {label(at(b, 2100))}.")


def box(d, x, y, w, h, title, lines, color):
    d.add(Rect(x, y, w, h, fillColor=WHITE, strokeColor=color, strokeWidth=1.6, rx=6, ry=6))
    text(d, x + 10, y + h - 18, title, 13, color, True)
    for i, value in enumerate(lines):
        text(d, x + 10, y + h - 35 - 15 * i, value, 11.5)


def arrow(d, x, top, bottom):
    line(d, x, top, x, bottom + 6, MUTED, 1.6)
    d.add(Polygon([x, bottom, x - 5, bottom + 8, x + 5, bottom + 8], fillColor=MUTED, strokeColor=None))


def calculation():
    ex, blue, green = AR6["workedExample2150"], COLOR["ssp119"], COLOR["ssp126"]
    one, two = ex["1f"], ex["2f"]
    m = lambda s: cz(s["p50"], 1)
    rest = sum(one[c]["p50"] for c in ("oceandynamics", "glaciers", "GIS", "landwaterstorage"))
    result = at(AR6["mediumConfidence"]["ssp245"], 2150)
    d = canvas(618, "Jak vznikne číslo pro rok 2150", "Příklad: střední emise (SSP2-4.5), centimetry")
    box(d, 14, 500, 412, 62, "1. Scénář emisí", ["Předepíše, kolik skleníkových plynů a aerosolů", "se ročně dostane do ovzduší."], blue)
    arrow(d, 220, 500, 482)
    box(d, 14, 420, 412, 62, "2. Jednoduchý klimatický model", ["Spočítá 2 000 možných průběhů teploty Země", "a tepla uloženého v oceánu."], blue)
    arrow(d, 220, 420, 402)
    box(d, 14, 294, 412, 108, "3. Čtyři složky mimo Antarktidu", [], green)
    for i, c in enumerate(("oceandynamics", "glaciers", "GIS", "landwaterstorage")):
        text(d, 24, 366 - 15 * i, AR6["components2150"]["ssp245"]["labels"][c], 11.5)
        text(d, 290, 366 - 15 * i, m(one[c]), 11.5, anchor="end")
    text(d, 24, 304, "Součet středních odhadů", 11.5, bold=True)
    text(d, 290, 304, cz(rest, 1), 11.5, bold=True, anchor="end")
    for x, title, wf, how in ((14, "4a. Antarktida postupem A", one, "postup páté zprávy IPCC"),
                              (225, "4b. Antarktida postupem B", two, "odezva 16 modelů ledu")):
        arrow(d, x + 100, 294, 276)
        box(d, x, 172, 201, 104, title, [how, f"Antarktida: {m(wf['AIS'])}", f"Celkem: {m(wf['total'])}",
                                       f"rozpětí {cz(wf['total']['p17'], 1)} až {cz(wf['total']['p83'], 1)}"], COLOR["ssp245"])
        arrow(d, x + 100, 172, 154)
    d.add(Rect(14, 66, 412, 88, fillColor=PALE, strokeColor=INK, strokeWidth=1.6, rx=6, ry=6))
    text(d, 24, 136, "5. Spojení obou postupů", 13, INK, True)
    text(d, 24, 119, f"Střed: ({m(one['total'])} + {m(two['total'])}) : 2 = {cz(result['p50'], 1)} cm", 11.5)
    text(d, 24, 104, f"Dolní mez: nižší z obou, {cz(result['p17'], 1)} cm", 11.5)
    text(d, 24, 89, f"Horní mez: vyšší z obou, {cz(result['p83'], 1)} cm", 11.5)
    text(d, 24, 74, "Rozpětí je 17. až 83. percentil.", 11.5)
    notes(d, "Součet středních odhadů se od středu celku mírně liší, protože rozdělení nejsou souměrná.",
          "Data: Garner a kol. 2021 (CC BY 4.0). Schéma: Klimatologie.eu.")
    save(d, "vypocet", "Postup výpočtu hladiny moře v roce 2150 při středních emisích",
         f"Čtyři složky mimo Antarktidu dají dohromady {cz(rest, 1)} cm. S Antarktidou podle prvního postupu vychází celkem {m(one['total'])} cm, "
         f"podle druhého {m(two['total'])} cm. Průměr je {cz(result['p50'], 1)} cm a rozpětí {cz(result['p17'], 1)} až {cz(result['p83'], 1)} cm.")


def course():
    d = canvas(438, "Hladina moře v minulosti a v projekcích", "Centimetry proti průměru let 1995–2014")
    x, y = scale(1900, 2150, 44, 390), scale(-20, 200, 94, 374)
    for v in range(0, 201, 40):
        line(d, 44, y(v), 390, y(v), MUTED if v == 0 else GRID, 1.4 if v == 0 else 1)
        text(d, 38, y(v) - 4, cz(v), 11, MUTED, anchor="end")
    for v in range(1900, 2151, 50):
        line(d, x(v), y(-20), x(v), y(-20) + 5, MUTED)
        text(d, x(v), 78, str(v), 11, MUTED, anchor="middle")
    for s in reversed(THREE):
        rows, c = AR6["mediumConfidence"][s], COLOR[s]
        points = [p for r in rows for p in (x(r["year"]), y(r["p17"]))] + [p for r in reversed(rows) for p in (x(r["year"]), y(r["p83"]))]
        d.add(Polygon(points, fillColor=Color(c.red, c.green, c.blue, alpha=0.18), strokeColor=None))
    for s, dy in zip(THREE, (-4, -4, -4)):
        rows, c = AR6["mediumConfidence"][s], COLOR[s]
        d.add(PolyLine([p for r in rows for p in (x(r["year"]), y(r["p50"]))], strokeColor=c, strokeWidth=2.2, strokeDashArray=[6, 3]))
        text(d, 394, y(rows[-1]["p50"]) + dy, f"{whole(rows[-1]['p50'])} cm", 12, c, True)
    d.add(PolyLine([p for r in DATA["observed"]["rows"] for p in (x(r["year"]), y(r["cm"]))], strokeColor=INK, strokeWidth=2.6))
    text(d, 56, y(24), "Měření 1901–2025", 12, INK, True)
    text(d, 56, 356, "Projekce, medián a 17. až 83. percentil", 11, MUTED)
    for i, s in enumerate(reversed(THREE)):
        line(d, 56, 340 - 17 * i, 82, 340 - 17 * i, COLOR[s], 2.2, [6, 3])
        heading(d, 88, 336 - 17 * i, NAME[s], 12, COLOR[s])
    notes(d, "Plná čára: roční průměry z měření. Čárkovaně: výpočet. Barevná plocha: rozpětí výpočtu.",
          "Data: Forster a kol. 2026, Garner a kol. 2021 (obojí CC BY 4.0).", "Graf: Klimatologie.eu.")
    save(d, "prubeh", "Naměřená hladina moře od roku 1901 a projekce do roku 2150",
         f"Naměřená hladina stoupla z {cz(DATA['observed']['rows'][0]['cm'], 1)} cm v roce 1901 na {cz(DATA['observed']['rows'][-1]['cm'], 1)} cm v roce 2025. "
         "Projekce tří scénářů se do roku 2050 téměř nerozcházejí a v roce 2150 dosahují mediánů "
         + ", ".join(f"{whole(AR6['mediumConfidence'][s][-1]['p50'])} cm ({NAME[s].lower()})" for s in THREE) + ".")


def components():
    d = canvas(544, "Z čeho se vzestup do roku 2150 skládá", "Příspěvek složek v centimetrech")
    x = scale(-20, 80, 20, 416)
    axis(d, x, range(-20, 81, 20), 78, 484)
    comps = AR6["components2150"]
    for i, (c, name) in enumerate(comps["ssp126"]["labels"].items()):
        top = 472 - 81 * i
        heading(d, x(-20), top, name, 13)
        for j, s in enumerate(THREE):
            row = comps[s][c]
            y = top - 16 - 17 * j
            spread(d, x, y, {k: row[k] for k in ("p17", "p50", "p83")}, COLOR[s], 10)
            text(d, 424, y - 4, f"{whole(row['p50'])} cm", 11.5, COLOR[s], True, "end")
    for s, lx in zip(THREE, (14, 130, 250)):
        d.add(Rect(lx, 46, 12, 10, fillColor=COLOR[s], strokeColor=None))
        text(d, lx + 17, 47, NAME[s], 11, COLOR[s], True)
    notes(d, "Sloupec: 17. až 83. percentil. Bílá čárka a číslo vpravo: medián. Záporně: hladinu snižuje.", AR6_CREDIT)
    save(d, "slozky", "Příspěvek složek k hladině moře do roku 2150",
         " ".join(f"{name}: " + ", ".join(f"{NAME[s].lower()} {label(comps[s][c])}" for s in THREE) + "." for c, name in comps["ssp126"]["labels"].items()))


def workflows():
    w = DATA["workflows2150"]
    d = canvas(444, "Čtyři způsoby výpočtu Antarktidy", "Celková hladina v roce 2150, centimetry")
    x = scale(0, 550, 20, 420)
    names = {"1f": "Postup A: pátá zpráva IPCC", "2f": "Postup B: odezva 16 modelů ledu",
             "3f": "Model s bortěním ledových útesů", "4": "Odhady odborníků"}
    for s, top in (("ssp126", 366), ("ssp585", 208)):
        text(d, 14, top + 4, f"{NAME[s]} ({CODE[s]})", 13, COLOR[s], True)
        axis(d, x, range(0, 501, 100), top - 126, top - 2)
        for i, (k, name) in enumerate(names.items()):
            row, y = w[s][k], top - 14 - 30 * i
            text(d, x(0) + 5, y, name, 11)
            text(d, 420, y, label(row), 11, INK, True, "end")
            spread(d, x, y - 11, row, COLOR[s], 9, k in ("3f", "4"))
    notes(d, "Plný sloupec: postup, ze kterého vychází hlavní výsledek. Prázdný čárkovaný sloupec:",
          "postup s nízkou spolehlivostí. Sloupec 17. až 83. percentil, čára 5. až 95. percentil.", AR6_CREDIT)
    save(d, "zpusoby-vypoctu", "Hladina moře v roce 2150 podle čtyř způsobů výpočtu Antarktidy",
         " ".join(f"{NAME[s]}: " + ", ".join(f"{n} {label(w[s][k])}" for k, n in names.items()) + "." for s in ("ssp126", "ssp585")))


def later():
    z, low = DATA["year2300_m"], AR6["lowConfidence"]
    d = canvas(566, "Hladina moře v roce 2300", "Metry, světový průměr")
    x = scale(0, 16, 20, 420)
    axis(d, x, range(0, 17, 4), 312, 492)
    text(d, 14, 490, "Výpočet s emisemi podle scénáře", 12.5, bold=True)
    for i, s in enumerate(THREE):
        y = 470 - 52 * i
        row = {k: low[s]["2300"][k] / 100 for k in ("p17", "p50", "p83")}
        text(d, x(0) + 5, y, NAME[s], 11.5, COLOR[s], True)
        text(d, 420, y, f"{cz(row['p50'], 1)} m ({cz(row['p17'], 1)} až {cz(row['p83'], 1)})", 11.5, INK, True, "end")
        spread(d, x, y - 12, row, COLOR[s], 9, True)
        a, b = z["palmer2020"][s]
        line(d, x(a), y - 25, x(b), y - 25, COLOR[s], 3)
        for v in (a, b):
            line(d, x(v), y - 29, x(v), y - 21, COLOR[s], 2)
        text(d, x(b) + 7, y - 29, f"{cz(a, 1)} až {cz(b, 1)} m", 11, MUTED)
    line(d, 14, 278, 426, 278)
    text(d, 14, 256, "Vzestup, o kterém rozhodnou emise do daného roku", 12.5, bold=True)
    u = scale(0, 2, 150, 400)
    axis(d, u, (0, 0.5, 1, 1.5, 2), 94, 244, digits=1)
    for i, row in enumerate(z["nauels2025"]["rows"]):
        y = 226 - 37 * i
        text(d, 14, y - 4, f"Emise do roku {row['until']}", 11.5)
        spread(d, u, y, row, COLOR["ssp245"], 11)
        text(d, u(row["p83"]) + 6, y - 4, f"{cz(row['p50'], 1)} m", 11.5, INK, True)
    notes(d, "Nahoře čárkovaný sloupec: 17. až 83. percentil, Garner a kol. 2021 (CC BY 4.0), nízká",
          "spolehlivost. Plná čára pod ním: 5. až 95. percentil, Palmer a kol. 2020 (CC BY 4.0).",
          "Dole: střední emise, které v uvedeném roce skončí, medián a 66% rozpětí,",
          "hodnoty z Nauels a kol. 2025. Graf: Klimatologie.eu.")
    save(d, "po-roce-2150", "Hladina moře v roce 2300 podle emisí",
         " ".join(f"{NAME[s]}: medián {cz(low[s]['2300']['p50'] / 100, 1)} m, rozpětí {cz(low[s]['2300']['p17'] / 100, 1)} až {cz(low[s]['2300']['p83'] / 100, 1)} m podle Garner a kol., "
                  f"{cz(z['palmer2020'][s][0], 1)} až {cz(z['palmer2020'][s][1], 1)} m podle Palmer a kol." for s in THREE)
         + " Emise do roku " + ", ".join(f"{r['until']} zavazují k {cz(r['p50'], 1)} m" for r in z["nauels2025"]["rows"]) + ".")


def ports():
    p = DATA["ports2150"]
    d = canvas(620, "Hladina v evropských přístavech v roce 2150", "Centimetry proti letům 1995–2014, vůči místní pevnině")
    x = scale(-60, 205, 20, 372)
    axis(d, x, range(-50, 201, 50), 78, 562)
    places = ["Světový průměr", *p["psmslId"]]
    for i, name in enumerate(places):
        top = 548 - 80 * i
        heading(d, x(-60), top, name, 13)
        for j, s in enumerate(THREE):
            row = at(AR6["mediumConfidence"][s], 2150) if i == 0 else p[s][name]
            y = top - 16 - 17 * j
            spread(d, x, y, {k: row[k] for k in ("p17", "p50", "p83")}, COLOR[s], 10)
            text(d, 424, y - 4, f"{whole(row['p50'])} cm", 11.5, COLOR[s], True, "end")
    for s, lx in zip(THREE, (14, 130, 250)):
        d.add(Rect(lx, 46, 12, 10, fillColor=COLOR[s], strokeColor=None))
        text(d, lx + 17, 47, NAME[s], 11, COLOR[s], True)
    notes(d, "Sloupec: 17. až 83. percentil. Bílá čárka a číslo vpravo: medián. Záporně: hladina klesá.", AR6_CREDIT)
    save(d, "pristavy", "Projekce hladiny moře v pěti evropských přístavech do roku 2150",
         " ".join(f"{n}: " + ", ".join(f"{NAME[s].lower()} {label(p[s][n])}" for s in THREE) + "." for n in p["psmslId"]))


def comparison():
    d = canvas(588, "Projekce proti skutečnosti")
    text(d, 14, 542, "Hladina v centimetrech proti letům 1995–2014", 12.5, bold=True)
    x, y = scale(2004, 2031, 44, 420), scale(-2, 14, 336, 528)
    for v in range(0, 13, 4):
        line(d, 44, y(v), 420, y(v), MUTED if v == 0 else GRID, 1.4 if v == 0 else 1)
        text(d, 38, y(v) - 4, cz(v), 11, MUTED, anchor="end")
    for v in range(2005, 2031, 5):
        text(d, x(v), 320, str(v), 11, MUTED, anchor="middle")
    c = COLOR["ssp245"]
    a, b = (at(AR6["mediumConfidence"]["ssp245"], v) for v in (2020, 2030))
    d.add(Polygon([x(2020), y(a["p17"]), x(2030), y(b["p17"]), x(2030), y(b["p83"]), x(2020), y(a["p83"])],
                  fillColor=Color(c.red, c.green, c.blue, alpha=0.22), strokeColor=None))
    line(d, x(2020), y(a["p50"]), x(2030), y(b["p50"]), c, 2.2, [6, 3])
    rows = [r for r in DATA["observed"]["rows"] if r["year"] >= 2005]
    d.add(PolyLine([v for r in rows for v in (x(r["year"]), y(r["cm"]))], strokeColor=INK, strokeWidth=1.6))
    for r in rows:
        dot(d, x(r["year"]), y(r["cm"]), INK, 3)
    text(d, x(2005), y(5), "Měření, roční průměry", 12, INK, True)
    text(d, x(2015.5), y(12.6), "Projekce, střední emise", 12, c, True)
    line(d, 14, 300, 426, 300)
    text(d, 14, 280, "Tempo v letech 2007–2018 v milimetrech za rok", 12.5, bold=True)
    t = DATA["trend2007to2018"]
    u = scale(2.5, 5, 190, 400)
    axis(d, u, (3, 3.5, 4, 4.5), 82, 268, digits=1)
    for i, row in enumerate(t["observed"] + t["projected"]):
        yy = 252 - 30 * i - (8 if i > 2 else 0)
        color = COLOR[row["scenario"]] if "scenario" in row else INK
        name = f"Výpočet, {NAME[row['scenario']].lower()}" if "scenario" in row else row["label"]
        text(d, 14, yy - 4, name, 11.5, color)
        line(d, u(row["value"] - row["ci"]), yy, u(row["value"] + row["ci"]), yy, color, 3, [6, 3] if "scenario" in row else None)
        (diamond if "scenario" in row else dot)(d, u(row["value"]), yy, color)
        text(d, 426, yy - 4, f"{cz(row['value'], 1)}", 11.5, color, True, "end")
    notes(d, "Nahoře plocha: 17. až 83. percentil výpočtu. Dole kroužek: měření, kosočtverec: výpočet",
          "páté zprávy IPCC (RCP2.6, RCP4.5, RCP8.5), úsečky: 90% interval. Data: Forster a kol. 2026,",
          "Garner a kol. 2021, Wang a kol. 2021 (vše CC BY 4.0). Graf: Klimatologie.eu.")
    save(d, "srovnani-s-merenim", "Naměřený vzestup hladiny proti projekcím",
         f"Naměřená hladina v roce 2025 je {cz(rows[-1]['cm'], 1)} cm. Projekce pro střední emise uvádí {cz(a['p50'], 1)} cm pro rok 2020 a {cz(b['p50'], 1)} cm pro rok 2030. "
         "Tempo v letech 2007–2018: " + ", ".join(f"{r['label']} {cz(r['value'], 1)} ± {cz(r['ci'], 1)} mm za rok" for r in t["observed"] + t["projected"]) + ".")


def studies():
    k, e = DATA["studies2150"]["kopp2014"], DATA["studies2150"]["sleip2026"]
    d = canvas(624, "Různé výpočty hladiny pro rok 2150", "Centimetry, světový průměr")
    x = scale(0, 480, 20, 420)
    for i, s in enumerate(THREE):
        top = 548 - 164 * i
        text(d, 14, top, NAME[s], 13, COLOR[s], True)
        axis(d, x, range(0, 401, 100), top - 128, top - 6)
        ar6 = at(AR6["mediumConfidence"][s], 2150)
        rows = [("Garner a kol. 2021, hlavní výsledek", ar6, False), ("Kopp a kol. 2014", k[s], False), ("Nauels a kol. 2026, celý soubor", e[s]["table4"], True)]
        for j, (name, row, hollow) in enumerate(rows):
            y = top - 18 - 29 * j
            text(d, x(0) + 5, y, name, 11)
            text(d, 420, y, label(row), 11, INK, True, "end")
            spread(d, x, y - 11, {q: row[q] for q in ("p17", "p50", "p83")}, COLOR[s], 9, hollow)
        y = top - 105
        text(d, x(0) + 5, y, "Šest samostatných emulátorů, mediány", 11)
        lo, hi = e[s]["medianRangeWithoutFacts"]
        text(d, 420, y, f"{whole(lo)} až {whole(hi)} cm", 11, INK, True, "end")
        for row in e[s]["emulatorsWithoutFacts"]:
            diamond(d, x(row["p50"]), y - 11, COLOR[s], 5.5)
    notes(d, "Sloupec: 17. až 83. percentil. Čárka: medián, u celého souboru Nauels a kol. průměr mediánů.",
          "Čárkovaný sloupec: nejnižší 17. a nejvyšší 83. percentil. Kosočtverec: jeden emulátor.",
          "Data: Garner a kol. 2021 (CC BY 4.0), Nauels a kol. 2026 (CC BY 4.0), hodnoty z tabulky",
          "Kopp a kol. 2014. Graf: Klimatologie.eu.")
    save(d, "srovnani-studii", "Projekce hladiny moře pro rok 2150 v různých studiích",
         " ".join(f"{NAME[s]}: Garner a kol. {label(at(AR6['mediumConfidence'][s], 2150))}, Kopp a kol. {label(k[s])}, Nauels a kol. {label(e[s]['table4'])}, "
                  f"mediány šesti samostatných emulátorů {whole(e[s]['medianRangeWithoutFacts'][0])} až {whole(e[s]['medianRangeWithoutFacts'][1])} cm." for s in THREE))


if __name__ == "__main__":
    for figure in (main_result, calculation, course, components, workflows, later, ports, comparison, studies):
        figure()
