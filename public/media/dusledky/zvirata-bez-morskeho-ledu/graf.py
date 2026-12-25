"""Vykreslí grafy článku Lední medvědi a další zvířata bez mořského ledu.

Převzaté hodnoty čte z data.json, kde mají uvedenou původní práci, vlastní výsledky z vypocty.json (vypocet.py)
a denní pokrytí ledem z led-hudsonuv-zaliv.csv. Vyžaduje ReportLab. Spuštění: python3 graf.py
"""

import csv
import json
from pathlib import Path

from reportlab.graphics import renderSVG
from reportlab.graphics.shapes import Circle, Drawing, Line, Polygon, PolyLine, Rect, String
from reportlab.lib.colors import HexColor

ROOT = Path(__file__).resolve().parent
load = lambda name: json.loads((ROOT / name).read_text(encoding="utf-8"))
DATA, OWN = load("data.json"), load("vypocty.json")
WHITE = HexColor("#ffffff")
INK, MUTED, GRID, PALE = HexColor("#16383b"), HexColor("#455c62"), HexColor("#dce5e2"), HexColor("#aebfc0")
LOSS, WARM, COLD, ICE = HexColor("#b3401f"), HexColor("#e3a587"), HexColor("#2d5f9a"), HexColor("#cfe0ee")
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


def days_from(month, day):
    """Pořadí dne v nepřestupném roce."""
    return sum((31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31)[:month - 1]) + day


def bears():
    rows = DATA["medvedi"]["hodnoty"]
    change = OWN["medvedi"]["zmenaKgDenne"]
    groups = ("dospělý samec", "dospělá samice", "mladá samice", "mladý samec")
    labels = ("Dospělí samci", "Dospělé samice", "Mladé samice", "Mladí samci")
    d = canvas(560, "Změna hmotnosti dvaceti medvědů", "na souši u Hudsonova zálivu")
    text(d, 14, 494, "Kilogramy za den, sloupec je jeden medvěd", 13, MUTED)
    px = lambda v: 280 + v * 72
    for v in (-1, 0, 1):
        line(d, px(v), 54, px(v), 476, INK if v == 0 else GRID, 1.6 if v == 0 else 1)
        text(d, px(v), 36, cz(v, 0) if v <= 0 else f"+{v}", 12.5, MUTED, anchor="middle")
    y = 462
    for group, label in zip(groups, labels, strict=True):
        members = sorted((change[r["medved"]] for r in rows if r["skupina"] == group))
        text(d, 14, y - 6, label, 13.5, bold=True)
        for value in members:
            gain = value > 0
            bar(d, min(px(0), px(value)), y - 9, abs(value) * 72, 13, COLD if gain else LOSS)
            text(d, px(value) + (6 if gain else -6), y - 7, ("+" if gain else "") + cz(value), 12.5, anchor="start" if gain else "end")
            y -= 18
        y -= 14
    text(d, 14, 12, "Vlevo od nuly medvědi hubli, vpravo přibral jediný.", 12.5, MUTED)
    save(d, "hmotnost.svg", "Denní změna hmotnosti dvaceti ledních medvědů na souši",
         "Pět dospělých samců ztrácelo 1,2 až 1,6 kilogramu denně, osm dospělých samic 0,4 až 1,6, čtyři mladé samice 0,5 až 0,8. Ze tří mladých samců dva hubli o 0,5 a 1,4 kilogramu denně a jeden přibíral 1,6 kilogramu denně.")


