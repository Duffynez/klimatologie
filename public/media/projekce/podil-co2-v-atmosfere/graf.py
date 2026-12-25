"""Vykreslí grafy článku o podílu vypuštěného CO₂, který zůstane v ovzduší.

Převzatá čísla čte ze souboru data.json, vlastní výpočty ze souboru podil.json.
Vyžaduje ReportLab. Spuštění: python3 graf.py
"""

import json
from pathlib import Path

from reportlab.graphics import renderSVG
from reportlab.graphics.shapes import Circle, Drawing, Line, Polygon, PolyLine, Rect, String
from reportlab.lib.colors import HexColor

ROOT = Path(__file__).resolve().parent
DATA = json.loads((ROOT / "data.json").read_text(encoding="utf-8"))
CALC = json.loads((ROOT / "podil.json").read_text(encoding="utf-8"))
WHITE = HexColor("#ffffff")
INK, MUTED, GRID = [HexColor(v) for v in ("#16383b", "#455c62", "#dce5e2")]
TEAL, RUST, SLATE, OCHRE, PALE, SAND = [HexColor(v) for v in ("#096e73", "#a13d25", "#3e5b7a", "#8a6a12", "#9cc4c4", "#f2efe6")]
# Scénáře mají stejné barvy jako v projekci globálního oteplení.
COLOR = {key: HexColor(value) for key, value in {
    "SSP1-1.9": "#2f6fa8", "SSP1-2.6": "#096e73", "SSP2-4.5": "#a56a12", "SSP3-7.0": "#c2571a",
    "SSP5-8.5": "#8f2d1a"}.items()}
NAMES = DATA["scenarioNames"]
KEYS = {"ssp126": "SSP1-2.6", "ssp245": "SSP2-4.5", "ssp370": "SSP3-7.0", "ssp585": "SSP5-8.5"}
WIDTH = 440


def cz(value, digits=0):
    return f"{value:.{digits}f}".replace(".", ",").replace("-", "−")


def text(d, x, y, value, size=13, color=INK, bold=False, anchor="start"):
    d.add(String(x, y, value, fontName="Helvetica-Bold" if bold else "Helvetica",
                 fontSize=size, fillColor=color, textAnchor=anchor))


def line(d, x1, y1, x2, y2, color=GRID, width=1, dash=None):
    d.add(Line(x1, y1, x2, y2, strokeColor=color, strokeWidth=width, strokeDashArray=dash))


def diamond(d, x, y, color, r=5):
    d.add(Polygon([x, y + r, x + r, y, x, y - r, x - r, y], fillColor=color, strokeColor=WHITE, strokeWidth=1))


def dot(d, x, y, color, r=4.5, filled=True):
    d.add(Circle(x, y, r, fillColor=color if filled else WHITE, strokeColor=color, strokeWidth=1.8))


def canvas(height, title):
    d = Drawing(WIDTH, height)
    d.add(Rect(0, 0, WIDTH, height, fillColor=WHITE, strokeColor=None))
    text(d, 14, height - 24, title, 16, bold=True)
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
    for node in svg.doc.getElementsByTagName("path"):
        path = node.getAttribute("d")
        if path.count("L") == 1 and path.endswith(" Z"):
            node.setAttribute("d", path[:-2])  # úsečka bez zpětného tahu, aby byla čárkovaná čára vidět
    svg.save(str(ROOT / name))


def xaxis(d, scale, ticks, bottom, top, label, fmt=lambda v: cz(v)):
    for tick in ticks:
        line(d, scale(tick), bottom, scale(tick), top, GRID)
        text(d, scale(tick), bottom - 15, fmt(tick), 12, MUTED, anchor="middle")
    text(d, (scale(ticks[0]) + scale(ticks[-1])) / 2, bottom - 31, label, 12, MUTED, anchor="middle")


def yaxis(d, scale, ticks, left, right, label, fmt=lambda v: cz(v)):
    for tick in ticks:
        line(d, left, scale(tick), right, scale(tick), GRID)
        text(d, left - 6, scale(tick) - 4, fmt(tick), 12, MUTED, anchor="end")
    text(d, right, scale(ticks[-1]) + 6, label, 12, MUTED, anchor="end")



