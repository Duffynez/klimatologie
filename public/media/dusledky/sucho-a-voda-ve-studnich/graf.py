"""Vykreslí grafy článku Sucho a voda ve studních.

Převzatá čísla čte ze souboru data.json, vlastní výpočty ze souborů vypocty.json a vrty.csv.
Vyžaduje ReportLab. Spuštění: python3 graf.py
"""

import csv
import json
from math import cos, floor, radians
from pathlib import Path

from reportlab.graphics import renderSVG
from reportlab.graphics.shapes import Circle, Drawing, Line, Polygon, PolyLine, Rect, String
from reportlab.lib.colors import HexColor

ROOT = Path(__file__).resolve().parent
DATA = json.loads((ROOT / "data.json").read_text(encoding="utf-8"))
OWN = json.loads((ROOT / "vypocty.json").read_text(encoding="utf-8"))
WHITE = HexColor("#ffffff")
INK, MUTED, GRID, PALE = [HexColor(v) for v in ("#16383b", "#455c62", "#dce5e2", "#aebfc0")]
TEAL, AMBER, PURPLE, RED = [HexColor(v) for v in ("#00868c", "#c07f1a", "#7a4fa3", "#8f2d1a")]
WATER, SOIL, ROCK, PAPER = [HexColor(v) for v in ("#bfdde3", "#e4d3bd", "#f3ece3", "#f4f7f6")]
MONTHS = "LÚBDKČČSZŘLP"
WIDTH = 440


def cz(value, digits=0, sign=False):
    out = f"{value:+.{digits}f}" if sign else f"{value:.{digits}f}"
    return out.replace(".", ",").replace("-", "−")


def text(d, x, y, value, size=12, color=INK, bold=False, anchor="start"):
    d.add(String(x, y, value, fontName="Helvetica-Bold" if bold else "Helvetica", fontSize=size, fillColor=color, textAnchor=anchor))


def line(d, x1, y1, x2, y2, color=GRID, width=1, dash=None):
    if dash:  # Čárkovanou úsečku SVG výstup ReportLabu kreslí spolehlivě jen jako lomenou čáru.
        d.add(PolyLine([x1, y1, x2, y2], strokeColor=color, strokeWidth=width, strokeDashArray=dash))
    else:
        d.add(Line(x1, y1, x2, y2, strokeColor=color, strokeWidth=width))


def path(d, points, color, width=2.2, dash=None):
    d.add(PolyLine([c for p in points for c in p], strokeColor=color, strokeWidth=width, strokeDashArray=dash))


def dot(d, x, y, color, r=5, hollow=False):
    d.add(Circle(x, y, r, fillColor=WHITE if hollow else color, strokeColor=color, strokeWidth=1.6 if hollow else 0))


def rect(d, x0, y0, x1, y1, color, hollow=False):
    d.add(Rect(min(x0, x1), min(y0, y1), abs(x1 - x0), abs(y1 - y0), fillColor=WHITE if hollow else color,
               strokeColor=color if hollow else None, strokeWidth=1.6 if hollow else 0))


def whisker(d, x0, x1, y, color, width=2):
    line(d, x0, y, x1, y, color, width)
    for x in (x0, x1):
        line(d, x, y - 5, x, y + 5, color, width)


def arrow(d, points, color=MUTED, width=2):
    path(d, points, color, width)
    (x0, y0), (x1, y1) = points[-2:]
    length = ((x1 - x0) ** 2 + (y1 - y0) ** 2) ** 0.5
    ux, uy = (x1 - x0) / length, (y1 - y0) / length
    d.add(Polygon([x1, y1, x1 - 9 * ux - 5 * uy, y1 - 9 * uy + 5 * ux, x1 - 9 * ux + 5 * uy, y1 - 9 * uy - 5 * ux],
                  fillColor=color, strokeColor=None))


def scale(lo, hi, start, end):
    return lambda v: start + (v - lo) * (end - start) / (hi - lo)


def canvas(height, title, subtitle):
    d = Drawing(WIDTH, height)
    d.add(Rect(0, 0, WIDTH, height, fillColor=WHITE, strokeColor=None))
    text(d, 14, height - 24, title, 16, bold=True)
    text(d, 14, height - 43, subtitle, 12, MUTED)
    return d


def yaxis(d, y, ticks, left, right, fmt=cz):
    for t in ticks:
        line(d, left, y(t), right, y(t), MUTED if t == 0 else GRID, 1.4 if t == 0 else 1)
        text(d, left - 6, y(t) - 4, fmt(t), 11, MUTED, anchor="end")