def season():
    with (ROOT / "led-hudsonuv-zaliv.csv").open(encoding="utf-8") as file:
        table = [row for row in csv.DictReader(file) if row["den"] != "02-29"]
    d = canvas(520, "Led a vážení medvědů v roce 2021")
    text(d, 14, 474, "Západ Hudsonova zálivu, podíl plochy s ledem, v %", 13, MUTED)
    px, py = lambda day: 44 + (day - 121) * 384 / 245, lambda v: 224 + v * 2.2
    bar(d, px(days_from(8, 25)), 60, px(days_from(9, 18)) - px(days_from(8, 25)), 384, HexColor("#f6e7df"))
    for v in (0, 25, 50, 75, 100):
        line(d, 44, py(v), 428, py(v), MUTED if v == 0 else GRID)
        text(d, 38, py(v) - 4, str(v), 12.5, MUTED, anchor="end")
    average = [sum(float(row[str(y)]) for y in range(1981, 1990)) / 9 for row in table]
    for values, color, width, dash in ((average, MUTED, 2, [5, 4]), ([float(row["2021"]) for row in table], COLD, 3, None)):
        points = [c for day in range(121, 366) for c in (px(day), py(values[day - 1]))]
        d.add(PolyLine(points, strokeColor=color, strokeWidth=width, strokeDashArray=dash))
    text(d, 62, 300, "2021", 13.5, COLD, bold=True)
    for k, label in enumerate(("průměr", "1981–1989")):
        text(d, 160, 330 - 16 * k, label, 12.5, MUTED, bold=True)
    # Pásmo vážení v srpnu a září zabírá obě části grafu.
    text(d, px(256), 428, "vážení", 12.5, LOSS, bold=True, anchor="middle")
    text(d, 14, 188, "Hmotnost devíti medvědů, první vážení = 100 %", 13, MUTED)
    qy = lambda p: 118 + (p - 100) * 3
    line(d, 44, qy(100), 428, qy(100), MUTED, 1, [3, 3])
    text(d, 38, qy(100) - 4, "100", 12.5, MUTED, anchor="end")
    for row in DATA["medvedi"]["hodnoty"]:
        if row["rok"] == 2021:
            share = 100 * row["druheKg"] / row["prvniKg"]
            line(d, px(238), qy(100), px(259), qy(share), COLD if share > 100 else LOSS, 1.8)
            dot(d, px(259), qy(share), COLD if share > 100 else LOSS, 4)
    text(d, px(259) + 10, qy(113.6) - 4, "jeden přibral 14 %", 12.5, COLD, bold=True)
    text(d, px(259) + 10, qy(92) - 4, "osm ztratilo 5 až 9 %", 12.5, LOSS, bold=True)
    for month, label in ((5, "květen"), (7, "červenec"), (9, "září"), (11, "listopad")):
        text(d, px(days_from(month, 16)), 40, label, 12.5, MUTED, anchor="middle")
    for month in range(5, 13):
        line(d, px(days_from(month, 1)), 58, px(days_from(month, 1)), 64, MUTED)
    line(d, 44, 60, 428, 60, MUTED)
    text(d, 14, 12, "Medvědi byli zváženi jen dvakrát, úsečky spojují obě hodnoty.", 12.5, MUTED)
    save(d, "leto-2021.svg", "Mořský led v západní části Hudsonova zálivu a hmotnost medvědů v roce 2021",
         "Pod 15 procent plochy klesl led 28. června 2021 a zpět nad tuto mez vystoupil 4. prosince, tedy po 160 dnech. V letech 1981 až 1989 to bylo průměrně 120 dní. Devět medvědů bylo zváženo mezi 25. srpnem a 18. zářím, osm ztratilo 5 až 9 procent hmotnosti a jeden přibral 14 procent.")


def scheme():
    d = canvas(580, "Jak úbytek ledu zasáhne zvířata")
    def box(x, y, w, h, rows, color=WHITE, ink=INK, stroke=PALE):
        d.add(Rect(x, y, w, h, rx=8, ry=8, fillColor=color, strokeColor=stroke, strokeWidth=1.4))
        for i, row in enumerate(rows):
            text(d, x + w / 2, y + h / 2 + (len(rows) - 1) * 8.5 - i * 17 - 4.5, row, 13, ink, bold=i == 0, anchor="middle")
    box(60, 484, 320, 48, ("Led roztaje dřív a vznikne později", "teplejší vzduch a moře"), ICE)
    columns = ((8, "Lední medvěd", (("Nedostane se k tuleňům", "loví je z ledu"), ("Hladoví na souši", "žije z tuku"), ("Zhubne", "samice má méně mléka"), ("Méně mláďat,", "víc úhynů"))),
               (226, "Tuleň a tučňák", (("Led se rozpadne", "v době odchovu"), ("Mládě skončí ve vodě", "příliš brzy"), ("Nemá dost tuku", "nebo peří"), ("Mláďata", "hromadně hynou"))))
    for x, name, steps in columns:
        arrow(d, x + 103, 482, x + 103, 462)
        text(d, x + 103, 442, name, 14.5, COLD, bold=True, anchor="middle")
        for i, rows in enumerate(steps):
            y = 380 - i * 76
            last = i == len(steps) - 1
            box(x, y, 206, 50, rows, LOSS if last else WHITE, WHITE if last else INK, LOSS if last else PALE)
            if not last:
                arrow(d, x + 103, y - 2, x + 103, y - 24)
    d.add(Rect(8, 40, 424, 74, rx=8, ry=8, fillColor=HexColor("#eef4f1"), strokeColor=PALE))
    text(d, 220, 94, "Co následek zmenší", 13.5, bold=True, anchor="middle")
    text(d, 220, 74, "náhradní potrava, kratší doba bez ledu,", 13, anchor="middle")
    text(d, 220, 54, "jiné místo k odchovu, umělá závěj, zákaz lovu", 13, anchor="middle")
    text(d, 14, 14, "Schéma nevyjadřuje velikost jednotlivých kroků.", 12.5, MUTED)
    save(d, "cesta.svg", "Schéma cesty od úbytku mořského ledu k následku pro zvířata",
         "Led roztaje dřív a vznikne později. Medvěd se nedostane k tuleňům, hladoví na souši, zhubne a má méně mláďat. Mládě tuleně nebo tučňáka přijde o led v době odchovu, skončí předčasně ve vodě a zahyne. Následek zmenšuje náhradní potrava, kratší doba bez ledu, jiné místo k odchovu, umělá závěj nebo zákaz lovu.")


