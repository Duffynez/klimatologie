"""Vykreslí grafy článku Příliv v pobřežních ulicích.

Převzatá čísla čte ze souboru data.json, vlastní výpočty ze souboru vypocty.json.
Vyžaduje ReportLab. Spuštění: python3 graf.py
"""

import json
import unicodedata
from datetime import datetime
from pathlib import Path

from reportlab.graphics import renderSVG
from reportlab.graphics.shapes import Circle, Drawing, Line, Polygon, PolyLine, Rect, String
from reportlab.lib.colors import HexColor
from reportlab.pdfbase.pdfmetrics import stringWidth

ROOT = Path(__file__).resolve().parent
DATA = json.loads((ROOT / "data.json").read_text(encoding="utf-8"))
OWN = json.loads((ROOT / "vypocty.json").read_text(encoding="utf-8"))
WHITE = HexColor("#ffffff")
INK, MUTED, GRID, PALE = [HexColor(v) for v in ("#16383b", "#455c62", "#dce5e2", "#aebfc0")]
TEAL, BLUE, RED, BROWN = [HexColor(v) for v in ("#096e73", "#3e5b7a", "#8f2d1a", "#8a5a2b")]
SAND = HexColor("#f3ece3")
WIDTH = 440


def cz(value, digits=0, sign=False):
    out = f"{value:+.{digits}f}" if sign else f"{value:.{digits}f}"
    return out.replace(".", ",").replace("-", "−")


def text(d, x, y, value, size=12, color=INK, bold=False, anchor="start"):
    font = "Helvetica-Bold" if bold else "Helvetica"
    if anchor != "start":  # ReportLab neumí změřit česká písmena, šířku proto počítáme z textu bez háčků a čárek.
        plain = "".join(c for c in unicodedata.normalize("NFD", value) if not unicodedata.combining(c))
        x -= stringWidth(plain.replace("−", "+"), font, size) / (2 if anchor == "middle" else 1)
    d.add(String(x, y, value, fontName=font, fontSize=size, fillColor=color))


def line(d, x1, y1, x2, y2, color=GRID, width=1, dash=None):
    if dash:  # Čárkovanou úsečku SVG výstup ReportLabu kreslí spolehlivě jen jako lomenou čáru.
        d.add(PolyLine([x1, y1, x2, y2], strokeColor=color, strokeWidth=width, strokeDashArray=dash))
    else:
        d.add(Line(x1, y1, x2, y2, strokeColor=color, strokeWidth=width))


def dot(d, x, y, color, r=5, hollow=False):
    d.add(Circle(x, y, r, fillColor=WHITE if hollow else color, strokeColor=color, strokeWidth=2 if hollow else 0))


def rect(d, x0, y0, x1, y1, color, hollow=False):
    d.add(Rect(min(x0, x1), min(y0, y1), abs(x1 - x0), abs(y1 - y0), fillColor=WHITE if hollow else color,
               strokeColor=color if hollow else None, strokeWidth=1.6 if hollow else 0))


def whisker(d, x0, x1, y, color, width=2):
    line(d, x0, y, x1, y, color, width)
    for x in (x0, x1):
        line(d, x, y - 5, x, y + 5, color, width)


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


def dashed_box(d, x0, y0, x1, y1, color):
    d.add(PolyLine([x0, y0, x1, y0, x1, y1, x0, y1, x0, y0], strokeColor=color, strokeWidth=1.8, strokeDashArray=[5, 3]))


def arrow(d, x0, y0, x1, y1):
    line(d, x0, y0, x1, y1, MUTED, 2)
    dx, dy = x1 - x0, y1 - y0
    n = (dx * dx + dy * dy) ** 0.5
    ux, uy = dx / n, dy / n
    d.add(Polygon([x1, y1, x1 - 8 * ux + 5 * uy, y1 - 8 * uy - 5 * ux, x1 - 8 * ux - 5 * uy, y1 - 8 * uy + 5 * ux], fillColor=MUTED, strokeColor=None))


