"""Vykreslí grafy článku o zbývajícím uhlíkovém rozpočtu.

Vstupy leží vedle skriptu: data.json (čísla ze studií s původem), emise-a-otepleni.csv
a cesko-emise.csv (sestavil priprava.py). Vyžaduje ReportLab. Spuštění: python3 graf.py
"""

import csv
import json
from pathlib import Path

from reportlab.graphics import renderSVG
from reportlab.graphics.shapes import Circle, Drawing, Line, Polygon, PolyLine, Rect, String
from reportlab.lib.colors import HexColor

ROOT = Path(__file__).resolve().parent
DATA = json.loads((ROOT / "data.json").read_text(encoding="utf-8"))
WHITE = HexColor("#ffffff")
INK, MUTED, GRID = [HexColor(v) for v in ("#16383b", "#455c62", "#dce5e2")]
# Jedna barva pro každou teplotní hranici ve všech grafech, měření je tmavé.
HEX = {"1.5": "#2f6fa8", "1.7": "#096e73", "2.0": "#b04a1c"}
COLOR = {key: HexColor(value) for key, value in HEX.items()}
SAND = HexColor("#a56a12")
WIDTH = 440
NOW = DATA["currentEmissions"]["total2025"]
CARBON = DATA["carbonToCO2"]


def cz(value, digits=0):
    whole = f"{abs(value):,.{digits}f}".replace(",", " ").replace(".", ",")
    return ("−" if value < 0 else "") + whole


def limit_name(key):
    return "2 °C" if key == "2.0" else key.replace(".", ",") + " °C"


def tint(key, alpha):
    color = HexColor(HEX[key])
    color.alpha = alpha
    return color


def text(d, x, y, value, size=12, color=INK, bold=False, anchor="start"):
    d.add(String(x, y, value, fontName="Helvetica-Bold" if bold else "Helvetica",
                 fontSize=size, fillColor=color, textAnchor=anchor))


def line(d, x1, y1, x2, y2, color=GRID, width=1, dash=None):
    d.add(Line(x1, y1, x2, y2, strokeColor=color, strokeWidth=width, strokeDashArray=dash))


def bar(d, x1, x2, y, height, color):
    d.add(Rect(min(x1, x2), y, abs(x2 - x1), height, fillColor=color, strokeColor=None))


def diamond(d, x, y, color, r=5.5):
    d.add(Polygon([x, y + r, x + r, y, x, y - r, x - r, y], fillColor=color, strokeColor=None))


def dot(d, x, y, color, r=4):
    d.add(Circle(x, y, r, fillColor=color, strokeColor=None))


def ring(d, x, y, color, r=4):
    d.add(Circle(x, y, r, fillColor=WHITE, strokeColor=color, strokeWidth=1.8))


def whisker(d, x1, x2, y, color, width=2.4, tip=5):
    line(d, x1, y, x2, y, color, width)
    for end in (x1, x2):
        line(d, end, y - tip, end, y + tip, color, max(1.4, width - 0.6))


def canvas(height, title):
    d = Drawing(WIDTH, height)
    d.add(Rect(0, 0, WIDTH, height, fillColor=WHITE, strokeColor=None))
    text(d, 14, height - 24, title, 15, bold=True)
    return d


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
    # ReportLab uzavírá i prostou úsečku, zpětný tah by zaplnil mezery v čárkované čáře.
    for node in svg.doc.getElementsByTagName("path"):
        if node.getAttribute("d").count("L") == 1:
            node.setAttribute("d", node.getAttribute("d").replace(" Z", ""))
    svg.save(str(ROOT / name))


def axis(d, x, bottom, top, ticks, digits=0):
    for tick in ticks:
        line(d, x(tick), bottom, x(tick), top, MUTED if tick == 0 else GRID)
        text(d, x(tick), bottom - 15, cz(tick, digits), 11, MUTED, anchor="middle")