def seals():
    rows = DATA["mladataTulenu"]["hodnoty"]
    d = canvas(366, "Mláďata tuleňů grónských zahynulá", "při rozpadu ledu")
    text(d, 14, 302, "Odborný odhad, v % narozených mláďat", 13, MUTED)
    px, py = lambda year: 52 + (year - 1968) * 8.6, lambda v: 56 + v * 2.2
    for v in (0, 25, 50, 75, 100):
        line(d, 44, py(v), 428, py(v), MUTED if v == 0 else GRID)
        text(d, 38, py(v) - 4, str(v), 12.5, MUTED, anchor="end")
    for row in rows:
        x, value = px(row["rok"]), row["uhynProcent"]
        d.add(Rect(x - 3, py(0), 6, value * 2.2, fillColor=WARM, strokeColor=LOSS, strokeWidth=1.4, strokeDashArray=[3, 2]))
        if value > 30:
            text(d, x + (-8 if row["rok"] == 2010 else 0), py(value) + 6, str(value), 13, LOSS, bold=True, anchor="middle")
    for year in (1970, 1980, 1990, 2000, 2010):
        text(d, px(year), 36, str(year), 12.5, MUTED, anchor="middle")
    text(d, 14, 12, "Severozápadní Atlantik 1969–2011. Bez sloupce: mimořádný úhyn nebyl.", 12, MUTED)
    save(d, "mladata-tulenu.svg", "Odhad podílu mláďat tuleně grónského zahynulých při rozpadu ledu",
         "V letech 1969 až 2011 uvádí hodnocení deset roků s úhynem kvůli ledu. Největší byl v roce 2011, 79 procent, dále 1981 57 procent, 2010 41 procent a 1969 40 procent. V ostatních šesti letech činil 1 až 17 procent.")


def penguins():
    rows = DATA["tucnaci"]["hodnoty"]
    d = canvas(430, "Tučňáci císařští a vzdálenost k okraji ledu")
    text(d, 14, 386, "Podíl vajec, z nichž mládě odrostlo, v %. Bod je jeden rok.", 13, MUTED)
    px, py = lambda km: 48 + km * 4.1, lambda v: 78 + v * 288
    for v in (0, 0.25, 0.5, 0.75, 1):
        line(d, 48, py(v), 420, py(v), MUTED if v == 0 else GRID)
        text(d, 42, py(v) - 4, cz(100 * v, 0), 12.5, MUTED, anchor="end")
    for km in (0, 20, 40, 60, 80):
        text(d, px(km), 58, str(km), 12.5, MUTED, anchor="middle")
    for (low, high), value in zip(((0, 20), (20, 60), (60, 90)), OWN["tucnaci"]["skupiny"].values(), strict=True):
        line(d, px(low) + 2, py(value["prumer"]), px(high) - 2, py(value["prumer"]), LOSS, 3)
        # Nad první úsečkou leží body, a proto je číslo pod ní.
        text(d, px(high) - 4, py(value["prumer"]) + (7 if low else -17), cz(100 * value["prumer"], 0), 14, LOSS, bold=True, anchor="end")
    for row in rows:
        dot(d, px(row["vzdalenostKm"]), py(row["uspesnost"]), COLD, 5)
    text(d, 234, 38, "Kilometry k nejbližšímu okraji pevného ledu, srpen–listopad", 12.5, MUTED, anchor="middle")
    line(d, 14, 18, 40, 18, LOSS, 3)
    text(d, 46, 14, "průměr let v daném rozmezí vzdálenosti", 12.5)
    save(d, "tucnaci.svg", "Úspěšnost hnízdění tučňáků císařských v kolonii Pointe Géologie v letech 1979 až 2017",
         "Když byl okraj ledu do 20 kilometrů, odrostlo mládě průměrně ze 74 procent vajec. Při vzdálenosti 20 až 60 kilometrů to bylo 52 procent a nad 60 kilometrů 33 procent. Jednotlivé roky se ale silně liší.")


