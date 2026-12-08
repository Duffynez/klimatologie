"""Vykreslí grafy článku o úbytku světových ledovců do roku 2100.

Všechna čísla čte ze souboru data.json, kde má každá hodnota uvedený původ.
Vyžaduje ReportLab. Spuštění: python3 graf.py
"""

import json
from pathlib import Path

from reportlab.graphics import renderSVG
from reportlab.graphics.shapes import Circle, Drawing, Line, Polygon, PolyLine, Rect, String
from reportlab.lib.colors import HexColor

ROOT = Path(__file__).resolve().parent
DATA = json.loads((ROOT / "data.json").read_text(encoding="utf-8"))
WHITE = HexColor("#ffffff")
INK, MUTED, GRID = [HexColor(v) for v in ("#16383b", "#455c62", "#dce5e2")]
TEAL, RUST, SLATE, OCHRE, PALE, SAND = [HexColor(v) for v in ("#096e73", "#a13d25", "#3e5b7a", "#8a6a12", "#9cc4c4", "#f2efe6")]
# Stejný scénář nebo úroveň oteplení má ve všech grafech stejnou barvu.
SCENARIO = {"SSP1-2.6": SLATE, "RCP2.6": SLATE, "SSP2-4.5": TEAL, "SSP5-8.5": RUST, "RCP8.5": RUST}
WARMING = {1.2: MUTED, 1.5: SLATE, 2.0: TEAL, 2.7: OCHRE, 3.0: OCHRE, 4.0: RUST, 5.0: RUST}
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


def hbar(d, scale, y, centre, ci, color, dash=None, label=True):
    low, high = centre - ci, centre + ci
    line(d, scale(low), y, scale(high), y, color, 2.8, dash)
    for tip in (low, high):
        line(d, scale(tip), y - 5, scale(tip), y + 5, color, 2)
    diamond(d, scale(centre), y, color)
    if label:
        text(d, scale(high) + 6, y - 4, f"{cz(centre)} ± {cz(ci)}", 12, color, True)


def main_result():
    """Hlavní výsledek: ztráta hmotnosti do roku 2100 podle oteplení a podle scénáře."""
    levels = [r for r in DATA["warmingLevels"]["rows"] if "massLossPercent" in r]
    scenarios = DATA["scenarios"]["rows"]
    d = canvas(380, "Ztráta hmotnosti ledovců 2015–2100 (%)")
    x = lambda p: 160 + 3.3 * p
    xaxis(d, x, [0, 20, 40, 60], 52, 330, "% hmotnosti ledovců z roku 2015")
    text(d, 14, 318, "Podle oteplení do konce století", 13, MUTED, True)
    y = 292
    for row in levels:
        color = WARMING[row["warming"]]
        text(d, 14, y - 4, f"+{cz(row['warming'], 1)} °C", 13, color, True)
        hbar(d, x, y, row["massLossPercent"], row["massLossPercentCI"], color)
        y -= 34
    text(d, 14, y + 4, "Podle scénáře emisí", 13, MUTED, True)
    y -= 22
    for row in scenarios:
        color = SCENARIO[row["scenario"]]
        text(d, 14, y - 4, row["label"], 13, color, True)
        text(d, 14, y - 18, row["scenario"], 11, MUTED)
        hbar(d, x, y, row["global"], row["globalCI"], color)
        y -= 40
    save(d, "hlavni-vysledek.svg", "Ztráta hmotnosti světových ledovců mezi lety 2015 a 2100",
         "Při oteplení o 1,5 °C ztratí ledovce 26 ± 6 % hmotnosti roku 2015, při oteplení o 4 °C 41 ± 11 %. "
         "Při nízkých emisích 28 ± 9 %, při středních 32 ± 12 % a při velmi vysokých 44 ± 20 %. "
         "Medián a 95% interval spolehlivosti podle Rounce a kol. 2023.")