def records():
    with (ROOT / "emise-a-otepleni.csv").open(encoding="utf-8") as file:
        return [{key: float(value) if value else None for key, value in row.items()} for row in csv.DictReader(file)]


def main_result():
    d = canvas(420, "Zbývající rozpočet od začátku roku 2026")
    x = lambda value: 62 + 0.143 * value
    text(d, 14, 378, "Miliardy tun CO₂, které lze ještě vypustit", 11, MUTED)
    axis(d, x, 104, 366, range(0, 2001, 500))
    for index, (key, row) in enumerate(DATA["main"]["limits"].items()):
        y = 344 - 43 * index
        color = COLOR.get(key, MUTED)
        p10, p17, _, p50, _, p83, p90 = row
        strong = key in COLOR
        text(d, 14, y - 4, limit_name(key), 12.5 if strong else 11.5, color, strong)
        line(d, x(p90), y, x(p10), y, color, 1.6)
        bar(d, x(p83), x(p17), y - 7, 14, color)
        line(d, x(p50), y - 9, x(p50), y + 9, WHITE, 3)
        text(d, x(p10) + 6, y - 4, cz(p50), 11.5, color, True)
    text(d, 14, 72, "Stejný objem v letech dnešních emisí", 11, MUTED)
    for years in range(0, 51, 10):
        line(d, x(years * NOW), 62, x(years * NOW), 56, MUTED)
        text(d, x(years * NOW), 43, str(years), 11, MUTED, anchor="middle")
    line(d, x(0), 62, x(50 * NOW), 62, MUTED)
    bar(d, 14, 34, 20, 11, MUTED)
    line(d, 24, 19, 24, 32, WHITE, 3)
    text(d, 40, 21, "bílá čárka 50 %, sloupec 83 až 17 %, čára 90 až 10 %", 11, MUTED)
    text(d, 14, 6, "procenta: pravděpodobnost, že oteplení hranici nepřekročí", 11, MUTED)
    save(d, "hlavni-vysledek.svg", "Zbývající uhlíkový rozpočet pro šest hranic oteplení od začátku roku 2026",
         "Pro 1,5 °C zbývá s poloviční pravděpodobností 130 miliard tun CO2, pro 2 °C 1 050 miliard tun, podle tabulky 8 práce Forster a kol. 2026.")


def emissions():
    rows = records()
    d = canvas(470, "Kolik CO₂ už lidé vypustili")
    x = lambda year: 44 + 2.18 * (year - 1850)
    y = lambda value: 180 + 5.1 * value
    text(d, 14, 426, "Roční emise (miliardy tun CO₂)", 11, MUTED)
    for tick in range(0, 41, 10):
        line(d, 44, y(tick), 428, y(tick))
        text(d, 36, y(tick) - 4, str(tick), 11, MUTED, anchor="end")
    for year in range(1850, 2026, 25):
        text(d, x(year), 162, str(year), 11, MUTED, anchor="middle")
    land = [(x(r["year"]), y(r["land_use_GtCO2"])) for r in rows]
    top = [(x(r["year"]), y(r["land_use_GtCO2"] + r["fossil_GtCO2"])) for r in rows]
    flat = lambda points: [c for point in points for c in point]
    d.add(Polygon(flat([(x(1850), y(0))] + land + [(x(2025), y(0))]), fillColor=HexColor("#b7a06a"), strokeColor=None))
    d.add(Polygon(flat(land + top[::-1]), fillColor=HexColor("#5b7478"), strokeColor=None))
    text(d, 120, y(24), "uhlí, ropa, plyn, cement", 11.5, HexColor("#3c5559"), True)
    line(d, 262, y(24) + 4, 318, y(18), HexColor("#3c5559"))
    text(d, 52, y(13), "odlesňování a jiné využití půdy", 11.5, HexColor("#7a6326"), True)
    line(d, 150, y(13) - 4, 160, y(3), HexColor("#7a6326"))
    total, spread = DATA["emitted"]["total"], DATA["emitted"]["uncertainty"]
    s = lambda value: 14 + 0.1035 * value
    low, high = DATA["main"]["limits"]["1.5"][3], DATA["main"]["limits"]["2.0"][3]
    text(d, 14, 130, "Součet od roku 1850 a zbývající rozpočet (miliardy tun CO₂)", 11, MUTED)
    bar(d, s(0), s(total), 88, 28, HexColor("#5b7478"))
    bar(d, s(total), s(total + high), 88, 28, tint("2.0", 0.45))
    bar(d, s(total), s(total + low), 88, 28, COLOR["1.5"])
    whisker(d, s(total - spread), s(total + spread), 80, INK, 1.8, 4)
    text(d, 22, 97, f"vypuštěno {cz(total)}", 12.5, WHITE, True)
    text(d, s(total) + 2, 62, f"do 1,5 °C {cz(low)}", 11.5, COLOR["1.5"], True)
    text(d, s(total) + 2, 47, f"do 2 °C {cz(high)}", 11.5, COLOR["2.0"], True)
    whisker(d, 16, 36, 24, INK, 1.8, 4)
    text(d, 42, 20, "nejistota dosavadního součtu ±200 miliard tun", 11, MUTED)
    text(d, 14, 5, "rozpočty platí s poloviční pravděpodobností", 11, MUTED)
    save(d, "vypusteno.svg", "Roční emise CO2 od roku 1850 a jejich součet vedle zbývajícího rozpočtu",
         "Za roky 1850 až 2025 bylo vypuštěno asi 2 790 miliard tun CO2, do hranice 1,5 °C zbývá 130 a do hranice 2 °C 1 050 miliard tun.")


