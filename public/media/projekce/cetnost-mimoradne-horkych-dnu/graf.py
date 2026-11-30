"""Z originálního CSV CEDA vytvoří graf a číselnou tabulku článku. Vyžaduje ReportLab."""

import csv
import json
from pathlib import Path

from reportlab.graphics import renderSVG
from reportlab.graphics.shapes import Circle, Drawing, Line, Rect, String
from reportlab.lib.colors import HexColor


folder = Path(__file__).resolve().parent
filename = "TXx_freq_change_10_year_event.csv"
base = "https://dap.ceda.ac.uk/badc/ar6_wg1/data/spm/spm_06/v20210809/panel_a/"
with (folder / filename).open(encoding="utf-8-sig", newline="") as source:
    levels = [
        {"warming": float(row["warming_level"]), "median": float(row["50th"]),
         "low": float(row["5th"]), "high": float(row["95th"])}
        for row in csv.DictReader(source)
    ]

data = {
    "authors": "Chao Li, Mathias Hauser (2021)",
    "doi": "10.5285/93d1b84fbb144901809eaf67b35eb5c4",
    "source": base + filename,
    "license": "https://creativecommons.org/licenses/by/4.0/",
    "reference": "1850–1900",
    "baselineYearsPerDecade": 1,
    "levels": levels,
}
(folder / "cetnost.json").write_text(json.dumps(data, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")

ink = HexColor("#17393c")
muted = HexColor("#4c6365")
teal = HexColor("#147180")
grid = HexColor("#d9e2df")
drawing = Drawing(416, 306)
drawing.add(Rect(0, 0, 416, 306, fillColor=HexColor("#ffffff"), strokeColor=None))


def label(x, y, value, size=13, color=ink, anchor="start", bold=False):
    drawing.add(String(x, y, value, fontName="Helvetica-Bold" if bold else "Helvetica",
                       fontSize=size, fillColor=color, textAnchor=anchor))


def line(x1, y1, x2, y2, color, width=1):
    drawing.add(Line(x1, y1, x2, y2, strokeColor=color, strokeWidth=width))


def x(years):
    return 104 + 29.6 * years


label(12, 280, "Oteplení", bold=True)
label(104, 280, "Počet let s překročením hranice z deseti", bold=True)
for tick in range(0, 11, 2):
    line(x(tick), 27, x(tick), 264, grid)
    label(x(tick), 10, str(tick), size=12, color=muted, anchor="middle")

label(12, 239, data["reference"], color=muted)
reference_x = x(data["baselineYearsPerDecade"])
drawing.add(Circle(reference_x, 242, 4.5, fillColor=muted, strokeColor=None))
label(reference_x, 251, "1", color=muted, anchor="middle", bold=True)
for index, row in enumerate(levels):
    y = 202 - 40 * index
    warming = f'{row["warming"]:g}'.replace(".", ",")
    label(12, y - 4, f"+{warming} °C", bold=True)
    low, middle, high = [x(row[key]) for key in ("low", "median", "high")]
    line(low, y, high, y, teal, 2.6)
    for end in (low, high):
        line(end, y - 4.5, end, y + 4.5, teal, 2)
    drawing.add(Circle(middle, y, 4.8, fillColor=teal, strokeColor=None))
    label(middle, y + 9, f'{row["median"]:.1f}'.replace(".", ","), anchor="middle", bold=True)

canvas = renderSVG.SVGCanvas((drawing.width, drawing.height))
renderSVG.draw(drawing, canvas, 0, 0)
for tag, content in (("title", "Jak často se vrátí desetileté vedro při různém oteplení"),
                     ("desc", "Bod označuje střední odhad, úsečka rozpětí od 5. do 95. percentilu modelů. "
                              "Hranice z let 1850–1900 byla původně překročena v jednom roce z deseti.")):
    canvas.doc.getElementsByTagName(tag)[0].firstChild.data = content
for element in canvas.doc.getElementsByTagName("text"):
    style = element.getAttribute("style").replace(
        "font-family: Helvetica-Bold;", "font-family: Arial, sans-serif; font-weight: bold;"
    ).replace("font-family: Helvetica;", "font-family: Arial, sans-serif;")
    element.setAttribute("style", style)
canvas.save(str(folder / "cetnost-vedra.svg"))