def xaxis(d, x, ticks, bottom, top, fmt=cz):
    for t in ticks:
        line(d, x(t), bottom, x(t), top, MUTED if t == 0 else GRID, 1.4 if t == 0 else 1)
        text(d, x(t), bottom - 15, fmt(t), 11, MUTED, anchor="middle")


def save(d, name, title, desc):
    svg = renderSVG.SVGCanvas((d.width, d.height))
    renderSVG.draw(d, svg, 0, 0)
    for tag, value in (("title", title), ("desc", desc)):
        svg.doc.getElementsByTagName(tag)[0].firstChild.data = value
    for node in svg.doc.getElementsByTagName("text"):
        node.setAttribute("style", node.getAttribute("style").replace(
            "font-family: Helvetica-Bold;", "font-family: Arial, sans-serif; font-weight: bold;").replace(
            "font-family: Helvetica;", "font-family: Arial, sans-serif;"))
    svg.save(str(ROOT / name))


def october():
    with (ROOT / "vrty.csv").open(encoding="utf-8") as file:
        change = [100 * float(row["rozdil_m"]) for row in csv.DictReader(file) if row["rozdil_m"]]
    # Krajní sloupce sbírají i hodnoty mimo osu, aby se rozložení vešlo do šířky telefonu.
    counts = {}
    for value in change:
        low = max(-100, min(20, 10 * floor(value / 10)))
        counts[low] = counts.get(low, 0) + 1
    d = canvas(350, "O kolik byla hladina níž než obvykle", "Mělké vrty ČHMÚ v říjnu 2026, počet vrtů")
    x, y = scale(-100, 30, 44, 426), scale(0, 62, 62, 268)
    yaxis(d, y, (0, 20, 40, 60), 40, 430)
    for low, count in counts.items():
        rect(d, x(low) + 1, y(0), x(low + 10) - 1, y(count), RED if low < 0 else PALE)
        text(d, x(low + 5), y(count) + 5, str(count), 11, anchor="middle")
    for tick in range(-80, 21, 20):
        text(d, x(tick), 46, cz(tick, 0, True) if tick else "0", 11, MUTED, anchor="middle")
    line(d, x(0), y(0), x(0), 284, INK, 2, [6, 4])
    text(d, x(0) - 6, 278, "obvyklá říjnová hladina", 12, bold=True, anchor="end")
    text(d, 235, 28, "Rozdíl hladiny v centimetrech", 11, MUTED, anchor="middle")
    text(d, 14, 8, "První sloupec zahrnuje i větší poklesy než 90 cm.", 11, MUTED)
    save(d, "rijen-2026.svg", "Rozdíl hladiny v mělkých vrtech od obvyklé říjnové hladiny",
         f"Histogram {len(change)} vrtů. Hladina byla níž než obvykle v 97 % z nich, prostřední vrt měl pokles 31 centimetrů a pětina vrtů nejméně půl metru.")


def weather():
    rain, well = DATA["srazky_slatiny"], OWN["slatiny_vp0403"]
    d = canvas(470, "Déšť a hladina ve Slatinách na Jičínsku", "Leden 2025 až listopad 2026")
    x = scale(0, 23, 50, 428)
    text(d, 14, 400, "A. Srážky za měsíc (mm)", 12, bold=True)
    y = scale(0, 95, 262, 390)
    yaxis(d, y, (0, 30, 60, 90), 46, 430)
    for i, value in enumerate(rain["2025"] + rain["2026"]):
        rect(d, x(i) + 2, y(0), x(i + 1) - 2, y(value), TEAL)
        usual = rain["prumer_1991_2020"][i % 12]
        line(d, x(i) + 1, y(usual), x(i + 1) - 1, y(usual), INK, 2.4)
    text(d, 14, 226, "B. Hladina vody v mělkém vrtu (metry nad mořem)", 12, bold=True)
    y = scale(251, 252.65, 62, 214)
    yaxis(d, y, (251, 251.5, 252, 252.5), 46, 430, lambda v: cz(v, 1))
    usual = well["obvykla_hladina_1991_2020"]
    points = [(x(i + 0.5), y(usual[i % 12])) for i in range(23)]
    path(d, points, INK, 2.2, [6, 4])
    values = well["2025"] + well["2026"]
    path(d, [(x(i + 0.5), y(v)) for i, v in enumerate(values)], TEAL, 2.4)
    for i, v in enumerate(values):
        dot(d, x(i + 0.5), y(v), TEAL, 3)
    text(d, x(18.2), y(252.2), "obvykle", 12, bold=True, anchor="middle")
    text(d, x(15), y(251.55), "naměřeno", 12, TEAL, True, "middle")
    for i in range(23):
        text(d, x(i + 0.5), 46, MONTHS[i % 12], 10, MUTED, anchor="middle")
    line(d, x(12), 42, x(12), 390, PALE, 1.2)
    text(d, x(6), 30, "2025", 12, MUTED, True, "middle")
    text(d, x(17.5), 30, "2026", 12, MUTED, True, "middle")
    text(d, 14, 8, "Vodorovné čárky v A jsou průměrné srážky 1991–2020.", 11, MUTED)
    save(d, "dest-a-hladina.svg", "Měsíční srážky a hladina v mělkém vrtu ve Slatinách v letech 2025 a 2026",
         "Od ledna do května 2026 spadlo 119 mm proti obvyklým 199 mm. V létě pršelo jako obvykle, hladina přesto klesala do srpna na 251,14 metru, 74 centimetrů pod obvyklou srpnovou hodnotu.")