def box(d, y, h, head, rows, color):
    d.add(Rect(14, y, 412, h, fillColor=WHITE, strokeColor=color, strokeWidth=1.6, rx=6, ry=6))
    text(d, 24, y + h - 18, head, 12.5, color, True)
    for index, row in enumerate(rows):
        text(d, 24, y + h - 35 - 15 * index, row, 11.5, INK)


def arrow(d, y1, y2):
    line(d, 220, y1, 220, y2 + 6, MUTED, 1.8)
    d.add(Polygon([215, y2 + 7, 225, y2 + 7, 220, y2], fillColor=MUTED, strokeColor=None))


def calculation():
    c = DATA["calculation"]
    d = canvas(590, "Jak vznikne rozpočet pro 1,5 °C")
    teal, rust = HexColor("#096e73"), HexColor("#8f2d1a")
    box(d, 486, 68, "1. Kolik oteplení zbývá do hranice",
        [f"1,5 − {cz(c['humanWarming'], 2)} = 0,26 °C", "1,24 °C už způsobil člověk, průměr let 2016–2025"], rust)
    arrow(d, 486, 466)
    box(d, 398, 68, "2. Kolik z toho zaberou jiné látky než CO₂",
        ["0,26 − 0,10 = 0,16 °C zbývá na samotný CO₂", "metan, oxid dusný a úbytek chladivých aerosolů"], teal)
    arrow(d, 398, 378)
    box(d, 310, 68, "3. Převod oteplení na množství CO₂",
        ["0,16 °C : 0,45 °C na 1 000 miliard tun", f"= přibližně {c['sincePeriodMiddle']} miliard tun CO₂"], teal)
    arrow(d, 310, 290)
    box(d, 206, 84, "4. Odečtení už vypuštěného CO₂",
        [f"360 − {c['emittedSinceMiddle']} miliard tun: emise od středu období 2016–2025", "do konce roku 2025",
         f"− {c['earthSystemFeedbacks']} miliard tun na tání permafrostu a další odezvy"], rust)
    arrow(d, 206, 172)
    box(d, 104, 68, "5. Výsledek od začátku roku 2026",
        [f"přibližně {c['result']} miliard tun CO₂", "s poloviční pravděpodobností, zaokrouhleno na desítky"], teal)
    d.add(Rect(14, 72, 14, 10, fillColor=WHITE, strokeColor=rust, strokeWidth=1.6))
    text(d, 34, 73, "krok založený na měření a evidenci emisí", 11, MUTED)
    d.add(Rect(14, 52, 14, 10, fillColor=WHITE, strokeColor=teal, strokeWidth=1.6))
    text(d, 34, 53, "krok založený na výpočtu modelů a scénářích", 11, MUTED)
    text(d, 14, 28, "Při sklonu 0,63 místo 0,45 °C vyjde v kroku 3 jen asi 250", 11, MUTED)
    text(d, 14, 13, "miliard tun, při sklonu 0,27 °C asi 590 miliard tun.", 11, MUTED)
    save(d, "vypocet.svg", "Pět kroků výpočtu zbývajícího rozpočtu pro hranici 1,5 °C",
         "Schéma podle oddílu 9 práce Forster a kol. 2026: zbývající oteplení, odečtení jiných látek, převod na CO2, odečtení emisí a výsledek 130 miliard tun.")


