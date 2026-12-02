"""Vykreslí tři grafy ze sousedních datových souborů. Vyžaduje ReportLab."""

import csv
import json
from collections import defaultdict
from pathlib import Path

from reportlab.graphics import renderSVG
from reportlab.graphics.shapes import Circle, Drawing, Line, Polygon, PolyLine, Rect, String
from reportlab.lib.colors import HexColor


FOLDER = Path(__file__).resolve().parent
SSP = {"SSP1-1.9": "#00767a", "SSP1-2.6": "#20569a", "SSP2-4.5": "#9b6811",
       "SSP3-7.0": "#b34c37", "SSP5-8.5": "#773653"}
FAIR = {"H": ("vysoké (H)", "#813147"), "HL": ("pozdní obrat (HL)", "#b75739"),
        "M": ("střední (M)", "#965d10"), "ML": ("pokles (ML)", "#6d6534"),
        "L": ("nízké (L)", "#4d6c9e"), "LN": ("odčerpání (LN)", "#615386"),
        "VL": ("velmi nízké (VL)", "#08756e")}


class Chart:
    def __init__(self, title, note, first, last, ceiling, ticks, right=337):
        self.title = title
        self.first, self.last, self.ceiling, self.right = first, last, ceiling, right
        self.drawing = Drawing(440, 300)
        self.drawing.add(Rect(0, 0, 440, 300, fillColor=HexColor("#ffffff"), strokeColor=None))
        self.label(12, 277, title, size=17, bold=True)
        self.label(12, 255, note, size=12, color="#456166")
        for tick in range(ceiling + 1):
            y = self.y(tick)
            self.line(31, y, right, y, "#d5dfdf", 0.8)
            self.label(23, y - 4, str(tick), anchor="end")
        for year in ticks:
            x = self.x(year)
            self.line(x, 35, x, 30, "#506a6a", 0.8)
            self.label(x, 14, str(year), anchor="middle")
        self.labels = []

    def x(self, year):
        return 31 + (year - self.first) * (self.right - 31) / (self.last - self.first)

    def y(self, degrees):
        return 35 + degrees * 198 / self.ceiling

    def label(self, x, y, value, size=12, color="#203e40", anchor="start", bold=False):
        self.drawing.add(String(x, y, value, fontName="Helvetica-Bold" if bold else "Helvetica",
                                fontSize=size, fillColor=HexColor(color), textAnchor=anchor))

    def line(self, x, y, end_x, end_y, color, width):
        self.drawing.add(Line(x, y, end_x, end_y, strokeColor=HexColor(color), strokeWidth=width))

    def points(self, pairs):
        return [v for year, degrees in pairs for v in (self.x(year), self.y(degrees))]

    def curve(self, pairs, color, width=2.3, label=None):
        self.drawing.add(PolyLine(self.points(pairs), strokeColor=HexColor(color), strokeWidth=width))
        if label:
            self.labels.append((self.y(pairs[-1][1]), label, color))

    def band(self, lower, upper, color):
        self.drawing.add(Polygon(self.points(lower + upper[::-1]), fillColor=HexColor(color), strokeColor=None))

    def save(self, filename, description):
        previous = 29
        for y, name, color in sorted(self.labels):
            pos = max(y, previous + 15)
            self.drawing.add(Circle(self.right, y, 2.4, fillColor=HexColor(color), strokeColor=None))
            self.line(self.right + 3, y, self.right + 12, pos, color, 0.85)
            self.label(self.right + 15, pos - 4, name, size=11.6, color=color, bold=True)
            previous = pos
        canvas = renderSVG.SVGCanvas((440, 300))
        renderSVG.draw(self.drawing, canvas, 0, 0)
        for tag, value in (("title", self.title), ("desc", description)):
            canvas.doc.getElementsByTagName(tag)[0].firstChild.data = value
        for element in canvas.doc.getElementsByTagName("text"):
            style = element.getAttribute("style").replace("font-family: Helvetica-Bold;",
                        "font-family: Arial, sans-serif; font-weight: bold;").replace(
                        "font-family: Helvetica;", "font-family: Arial, sans-serif;")
            element.setAttribute("style", style)
        canvas.save(str(FOLDER / filename))


def grouped_csv(filename, column):
    result = defaultdict(list)
    with (FOLDER / filename).open(encoding="utf-8") as file:
        for row in csv.DictReader(file):
            result[row[column]].append(row)
    return result


def ipcc():
    rows = grouped_csv("prubeh-ipcc.csv", "scenario")
    chart = Chart("Pět emisních scénářů ve zprávě IPCC", "Oteplení oproti letům 1850–1900 (°C)",
                  2015, 2099, 5, [2015, 2035, 2055, 2075, 2099])

    def points(group, column):
        return [(int(row["year"]), float(row[column])) for row in group]

    mid = rows["SSP2-4.5"]
    chart.band(points(mid, "p05_degC"), points(mid, "p95_degC"), "#f3e7c9")
    for name, color in SSP.items():
        chart.curve(points(rows[name], "mean_degC"), color, label=name)
    chart.save("prubeh-ipcc.svg", "Pět průběhů oteplení. Pásmo kolem SSP2-4.5 sahá od 5. do 95. percentilu.")


def atlas():
    series = grouped_csv("modely-ssp245.csv", "model")
    chart = Chart("Jeden scénář ve 32 klimatických modelech", "Dvacetileté oteplení oproti letům 1850–1900 (°C)",
                  2015, 2090, 5, [2015, 2030, 2050, 2070, 2090])
    examples = {"MIROC6": "#166f86", "CanESM5": "#a94c37"}
    for name in sorted(series, key=lambda model: model in examples):
        pairs = [(int(r["year"]), float(r["twenty_year_anomaly_degC"])) for r in series[name]
                 if r["twenty_year_anomaly_degC"]]
        chart.curve(pairs, examples.get(name, "#adbcb9"), width=2.6 if name in examples else .85,
                    label=name if name in examples else None)
    chart.save("modely-ssp245.svg", "Všechny modely sledují scénář SSP2-4.5. V letech 2081–2100 vychází v MIROC6 oteplení 2,17 °C a v CanESM5 4,16 °C.")


def fair():
    data = json.loads((FOLDER / "scenare-cmip7.json").read_text(encoding="utf-8"))
    chart = Chart("Sedm emisních drah pro CMIP7", "Střední výsledek modelu FaIR oproti letům 1850–1900 (°C)",
                  2025, 2100, 4, [2025, 2040, 2060, 2080, 2100], right=303)
    for scenario in data["scenarios"]:
        name, color = FAIR[scenario["id"]]
        chart.curve(list(zip(data["years"], scenario["median"])), color, width=2, label=name)
    chart.save("scenare-cmip7.svg", "Mediány 841 nastavení modelu FaIR podle ilustrativních drah pro CMIP7. Po rychlém snížení emisí může teplota před koncem století klesat.")


if __name__ == "__main__":
    ipcc()
    atlas()
    fair()