def scenario_name(d, y, key):
    text(d, 14, y + 1, NAMES[key], 13, COLOR[key], True)
    text(d, 14, y - 13, key, 11, MUTED)


def span(d, scale, y, low, high, color, dash=None, width=2.8):
    line(d, scale(low), y, scale(high), y, color, width, dash)
    for tip in (low, high):
        line(d, scale(tip), y - 5, scale(tip), y + 5, color, 2)


def vspan(d, x, scale, low, high, color, dash=None, width=2.6):
    line(d, x, scale(low), x, scale(high), color, width, dash)
    for tip in (low, high):
        line(d, x - 5, scale(tip), x + 5, scale(tip), color, 2)


def summary(key, window="1850-2100", item="ovzdusi"):
    for name, label in KEYS.items():
        if label == key:
            return CALC["scenare"][name]["souhrn"][window][item]
    return None


def main_result():
    rows = DATA["allocation2100"]["rows"]
    d = canvas(370, "Podíl CO₂, který zůstane v ovzduší (%)")
    x = lambda p: 170 + 3.15 * p
    xaxis(d, x, [0, 20, 40, 60, 80], 54, 326, "% všech emisí CO₂ z let 1850–2100")
    y = 300
    for row in rows:
        key, color = row["scenario"], COLOR[row["scenario"]]
        scenario_name(d, y, key)
        own = summary(key)
        if own:
            span(d, x, y, own["min"], own["max"], color)
        diamond(d, x(row["atmosphere"]), y, color, 6)
        text(d, x(own["max"] if own else row["atmosphere"]) + 9, y - 4, f"{cz(row['atmosphere'])} %", 13, color, True)
        y -= 54
    save(d, "hlavni-vysledek.svg", "Podíl emisí CO₂ z let 1850–2100, který v roce 2100 zůstane v ovzduší",
         "Při velmi nízkých emisích 30 %, při nízkých 35 %, při středních 47 %, při vysokých 56 % a při velmi vysokých "
         "63 %. Rozpětí sedmi modelů je 34 až 41 %, 46 až 53 %, 53 až 63 % (šest modelů) a 58 až 68 %.")


def method():
    model = CALC["scenare"]["ssp245"]["modely"]["MPI-ESM1-2-LR"]["1850-2100"]
    d = canvas(420, "Jak vznikne jedno číslo")
    steps = [("1  Zadání", "Scénář předepíše koncentraci CO₂ v každém roce.", SLATE),
             ("2  Model", "Souš a oceán v modelu na tuto koncentraci reagují.", TEAL),
             ("3  Součet", "Sečte se uhlík v ovzduší, na souši a v oceánu.", TEAL),
             ("4  Podíl", "Přírůstek v ovzduší se vydělí celým součtem.", RUST)]
    y = 354
    for index, (name, note, color) in enumerate(steps):
        d.add(Rect(14, y, 412, 34, fillColor=SAND, strokeColor=color, strokeWidth=1.4, rx=5, ry=5))
        text(d, 26, y + 12, name, 13, color, True)
        text(d, 112, y + 12, note, 12)
        if index < 3:
            line(d, 220, y, 220, y - 10, MUTED, 1.4)
            d.add(Polygon([216, y - 6, 224, y - 6, 220, y - 11], fillColor=MUTED, strokeColor=None))
        y -= 46
    text(d, 14, 184, "Příklad: model MPI-ESM1-2-LR, střední emise", 13, INK, True)
    text(d, 14, 167, "miliardy tun uhlíku za roky 1850–2100", 12, MUTED)
    total = sum(model[k] for k in ("ovzdusiGtC", "oceanGtC", "sousGtC"))
    left, scale = 14, 412 / total
    for key, name, color in (("ovzdusiGtC", "ovzduší", RUST), ("oceanGtC", "oceán", SLATE), ("sousGtC", "souš", TEAL)):
        width = model[key] * scale
        d.add(Rect(left, 108, width, 44, fillColor=color, strokeColor=WHITE, strokeWidth=2))
        text(d, left + width / 2, 131, name, 13, WHITE, True, "middle")
        text(d, left + width / 2, 115, cz(model[key]), 13, WHITE, False, "middle")
        left += width
    text(d, 220, 78, f"{cz(model['ovzdusiGtC'])} : ({cz(model['ovzdusiGtC'])} + {cz(model['oceanGtC'])} + "
         f"{cz(model['sousGtC'])}) = {cz(model['ovzdusi'])} %", 15, RUST, True, "middle")
    low, high = summary("SSP2-4.5")["min"], summary("SSP2-4.5")["max"]
    text(d, 220, 50, f"Všech sedm modelů dává při stejném zadání {cz(low, 1)} až {cz(high, 1)} %.", 12, MUTED, anchor="middle")
    save(d, "vypocet.svg", "Cesta od předepsané koncentrace k podílu CO₂ v ovzduší",
         "Čtyři kroky výpočtu a příklad: v modelu MPI-ESM1-2-LR přibude při středních emisích v ovzduší 676 miliard "
         "tun uhlíku, v oceánu 394 a na souši 321, podíl v ovzduší je 48,6 %.")