def pathways():
    rows = [r for r in records() if r["year"] >= 1990]
    d = canvas(400, "Rovnoměrný pokles emisí na nulu")
    x = lambda year: 40 + 4.0 * (year - 1990)
    y = lambda value: 104 + 5.2 * value
    text(d, 14, 358, "Emise CO₂ (miliardy tun za rok)", 11, MUTED)
    for tick in range(0, 41, 10):
        line(d, 40, y(tick), 426, y(tick), MUTED if tick == 0 else GRID)
        text(d, 32, y(tick) - 4, str(tick), 11, MUTED, anchor="end")
    for year in range(1990, 2081, 15):
        text(d, x(year), 86, str(year), 11, MUTED, anchor="middle")
    # Emise v polovině roku, trojúhelník začíná na začátku roku 2026.
    points = [c for r in rows for c in (x(r["year"] + 0.5), y(r["fossil_GtCO2"] + r["land_use_GtCO2"]))]
    for key in ("2.0", "1.5"):
        budget = DATA["main"]["limits"][key]
        middle, strict = 2026 + 2 * budget[3] / NOW, 2026 + 2 * budget[5] / NOW
        d.add(Polygon([x(2026), y(0), x(2026), y(NOW), x(middle), y(0)], fillColor=tint(key, 0.16), strokeColor=None))
        line(d, x(2026), y(NOW), x(middle), y(0), COLOR[key], 2.4)
        line(d, x(2026), y(NOW), x(strict), y(0), COLOR[key], 1.6, [4, 3])
    d.add(PolyLine(points, strokeColor=INK, strokeWidth=2.6))
    text(d, x(1998), y(25), "skutečné emise", 11.5, INK, True)
    text(d, x(2033), y(41), "plocha pod čarou = rozpočet", 11, MUTED)
    text(d, x(2060), y(18), "2 °C", 13, COLOR["2.0"], True)
    text(d, x(2060), y(18) - 15, "nula v roce 2074", 11, COLOR["2.0"])
    text(d, x(2023.5), y(17), "1,5 °C", 13, COLOR["1.5"], True, "end")
    text(d, x(2023.5), y(17) - 15, "nula na začátku 2032", 11, COLOR["1.5"], anchor="end")
    line(d, 14, 60, 38, 60, MUTED, 2.4)
    text(d, 44, 56, "pokles, který dodrží rozpočet s pravděpodobností 50 %", 11, MUTED)
    line(d, 14, 42, 38, 42, MUTED, 1.6, [4, 3])
    text(d, 44, 38, "totéž s pravděpodobností 83 % (nula 2027 a 2058)", 11, MUTED)
    text(d, 14, 14, "Čáry jsou vlastní výpočet, nikoli předpokládaný vývoj.", 11, MUTED)
    save(d, "drahy.svg", "Rovnoměrný pokles emisí CO2, který dodrží rozpočet pro 1,5 °C a 2 °C",
         "S poloviční pravděpodobností by emise musely klesnout na nulu na začátku roku 2032 pro 1,5 °C a v roce 2074 pro 2 °C, vlastní výpočet z rozpočtů Forster a kol. 2026.")