def sea_level():
    """Příspěvek k hladině moře podle úrovně oteplení."""
    rows = DATA["warmingLevels"]["rows"]
    d = canvas(350, "Příspěvek ledovců k hladině 2015–2100 (mm)")
    x = lambda t: 70 + 115 * (t - 1.2)
    y = lambda mm: 60 + 1.15 * mm
    yaxis(d, y, [0, 50, 100, 150, 200], 62, 420, "mm")
    for t in (1.5, 2.0, 2.7, 3.0, 4.0):
        text(d, x(t), 42, f"{cz(t, 1)}", 12, MUTED, anchor="middle")
    text(d, 245, 22, "oteplení v °C, roky 2081–2100 proti 1850–1900", 12, MUTED, anchor="middle")
    pts = []
    for row in rows:
        color = WARMING[row["warming"]]
        cx, mm, ci = x(row["warming"]), row["seaLevelMm"], row["seaLevelMmCI"]
        line(d, cx, y(mm - ci), cx, y(mm + ci), color, 2.8)
        for tip in (mm - ci, mm + ci):
            line(d, cx - 5, y(tip), cx + 5, y(tip), color, 2)
        diamond(d, cx, y(mm), color)
        left = row["warming"] == 2.7
        text(d, cx + (-8 if left else 8), y(mm) - 4, cz(mm), 12, color, True, "end" if left else "start")
        pts += [cx, y(mm)]
    d.add(PolyLine(pts, strokeColor=MUTED, strokeWidth=1, strokeDashArray=[3, 3]))
    save(d, "hladina.svg", "Příspěvek světových ledovců k hladině moře podle oteplení",
         "Do roku 2100 zvednou ledovce hladinu o 90 ± 26 mm při oteplení o 1,5 °C, o 99 ± 31 mm při 2 °C, "
         "o 115 ± 40 mm při 2,7 °C, o 125 ± 39 mm při 3 °C a o 154 ± 44 mm při 4 °C. Rounce a kol. 2023.")


def rates():
    """Tempo úbytku: měření GlaMBIE a výpočty Rounce a kol."""
    meas, proj = DATA["rates"]["measured"]["rows"], DATA["rates"]["projected"]["rows"]
    d = canvas(330, "Tempo příspěvku k hladině (mm za rok)")
    x = lambda v: 200 + 55 * v
    xaxis(d, x, [0, 1, 2, 3], 48, 286, "mm hladiny moře za rok")
    text(d, 14, 272, "Měření GlaMBIE", 13, TEAL, True)
    y = 248
    for row in meas:
        text(d, 14, y - 4, row["label"], 12, INK)
        line(d, x(row["value"] - row["error"]), y, x(row["value"] + row["error"]), y, TEAL, 2.6)
        dot(d, x(row["value"]), y, TEAL)
        text(d, x(row["value"] + row["error"]) + 6, y - 4, cz(row["value"], 2), 12, TEAL, True)
        y -= 28
    text(d, 14, y - 2, "Výpočet Rounce a kol.", 13, RUST, True)
    y -= 26
    labels = ["Vrchol kolem 2035 (+1,5 °C)", "Konec století, nejnižší", "Konec století, nejvyšší"]
    for row, label in zip(proj, labels):
        text(d, 14, y - 4, label, 12, INK)
        line(d, x(row["value"] - row["error"]), y, x(row["value"] + row["error"]), y, RUST, 2.6, [5, 3])
        diamond(d, x(row["value"]), y, RUST)
        text(d, x(row["value"] + row["error"]) + 6, y - 4, cz(row["value"], 2), 12, RUST, True)
        y -= 28
    save(d, "tempo.svg", "Tempo, jakým ledovce zvedají hladinu moře",
         "Měření: 0,64 mm ročně v letech 2000–2011, 0,87 mm v letech 2012–2023 a 1,51 mm v roce 2023. "
         "Výpočet: vrchol 1,29 mm ročně kolem roku 2035 při oteplení o 1,5 °C, na konci století 0,70 až 2,23 mm ročně podle oteplení.")