def sinks():
    rows = DATA["allocation2100"]["rows"]
    d = canvas(420, "Kolik z emisí přijme oceán a souš (%)")
    x = lambda p: 170 + 5.4 * p
    xaxis(d, x, [0, 10, 20, 30, 40], 54, 352, "% všech emisí CO₂ z let 1850–2100")
    dot(d, 176, 372, SLATE)
    text(d, 186, 368, "oceán", 12, SLATE, True)
    diamond(d, 246, 372, TEAL, 6)
    text(d, 256, 368, "souš", 12, TEAL, True)
    y = 322
    for row in rows:
        key = row["scenario"]
        scenario_name(d, y, key)
        for item, own_key, color, shift in (("ocean", "ocean", SLATE, 9), ("land", "sous", TEAL, -9)):
            own = summary(key, item=own_key)
            if own:
                span(d, x, y + shift, own["min"], own["max"], color, width=2.2)
            if item == "ocean":
                dot(d, x(row[item]), y + shift, color)
            else:
                diamond(d, x(row[item]), y + shift, color, 6)
        y -= 58
    save(d, "souse-a-ocean.svg", "Podíl emisí CO₂ z let 1850–2100, který přijme oceán a souš",
         "Oceán: 35, 32, 28, 22 a 20 % od velmi nízkých po velmi vysoké emise. Souš: 35, 33, 25, 22 a 17 %. "
         "Rozpětí mezi modely je na souši zhruba dvakrát širší než v oceánu.")


def course():
    d = canvas(400, "Podíl v ovzduší z emisí od roku 1850 (%)")
    x = lambda year: 48 + 2.05 * (year - 1960)
    y = lambda p: 56 + 5.5 * (p - 20)
    yaxis(d, y, [20, 30, 40, 50, 60, 70], 48, 335, "")
    for year in (1960, 1980, 2000, 2020, 2040, 2060, 2080, 2100):
        text(d, x(year), 38, str(year), 12, MUTED, anchor="middle")
    line(d, x(2014.5), 56, x(2014.5), y(70), MUTED, 1, [2, 3])
    text(d, x(2014.5) + 5, y(70) - 12, "scénáře", 11, MUTED)
    past = [p for p in CALC["scenare"]["ssp245"]["prubeh"] if p["rok"] <= 2015]
    band = [v for p in past for v in (x(p["rok"]), y(p["max"]))] + [v for p in reversed(past) for v in (x(p["rok"]), y(p["min"]))]
    d.add(Polygon(band, fillColor=HexColor("#e6ebea"), strokeColor=None))
    d.add(PolyLine([v for p in past for v in (x(p["rok"]), y(p["mean"]))], strokeColor=MUTED, strokeWidth=2, strokeDashArray=[5, 3]))
    for index, (name, key) in enumerate(KEYS.items()):
        points = [p for p in CALC["scenare"][name]["prubeh"] if p["rok"] >= (2015 if name != "ssp370" else 2020)]
        d.add(PolyLine([v for p in points for v in (x(p["rok"]), y(p["mean"]))], strokeColor=COLOR[key], strokeWidth=2.4, strokeDashArray=[6, 3]))
        end = points[-1]
        px = x(2100) + 9 + 9 * index
        vspan(d, px, y, end["min"], end["max"], COLOR[key], width=2.2)
        diamond(d, px, y(end["mean"]), COLOR[key], 4.5)
        text(d, 386, y(end["mean"]) - 4 + {"ssp370": -3, "ssp585": 3}.get(name, 0), f"{cz(end['mean'])} %", 12, COLOR[key], True)
    seen = CALC["mereni"]["kumulativne"]
    d.add(PolyLine([v for p in seen for v in (x(p["rok"]), y(p["podil"]))], strokeColor=INK, strokeWidth=2.8))
    text(d, x(1966), y(28.5), "měření", 12, INK, True)
    text(d, x(1966), y(45.5), "modely", 12, MUTED, True)
    text(d, 14, 14, "Pásmo a úsečky vpravo: nejnižší a nejvyšší model", 11, MUTED)
    save(d, "prubeh.svg", "Jak se podíl CO₂ v ovzduší mění v čase",
         "Podíl z emisí nasčítaných od roku 1850. Podle měření 39,6 % v roce 2025, v modelech 46 % v roce 2020. Do roku 2100 "
         "klesá při nízkých emisích na 36 %, při středních zůstává kolem 48 %, při vysokých stoupá na 58 % a při velmi vysokých na 64 %.")