def other_gases():
    n = DATA["nonCO2"]
    d = canvas(450, "Podmínka: klesnou i metan a oxid dusný")
    x = lambda value: 112 + 3.9 * value
    text(d, 14, 408, "Předpokládaný pokles emisí 2020–2050 (%)", 11, MUTED)
    axis(d, x, 232, 396, range(0, 61, 20))
    for block, (name, field) in enumerate((("Metan", "methane"), ("Oxid dusný", "nitrousOxide"))):
        top = 382 - 78 * block
        text(d, 14, top - 26, name, 12.5, INK, True)
        for index, key in enumerate(n["limits"]):
            y = top - 22 * index
            best, low, high = n[field][index]
            whisker(d, x(low), x(high), y, COLOR[key], 1.8, 4)
            diamond(d, x(best), y, COLOR[key], 5)
            text(d, x(high) + 6, y - 4, f"{limit_name(key)}: {cz(best)} %", 11, COLOR[key], True)
    text(d, 14, 192, "O kolik by se rozpočet zmenšil, kdyby emise metanu", 11, MUTED)
    text(d, 14, 178, "zůstaly na úrovni roku 2020 (miliardy tun CO₂)", 11, MUTED)
    s = lambda value: 70 + 0.66 * value
    for index, key in enumerate(n["limits"]):
        y = 146 - 30 * index
        loss = n["lossIfMethaneStays"][index]
        text(d, 14, y + 4, limit_name(key), 12.5, COLOR[key], True)
        bar(d, s(0), s(loss), y, 18, COLOR[key])
        text(d, s(loss) + 6, y + 4, cz(loss), 12, COLOR[key], True)
    line(d, s(130), 80, s(130), 168, INK, 1.6, [4, 3])
    line(d, 14, 54, 38, 54, INK, 1.6, [4, 3])
    text(d, 44, 50, "celý zbývající rozpočet pro 1,5 °C: 130", 11, MUTED)
    diamond(d, 26, 34, MUTED, 5)
    whisker(d, 14, 38, 34, MUTED, 1.4, 4)
    text(d, 44, 30, "medián a rozpětí scénářů pro danou hranici", 11, MUTED)
    text(d, 14, 10, "Čísla podle Rogelj a Lamboll 2024", 11, MUTED)
    save(d, "ostatni-plyny.svg", "Předpokládaný pokles metanu a oxidu dusného a jeho význam pro rozpočet",
         "Rozpočet pro 1,5 °C předpokládá do roku 2050 pokles emisí metanu o 51 %. Bez něj by se zmenšil o 431 miliard tun CO2.")


def removal():
    r = DATA["removal"]
    d = canvas(270, "Kolik CO₂ by bylo nutné odstranit")
    x = lambda value: 40 + 0.93 * value
    text(d, 14, 228, "Miliardy tun CO₂", 11, MUTED)
    axis(d, x, 74, 216, range(0, 401, 100))
    low, best, high = r["perTenthDegree"]["range"]
    text(d, 46, 196, "snížení teploty o 0,1 °C", 12, INK, True)
    whisker(d, x(low), x(high), 180, SAND)
    diamond(d, x(best), 180, SAND)
    text(d, x(best), 162, cz(best), 11.5, SAND, True, "middle")
    text(d, 46, 142, "návrat na 1,5 °C do roku 2100", 12, INK, True)
    low, high = r["return2100"]["range"]
    bar(d, x(low), x(high), 122, 12, HexColor("#8a9ea1"))
    text(d, x(low) + 6, 107, "prostřední polovina výpočtů 0 až 400", 11, MUTED)
    line(d, x(NOW), 74, x(NOW), 104, INK, 1.8, [4, 3])
    text(d, x(NOW) + 6, 84, "dnešní emise za jeden rok: 43", 11, INK)
    text(d, 14, 36, "úsečka: rozpětí při sklonu 0,63 až 0,27 °C na 1 000 miliard tun", 11, MUTED)
    text(d, 14, 14, "Vlastní výpočet a Schleussner a kol. 2024", 11, MUTED)
    save(d, "odstraneni.svg", "Množství CO2, které by bylo nutné odstranit po překročení hranice",
         "Snížení teploty o 0,1 °C vyžaduje odstranit přibližně 220 miliard tun CO2, rozpětí 160 až 370.")


