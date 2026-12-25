"""Vykreslí grafy článku o projekci atlantické cirkulace (AMOC).

Všechna čísla čte ze souboru data.json, kde je u každé hodnoty uvedena původní práce a místo v ní.
Vyžaduje ReportLab. Spuštění: python3 graf.py
"""

import json
from pathlib import Path

from reportlab.graphics import renderSVG
from reportlab.graphics.shapes import Circle, Drawing, Line, PolyLine, Polygon, Rect, String
from reportlab.lib.colors import HexColor

ROOT = Path(__file__).resolve().parent
DATA = json.loads((ROOT / "data.json").read_text(encoding="utf-8"))
WHITE = HexColor("#ffffff")
INK, MUTED, GRID = [HexColor(v) for v in ("#16383b", "#455c62", "#dce5e2")]
MEASURED, MODEL = HexColor("#16383b"), HexColor("#6b5a8e")
LOW, MID, HIGH = [HexColor(v) for v in ("#096e73", "#b0761a", "#8f2d1a")]
SCENARIO = {"SSP1-2.6": LOW, "SSP2-4.5": MID, "SSP5-8.5": HIGH}
WIDTH = 440


def cz(value, digits=1):
    return f"{value:.{digits}f}".replace(".", ",").replace("-", "−")


def text(d, x, y, value, size=13, color=INK, bold=False, anchor="start"):
    d.add(String(x, y, value, fontName="Helvetica-Bold" if bold else "Helvetica",
                 fontSize=size, fillColor=color, textAnchor=anchor))


def line(d, x1, y1, x2, y2, color=GRID, width=1, dash=None):
    d.add(Line(x1, y1, x2, y2, strokeColor=color, strokeWidth=width, strokeDashArray=dash))


def dot(d, x, y, color, r=5, hollow=False):
    d.add(Circle(x, y, r, fillColor=WHITE if hollow else color, strokeColor=color, strokeWidth=1.8))


def diamond(d, x, y, color, r=6):
    d.add(Polygon([x, y + r, x + r, y, x, y - r, x - r, y], fillColor=color, strokeColor=None))


def square(d, x, y, color, size=9, filled=True):
    d.add(Rect(x, y, size, size, fillColor=color if filled else WHITE, strokeColor=color, strokeWidth=1.4))


def interval(d, x1, x2, y, color, width=2.4, cap=5):
    line(d, x1, y, x2, y, color, width)
    line(d, x1, y - cap, x1, y + cap, color, width)
    line(d, x2, y - cap, x2, y + cap, color, width)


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
    svg.save(str(ROOT / name))


def sv_axis(d, scale, left, bottom, top, ticks, label="Sv"):
    for tick in ticks:
        x = scale(tick)
        line(d, x, bottom, x, top)
        text(d, x, bottom - 16, str(tick), 12, MUTED, anchor="middle")
    text(d, scale(ticks[-1]), bottom - 32, label, 12, MUTED, anchor="end")