def pathway():
    d = canvas(500, "Proč jedna studna vyschne a druhá ne", "Stejný pokles hladiny, různá hloubka studny")

    def box(x0, y0, w, h, head, row, color):
        d.add(Rect(x0, y0, w, h, rx=6, ry=6, fillColor=WHITE, strokeColor=color, strokeWidth=1.8))
        text(d, x0 + w / 2, y0 + h - 18, head, 12.5, color, True, "middle")
        text(d, x0 + w / 2, y0 + h - 34, row, 11.5, anchor="middle")

    box(14, 392, 196, 46, "Málo deště a sněhu", "do půdy vsákne méně vody", AMBER)
    box(230, 392, 196, 46, "Teplo", "půda a rostliny vodu odpaří", RED)
    arrow(d, [(112, 392), (170, 370)])
    arrow(d, [(328, 392), (270, 370)])
    box(80, 324, 280, 46, "Podzemní voda se nedoplní", "odtéká do pramenů a řek a hladina klesá", INK)
    arrow(d, [(220, 324), (220, 300)])

    ground, usual, drought, floor_y = 278, 212, 166, 34
    d.add(Rect(14, floor_y, 412, ground - floor_y, fillColor=ROCK, strokeColor=None))
    d.add(Rect(14, ground - 18, 412, 18, fillColor=SOIL, strokeColor=None))
    d.add(Rect(14, floor_y, 412, drought - floor_y, fillColor=WATER, strokeColor=None))
    line(d, 14, ground, 426, ground, INK, 2)

    def well(x0, x1, bottom, wet):
        d.add(Rect(x0, bottom, x1 - x0, ground + 8 - bottom, fillColor=WHITE, strokeColor=None))
        if wet:
            d.add(Rect(x0, bottom, x1 - x0, drought - bottom, fillColor=TEAL, strokeColor=None))
        for x in (x0, x1):
            line(d, x, bottom, x, ground + 8, INK, 2.4)
        line(d, x0, bottom, x1, bottom, INK, 2.4)

    well(64, 112, 178, False)
    well(330, 362, 60, True)
    line(d, 14, usual, 426, usual, TEAL, 2, [6, 4])
    line(d, 14, drought, 426, drought, TEAL, 2)
    text(d, 220, usual + 6, "obvyklá hladina", 12, bold=True, anchor="middle")
    text(d, 220, drought - 16, "hladina po dlouhém suchu", 12, bold=True, anchor="middle")
    arrow(d, [(220, usual - 4), (220, drought + 3)], INK)
    text(d, 88, 292, "mělká studna", 12, bold=True, anchor="middle")
    text(d, 346, 292, "hlubší studna", 12, bold=True, anchor="middle")
    text(d, 24, 134, "dno je nad hladinou,", 12)
    text(d, 24, 119, "studna je suchá", 12)
    text(d, 322, 104, "nad dnem zbývá", 12, anchor="end")
    text(d, 322, 89, "voda k čerpání", 12, anchor="end")
    text(d, 14, 12, "Schéma bez měřítka. Čerpání v okolí může hladinu snížit ještě víc.", 11, MUTED)
    save(d, "cesta.svg", "Schéma cesty od málo deště a tepla k vyschlé studni",
         "Málo srážek a vyšší výpar zmenší doplňování podzemní vody. Hladina klesne o stejný kus u obou studní. Mělké studni zůstane dno nad hladinou a vyschne, hlubší studna má nad dnem ještě zásobu.")