def days():
    own = OWN["benatky"]
    d = canvas(400, "Dny s přílivem aspoň 80 cm v Benátkách", "Počet dnů za rok, 1983–2023")
    x, y = scale(1982.4, 2023.6, 42, 426), scale(0, 160, 82, 330)
    yaxis(d, y, range(0, 161, 40), 38, 426)
    for year, value in own["dny_80_cm"].items():
        rect(d, x(int(year)) - 3.6, y(0), x(int(year)) + 3.6, y(value), PALE)
    for (first, last), color in (((1983, 1992), BLUE), ((2014, 2023), RED)):
        row = own["obdobi"][f"{first}-{last}"]
        line(d, x(first - 0.5), y(row["dny_80_cm"]), x(last + 0.5), y(row["dny_80_cm"]), color, 3.5)
        text(d, x((first + last) / 2), 338 if first == 2014 else y(66), f"průměr {cz(row['dny_80_cm'])} dnů", 13, color, True, "middle")
        fixed = row["dny_80_cm_pri_hladine_1983_1992"]
        if first == 2014:
            line(d, x(first - 0.5), y(fixed), x(last + 0.5), y(fixed), INK, 3, [5, 3])
            rect(d, x(2018.5) - 30, y(fixed) - 6, x(2018.5) + 30, y(fixed) - 26, INK)
            text(d, x(2018.5), y(fixed) - 21, f"{cz(fixed)} dnů", 13, WHITE, True, "middle")
    for year in (1983, 1990, 2000, 2010, 2023):
        text(d, x(year), 66, str(year), 11, MUTED, anchor="middle")
    text(d, 14, 40, "Sloupce a plné čáry: měření na vodočtu Punta della Salute.", 11.5, MUTED)
    text(d, 14, 24, "Čárkovaná čára: náš výpočet se stejným počasím a přílivy,", 11.5, MUTED)
    text(d, 14, 10, "ale s průměrnou hladinou z let 1983–1992.", 11.5, MUTED)
    save(d, "benatky.svg", "Počet dnů za rok s hladinou aspoň 80 cm v Benátkách, 1983–2023",
         "Průměr 39 dnů v letech 1983–1992 a 94 dnů v letech 2014–2023. Při neměnné průměrné hladině by v posledním období vyšlo 26 dnů.")


def week():
    own = OWN["tyden_carolina_beach"]
    start = datetime(2024, 9, 18)
    hours = lambda t: (datetime.strptime(t, "%Y-%m-%d %H:%M") - start).total_seconds() / 3600
    d = canvas(430, "Sedm dnů přílivu a vody na silnici", "Carolina Beach, 18.–24. září 2024")
    x = scale(0, 168, 46, 426)
    top, low = scale(-160, 80, 226, 354), scale(0, 60, 56, 176)
    text(d, 14, 364, "Hladina moře proti obvyklému dennímu přílivu (cm)", 12, BLUE, True)
    yaxis(d, top, range(-160, 81, 80), 40, 426, lambda v: cz(v, sign=v != 0))
    text(d, 14, 188, "Hloubka vody na silnici (cm)", 12, RED, True)
    yaxis(d, low, range(0, 61, 20), 40, 426)
    for n in range(8):
        for bottom, height in ((226, 128), (56, 120)):
            line(d, x(24 * n), bottom, x(24 * n), bottom + height, GRID)
        if n < 7:
            text(d, x(24 * n + 12), 210, f"{18 + n}. 9.", 11, MUTED, anchor="middle")
            text(d, x(24 * n + 12), 40, f"{18 + n}. 9.", 11, MUTED, anchor="middle")
    points = [v for t, level in own["hladina_cm"].items() for v in (x(hours(t)), top(level))]
    d.add(PolyLine(points, strokeColor=BLUE, strokeWidth=2))
    for t, depth in own["voda_na_silnici_cm"].items():
        rect(d, x(hours(t)), low(0), x(hours(t) + 0.5), low(depth), RED)
    peak = max(own["voda_na_silnici_cm"].items(), key=lambda row: row[1])
    text(d, x(hours(peak[0])) + 6, low(peak[1]) - 2, f"{cz(peak[1])} cm", 12, RED, True)
    text(d, 14, 20, "Nahoře vodočet Wrightsville Beach, dole čidlo u silnice asi 20 km jižněji.", 11, MUTED)
    text(d, 14, 6, "Obě části jsou měření. Každý sloupec je půlhodina s vodou na silnici.", 11, MUTED)
    save(d, "tyden.svg", "Hladina moře a voda na silnici v Carolina Beach, 18. až 24. září 2024",
         f"Silnice byla pod vodou při každém ze 13 přílivů. Nejhlubší voda měla {cz(peak[1])} cm ráno 20. září, kdy byl nejvyšší i příliv.")