def measurements():
    """Rekonstrukce a měření RAPID v čase."""
    m = DATA["measurements"]
    d = canvas(340, "Síla AMOC na 26° s. š. podle měření")
    left, right, bottom, top = 46, 420, 54, 280
    year = lambda v: left + (v - 1980) / (2022 - 1980) * (right - left)
    sv = lambda v: bottom + (v - 12) / (22 - 12) * (top - bottom)
    for tick in range(12, 23, 2):
        line(d, left, sv(tick), right, sv(tick))
        text(d, left - 6, sv(tick) - 4, str(tick), 12, MUTED, anchor="end")
    for tick in range(1980, 2021, 10):
        text(d, year(tick), bottom - 18, str(tick), 12, MUTED, anchor="middle")
    text(d, left - 6, top + 10, "Sv", 12, MUTED, anchor="end")
    rec = m["reconstruction"]
    for row in rec["rows"]:
        x1, x2 = year(row["start"]), year(row["end"])
        d.add(Rect(x1, sv(row["mean"] - rec["uncertainty"]), x2 - x1, sv(row["mean"] + rec["uncertainty"]) - sv(row["mean"] - rec["uncertainty"]),
                   fillColor=HexColor("#e6ecea"), strokeColor=None))
        line(d, x1, sv(row["mean"]), x2, sv(row["mean"]), MUTED, 2.6, [6, 4])
        text(d, (x1 + x2) / 2, sv(row["mean"]) + 8, cz(row["mean"]), 12, MUTED, anchor="middle")
    for row in m["rapidPeriods"]["rows"]:
        x1, x2 = year(row["start"]), year(row["end"])
        line(d, x1, sv(row["mean"]), x2, sv(row["mean"]), MEASURED, 3.4)
        text(d, (x1 + x2) / 2, sv(row["mean"]) - 16, cz(row["mean"]), 12, MEASURED, True, "middle")
    long = m["rapidLong"]
    x = year(2021.5)
    interval(d, x, x, sv(long["mean"]), MEASURED)
    line(d, x, sv(long["mean"] - long["standardDeviation"]), x, sv(long["mean"] + long["standardDeviation"]), MEASURED, 1.6)
    dot(d, x, sv(long["mean"]), MEASURED, 4)
    line(d, 22, 28, 46, 28, MUTED, 2.6, [6, 4])
    text(d, 52, 24, "Rekonstrukce, 11leté průměry ±2,5 Sv", 12, MUTED)
    line(d, 22, 12, 46, 12, MEASURED, 3.4)
    text(d, 52, 8, "Měření RAPID; svislice: 2005–2021, ±1 sm. odch.", 12, MEASURED)
    save(d, "mereni.svg", "Síla AMOC na 26° severní šířky podle rekonstrukce a měření RAPID",
         "Rekonstrukce dává 17,8 Sv v letech 1982–1992, 17,4 Sv v letech 1993–2003 a 15,9 Sv v letech 2004–2014. "
         "Měření RAPID ukazuje 18,8 Sv do března 2008, 15,9 Sv do března 2012 a 16,3 Sv do března 2017.")


def main_result():
    """Síla v období RAPID a zúžená projekce pro roky 2091–2100."""
    p, ref = DATA["projection"], DATA["measurements"]["rapidReference"]
    threshold = DATA["collapseThreshold"]["value"]
    d = canvas(300, "Síla AMOC na 26° s. š. do let 2091–2100")
    left, right = 170, 420
    sv = lambda v: left + v / 20 * (right - left)
    sv_axis(d, sv, left, 46, 246, [0, 5, 10, 15, 20])
    line(d, sv(threshold), 46, sv(threshold), 246, MUTED, 1.4, [4, 3])
    text(d, sv(threshold) + 4, 232, "6 Sv: hranice zhroucení", 11, MUTED)
    y = 210
    text(d, 14, y - 4, "Měření 2005–2014", 13, MEASURED, True)
    interval(d, sv(ref["mean"] - ref["standardError"]), sv(ref["mean"] + ref["standardError"]), y, MEASURED, 2)
    dot(d, sv(ref["mean"]), y, MEASURED)
    text(d, sv(ref["mean"]) + 10, y + 8, cz(ref["mean"]), 12, MEASURED, True)
    text(d, 14, 168, "Projekce 2091–2100", 13, INK, True)
    for index, row in enumerate(p["rows"]):
        y = 138 - 50 * index
        color = SCENARIO[row["scenario"]]
        value = ref["mean"] - row["decline"]
        low, high = ref["mean"] - row["declineHigh"], ref["mean"] - row["declineLow"]
        text(d, 14, y - 1, row["label"], 13, color, True)
        text(d, 14, y - 16, row["scenario"], 12, MUTED)
        interval(d, sv(low), sv(high), y, color)
        diamond(d, sv(value), y, color)
        text(d, sv(value), y + 10, cz(value), 12, color, True, "middle")
        text(d, sv(low) - 8, y - 4, cz(low), 11, color, anchor="end")
        text(d, sv(high) + 8, y - 4, cz(high), 11, color)
    save(d, "hlavni-vysledek.svg", "Síla AMOC v letech 2005–2014 a projekce pro roky 2091–2100",
         "Měření RAPID 17,4 Sv. Projekce zúžená podle měření: 11,4 Sv při nízkých emisích (8,4 až 14,9 Sv) "
         "a 9,4 Sv při velmi vysokých emisích (6,4 až 11,4 Sv). Hranice zhroucení 6 Sv.")