def populations():
    rows = DATA["trendyLedu"]["hodnoty"]
    d = canvas(430, "O kolik dní ubylo ledu", "a co se stalo s medvědy")
    text(d, 14, 364, "Úbytek dní s ledem za desetiletí, 1979–2014", 13, MUTED)
    for i, row in enumerate(rows):
        y, value = 318 - i * 58, -row["dniZaDesetileti"]
        color = LOSS if row["horsi"] else COLD
        text(d, 14, y + 16, row["oblast"], 13.5, bold=True)
        text(d, 426, y + 16, row["zjisteni"], 13, color, bold=True, anchor="end")
        d.add(Rect(14, y - 10, value * 8.6, 18, fillColor=LOSS if row["horsi"] else WHITE, strokeColor=color, strokeWidth=2))
        text(d, 22 + value * 8.6, y - 6, cz(value), 13)
    bar(d, 14, 32, 13, 13, LOSS)
    text(d, 33, 34, "stav medvědů se zhoršil", 12.5)
    bar(d, 214, 32, 13, 13, WHITE, COLD)
    text(d, 233, 34, "zhoršení se nezjistilo", 12.5)
    text(d, 14, 12, "Délku sloupce měří družice, stav medvědů odchyty a sčítání.", 12.5, MUTED)
    save(d, "populace.svg", "Úbytek dní s ledem a stav medvědů v pěti oblastech",
         "V Barentsově moři ubývalo 41 dní s ledem za desetiletí a medvědi nezhubli. V jižním Beaufortově moři 17,5 dne a medvědů ubylo. V Baffinově zálivu 12,7 dne a medvědi zhubli. V Čukotském moři 8,9 dne a nezhubli. Na západě Hudsonova zálivu 8,6 dne, medvědi zhubli a ubylo jich.")


def drifts():
    rows = DATA["saimaa"]["hodnoty"]
    d = canvas(310, "Úhyn mláďat tuleně saimaaského")
    text(d, 14, 266, "Podíl mláďat uhynulých před odstavením, v %", 13, MUTED)
    px = lambda v: 178 + v * 7
    for v in (0, 10, 20, 30):
        line(d, px(v), 46, px(v), 246, INK if v == 0 else GRID)
        text(d, px(v), 26, str(v), 12.5, MUTED, anchor="middle")
    for i, (row, color, label) in enumerate(zip(rows, (PALE, LOSS, COLD), ("8–10", "téměř 30", "8–16"), strict=True)):
        y = 214 - i * 62
        text(d, 168, y + 2, row["nazev"], 13, bold=True, anchor="end")
        text(d, 168, y - 14, row["podnazev"], 12.5, MUTED, anchor="end")
        bar(d, px(0), y - 12, row["od"] * 7, 24, color)
        if row["do"] > row["od"]:
            d.add(Rect(px(row["od"]), y - 12, (row["do"] - row["od"]) * 7, 24, fillColor=WHITE, strokeColor=color, strokeWidth=2, strokeDashArray=[4, 3]))
        # Popisek hodnoty stojí nad sloupcem, aby se vešel i u nejdelšího.
        text(d, px(row["do"]) + (6 if i != 1 else 0), y - 5 + (22 if i == 1 else 0), label, 13.5, bold=True, anchor="start" if i != 1 else "end")
    text(d, 14, 6, "Prázdná část sloupce je rozmezí uváděných hodnot.", 12.5, MUTED)
    save(d, "zaveje.svg", "Úhyn mláďat tuleně saimaaského podle sněhu a ochrany",
         "V zimách s dostatkem sněhu hyne 8 až 10 procent mláďat. V zimách 2006 a 2007 s málem sněhu a bez pomoci uhynulo téměř 30 procent. V letech 2014 až 2016 s navršenými závějemi to bylo 8 až 16 procent.")