def places():
    points = OWN["mapa_rijen_2026"]
    d = canvas(400, "Kde bylo ve vrtech nejmíň vody", "Mělké vrty ČHMÚ v říjnu 2026")
    x = lambda lon: 14 + (lon - 12.05) * 60.5
    y = lambda lat: 96 + (lat - 48.52) * 60.5 / cos(radians(49.8))
    ring = [c for lon, lat in DATA["obrys_ceska"]["body_delka_sirka"] for c in (x(lon), y(lat))]
    d.add(Polygon(ring, fillColor=PAPER, strokeColor=PALE, strokeWidth=1.4))
    marks = ((3, "mírně nízká, obvyklá nebo vysoká", MUTED), (2, "silně podnormální (dalších 10 % času)", AMBER),
             (1, "mimořádně podnormální (nejnižších 5 % času)", RED))
    for group, _, color in marks:
        for lon, lat, category in points:
            if min(category, 3) == group:
                dot(d, x(lon), y(lat), color, 3 if group == 3 else 3.6, hollow=group == 3)
    for i, (group, name, color) in enumerate(reversed(marks)):
        dot(d, 21, 68 - 19 * i, color, 5, hollow=group == 3)
        count = sum(min(p[2], 3) == group for p in points)
        text(d, 34, 64 - 19 * i, f"{name}: {count} vrtů", 12)
    text(d, 14, 8, "Kategorie ČHMÚ, obrys státu Natural Earth.", 11, MUTED)
    save(d, "mapa-vrtu.svg", "Mapa mělkých vrtů podle stavu hladiny v říjnu 2026",
         "Z 369 vrtů bylo 144 mimořádně a 125 silně podnormálních. Nízké hladiny byly po celém Česku, na východě o něco méně často než na západě.")


def course():
    groups = OWN["kategorie_chmu"]
    months = [f"{2025 + (3 + i) // 12}-{(3 + i) % 12 + 1:02d}" for i in range(20)]
    d = canvas(372, "Jak se nízké hladiny šířily", "% objektů se silně nebo mimořádně nízkým stavem")
    x, y = scale(0, 19, 50, 356), scale(0, 100, 62, 302)
    yaxis(d, y, (0, 25, 50, 75, 100), 42, 364)
    line(d, 42, y(15), 364, y(15), INK, 2, [6, 4])
    text(d, 48, y(15) - 16, "obvykle 15 %", 12, bold=True)
    styles = {"pram": ("prameny", PURPLE, True), "hvrty": ("hluboké vrty", AMBER, False), "mvrty": ("mělké vrty", TEAL, False)}
    labels = {"pram": 10, "hvrty": 0, "mvrty": -13}
    for kind, (name, color, hollow) in styles.items():
        runs, run = [], []
        for i, month in enumerate(months):
            if month in groups[kind]:
                run.append((x(i), y(groups[kind][month]["podil"])))
            elif run:
                runs.append(run)
                run = []
        for run in runs + [run]:
            path(d, run, color, 2.4)
            for px, py in run:
                dot(d, px, py, color, 3.2, hollow)
        px, py = run[-1]
        text(d, px + 9, py - 4 + labels[kind], name, 12, bold=True)
    for i, month in enumerate(months):
        text(d, x(i), 46, MONTHS[int(month[5:]) - 1], 10.5, MUTED, anchor="middle")
    text(d, x(4), 30, "2025", 12, MUTED, True, "middle")
    text(d, x(14), 30, "2026", 12, MUTED, True, "middle")
    line(d, x(8.5), 42, x(8.5), 302, PALE, 1.2)
    text(d, 14, 8, "Některé měsíce ve zveřejněných souborech chybějí, čára je tam přerušená.", 11, MUTED)
    save(d, "prubeh.svg", "Podíl mělkých vrtů, pramenů a hlubokých vrtů s nízkým stavem od dubna 2025 do listopadu 2026",
         "Podíl mělkých vrtů klesl v listopadu 2025 na 10 % a v srpnu a říjnu 2026 dosáhl 73 %. Prameny dosáhly 77 %, hluboké vrty 71 %.")