def future():
    d = canvas(330, "Jen z emisí po roce 2014 (%)")
    x = lambda p: 170 + 2.9 * p
    xaxis(d, x, [0, 20, 40, 60, 80], 54, 284, "% emisí CO₂ z let 2015–2100, které zůstane v ovzduší")
    y = 258
    for key in KEYS.values():
        own = summary(key, "2015-2100")
        scenario_name(d, y, key)
        span(d, x, y, own["min"], own["max"], COLOR[key])
        diamond(d, x(own["mean"]), y, COLOR[key], 6)
        text(d, x(own["max"]) + 9, y - 4, f"{cz(own['mean'])} %", 13, COLOR[key], True)
        y -= 54
    save(d, "budouci-emise.svg", "Podíl emisí CO₂ z let 2015–2100, který zůstane v ovzduší",
         "Průměr a rozpětí modelů: 26 % (22 až 33) při nízkých emisích, 50 % (45 až 58) při středních, 61 % (56 až 65) "
         "při vysokých a 69 % (61 až 75) při velmi vysokých.")


def observed():
    d = canvas(370, "Naměřený podíl CO₂ v ovzduší (%)")
    x = lambda year: 46 + 5.7 * (year - 1959)
    y = lambda p: 50 + 3.2 * p
    yaxis(d, y, [0, 20, 40, 60, 80], 46, 428, "")
    for year in (1960, 1970, 1980, 1990, 2000, 2010, 2020):
        text(d, x(year), 32, str(year), 12, MUTED, anchor="middle")
    for point in CALC["mereni"]["roky"]:
        dot(d, x(point["rok"]), y(point["podil"]), PALE, 2.8)
    for row in CALC["mereni"]["desetileti"]:
        first, last = [int(v) for v in row["obdobi"].split("–")]
        color = RUST if first == 2016 else TEAL
        level = y(row["podil"])
        line(d, x(first), level, x(last), level, color, 3.4)
        middle = (x(first) + x(last)) / 2
        vspan(d, middle, y, row["podil"] - row["nejistota"], row["podil"] + row["nejistota"], color, width=1.8)
        d.add(Rect(middle - 9, y(row["podil"] + row["nejistota"]) + 3, 18, 14, fillColor=WHITE, strokeColor=None))
        text(d, middle, y(row["podil"] + row["nejistota"]) + 6, cz(row["podil"]), 12, color, True, "middle")
    text(d, 14, 12, "Body: jednotlivé roky. Vodorovné čáry: průměry za deset let.", 11, MUTED)
    save(d, "mereni.svg", "Podíl ročních emisí CO₂, který zůstal v ovzduší, 1959–2025",
         "Desetileté průměry: 36 % v 60. letech, 44 % v 70. letech, 47 % v 80. letech, 38 % v 90. letech, 42 % v letech "
         "2000–2009, 45 % v letech 2010–2019 a 47 % v letech 2016–2025. Jednotlivé roky silně kolísají.")


