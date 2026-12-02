"""Vykreslí čtyři grafy ze sousedních datových souborů. Vyžaduje ReportLab."""

import csv
import json
from pathlib import Path

from reportlab.graphics import renderSVG
from reportlab.graphics.shapes import Circle, Drawing, Line, Polygon, PolyLine, Rect, String
from reportlab.lib.colors import HexColor


ROOT = Path(__file__).resolve().parent
WARMING = ROOT / "globalni-otepleni"
HEAT = ROOT / "cetnost-mimoradne-horkych-dnu"
INK, MUTED, GRID = [HexColor(value) for value in ("#16383b", "#455c62", "#dce5e2")]
TEAL, RUST, SLATE = [HexColor(value) for value in ("#096e73", "#a13d25", "#3e5b7a")]
WIDTH = 440


def data(folder, name):
    return json.loads((folder / f"{name}.json").read_text(encoding="utf-8"))


def number(value, digits=1):
    return f"{value:.{digits}f}".replace(".", ",").replace("-", "−")


def sheet(height):
    drawing = Drawing(WIDTH, height)
    drawing.add(Rect(0, 0, WIDTH, height, fillColor=HexColor("#ffffff"), strokeColor=None))
    return drawing


def label(d, x, y, value, size=14, color=INK, bold=False, anchor="start"):
    d.add(String(x, y, value, fontName="Helvetica-Bold" if bold else "Helvetica",
                 fontSize=size, fillColor=color, textAnchor=anchor))


def line(d, x1, y1, x2, y2, color=GRID, width=1, dash=None):
    d.add(Line(x1, y1, x2, y2, strokeColor=color, strokeWidth=width, strokeDashArray=dash))


def circle(d, x, y, color, radius=4):
    d.add(Circle(x, y, radius, fillColor=color, strokeColor=None))


def diamond(d, x, y, color, radius=4):
    d.add(Polygon([x, y + radius, x + radius, y, x, y - radius, x - radius, y],
                  fillColor=color, strokeColor=None))


def save(d, path, title, description):
    canvas = renderSVG.SVGCanvas((d.width, d.height))
    renderSVG.draw(d, canvas, 0, 0)
    for tag, value in (("title", title), ("desc", description)):
        canvas.doc.getElementsByTagName(tag)[0].firstChild.data = value
    for node in canvas.doc.getElementsByTagName("text"):
        style = node.getAttribute("style").replace("font-family: Helvetica-Bold;",
                "font-family: Arial, sans-serif; font-weight: bold;").replace(
                "font-family: Helvetica;", "font-family: Arial, sans-serif;")
        node.setAttribute("style", style)
    canvas.save(str(path))


def observation_constraint():
    study = data(WARMING, "mereni-a-modely")
    d = sheet(270)
    label(d, 18, 245, "Oteplení oproti letům 1986–2005 (°C)", 17, bold=True)
    circle(d, 23, 222, MUTED)
    label(d, 35, 217, "Před zapojením měření", 13)
    diamond(d, 232, 222, TEAL, 4.8)
    label(d, 244, 217, "Po zapojení měření", 13)
    def x(v):
        return 121 + 74 * v
    for tick in range(5):
        line(d, x(tick), 33, x(tick), 199)
        label(d, x(tick), 13, str(tick), anchor="middle", color=MUTED)
    for index, (period, _, best, low, high) in enumerate(study["rows"]):
        y = (177, 139, 94, 56)[index]
        color = (MUTED, TEAL)[index % 2]
        if index % 2 == 0:
            label(d, 14, y - 22, period, 15, bold=True)
        line(d, x(low), y, x(high), y, color, 2.8)
        for tip in (low, high):
            line(d, x(tip), y - 5, x(tip), y + 5, color, 2)
        marker = diamond if index % 2 else circle
        marker(d, x(best), y, color, 5)
        label(d, x(best), y + 9, number(best, 2), 14, color, True, "middle")
    save(d, WARMING / "mereni-a-modely.svg", "Jak měření mění odhad ve scénáři SSP2-4.5",
         "Dvě období, vždy stejných 38 modelů. Body a úsečky ukazují střed a rozpětí podle tabulky A6.")


