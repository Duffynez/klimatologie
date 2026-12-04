"""Z čísel v oddílu 3.6 studie Cook a kol. (2020) vytvoří data a graf článku. Vyžaduje ReportLab."""

import json
from pathlib import Path

from reportlab.graphics import renderSVG
from reportlab.graphics.shapes import Drawing, Line, Rect, String
from reportlab.lib.colors import HexColor


folder = Path(__file__).resolve().parent
data = {
    "authors": "Benjamin I. Cook a kol. (2020)",
    "doi": "10.1029/2019EF001461",
    "source": "Earth’s Future 8, e2019EF001461, oddíl 3.6 a obrázek 6",
    "license": "Čísla převzatá ze studie, graf Klimatologie.eu (CC BY 4.0)",
    "comparison": "2071–2100 oproti 1851–1880",
    "season": "duben až září (AMJJAS)",
    "robustness": "R ≥ 0,90 podle Knuttiho a Sedláčka (2013) a záporná změna",
    "area": "souš bez Antarktidy a Grónska",
    "scenario": "SSP3-7.0",
    "columns": ["veličina", "proměnná CMIP6", "podíl souše s průkazným vysycháním (%)"],
    "rows": [
        ["Srážky", "pr", 25.1],
        ["Vlhkost půdy 0–10 cm", "mrsos", 58.1],
        ["Vlhkost celé půdy v modelu", "mrso", 43.4],
        ["Povrchový odtok", "mrros", 35.5],
        ["Celkový odtok", "mrro", 32.3],
    ],
    "surfaceSoilMoistureByScenario": {"SSP1-2.6": 47.7, "SSP5-8.5": 62.1},
}
(folder / "plocha-vysychani.json").write_text(json.dumps(data, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")

ink = HexColor("#17393c")
muted = HexColor("#4c6365")
teal = HexColor("#147180")
sand = HexColor("#b07a2a")
grid = HexColor("#d9e2df")
width, height = 440, 262
drawing = Drawing(width, height)
drawing.add(Rect(0, 0, width, height, fillColor=HexColor("#ffffff"), strokeColor=None))


def label(x, y, value, size=13, color=ink, anchor="start", bold=False):
    drawing.add(String(x, y, value, fontName="Helvetica-Bold" if bold else "Helvetica",
                       fontSize=size, fillColor=color, textAnchor=anchor))


def x(percent):
    return 196 + 3.4 * percent


label(12, 240, "Podíl souše s průkazným vysycháním, scénář SSP3-7.0", bold=True)
for tick in range(0, 61, 20):
    drawing.add(Line(x(tick), 26, x(tick), 222, strokeColor=grid, strokeWidth=1))
    label(x(tick), 10, f"{tick} %", size=12, color=muted, anchor="middle")

for index, (name, _variable, value) in enumerate(data["rows"]):
    y = 196 - 38 * index
    color = sand if name == "Srážky" else teal
    label(12, y - 4, name, size=12)
    drawing.add(Rect(x(0), y - 9, x(value) - x(0), 18, fillColor=color, strokeColor=None))
    label(x(value) + 5, y - 4, f"{value:.1f}".replace(".", ","), size=12, bold=True)

canvas = renderSVG.SVGCanvas((drawing.width, drawing.height))
renderSVG.draw(drawing, canvas, 0, 0)
for tag, content in (("title", "Jak velká část souše průkazně vysychá podle jednotlivých veličin"),
                     ("desc", "Sloupce ukazují podíl souše, kde modely CMIP6 shodně počítají pokles v teplé půlce roku "
                              "v letech 2071–2100 oproti 1851–1880. Srážek ubývá na 25,1 % souše, vlhkosti svrchních "
                              "10 cm půdy na 58,1 %.")):
    canvas.doc.getElementsByTagName(tag)[0].firstChild.data = content
for element in canvas.doc.getElementsByTagName("text"):
    style = element.getAttribute("style").replace(
        "font-family: Helvetica-Bold;", "font-family: Arial, sans-serif; font-weight: bold;"
    ).replace("font-family: Helvetica;", "font-family: Arial, sans-serif;")
    element.setAttribute("style", style)
canvas.save(str(folder / "plocha-vysychani.svg"))