def history():
    shares = {int(y): v for y, v in OWN["podil_nizkych_hladin_procenta"].items()}
    d = canvas(330, "Nízké hladiny v mělkých vrtech od roku 1971", "% vrtů pod 15% mezí, průměr měsíců v roce")
    x, y = scale(1971, 2026, 48, 420), scale(0, 70, 48, 266)
    yaxis(d, y, (0, 20, 40, 60), 40, 428)
    marked = {1973: PURPLE, 1991: PURPLE, 2018: RED, 2019: RED, 2026: RED}
    for year, value in shares.items():
        rect(d, x(year) - 2.6, y(0), x(year) + 2.6, y(value), marked.get(year, PALE))
        if year % 10 == 0:
            text(d, x(year), 32, str(year), 11, MUTED, anchor="middle")
    for year, dx in ((1973, 0), (1991, 0), (2018, -16), (2019, 14), (2026, -4)):
        text(d, x(year) + dx, y(shares[year]) + 5, cz(shares[year]), 12, bold=True, anchor="middle")
        text(d, x(year) + dx, y(shares[year]) + 18, str(year), 11, MUTED, anchor="middle")
    line(d, 40, y(15), 428, y(15), INK, 2, [6, 4])
    text(d, x(2007), y(15) + 32, "obvyklý podíl 15 %", 12, bold=True, anchor="middle")
    line(d, x(2007), y(15) + 28, x(2007), y(15) + 2, INK, 1)
    text(d, 14, 8, "278 vrtů, mez podle let 1991–2020, rok 2026 bez prosince.", 11, MUTED)
    save(d, "vyvoj.svg", "Podíl mělkých vrtů s nízkou hladinou v letech 1971–2026",
         "Nejvyšší podíl měl rok 2026 s 58 %, potom rok 2018 s 55 % a rok 2019 s 50 %. Starší suchá období vrcholila v letech 1973 a 1991 na 36 %.")


def california():
    reports = {int(y): v for y, v in DATA["kalifornie"]["hlaseni"].items()}
    d = canvas(320, "Hlášení o vyschlých studnách v Kalifornii", "Studny domácností, počet hlášení za rok")
    x, y = scale(2013, 2026, 64, 414), scale(0, 1500, 50, 256)
    yaxis(d, y, (0, 500, 1000, 1500), 46, 430, lambda v: f"{v // 1000} {v % 1000:03d}" if v >= 1000 else str(v))
    for year, value in reports.items():
        rect(d, x(year) - 10, y(0), x(year) + 10, y(value), RED if value > 400 else PALE)
        text(d, x(year), y(value) + 5, str(value) if value < 1000 else f"{value // 1000} {value % 1000}", 11, bold=value > 400, anchor="middle")
        text(d, x(year), 34, str(year)[2:] if year % 5 else str(year), 11, MUTED, anchor="middle")
    text(d, 14, 8, "Dobrovolná hlášení domácností, nikoli úplný soupis.", 11, MUTED)
    save(d, "kalifornie.svg", "Hlášení vyschlých domácích studní v Kalifornii v letech 2013–2026",
         "Dvě vlny hlášení připadají na sucha let 2014–2016 s vrcholem 1 248 v roce 2015 a let 2021–2023 s vrcholem 1 377 v roce 2022. Mezi nimi bylo hlášení nejvýš 110 za rok.")


def soil_rows(d, x, top, climates):
    names = {"PI": ("bez oteplení", "předprůmyslové"), "PD": ("dnešní", "klima"), "2K": ("teplejší", "o 2 °C"),
             "3K": ("teplejší", "o 3 °C"), "4K": ("teplejší", "o 4 °C")}
    for i, key in enumerate(climates):
        row, y = DATA["voda_v_pude_cesko"]["klima"][key], top - 36 * i
        color = {"PI": TEAL, "PD": AMBER}.get(key, RED)
        text(d, 116, y + 1, names[key][0], 12, bold=True, anchor="end")
        text(d, 116, y - 12, names[key][1], 11, MUTED, anchor="end")
        rect(d, x(0), y - 9, x(row["prumer"]), y + 9, color, hollow=True)
        whisker(d, x(row["nejmensi"]), x(row["nejvetsi"]), y, color)
        text(d, x(row["nejmensi"]) - 7, y - 4, cz(row["prumer"]), 12, bold=True, anchor="end")