def route():
    d = canvas(486, "Proč moře vystoupí v ulici", "Řez pobřežím, výšky nejsou v měřítku")
    d.add(Rect(14, 226, 136, 102, fillColor=HexColor("#dfe9ef"), strokeColor=None))
    d.add(Polygon([150, 226, 426, 226, 426, 374, 372, 374, 338, 352, 286, 336, 236, 352, 200, 366, 150, 366], fillColor=SAND, strokeColor=BROWN, strokeWidth=1.6))
    d.add(PolyLine([150, 262, 286, 262, 286, 336], strokeColor=INK, strokeWidth=9))
    d.add(PolyLine([148, 262, 286, 262, 286, 337], strokeColor=HexColor("#9db8c9"), strokeWidth=5))
    d.add(Polygon([258, 345, 314, 345, 286, 336], fillColor=RED, strokeColor=None))
    line(d, 14, 328, 150, 328, BLUE, 2, [6, 4])
    line(d, 14, 345, 150, 345, RED, 2.5)
    text(d, 18, 350, "příliv dnes", 12, RED, True)
    text(d, 18, 313, "příliv dříve", 12, BLUE, True)
    text(d, 18, 240, "moře", 12, BLUE)
    text(d, 206, 244, "dešťová kanalizace", 12, bold=True)
    text(d, 172, 350, "nábřeží", 11.5, BROWN)
    text(d, 286, 396, "nejnižší místo ulice", 12, RED, True, "middle")
    line(d, 286, 392, 286, 347, RED, 1.2)
    boxes = (("Základ zvedá průměrná hladina", "oteplené moře, tající led a pokles země"),
             ("K základu se přičte příliv", "nejvyšší kolem novu a úplňku"),
             ("Další centimetry přidá vítr, tlak a déšť", "voda se hromadí u břehu nebo nemá kam odtéct"),
             ("Zaplavená ulice na jednu až čtyři hodiny", "objížďky, zavřené obchody, slaná a znečištěná voda"))
    for n, (title, row) in enumerate(boxes):
        y = 206 - 51 * n
        color = RED if n == 3 else BLUE
        d.add(Rect(14, y - 38, 412, 38, fillColor=SAND if n == 3 else WHITE, strokeColor=color, strokeWidth=1.5))
        text(d, 220, y - 16, title, 12.5, color, True, "middle")
        text(d, 220, y - 31, row, 11.5, anchor="middle")
        if n < 3:
            arrow(d, 220, y - 39, 220, y - 50)
    save(d, "cesta.svg", "Cesta od vyšší hladiny moře k zaplavené ulici",
         "Příliv dosáhne výš než nejnižší místo ulice a voda vystoupí dešťovou kanalizací. K průměrné hladině se přičítá příliv, vítr, tlak vzduchu a déšť.")