def decades():
    days = OWN["led"]["dniBezLedu"]
    means = OWN["led"]["prumery"]
    d = canvas(560, "Doba bez ledu a počet medvědů", "na západě Hudsonova zálivu")
    px = lambda year: 52 + (year - 1979) * 7.9
    text(d, 14, 494, "Dny v roce s ledem na méně než 15 % plochy", 13, MUTED)
    py = lambda v: 292 + v
    for v in (0, 60, 120, 180):
        line(d, 44, py(v), 428, py(v), MUTED if v == 0 else GRID)
        text(d, 38, py(v) - 4, str(v), 12.5, MUTED, anchor="end")
    for year, value in days.items():
        bar(d, px(int(year)) - 2.8, py(0), 5.6, value, LOSS if year == "2021" else HexColor("#8fb0cf"))
    for name, (a, b) in (("1981-1989", (1981, 1989)), ("2017-2026", (2017, 2026))):
        line(d, px(a) - 4, py(means[name]), px(b) + 4, py(means[name]), INK, 2.5)
        text(d, px((a + b) / 2), py(means[name]) + (22 if a == 1981 else 28), cz(means[name], 0), 14, bold=True, anchor="middle")
    text(d, 14, 258, "Počet medvědů podle leteckého sčítání", 13, MUTED)
    qy = lambda v: 62 + v * 0.125
    for v in (0, 500, 1000, 1500):
        line(d, 44, qy(v), 428, qy(v), MUTED if v == 0 else GRID)
        text(d, 38, qy(v) - 4, "1 500" if v == 1500 else "1 000" if v == 1000 else str(v), 12.5, MUTED, anchor="end")
    for row in DATA["pocetMedvedu"]["zapadniHudsonuvZaliv"]:
        x = px(row["rok"])
        line(d, x, qy(row["od"]), x, qy(row["do"]), LOSS, 2.5, [5, 4])
        for v in (row["od"], row["do"]):
            line(d, x - 6, qy(v), x + 6, qy(v), LOSS, 2.5)
        ring(d, x, qy(row["odhad"]), LOSS, 6)
        last = row["rok"] == 2021
        text(d, x + (10 if last else -10), qy(row["odhad"]) - 5, "1 030" if row["odhad"] == 1030 else str(row["odhad"]), 13.5, bold=True, anchor="start" if last else "end")
    text(d, 60, qy(700), "letecky se zde", 12.5, MUTED)
    text(d, 60, qy(700) - 17, "sčítá od roku 2011", 12.5, MUTED)
    for year in (1980, 1990, 2000, 2010, 2020):
        text(d, px(year), 40, str(year), 12.5, MUTED, anchor="middle")
    text(d, 14, 12, "Kroužek je odhad, úsečka 95% interval. Červený sloupec je rok 2021.", 12.5, MUTED)
    save(d, "doba-bez-ledu.svg", "Délka období bez ledu v letech 1979 až 2026 a odhady počtu ledních medvědů",
         "Dní s ledem na méně než 15 procentech plochy bylo v letech 1981 až 1989 průměrně 120, v letech 2017 až 2026 146. Letecká sčítání odhadla 1 030 medvědů v roce 2011 s intervalem 754 až 1 406, 842 v roce 2016 s intervalem 562 až 1 121 a 618 v roce 2021 s intervalem 425 až 899.")