def method():
    """Svislý průběh překlápěcí funkce na 26° s. š.: tři body z měření a z průměru modelů."""
    c = DATA["modelCheck"]
    depth, rows = c["depth"], c["rows"][0]
    d = canvas(390, "Jak vzniká číslo síly AMOC")
    left, right, bottom, top = 70, 300, 84, 330
    sv = lambda v: left + (v + 2) / 22 * (right - left)
    km = lambda v: top - v / 5 * (top - bottom)
    for tick in range(0, 6):
        line(d, left, km(tick), right, km(tick))
        text(d, left - 6, km(tick) - 4, f"{tick} km", 12, MUTED, anchor="end")
    for tick in (0, 10, 20):
        text(d, sv(tick), bottom - 16, str(tick), 12, MUTED, anchor="middle")
    line(d, sv(0), bottom, sv(0), top, MUTED, 1.2)
    text(d, right, bottom - 30, "součet přenosu od hladiny (Sv)", 12, MUTED, anchor="end")

    def profile(max_depth, strength, zero, color, dash=None):
        points = []
        for i in range(61):
            z = 5 * i / 60
            if z <= max_depth:
                value = strength * (z / max_depth) ** 0.6
            elif z <= zero:
                t = (z - max_depth) / (zero - max_depth)
                value = strength * (1 - t ** 1.4)
            else:
                value = -1.5 * min(1, (z - zero) / 0.5)
            points += [sv(value), km(z)]
        d.add(PolyLine(points, strokeColor=color, strokeWidth=2.4, strokeDashArray=dash))
        dot(d, sv(strength), km(max_depth), color, 4.5)
        dot(d, sv(0), km(zero), color, 4.5, hollow=True)

    profile(depth["observedMaxDepth"], rows["observedMean"], depth["observedZeroDepth"], MEASURED)
    profile(depth["modelMaxDepth"], rows["modelMean"], depth["modelZeroDepth"], MODEL, [6, 4])
    text(d, 306, 290, "Maximum = síla AMOC", 12, INK, True)
    text(d, 306, 274, f"RAPID {cz(rows['observedMean'])} Sv", 12, MEASURED)
    text(d, 306, 260, f"v {cz(depth['observedMaxDepth'], 2)} km", 12, MEASURED)
    text(d, 306, 242, f"modely {cz(rows['modelMean'])} Sv", 12, MODEL)
    text(d, 306, 228, f"v {cz(depth['modelMaxDepth'], 2)} km", 12, MODEL)
    text(d, 306, 186, "Nula = konec", 12, INK, True)
    text(d, 306, 172, "hluboké vody", 12, INK, True)
    text(d, 306, 156, f"RAPID {cz(depth['observedZeroDepth'], 2)} km", 12, MEASURED)
    text(d, 306, 142, f"modely {cz(depth['modelZeroDepth'], 2)} km", 12, MODEL)
    line(d, 22, 30, 46, 30, MEASURED, 2.4)
    text(d, 52, 26, "Měření RAPID", 12, MEASURED)
    line(d, 22, 12, 46, 12, MODEL, 2.4, [6, 4])
    text(d, 52, 8, "Průměr 27 modelů. Tvar čar mezi body je schematický.", 12, MODEL)
    save(d, "vypocet.svg", "Schéma svislého průběhu překlápěcí funkce na 26° severní šířky",
         "Součet přenosu na sever od hladiny dolů roste do maxima, které udává sílu AMOC: 17,4 Sv v hloubce 1,03 km "
         "podle RAPID a 17,7 Sv v 0,84 km v průměru modelů. Nulou prochází v 4,40 km podle RAPID a v 3,12 km v modelech.")