def streets():
    own, first = OWN["ulice"], DATA["ulice_2023_2024"]
    places = ("Sea Level", "Carolina Beach", "Davis", "New Bern", "Beaufort")
    d = canvas(420, "Kolik dnů v roce stála voda na silnici", "Pět ulic v Severní Karolíně, rok od května do dubna")
    x = scale(0, 140, 118, 420)
    xaxis(d, x, range(0, 141, 20), 54, 352)
    seasons = (("2023–24", PALE, INK), ("2024–25", BLUE, BLUE), ("2025–26", RED, RED))
    for n, (label, fill, _) in enumerate(seasons):
        rect(d, 118 + 90 * n, 361, 130 + 90 * n, 372, fill)
        text(d, 135 + 90 * n, 362, label, 12)
    for n, place in enumerate(places):
        y = 334 - 57 * n
        text(d, 110, y - 16, place, 12.5, bold=True, anchor="end")
        values = (first.get(place, {}).get("dny"), own[place]["2024–2025"]["dny"], own[place]["2025–2026"]["dny"])
        for k, value in enumerate(values):
            top = y - 15 * k
            if value is None:
                text(d, x(0) + 6, top - 10, "neměřeno", 11, MUTED)
                continue
            rect(d, x(0), top, x(value), top - 12, seasons[k][1])
            text(d, x(value) + 4, top - 10, str(value), 11.5, bold=True)
    text(d, 14, 22, "Všechny sloupce jsou měření čidlem u silnice, potvrzené kamerou.", 11.5, MUTED)
    text(d, 14, 7, "Zahrnují i dny s bouří, kterých bylo nejvýš sedm za rok.", 11.5, MUTED)
    save(d, "ulice.svg", "Dny s vodou na silnici v pěti ulicích Severní Karolíny, 2023–2026",
         "Sea Level 128, 69 a 69 dnů, Carolina Beach 65, 47 a 60, Davis 48 a 44, New Bern 37 a 41, Beaufort 26, 28 a 17 dnů.")


def sensitivity():
    own = OWN["citlivost"]
    order = sorted(own, key=lambda k: -own[k]["dny_po_zvednuti_hladiny"]["20"])
    where = {"Majuro": "Marshallovy ostrovy", "Funafuti": "Tuvalu", "Sydney": "Austrálie", "Charleston": "USA", "Benátky": "Itálie",
             "Newlyn": "Anglie", "La Rochelle": "Francie", "Cuxhaven": "Německo"}
    d = canvas(430, "Co udělá hladina vyšší o 10 a 20 cm", "Dny v roce s vodou nad výškou, která bývala dosažena 5krát")
    x = scale(0, 70, 132, 420)
    xaxis(d, x, range(0, 71, 10), 62, 352)
    dot(d, 138, 366, INK, 4.5)
    text(d, 147, 362, "dnes", 12)
    dot(d, 200, 366, BLUE, 5)
    text(d, 209, 362, "o 10 cm výš", 12)
    dot(d, 300, 366, RED, 5, True)
    text(d, 309, 362, "o 20 cm výš", 12)
    for n, place in enumerate(order):
        y = 332 - 35 * n
        row = own[place]["dny_po_zvednuti_hladiny"]
        text(d, 122, y + 1, place, 12.5, bold=True, anchor="end")
        text(d, 122, y - 12, where[place], 11, MUTED, anchor="end")
        line(d, x(row["0"]), y, x(row["20"]), y, PALE, 3)
        dot(d, x(row["20"]), y, RED, 5, True)
        dot(d, x(row["10"]), y, BLUE, 5)
        dot(d, x(row["0"]), y, INK, 4.5)
        text(d, x(row["20"]) + 9, y - 4, cz(row["20"]), 12, RED, True)
    text(d, 14, 26, "Černé body: měření 2009–2018. Modré a prázdné body: náš výpočet,", 11.5, MUTED)
    text(d, 14, 11, "ke každému naměřenému dni přičítáme 10 nebo 20 cm.", 11.5, MUTED)
    save(d, "citlivost.svg", "Jak se zvýší počet dnů nad stejnou výškou, když hladina stoupne o 10 a 20 cm",
         "Z pěti dnů za rok by se při hladině vyšší o 20 cm stalo v Majuru 61, na Funafuti 52, v Sydney 45, v Charlestonu 37, v Benátkách 30, v Newlynu 20, v La Rochelle 15 a v Cuxhavenu 7 dnů.")