def influence():
    d = canvas(400, "Doba bez ledu v klimatu s lidským vlivem", "a bez něj")
    text(d, 14, 334, "Dny v roce, západ Hudsonova zálivu, 2011–2020", 13, MUTED)
    px = lambda v: 128 + (v - 100) * 3.6
    for v in (100, 120, 140, 160, 180):
        line(d, px(v), 86, px(v), 314, GRID)
        text(d, px(v), 66, str(v), 12.5, MUTED, anchor="middle")
    for i, (model, value) in enumerate(OWN["vlivCloveka"].items()):
        y = 282 - i * 76
        text(d, 14, y - 5, {"CNRM-CM6-1": "CNRM (Francie)", "GFDL-ESM4": "GFDL (USA)", "IPSL-CM6A-LR": "IPSL (Francie)"}[model], 13, bold=True)
        for forcing, offset, color, mark in (("prirozene", 11, COLD, ring), ("vsechny", -11, LOSS, dot)):
            low, high = value[forcing]["rozpetiBehu"]
            line(d, px(low), y + offset, px(high), y + offset, color, 2.5, [5, 4])
            mark(d, px(value[forcing]["2011-2020"]), y + offset, color, 6)
        text(d, 14, y - 23, f"rozdíl {cz(value['rozdil'], 0)} dní", 13, LOSS)
    ring(d, 22, 38, COLD, 6)
    text(d, 34, 34, "jen přirozené vlivy", 12.5)
    dot(d, 194, 38, LOSS, 6)
    text(d, 206, 34, "i lidský vliv", 12.5)
    text(d, 14, 10, "Úsečka je rozmezí běhů téhož modelu. Osa začíná na 100 dnech.", 12.5, MUTED)
    save(d, "vliv-cloveka.svg", "Délka období bez ledu v modelech s lidským vlivem a bez něj",
         "Model CNRM dává pro roky 2011 až 2020 bez lidského vlivu 118 dní a s ním 138 dní, model GFDL 166 a 175, model IPSL 112 a 140. Lidský vliv tedy období bez ledu prodloužil o 9 až 28 dní.")


def outlook():
    v = DATA["vyhled"]
    d = canvas(470, "Doba bez ledu při dalším oteplení")
    text(d, 14, 424, "Dny v roce podle klimatických modelů", 13, MUTED)
    px, py = lambda c: 56 + (c - 0.75) * 104, lambda n: 92 + n * 0.98
    for n in (0, 60, 120, 180, 240, 300):
        line(d, 44, py(n), 428, py(n), MUTED if n == 0 else GRID)
        text(d, 38, py(n) - 4, str(n), 12.5, MUTED, anchor="end")
    for n, label in ((v["mez"]["mladata"], "135: ohrožen odchov mláďat"), (v["mez"]["dospeliSamci"], "183: hynou i dospělí samci")):
        line(d, 44, py(n), 428, py(n), INK, 1.6, [2, 3])
        text(d, 56, py(n) + (6 if n > 150 else -16), label, 12.5, bold=True)
    for key, color, mark, shift in (("zapad", COLD, dot, -7), ("jih", LOSS, ring, 7)):
        rows = v[key]
        for a, b in zip(rows, rows[1:]):
            line(d, px(a["c"]) + shift, py(a["dni"]), px(b["c"]) + shift, py(b["dni"]), color, 1.6, [5, 4])
        for row in rows:
            x = px(row["c"]) + shift
            if "rozptyl" in row:
                line(d, x, py(row["dni"] - row["rozptyl"]), x, py(row["dni"] + row["rozptyl"]), color, 2.5)
            mark(d, x, py(row["dni"]), color, 6)
        last = rows[-1]
        text(d, px(4) + shift + (-12 if shift < 0 else 10), py(last["dni"]) - (18 if shift < 0 else -8), str(last["dni"]), 14, color, bold=True, anchor="end" if shift < 0 else "start")
    for c in (1, 1.5, 2, 4):
        text(d, px(c), 70, f"{cz(c, 0 if c != 1.5 else 1)} °C", 12.5, MUTED, anchor="middle")
    text(d, 236, 50, "globální oteplení proti předindustriální době", 12.5, MUTED, anchor="middle")
    dot(d, 22, 28, COLD, 6)
    text(d, 34, 24, "západ zálivu", 12.5)
    ring(d, 142, 28, LOSS, 6)
    text(d, 154, 24, "jih zálivu", 12.5)
    text(d, 14, 6, "Svislá úsečka je rozptyl modelů při oteplení o 4 °C.", 12.5, MUTED)
    save(d, "vyhled.svg", "Výhled délky období bez ledu v Hudsonově zálivu podle globálního oteplení",
         "Na západě zálivu vychází 140 dní bez ledu při oteplení o 1 °C, 150 při 1,5, 165 při 2 a 220 při 4 °C. Na jihu 140, 155, 175 a 255 dní. Mez pro odchov mláďat je 135 dní a pro dospělé samce 183 dní.")


if __name__ == "__main__":
    for figure in (bears, season, scheme, seals, penguins, populations, drifts, decades, influence, outlook):
        figure()