def long_term():
    """Ztráta po dosažení rovnováhy podle GlacierMIP3."""
    rows = DATA["longTerm"]["rows"]
    d = canvas(350, "Ztráta ledu po dosažení rovnováhy (%)")
    x = lambda p: 120 + 2.7 * p
    xaxis(d, x, [0, 25, 50, 75, 100], 48, 306, "% hmotnosti ledovců z roku 2020")
    y = 286
    for row in rows:
        color = WARMING[row["warming"]]
        label = f"+{cz(row['warming'], 1)} °C" + (" dnes" if row["warming"] == 1.2 else "")
        text(d, 14, y - 4, label, 13, color, True)
        line(d, x(row["low"]), y, x(row["high"]), y, color, 2.6, [5, 3])
        for tip in (row["low"], row["high"]):
            line(d, x(tip), y - 5, x(tip), y + 5, color, 2)
        diamond(d, x(row["loss"]), y, color)
        text(d, x(row["high"]) + 6, y - 4, cz(row["loss"]), 12, color, True)
        y -= 34
    save(d, "po-roce-2100.svg", "Kolik ledu ledovce ztratí, než se při stálé teplotě ustálí",
         "Při dnešním oteplení o 1,2 °C ztratí ledovce 39 % hmotnosti roku 2020 (15 až 55 %), při 1,5 °C 47 %, "
         "při 2 °C 63 %, při 2,7 °C 76 %, při 3 °C 77 %, při 4 °C 86 % a při 5 °C 91 %. Zekollari, Schuster a kol. 2025.")


def central_europe():
    """Střední Evropa proti celému světu podle scénáře."""
    rows = DATA["scenarios"]["rows"]
    d = canvas(340, "Střední Evropa a svět: ztráta 2015–2100 (%)")
    x = lambda p: 170 + 2.3 * p
    xaxis(d, x, [0, 25, 50, 75, 100], 48, 296, "% hmotnosti ledovců z roku 2015")
    y = 276
    for row in rows:
        color = SCENARIO[row["scenario"]]
        text(d, 14, y - 4, row["label"], 13, color, True)
        text(d, 14, y - 18, row["scenario"], 11, MUTED)
        hbar(d, x, y + 6, row["global"], row["globalCI"], color, label=False)
        text(d, x(row["global"] + row["globalCI"]) + 5, y + 2, f"svět {cz(row['global'])}", 11, color, True)
        cy = y - 18
        line(d, x(row["centralEurope"] - row["centralEuropeCI"]), cy, x(min(100, row["centralEurope"] + row["centralEuropeCI"])), cy, color, 2.8)
        dot(d, x(row["centralEurope"]), cy, color)
        text(d, x(row["centralEurope"] - row["centralEuropeCI"]) - 5, cy - 4, f"stř. Evropa {cz(row['centralEurope'])}", 11, color, True, "end")
        y -= 76
    save(d, "stredni-evropa.svg", "Úbytek ledovců ve střední Evropě a na celém světě",
         "Ledovce střední Evropy ztratí do roku 2100 86 ± 8 % hmotnosti při nízkých emisích, 95 ± 4 % při středních a 100 ± 1 % při velmi vysokých. "
         "Ledovce celého světa 28, 32 a 44 %. Rounce a kol. 2023.")


def measured():
    """Naměřený úbytek od roku 2000 proti projekcím k roku 2040."""
    obs = DATA["observations"]
    d = canvas(340, "Úbytek od roku 2000: měření a projekce (mm)")
    x = lambda year: 60 + 8.8 * (year - 2000)
    y = lambda mm: 56 + 2.4 * mm
    yaxis(d, y, [0, 25, 50, 75, 100], 60, 420, "mm hladiny")
    for year in (2000, 2010, 2020, 2030, 2040):
        text(d, x(year), 40, str(year), 12, MUTED, anchor="middle")
    pts = []
    for row in obs["measured"]:
        pts += [x(row["year"]), y(row["value"])]
    d.add(PolyLine(pts, strokeColor=TEAL, strokeWidth=3))
    last = obs["measured"][-1]
    dot(d, x(last["year"]), y(last["value"]), TEAL)
    text(d, x(last["year"]) - 6, y(last["value"]) + 10, f"měření {cz(last['value'], 1)}", 12, TEAL, True, "end")
    ar6, cmip6 = obs["projected2040"]
    for row, dx, color, name in ((ar6, -22, SLATE, "IPCC AR6"), (cmip6, -2, RUST, "CMIP6")):
        cx = x(2040) + dx
        line(d, cx, y(row["low"]), cx, y(row["high"]), color, 3, [5, 3])
        for tip in (row["low"], row["high"]):
            line(d, cx - 5, y(tip), cx + 5, y(tip), color, 2)
        if "median" in row:
            diamond(d, cx, y(row["median"]), color)
        text(d, x(2040) - 30, y(row["high"]) - 4, f"{name} {cz(row['low'])}–{cz(row['high'])}", 11, color, True, "end")
    save(d, "srovnani-s-merenim.svg", "Naměřený úbytek ledovců proti projekcím k roku 2040",
         "Ledovce zvedly hladinu od roku 2000 do konce roku 2023 o 18,1 ± 0,9 mm. Soubor modelů použitý v šesté zprávě IPCC "
         "dával k roku 2040 medián přibližně 40 mm s rozpětím 8 až 97 mm, novější výpočty CMIP6 32 až 67 mm.")