def comparison_with_measurement():
    rows = records()
    d = canvas(560, "Vypuštěný CO₂ a oteplení")
    x = lambda value: 44 + 0.13 * value
    y = lambda value: 262 + 134 * (value + 0.2)
    text(d, 14, 518, "Globální oteplení oproti letům 1850–1900 (°C)", 11, MUTED)
    for tick in (0, 0.5, 1, 1.5):
        line(d, 44, y(tick), 430, y(tick))
        text(d, 38, y(tick) - 4, cz(tick, 1), 11, MUTED, anchor="end")
    for tick in range(0, 2501, 500):
        text(d, x(tick), 244, cz(tick), 11, MUTED, anchor="middle")
        line(d, x(tick), 258, x(tick), 262, MUTED)
    text(d, 430, 228, "CO₂ vypuštěný od roku 1850 (miliardy tun)", 11, MUTED, anchor="end")
    for r in rows:
        dot(d, x(r["cumulative_since_1850_GtCO2"]), y(r["observed_warming_degC"]), HexColor("#7f9396"), 2.2)
    human = [r for r in rows if r["human_induced_warming_degC"] is not None]
    d.add(PolyLine([c for r in human for c in (x(r["cumulative_since_1850_GtCO2"]), y(r["human_induced_warming_degC"]))],
                   strokeColor=INK, strokeWidth=2.6))
    for r in human:
        if r["year"] in (1950, 1990, 2010, 2025):
            px, py = x(r["cumulative_since_1850_GtCO2"]), y(r["human_induced_warming_degC"])
            ring(d, px, py, INK, 3.4)
            text(d, px + 6, py - 16, str(int(r["year"])), 11, INK, True)
    dot(d, 54, 478, HexColor("#7f9396"), 2.4)
    text(d, 64, 474, "měření v jednotlivých letech", 11, MUTED)
    line(d, 46, 461, 60, 461, INK, 2.6)
    text(d, 64, 457, "podíl způsobený člověkem", 11, MUTED)
    text(d, 14, 196, "Kolik CO₂ připadá na 1 °C oteplení (miliardy tun)", 12.5, INK, True)
    s = lambda value: 218 + 0.118 * (value - 1000)
    axis(d, s, 56, 180, range(1000, 2501, 500))
    styles = {"measured": INK, "models": HexColor("#a56a12"), "constrained": HexColor("#096e73")}
    for index, row in enumerate(DATA["constraint"]["rows"]):
        py = 158 - 38 * index
        best, spread = [value * CARBON for value in row["PgCperDegree"]]
        color = styles[row["kind"]]
        text(d, 14, py - 4, row["name"], 11, color, True)
        whisker(d, s(best - spread), s(best + spread), py, color)
        (dot if row["kind"] == "measured" else diamond)(d, s(best), py, color)
        text(d, s(best), py + 9, cz(round(best, -1)), 11, color, True, "middle")
    text(d, 14, 20, "kolečko: měření, kosočtverec: výpočet, úsečka: rozpětí 66 %", 11, MUTED)
    text(d, 14, 5, "Dolní část podle Cox a kol. 2024", 11, MUTED)
    save(d, "srovnani-s-merenim.svg", "Naměřené oteplení podle vypuštěného CO2 a srovnání s modely",
         "Oteplení roste téměř úměrně vypuštěnému CO2. Měření dává 2 030 miliard tun na 1 °C, devět modelů při oteplení o 2 °C 1 670 a po zúžení měřením 1 920 miliard tun.")