def past_models():
    data = DATA["historicalSinks"]
    d = canvas(350, "Modely a měření za roky 1850–2014")
    x = lambda v: 170 + 1.05 * v
    xaxis(d, x, [0, 50, 100, 150, 200], 170, 300, "miliardy tun uhlíku")
    y = 276
    for row, name in zip(data["rows"], ("Souš", "Oceán")):
        text(d, 14, y - 12, name, 13, INK, True)
        span(d, x, y, row["models"] - row["modelsError"], row["models"] + row["modelsError"], RUST, [5, 3])
        diamond(d, x(row["models"]), y, RUST, 6)
        span(d, x, y - 22, row["budget"] - row["budgetError"], row["budget"] + row["budgetError"], TEAL)
        dot(d, x(row["budget"]), y - 22, TEAL)
        text(d, 66, y - 4, f"modely {row['models']}", 12, RUST, True)
        text(d, 66, y - 26, f"bilance {row['budget']}", 12, TEAL, True)
        y -= 56
    co2 = data["co2"]
    z = lambda v: 170 + 5.25 * (v - 380)
    xaxis(d, z, [380, 390, 400, 410, 420], 48, 118, "koncentrace CO₂ v roce 2014 (ppm)")
    text(d, 14, 82, "Ovzduší", 13, INK, True)
    text(d, 14, 66, "zadané emise", 11, MUTED)
    span(d, z, 98, co2["models"] - co2["modelsError"], co2["models"] + co2["modelsError"], RUST, [5, 3])
    diamond(d, z(co2["models"]), 98, RUST, 6)
    text(d, 96, 94, f"modely {co2['models']}", 12, RUST, True)
    dot(d, z(co2["measured"]), 72, TEAL)
    text(d, z(co2["measured"]) + 9, 68, f"měření {cz(co2['measured'], 1)}", 12, TEAL, True)
    save(d, "srovnani-s-merenim.svg", "Pohlcování uhlíku v modelech a podle uhlíkové bilance, 1850–2014",
         "Souš: modely 148 ± 31, bilance 180 ± 40 miliard tun uhlíku. Oceán: modely 137 ± 11, bilance 150 ± 30. "
         "Koncentrace CO₂ v roce 2014 v modelech, které dostaly jen emise: 405 ± 14 ppm, měření 397,6 ppm.")


def older():
    rows = [r for r in CALC["starsiProjekce"] if r["od"] == 2006]
    names = {"rcp26": ("Nízké emise", "RCP2.6", COLOR["SSP1-2.6"]), "rcp45": ("Střední emise", "RCP4.5", COLOR["SSP2-4.5"]),
             "rcp60": ("Scénář RCP6.0", "mezi středními a vysokými", MUTED), "rcp85": ("Velmi vysoké emise", "RCP8.5", COLOR["SSP5-8.5"]),
             "mereni": ("Skutečnost", "měření", INK)}
    d = canvas(350, "Scénáře z roku 2011 a skutečnost do roku 2025")
    x = lambda v: 170 + 0.0 + 1.35 * (v - 160)
    z = lambda v: 318 + 3.3 * (v - 35)
    for scale, ticks in ((x, [160, 200, 240]), (z, [35, 50, 65])):
        for tick in ticks:
            line(d, scale(tick), 48, scale(tick), 282, GRID)
            text(d, scale(tick), 33, cz(tick), 12, MUTED, anchor="middle")
    text(d, x(200), 300, "emise (mld. t uhlíku)", 12, INK, True, "middle")
    text(d, z(50), 300, "podíl v ovzduší (%)", 12, INK, True, "middle")
    text(d, 298, 14, "roky 2006–2025", 12, MUTED, anchor="middle")
    y = 262
    for row in rows:
        name, note, color = names[row["scenar"]]
        text(d, 14, y + 1, name, 13, color, True)
        text(d, 14, y - 13, note, 11, MUTED)
        for scale, value, digits in ((x, row["emiseGtC"], 0), (z, row["podil"], 0)):
            if row["scenar"] == "mereni":
                error = row["nejistota"] if scale is z else row["emiseGtC"] * row["nejistota"] / row["podil"]
                span(d, scale, y, value - error, value + error, color)
                dot(d, scale(value), y, color)
                text(d, scale(value), y + 10, cz(value, digits), 12, color, True, "middle")
            else:
                diamond(d, scale(value), y, color, 6)
                text(d, scale(value) + 9, y - 4, cz(value, digits), 12, color, True)
        y -= 47
    save(d, "starsi-projekce.svg", "Scénáře RCP zveřejněné v roce 2011 a skutečný vývoj v letech 2006–2025",
         "Emise 197, 199, 187 a 227 miliard tun uhlíku ve scénářích RCP2.6, RCP4.5, RCP6.0 a RCP8.5, ve skutečnosti 223 ± 17. "
         "Podíl v ovzduší 47, 47, 46 a 49 %, ve skutečnosti 45 ± 3 %.")