def model_check():
    """Průměr modelů CMIP6 a měření ve stejném období."""
    rows = DATA["modelCheck"]["rows"]
    d = canvas(290, "Modely CMIP6 a měření v letech 2005–2014")
    left, right = 150, 420
    sv = lambda v: left + (v - 8) / 16 * (right - left)
    sv_axis(d, sv, left, 40, 240, [8, 12, 16, 20, 24])
    for index, row in enumerate(rows):
        y = 214 - 96 * index
        text(d, 14, y + 4, row["latitude"], 14, INK, True)
        text(d, 14, y - 14, f"měření {row['observed']}", 12, MEASURED)
        text(d, 14, y - 30, "průměr modelů", 12, MODEL)
        interval(d, sv(row["observedMean"] - row["observedError"]), sv(row["observedMean"] + row["observedError"]), y - 10, MEASURED, 2)
        dot(d, sv(row["observedMean"]), y - 10, MEASURED, 4.5)
        text(d, sv(row["observedMean"] + row["observedError"]) + 6, y - 14, cz(row["observedMean"]), 12, MEASURED, True)
        interval(d, sv(row["modelMean"] - row["modelError"]), sv(row["modelMean"] + row["modelError"]), y - 26, MODEL, 2)
        diamond(d, sv(row["modelMean"]), y - 26, MODEL, 5)
        text(d, sv(row["modelMean"] + row["modelError"]) + 6, y - 30, cz(row["modelMean"]), 12, MODEL, True)
        if "modelMin" in row:
            line(d, sv(row["modelMin"]), y - 44, sv(row["modelMax"]), y - 44, MODEL, 1.2, [3, 3])
            text(d, sv(row["modelMin"]), y - 58, f"jednotlivé modely {cz(row['modelMin'])}–{cz(row['modelMax'])}", 11, MODEL)
    save(d, "srovnani-s-merenim.svg", "Síla AMOC v průměru 27 modelů CMIP6 a podle měření",
         "Na 26° s. š. dává RAPID 17,4 Sv a průměr modelů 17,7 Sv, jednotlivé modely 9,6 až 23,0 Sv. "
         "Na 34° j. š. dává SAMBA 14,6 Sv a průměr modelů 16,8 Sv.")


def second_constraint():
    """Zúžení podle Bonana a kol. ve vlastní definici studie."""
    s = DATA["secondConstraint"]
    d = canvas(250, "Druhé zúžení: zeslabení 1981–2010 → 2071–2100")
    left, right = 170, 420
    sv = lambda v: left + v / 16 * (right - left)
    sv_axis(d, sv, left, 40, 190, [0, 4, 8, 12, 16], "zeslabení (Sv)")
    for index, row in enumerate(s["rows"]):
        y = 168 - 54 * index
        color = MODEL if index == 0 else LOW
        text(d, 14, y - 4, row["label"], 13, color, True)
        if "min" in row:
            line(d, sv(row["min"]), y - 14, sv(row["max"]), y - 14, color, 1.2, [3, 3])
            text(d, sv(row["max"]), y - 28, f"modely {row['min']}–{row['max']} Sv", 11, color, anchor="end")
        interval(d, sv(row["decline"] - row["sd"]), sv(row["decline"] + row["sd"]), y, color)
        diamond(d, sv(row["decline"]), y, color)
        text(d, sv(row["decline"]), y + 10, f"{cz(row['decline'], 0)} ± {cz(row['sd']) if row['sd'] % 1 else cz(row['sd'], 0)}", 12, color, True, "middle")
    save(d, "zuzeni.svg", "Zeslabení AMOC podle Bonana a kol. 2025 před zúžením a po něm",
         "Modely bez zúžení 8 ± 3 Sv, jednotlivé modely 2 až 15 Sv. Po zúžení podle ECCO 4 ± 1,5 Sv, podle RAPID 5 ± 2 Sv. "
         "Rozpětí je jedna směrodatná odchylka.")