def studies():
    """Srovnání tří prací pro nízké a velmi vysoké emise."""
    rows = DATA["studies"]["rows"]
    d = canvas(420, "Ztráta 2015–2100 v různých pracích (%)")
    x = lambda p: 205 + 2.5 * p
    xaxis(d, x, [0, 20, 40, 60, 80], 70, 376, "% ledu z roku 2015")
    y = 356
    for row in rows:
        text(d, 14, y - 4, row["study"], 12, INK, True)
        text(d, 14, y - 18, row["short"], 11, MUTED)
        dash = [5, 3] if "90" in row["range"] else None
        for key, off in (("low", 0), ("high", -16)):
            item = row[key]
            color = SCENARIO[item["scenario"]]
            hbar(d, x, y + off, item["value"], item["ci"], color, dash, label=False)
            text(d, x(item["value"] + item["ci"]) + 5, y + off - 4, cz(item["value"]), 11, color, True)
        y -= 60
    text(d, 14, 14, "Modře nízké emise, červeně velmi vysoké. Čárkovaně 90% interval.", 11, MUTED)
    save(d, "srovnani-studii.svg", "Ztráta ledovců do roku 2100 podle tří prací",
         "Marzeion a kol. 2020: 18 ± 13 % při RCP2.6 a 36 ± 20 % při RCP8.5. Rounce a kol. 2023: 26 a 43 % pro RCP, 28 a 44 % pro SSP. "
         "Zekollari a kol. 2024: 25 a 46 % s modelem GloGEM, 29 a 54 % s modelem OGGM.")


def calculation():
    """Schéma cesty od scénáře k číslu v článku."""
    d = canvas(450, "Jak vzniká jedno číslo projekce")
    boxes = [
        ("1  Scénář nebo úroveň oteplení", "SSP1-2.6 až SSP5-8.5, 82 klimatických projekcí"),
        ("2  Klimatický model", "teplota a srážky u každého ledovce"),
        ("3  Kalibrace na měření 2000–2019", "úbytek každého ledovce z výškových map"),
        ("4  Model ledovce", "bilance sněhu a tání, tok ledu, telení do moře"),
        ("5  Součet asi 215 000 ledovců", "hmotnost a objem ledu v každém roce"),
        ("6  Převod na zveřejněné číslo", "% hmotnosti roku 2015 a mm hladiny moře"),
    ]
    top = 404
    for index, (title, note) in enumerate(boxes):
        y = top - index * 64
        color = SLATE if index < 3 else TEAL
        d.add(Rect(14, y - 40, 412, 46, rx=6, ry=6, fillColor=SAND, strokeColor=color, strokeWidth=1.6))
        text(d, 26, y - 14, title, 14, color, True)
        text(d, 26, y - 31, note, 12, MUTED)
        if index < len(boxes) - 1:
            line(d, 220, y - 40, 220, y - 58, MUTED, 1.4)
            d.add(Polygon([214, y - 52, 226, y - 52, 220, y - 59], fillColor=MUTED, strokeColor=None))
    save(d, "vypocet.svg", "Šest kroků výpočtu projekce světových ledovců",
         "Scénář, klimatický model, kalibrace na měření z let 2000–2019, model jednotlivého ledovce, "
         "součet přibližně 215 000 ledovců a převod na procenta hmotnosti roku 2015 a milimetry hladiny moře.")


if __name__ == "__main__":
    calculation()
    main_result()
    sea_level()
    rates()
    long_term()
    central_europe()
    measured()
    studies()