def studies():
    d = canvas(420, "Tři odhady podílu v roce 2100 (%)")
    x = lambda p: 170 + 3.15 * p
    xaxis(d, x, [0, 20, 40, 60, 80], 54, 342, "% všech emisí CO₂ z let 1850–2100")
    diamond(d, 24, 372, INK, 6)
    text(d, 34, 368, "13 modelů (2023)", 12)
    dot(d, 150, 372, INK)
    text(d, 160, 368, "7 modelů, náš výpočet", 12)
    d.add(Rect(299, 367, 9, 9, fillColor=WHITE, strokeColor=INK, strokeWidth=1.8))
    text(d, 314, 368, "MAGICC (2020)", 12)
    y = 318
    for row in DATA["allocation2100"]["rows"]:
        key, color = row["scenario"], COLOR[row["scenario"]]
        scenario_name(d, y, key)
        diamond(d, x(row["atmosphere"]), y + 14, color, 6)
        text(d, x(row["atmosphere"]) + 10, y + 10, cz(row["atmosphere"]), 12, color, True)
        own = summary(key)
        if own:
            span(d, x, y, own["min"], own["max"], color, width=2.2)
            dot(d, x(own["mean"]), y, color)
            text(d, x(own["max"]) + 8, y - 4, cz(own["mean"]), 12, color, True)
        magicc = CALC["zadaniMAGICC"][key]["podil"]
        d.add(Rect(x(magicc) - 4.5, y - 18.5, 9, 9, fillColor=WHITE, strokeColor=color, strokeWidth=1.8))
        text(d, x(magicc) + 10, y - 18, cz(magicc), 12, color, True)
        y -= 57
    save(d, "srovnani-studii.svg", "Podíl CO₂ v ovzduší v roce 2100 podle tří odhadů se stejnou definicí",
         "Třináct modelů: 30, 35, 47, 56 a 63 %. Náš výpočet ze sedmi modelů: 36, 48, 58 a 64 % bez velmi nízkých emisí. "
         "Model MAGICC: 33, 38, 49, 60 a 66 %.")


def after_2100():
    rows = DATA["longTerm"]["rows"]
    d = canvas(430, "Příjem uhlíku po roce 2100 (mld. t)")
    text(d, 14, 384, "kladná hodnota: souš nebo oceán přijímá, záporná: uvolňuje", 12, MUTED)
    dot(d, 20, 362, SLATE)
    text(d, 30, 358, "oceán", 12, SLATE, True)
    diamond(d, 90, 362, TEAL, 6)
    text(d, 100, 358, "souš", 12, TEAL, True)
    x = lambda v: 262 + 0.31 * v
    for tick in (-400, -200, 0, 200, 400):
        line(d, x(tick), 48, x(tick), 346, MUTED if tick == 0 else GRID)
        text(d, x(tick), 33, cz(tick), 12, MUTED, anchor="middle")
    y = 330
    for scenario, name, color in (("SSP5-8.5", "Velmi vysoké emise", COLOR["SSP5-8.5"]),
                                  ("SSP5-3.4-overshoot", "Prudký obrat a záporné emise", COLOR["SSP1-1.9"])):
        text(d, 14, y, name, 13, color, True)
        y -= 26
        for row in rows:
            if row["scenario"] != scenario:
                continue
            text(d, 14, y - 6, row["period"], 12)
            for value, error, tint, shift in ((row["ocean"], row["oceanError"], SLATE, 7), (row["land"], row["landError"], TEAL, -7)):
                span(d, x, y + shift, value - error, value + error, tint, width=2.2)
                if tint is SLATE:
                    dot(d, x(value), y + shift, tint)
                else:
                    diamond(d, x(value), y + shift, tint, 6)
            y -= 38
        y -= 8
    save(d, "po-roce-2100.svg", "Příjem uhlíku souší a oceánem do roku 2300",
         "Velmi vysoké emise: oceán přijme 392, 445 a 266 miliard tun uhlíku za období 2015–2100, 2100–2200 a 2200–2300, "
         "souš 264, −29 a −178. Scénář s prudkým obratem: oceán 226, −2 a 32, souš 146, −60 a −7. Rozpětí je jedna směrodatná odchylka.")