def older_estimates():
    o = DATA["older"]["rows"]
    annual = DATA["emissionsFrom"]["annual"]
    d = canvas(430, "Starší odhady po odečtení skutečných emisí")
    x = lambda year: 58 + 40.5 * (year - 2017.6)
    y = lambda value: 140 + 0.216 * (value + 200)
    text(d, 14, 388, "Zbývá do 1,5 °C, pravděpodobnost 50 % (miliardy tun CO₂)", 11, MUTED)
    for tick in range(-200, 801, 200):
        line(d, 48, y(tick), 430, y(tick), MUTED if tick == 0 else GRID)
        text(d, 42, y(tick) - 4, cz(tick), 11, MUTED, anchor="end")
    for year in range(2018, 2027, 2):
        text(d, x(year), 118, str(year), 11, MUTED, anchor="middle")
    colors = {"IPCC 2018": SAND, "IPCC 2021": HexColor("#096e73"), "Lamboll 2023": HexColor("#7b4b94"), "Forster 2026": COLOR["1.5"]}
    for row in o:
        color = colors[row["name"]]
        px = x(row["from"])
        line(d, px, y(row["low"]), px, y(row["high"]), color, 2.2)
        for end in (row["low"], row["high"]):
            line(d, px - 5, y(end), px + 5, y(end), color, 1.6)
        left, points = row["value"], []
        for year in range(row["from"], 2027):
            points += [x(year), y(left)]
            left -= annual.get(str(year), 0)
        if len(points) > 2:
            d.add(PolyLine(points, strokeColor=color, strokeWidth=2, strokeDashArray=[5, 3]))
        diamond(d, px, y(row["value"]), color, 6.5)
        lx, ly, anchor = {"IPCC 2018": (px + 8, y(row["value"]) + 24, "start"), "IPCC 2021": (px + 8, y(row["value"]) + 24, "start"),
                          "Lamboll 2023": (px - 9, y(row["value"]) - 10, "end"), "Forster 2026": (px + 6, y(row["high"]) + 22, "end")}[row["name"]]
        text(d, lx, ly, row["name"], 11.5, color, True, anchor)
        text(d, lx, ly - 13, cz(row["value"]), 11.5, color, True, anchor)
    diamond(d, 24, 90, MUTED, 6)
    text(d, 40, 86, "zveřejněný odhad od začátku daného roku", 11, MUTED)
    line(d, 14, 72, 34, 72, MUTED, 2, [5, 3])
    text(d, 40, 68, "týž odhad po odečtení skutečných emisí", 11, MUTED)
    line(d, 24, 48, 24, 62, MUTED, 2)
    line(d, 19, 48, 29, 48, MUTED, 1.6)
    line(d, 19, 62, 29, 62, MUTED, 1.6)
    text(d, 40, 50, "rozpětí pravděpodobnosti 83 až 17 %, u IPCC 2018 67 až 33 %", 11, MUTED)
    text(d, 14, 24, "Na začátku roku 2026 zbývá z odhadů 244, 247 a 121 miliard tun,", 11, MUTED)
    text(d, 14, 9, "nejnovější odhad je 130 miliard tun.", 11, MUTED)
    save(d, "starsi-odhady.svg", "Starší odhady rozpočtu pro 1,5 °C po odečtení emisí a dnešní odhad",
         "Odhad IPCC z roku 2018 se po odečtení emisí zmenší z 580 na 244, odhad IPCC z roku 2021 z 500 na 247 a odhad Lambolla z 250 na 121 miliard tun CO2. Forster a kol. 2026 uvádějí 130.")