def after_2100():
    """Prodloužené výpočty: kolik běhů se do roku 2300 zastavilo."""
    rows = DATA["after2100"]["rows"]
    d = canvas(250, "Zastavení AMOC do roku 2300")
    colors = {"SSP1-2.6": LOW, "SSP2-4.5": MID, "SSP5-8.5": HIGH}
    for index, row in enumerate(rows):
        y = 184 - 42 * index
        color = colors[row["scenario"]]
        text(d, 14, y + 6, row["label"], 12, color, True)
        text(d, 14, y - 8, f"{row['shutdown']} z {row['runs']} běhů", 12, MUTED)
        for run in range(row["runs"]):
            square(d, 220 + run * 13, y - 4, color, 10, run < row["shutdown"])
    square(d, 14, 14, INK, 10, True)
    text(d, 30, 15, "zastavení", 12, INK)
    square(d, 110, 14, INK, 10, False)
    text(d, 126, 15, "proudění pokračuje", 12, INK)
    save(d, "po-roce-2100.svg", "Počet prodloužených výpočtů CMIP6, ve kterých se AMOC do roku 2300 zastavila",
         "Velmi vysoké emise: 9 z 9 běhů. Nízké emise: 2 z 9 běhů. Střední emise: 2 ze 14 běhů modelu GISS-E2-1-G a 0 z 5 běhů GISS-E2-2-G.")


def tipping_time():
    """Odhady roku zvratu z teploty hladiny a jejich citlivost."""
    rows = DATA["tippingTime"]["rows"]
    d = canvas(250, "Statistické odhady roku zvratu")
    left, right = 40, 400
    year = lambda v: left + (v - 2000) / 1100 * (right - left)
    for tick in (2000, 2200, 2400, 2600, 2800, 3000):
        line(d, year(tick), 40, year(tick), 180)
        text(d, year(tick), 24, str(tick), 12, MUTED, anchor="middle")
    for index, row in enumerate(rows):
        y = 160 - 48 * index
        color = HIGH if index == 0 else MUTED
        text(d, left, y + 10, row["label"], 12, color, True)
        high = row["high"] if row["high"] else 3100
        interval(d, year(row["low"]), year(high), y, color, 2.2, 4 if row["high"] else 0)
        if not row["high"]:
            d.add(Polygon([year(3100) + 10, y, year(3100), y + 5, year(3100), y - 5], fillColor=color, strokeColor=None))
        if row.get("central"):
            diamond(d, year(row["central"]), y, color, 5)
    text(d, year(2109) + 8, 146, "2065 (2037–2109), po opravě 2025", 12, HIGH)
    text(d, year(3100) + 4, 112 + 10, "zvrat nemusí nastat", 11, MUTED, anchor="end")
    save(d, "cas-zvratu.svg", "Odhady roku zvratu AMOC z teploty hladiny a jejich rozpětí",
         "Ditlevsen a Ditlevsen 2023: po opravě z roku 2025 rok 2065, 95% interval 2037–2109. Při zahrnutí nejistoty měření vychází od roku 2050 "
         "až po žádný zvrat a při jiných souborech teploty hladiny od 2000. let po 3000. léta (Ben-Yami a kol. 2024).")


if __name__ == "__main__":
    measurements()
    main_result()
    method()
    model_check()
    second_constraint()
    after_2100()
    tipping_time()