def barriers():
    rows = OWN["bariery"]
    d = canvas(430, "Hladina na moři a ve městě", "Benátky, 31 dnů s přílivem od 110 cm, říjen 2020 až prosinec 2022")
    y = scale(40, 180, 70, 346)
    yaxis(d, y, range(40, 181, 20), 36, 426)
    x = scale(0, len(rows) - 1, 48, 418)
    line(d, 36, y(110), 426, y(110), INK, 2, [6, 4])
    line(d, 342, 366, 366, 366, INK, 2, [6, 4])
    text(d, 372, 362, "110 cm", 12, bold=True)
    for n, row in enumerate(rows):
        line(d, x(n), y(row["mesto_cm"]), x(n), y(row["more_cm"]), PALE, 2)
        dot(d, x(n), y(row["more_cm"]), BLUE, 4, True)
        dot(d, x(n), y(row["mesto_cm"]), RED, 4)
    peak = max(range(len(rows)), key=lambda n: rows[n]["more_cm"])
    text(d, x(peak) - 9, y(173) - 4, "22. 11. 2022: 173 cm", 12, BLUE, True, "end")
    text(d, x(6) + 9, y(148), "8. 12. 2020, bariéry nezvednuté", 12, RED, True)
    dot(d, 44, 366, BLUE, 4, True)
    text(d, 53, 362, "moře před lagunou", 12)
    dot(d, 180, 366, RED, 4)
    text(d, 189, 362, "město, Punta della Salute", 12)
    for year, label in (("2020", "2020"), ("2021", "2021"), ("2022", "2022")):
        spots = [n for n, row in enumerate(rows) if row["den"].startswith(year)]
        line(d, x(spots[0]) - 4, 62, x(spots[-1]) + 4, 62, MUTED, 1.5)
        text(d, (x(spots[0]) + x(spots[-1])) / 2, 46, label, 12, MUTED, anchor="middle")
    text(d, 14, 24, "Denní nejvyšší hladina, obě místa jsou změřená. Osa začíná na 40 cm.", 11.5, MUTED)
    text(d, 14, 9, "Každá dvojice bodů je jeden den.", 11.5, MUTED)
    save(d, "bariery.svg", "Nejvyšší hladina na moři a v Benátkách ve dnech s přílivem aspoň 110 cm",
         "Na moři 110 až 173 cm. Ve městě při zvednutých bariérách 58 až 102 cm, jen 8. prosince 2020 bez zásahu 137 cm.")


def development():
    d = canvas(450, "Stejná výška, stále víc dnů", "Průměrný počet dnů za rok v jednotlivých desetiletích")
    for place, top, limit, step, color, note in (
        ("Charleston", 392, 60, 20, RED, "východ USA, hladina od 0,38 m nad obvyklým denním přílivem"),
        ("Sydney", 206, 12, 4, BLUE, "Austrálie, hladina od 2,05 m na vodočtu")):
        own = OWN["dlouhe_rady"][place]["desetileti"]
        text(d, 14, top, place, 13, color, True)
        text(d, 14 + (80 if place == "Charleston" else 54), top, note, 11, MUTED)
        y = scale(0, limit, top - 136, top - 16)
        yaxis(d, y, range(0, limit + 1, step), 34, 426)
        for n, decade in enumerate(range(1920, 2021, 10)):
            row = own[str(decade)]
            x = 56 + 36 * n
            rect(d, x - 12, y(0), x + 12, y(row["dny"]), color, hollow=decade == 2020)
            text(d, x, y(row["dny"]) + 4, cz(row["dny"], 1), 11, bold=True, anchor="middle")
            text(d, x, top - 151, f"{decade}", 10.5, MUTED, anchor="middle")
    text(d, 14, 28, "Měření. Popisek je první rok desetiletí. Prázdné sloupce zatím nejsou celé", 11, MUTED)
    text(d, 14, 13, "desetiletí: Charleston 2020–2025, Sydney 2020–2023.", 11, MUTED)
    save(d, "vyvoj.svg", "Dny s hladinou nad stálým prahem v Charlestonu a v Sydney od dvacátých let 20. století",
         "Charleston: 0,8 dne za rok ve dvacátých letech, 8,7 v osmdesátých, 35,7 v letech 2010–2019 a 53,2 od roku 2020. Sydney: 3,3 dne ve dvacátých letech, 5,3 v osmdesátých a 10,0 od roku 2020.")