def zero_emissions():
    study = data(WARMING, "nulove-emise")
    d = sheet(270)
    label(d, 18, 245, "Změna teploty od zastavení emisí CO₂ (°C)", 16, bold=True)
    model_color = HexColor("#90a9ac")
    line(d, 19, 222, 42, 222, model_color, 2)
    label(d, 48, 217, "Jednotlivé modely", 13)
    line(d, 220, 222, 243, 222, RUST, 3)
    label(d, 249, 217, "Medián 18 modelů", 13)
    def x(year):
        return 63 + (year - 25) * 5.2
    def y(temp):
        return 145 + 132 * temp
    for v in (-0.8, -0.4, 0, 0.4):
        line(d, 49, y(v), 420, y(v), MUTED if v == 0 else GRID, 1)
        label(d, 43, y(v) - 5, number(v) if v else "0", 13, MUTED, anchor="end")
    years = study["yearsAfterEmissionsStop"]
    for _, *values in study["rows"]:
        points = [(x(year), y(value)) for year, value in zip(years, values)]
        d.add(PolyLine(points, strokeColor=model_color, strokeWidth=1.2))
        for px, py in points:
            circle(d, px, py, model_color, 2.6)
    medians = [(x(year), y(value)) for year, value in zip(years, study["publishedMedian"])]
    d.add(PolyLine(medians, strokeColor=RUST, strokeWidth=3.1))
    for px, py in medians:
        diamond(d, px, py, RUST, 4.7)
    for year in years:
        label(d, x(year), 21, str(year), 14, anchor="middle")
    label(d, 232, 5, "Roky od zastavení emisí", 13, MUTED, anchor="middle")
    save(d, WARMING / "nulove-emise.svg", "Osmnáct modelových pokusů po zastavení emisí CO₂",
         "Body jsou dvacetileté průměry kolem 25., 50. a 90. roku. Každá tenká čára spojuje body jednoho modelu.")


def station():
    with (HEAT / "klementinum.csv").open(encoding="utf-8", newline="") as source:
        records = [(int(r["rok"]), float(r["maximum_C"])) for r in csv.DictReader(source)]
    reference = sorted(v for year, v in records if year <= 1990)
    threshold = reference[26]
    d = sheet(266)
    label(d, 18, 242, "Nejvyšší teplota roku v Klementinu (°C)", 16, bold=True)
    def x(year):
        return 41 + (year - 1961) * 6.46
    def y(v):
        return 39 + (v - 29) * 18
    for tick in (30, 32, 34, 36, 38):
        line(d, 36, y(tick), 426, y(tick))
        label(d, 29, y(tick) - 4, str(tick), 13, MUTED, anchor="end")
    line(d, x(1990.5), 38, x(1990.5), 208, MUTED, 1, [2, 4])
    for start, end in ((1961, 1990), (1991, 2020)):
        count = sum(v > threshold for year, v in records if start <= year <= end)
        label(d, x((start + end) / 2), 216, f"Nad hranicí {count} z 30 let", 14, bold=True, anchor="middle")
    line(d, 36, y(threshold), 426, y(threshold), RUST, 1.4, [5, 3])
    for year, temp in records:
        if temp > threshold:
            diamond(d, x(year), y(temp), RUST, 4.3)
        else:
            circle(d, x(year), y(temp), TEAL, 3.2)
    for tick in (1961, 1980, 2000, 2020):
        label(d, x(tick), 21, str(tick), 13, MUTED, anchor="middle")
    line(d, 88, 8, 109, 8, RUST, 1.4, [5, 3])
    label(d, 116, 4, f"Hranice {number(threshold)} °C podle let 1961–1990", 13)
    save(d, HEAT / "klementinum.svg", "Šedesát nejteplejších dnů roku na jedné pražské stanici",
         "Každý bod představuje jeden rok. Kosočtverec označuje překročení hranice 34,4 °C. Zdroj měření: ČHMÚ.")


def regional_heat():
    study = data(HEAT, "oblasti")
    d = sheet(262)
    label(d, 18, 236, "Pravděpodobnost překročení za jeden rok (%)", 16, bold=True)
    def x(warming):
        return 53 + (warming - 1) * 229
    def y(pct):
        return 43 + 3.25 * pct
    for tick in range(0, 51, 10):
        line(d, 43, y(tick), 287, y(tick))
        label(d, 34, y(tick) - 5, str(tick), 13, MUTED, anchor="end")
    styles = [(RUST, None, 0), (TEAL, [7, 3], 8), (SLATE, [2, 3], -12)]
    for (region, *ratios), (color, dash, offset) in zip(study["rows"], styles):
        pct = [r * 100 * study["baselineAnnualProbability"] for r in ratios]
        points = [(x(v), y(p)) for v, p in zip(study["warming"], pct)]
        d.add(PolyLine(points, strokeColor=color, strokeWidth=2.6, strokeDashArray=dash))
        for px, py in points[1:]:
            circle(d, px, py, color, 4)
        px, py = points[-1]
        line(d, px + 6, py, 301, py + offset, color)
        label(d, 306, py + offset - 4, region, 14, color, True)
    circle(d, x(1), y(5), INK, 4.5)
    label(d, x(1) + 2, y(5) + 12, "5 %", 13, bold=True)
    for level in study["warming"]:
        label(d, x(level), 23, f"+{number(level).removesuffix(',0')} °C", 14, anchor="middle")
    label(d, 171, 4, "Globální oteplení vůči letům 1861–1880", 13, MUTED, anchor="middle")
    save(d, HEAT / "oblasti.svg", "Stejně vzácné vedro ve třech oblastech",
         "Místní dvacetiletá hranice byla určena při globálním oteplení o 1 °C. Výpočet podle tabulky 1 studie Kharin a kol.")


if __name__ == "__main__":
    observation_constraint()
    zero_emissions()
    station()
    regional_heat()