def pulse():
    rows = DATA["pulse"]["rows"]
    d = canvas(290, "Co zbude z jednorázově vypuštěného CO₂ (%)")
    x = lambda p: 130 + 2.9 * p
    xaxis(d, x, [0, 20, 40, 60, 80, 100], 54, 244, "% vypuštěného množství, které je stále v ovzduší")
    y = 218
    for row in rows:
        text(d, 14, y - 4, f"po {row['years']} letech", 13, INK, True)
        span(d, x, y, row["share"] - row["error"], row["share"] + row["error"], RUST)
        diamond(d, x(row["share"]), y, RUST, 6)
        text(d, x(row["share"] + row["error"]) + 8, y - 4, f"{row['share']} ± {row['error']} %", 12, RUST, True)
        y -= 56
    save(d, "jednorazovy-prisun.svg", "Část jednorázového přísunu 100 miliard tun uhlíku, která zbývá v ovzduší",
         "Po 20 letech 60 ± 14 %, po 100 letech 41 ± 13 % a po 1000 letech 25 ± 9 %. Rozpětí jsou dvě směrodatné odchylky.")


def czech():
    rows = DATA["czechForests"]["rows"]
    d = canvas(350, "České lesy: miliony tun CO₂ za rok")
    x = lambda v: 262 + 14.5 * v
    for tick in (-5, 0, 5, 10):
        line(d, x(tick), 48, x(tick), 270, MUTED if tick == 0 else GRID)
        text(d, x(tick), 33, cz(tick), 12, MUTED, anchor="middle")
    text(d, x(-0.6), 290, "lesy pohlcují", 12, TEAL, True, "end")
    text(d, x(0.6), 290, "lesy uvolňují", 12, RUST, True)
    y = 240
    for row in rows:
        color = RUST if row["value"] > 0 else TEAL
        left, right = sorted((x(0), x(row["value"])))
        known = row["kind"] == "inventura"
        d.add(Rect(left, y - 9, right - left, 20, fillColor=color if known else WHITE, strokeColor=color, strokeWidth=1.8,
                   strokeDashArray=None if known else [4, 2]))
        text(d, 14, y - 3, row["label"], 12, INK, known)
        shown = cz(abs(row["value"]), 1)
        text(d, right + 7 if row["value"] > 0 else left - 7, y - 3, shown, 12, color, True, "start" if row["value"] > 0 else "end")
        y -= 42
    text(d, 14, 12, "Plný sloupec: inventura. Čárkované obrysy: výpočet.", 11, MUTED)
    save(d, "ceske-lesy.svg", "Roční uhlíková bilance českých lesů podle inventury a projekce do roku 2070",
         "V letech 2018–2021 lesy uvolňovaly 9,3 milionu tun CO₂ ročně podle inventury a 8,4 podle modelu. Po odeznění kalamity "
         "mají podle scénáře ročně pohlcovat asi 1, 3,5 nebo 4 miliony tun.")


if __name__ == "__main__":
    for figure in (main_result, method, sinks, course, future, observed, past_models, older, studies, after_2100, pulse, czech):
        figure()