def study_comparison():
    d = canvas(500, "Pět prací přepočtených na začátek roku 2026")
    panels = [("1.5", 436, lambda v: 190 + 0.158 * (v + 330), range(-300, 901, 300)),
              ("2.0", 236, lambda v: 190 + 0.099 * v, range(0, 2001, 500))]
    for key, top, x, ticks in panels:
        rows = DATA["studies"][key]
        bottom = top - 14 - 27 * len(rows)
        text(d, 14, top + 8, f"Hranice {limit_name(key)}, miliardy tun CO₂", 12.5, COLOR[key], True)
        axis(d, x, bottom, top, ticks)
        for index, row in enumerate(rows):
            y = top - 16 - 27 * index
            text(d, 14, y - 4, row["name"], 11, INK)
            if row["low"] is not None:
                whisker(d, x(row["low"]), x(row["high"]), y, COLOR[key], 2, 4)
                diamond(d, x(row["value"]), y, COLOR[key])
            else:
                ring(d, x(row["value"]), y, COLOR[key], 4)
            text(d, x(row["value"]), y + 7, cz(row["value"]), 11, COLOR[key], True, "middle")
    diamond(d, 22, 60, MUTED)
    text(d, 34, 56, "medián, úsečka 83 až 17 % (Matthews 67 až 33 %, Cox 66 %)", 11, MUTED)
    ring(d, 22, 42, MUTED)
    text(d, 34, 38, "předběžná práce před recenzí, rozpětí neuvádí", 11, MUTED)
    text(d, 14, 14, "Odečteny jsou skutečné emise od data každého odhadu.", 11, MUTED)
    save(d, "srovnani-studii.svg", "Zbývající rozpočet podle pěti prací přepočtený na začátek roku 2026",
         "Pro 1,5 °C leží střední odhady mezi 120 a 430 miliardami tun CO2, pro 2 °C mezi 1 050 a 1 290 miliardami tun.")


def czechia():
    c = DATA["czechia"]
    d = canvas(330, "Český podíl na rozpočtu od roku 2023")
    x = lambda value: 26 + 0.109 * (value + 2500)
    text(d, 14, 288, "Miliony tun CO₂, které Česku zbývaly", 11, MUTED)
    axis(d, x, 100, 276, range(-2000, 1001, 1000))
    for index, (key, row) in enumerate(c["limits"].items()):
        top = 262 - 82 * index
        text(d, 26, top - 4, f"{limit_name(key)} ({row['probability']} %)", 12.5, COLOR[key], True)
        bar(d, x(0), x(row["equalPerCapita"]), top - 30, 14, COLOR[key])
        text(d, x(0) - 6, top - 27, cz(row["equalPerCapita"]), 11.5, COLOR[key], True, "end")
        values = row["responsibilitySince1990"]
        whisker(d, x(min(values)), x(max(values)), top - 46, COLOR[key], 1.8, 4)
        for value in values:
            dot(d, x(value), top - 46, COLOR[key], 3.6)
    spent = c["emitted2023to2025"]
    line(d, x(spent), 100, x(spent), 274, INK, 1.8, [4, 3])
    line(d, 14, 70, 34, 70, INK, 1.8, [4, 3])
    text(d, 40, 66, "skutečné fosilní emise Česka 2023–2025: 238", 11, MUTED)
    bar(d, 14, 34, 46, 11, MUTED)
    text(d, 40, 47, "stejný díl na každého obyvatele Země", 11, MUTED)
    whisker(d, 14, 34, 32, MUTED, 1.6, 4)
    dot(d, 24, 32, MUTED, 3.6)
    text(d, 40, 28, "pět postupů, které započítávají i emise od roku 1990", 11, MUTED)
    text(d, 14, 8, "Podíly podle Weber a kol. 2026, záporné číslo znamená překročení", 11, MUTED)
    save(d, "cesko.svg", "Podíl Česka na zbývajícím rozpočtu podle šesti způsobů dělení",
         "Stejný díl na obyvatele dával Česku od roku 2023 191 milionů tun CO2 pro 1,5 °C a 993 pro 2 °C. Postupy započítávající emise od roku 1990 dávají záporné hodnoty.")


if __name__ == "__main__":
    for draw in (main_result, emissions, calculation, pathways, other_gases, removal,
                 comparison_with_measurement, older_estimates, study_comparison, czechia):
        draw()