def warming():
    d = canvas(390, "Oteplení a voda, která má doplnit studny", "Česko, dva kroky před hladinou ve studni")
    text(d, 14, 320, "A. Voda ve dvou metrech půdy v létě 2018–2022 (mm)", 12, bold=True)
    text(d, 14, 305, "Rozdíl proti létům 1980–2017 při stejném proudění vzduchu", 11, MUTED)
    x = scale(-45, 0, 132, 416)
    xaxis(d, x, (-40, -30, -20, -10, 0), 214, 296)
    soil_rows(d, x, 276, ("PI", "PD"))
    text(d, 14, 168, "B. Podzemní voda přitékající do řek (%)", 12, bold=True)
    text(d, 14, 153, "Dvě období skutečného klimatu, 1971–2010 = 100 %", 11, MUTED)
    x = scale(0, 114, 132, 416)
    xaxis(d, x, (0, 25, 50, 75, 100), 60, 144)
    periods = DATA["doplnovani_cesko"]["obdobi"]
    text(d, 116, 121, "1971–2010", 12, bold=True, anchor="end")
    rect(d, x(0), 116, x(periods["1971–2010"][0]), 134, TEAL, hollow=True)
    text(d, x(100) + 5, 121, "100", 12, bold=True)
    low, high = periods["1981–2019"]
    text(d, 116, 81, "1981–2019", 12, bold=True, anchor="end")
    rect(d, x(0), 76, x((low + high) / 2), 94, AMBER, hollow=True)
    whisker(d, x(low), x(high), 85, AMBER)
    text(d, x(high) + 7, 81, "88–93", 12, bold=True)
    text(d, 14, 24, "Prázdné sloupce jsou výpočty. Úsečka v A je rozmezí pěti výpočtů, v B dvou metod.", 10.5, MUTED)
    text(d, 14, 9, "Počet studní, které kvůli oteplení vyschly, není znám.", 10.5, MUTED)
    save(d, "oteplovani.svg", "Vliv oteplení na vodu v půdě a na doplňování podzemní vody v Česku",
         "V letech 2018–2022 by v létě chybělo 15 mm půdní vody bez oteplení a 28 mm v dnešním klimatu. Přítok podzemní vody do řek klesl v letech 1981–2019 na 88 až 93 % hodnoty z let 1971–2010.")


def outlook():
    d = canvas(500, "Výhled při dalším oteplení", "Půda v Česku a doplňování podzemní vody v Evropě")
    text(d, 14, 430, "A. Česko: voda v půdě při suchu, jaké bylo 2018–2022 (mm)", 12, bold=True)
    text(d, 14, 415, "Rozdíl proti létům 1980–2017, teploty jsou proti době před průmyslem", 11, MUTED)
    x = scale(-88, 0, 132, 416)
    xaxis(d, x, (-80, -60, -40, -20, 0), 252, 406)
    soil_rows(d, x, 386, ("PD", "2K", "3K", "4K"))
    text(d, 14, 210, "B. Evropa: změna doplňování podzemní vody (%)", 12, bold=True)
    text(d, 14, 195, "Proti letům 1971–2000 při globálním oteplení o 1,5, 2 a 3 °C", 11, MUTED)
    x = scale(-52, 32, 112, 424)
    xaxis(d, x, (-40, -20, 0, 20), 50, 186, lambda v: cz(v, 0, True) if v else "0")
    for i, (name, values) in enumerate(DATA["doplnovani_evropa"]["oblasti"].items()):
        text(d, 98, 160 - 46 * i, name, 12, bold=True, anchor="end")
        text(d, 98, 146 - 46 * i, "oblast", 11, MUTED, anchor="end")
        for j, value in enumerate(values):
            y = 174 - 46 * i - 14 * j
            rect(d, x(0), y - 5, x(value), y + 5, (PALE, AMBER, RED)[j], hollow=True)
            label = f"{cz(value, 0, True)} ({('1,5', '2', '3')[j]} °C)"
            text(d, x(value) + (5 if value > 0 else -5), y - 4, label, 10.5, anchor="start" if value > 0 else "end")
    text(d, 14, 20, "Všechny sloupce jsou výsledky modelů. Úsečky v A spojují nejnižší a nejvyšší", 11, MUTED)
    text(d, 14, 6, "z pěti výpočtů. Hladiny ve studních graf neukazuje.", 11, MUTED)
    save(d, "vyhled.svg", "Výhled vody v české půdě a doplňování podzemní vody v Evropě",
         "Při stejném počasí by v české půdě chybělo 28 mm v dnešním klimatu, 33 mm při oteplení o 2 °C, 52 mm při 3 °C a 72 mm při 4 °C. Doplňování podzemní vody ve vnitrozemské Evropě klesne o 5 % při 1,5 a 2 °C a o 18 % při 3 °C, ve Středomoří o 35 %, na severu vzroste o 14 %.")


for draw in (october, weather, pathway, places, course, history, california, warming, outlook):
    draw()