def human():
    own = OWN["podil_cloveka_2009_2018"]
    d = canvas(350, "Dny se zaplavenou výškou a vliv člověka", "Průměr za rok, 2009–2018")
    x = scale(0, 100, 26, 410)
    xaxis(d, x, range(0, 101, 20), 62, 286)
    for n, place in enumerate(("Benátky", "Charleston", "Sydney")):
        row = own[place]
        y = 284 - 76 * n
        text(d, 30, y - 8, place, 13, bold=True)
        rect(d, x(0), y - 14, x(row["skutecnost"]), y - 32, RED)
        text(d, x(row["skutecnost"]) + 6 if place != "Benátky" else x(row["skutecnost"]) - 6, y - 28, cz(row["skutecnost"]), 13,
             WHITE if place == "Benátky" else RED, True, "end" if place == "Benátky" else "start")
        less = row["bez_vlivu_cloveka"]
        dashed_box(d, x(0), y - 36, x(less["stred"]), y - 54, BLUE)
        whisker(d, x(less["p17"]), x(less["p83"]), y - 45, INK)
        text(d, x(less["p83"]) + 8, y - 49, cz(less["stred"], 1 if place == "Sydney" else 0), 13, BLUE, True)
    text(d, 14, 26, "Plné sloupce: měření. Čárkované: odhad bez vzestupu hladiny", 11.5, MUTED)
    text(d, 14, 11, "způsobeného člověkem, úsečka je pravděpodobné rozpětí (17 až 83 %).", 11.5, MUTED)
    save(d, "podil.svg", "Skutečný počet dnů a odhad bez vlivu člověka v Benátkách, Charlestonu a Sydney",
         "Benátky 97 dnů, bez vlivu člověka 42 (32 až 57). Charleston 31 a 10 (6 až 17). Sydney 10 a 1,5 (0,4 až 3,2).")


def outlook():
    own = OWN["vyhled_benatky"]
    d = canvas(400, "Benátky: kolik dnů přinese vyšší hladina", "Dny za rok, výpočet pro přílivy na moři bez bariér")
    x = scale(0, 365, 142, 410)
    names = (("RCP2.6 2050", "2050 nízké emise", BLUE), ("RCP8.5 2050", "2050 velmi vysoké", RED),
             ("RCP2.6 2100", "2100 nízké emise", BLUE), ("RCP8.5 2100", "2100 velmi vysoké", RED))
    for top, key, title, base in ((334, "dny_80_cm", "Aspoň 80 cm: voda na náměstí svatého Marka", "dny_80_cm"),
                                  (190, "dny_110_cm", "Aspoň 110 cm: zvedají se bariéry", "dny_110_cm")):
        text(d, 14, top, title, 12.5, bold=True)
        xaxis(d, x, (0, 100, 200, 300, 365), top - 104, top - 10)
        start = own["zaklad_1986_2005"][base]
        line(d, x(start), top - 104, x(start), top - 10, INK, 2, [5, 4])
        text(d, x(start) + 5, top - 21, f"1986–2005: {cz(start)}", 11.5, bold=True)
        for n, (code, label, color) in enumerate(names):
            y = top - 34 - 19 * n
            row = own[code][key]
            text(d, 134, y - 4, label, 11.5, color, anchor="end")
            whisker(d, x(row["dolni"]), x(row["horni"]), y, color)
            dot(d, x(row["stred"]), y, color, 5, True)
    text(d, 14, 38, "Čárkovaně: měření. Prázdné body a úsečky: náš výpočet z výhledu hladiny,", 11, MUTED)
    text(d, 14, 24, "střed a pravděpodobné rozpětí. Přílivy a počasí bereme z let 1986–2005.", 11, MUTED)
    text(d, 14, 10, "Hodnoty platí za podmínky daného scénáře, nejsou to předpovědi.", 11, MUTED)
    save(d, "vyhled.svg", "Počet dnů s hladinou aspoň 80 a 110 cm v Benátkách v letech 2050 a 2100",
         "V letech 1986–2005 to bylo 50 a 3 dny za rok. V roce 2050 vychází 256 a 31 dnů při nízkých emisích, 290 a 50 při velmi vysokých. V roce 2100 351 a 168, respektive 365 a 358 dnů.")


if __name__ == "__main__":
    for draw in (days, week, route, streets, sensitivity, barriers, development, human, outlook):
        draw()
