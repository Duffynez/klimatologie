"""Vykreslí obě období z místního přepisu tabulky SPM.1. Vyžaduje ReportLab."""

import json
from pathlib import Path

from reportlab.graphics import renderSVG
from reportlab.graphics.shapes import Circle, Drawing, Line, Rect, String
from reportlab.lib.colors import HexColor


folder = Path(__file__).resolve().parent
data = json.loads((folder / "spm1.json").read_text(encoding="utf-8"))
ink = HexColor("#17393c")
muted = HexColor("#456166")
teal = HexColor("#147180")
grid = HexColor("#d9e2df")


def panel(period):
    drawing = Drawing(366, 280)
    drawing.add(Rect(0, 0, 366, 280, fillColor=HexColor("#ffffff"), strokeColor=None))

    def label(x, y, value, size=12, color=ink, anchor="start", bold=False):
        drawing.add(String(x, y, value, fontName="Helvetica-Bold" if bold else "Helvetica",
                           fontSize=size, fillColor=color, textAnchor=anchor))

    def line(x1, y1, x2, y2, color=grid, width=1):
        drawing.add(Line(x1, y1, x2, y2, strokeColor=color, strokeWidth=width))

    def x(degrees):
        return 101 + 41.5 * degrees

    label(10, 251, data["periods"][period], size=21, bold=True)
    label(10, 229, "Emise", size=11, color=muted)
    label(101, 229, "Oteplení oproti letům 1850–1900 (°C)", size=11, color=muted)
    for tick in range(7):
        line(x(tick), 27, x(tick), 218)
        label(x(tick), 10, str(tick), size=11, color=muted, anchor="middle")

    for index, scenario in enumerate(data["scenarios"]):
        y = 192 - 39 * index
        label(10, y, scenario["emissions"], size=12, bold=True)
        label(10, y - 13, scenario["id"], size=10, color=muted)
        estimate = scenario[period]
        lo, best, hi = [x(estimate[k]) for k in ("low", "best", "high")]
        line(lo, y, hi, y, teal, 2.4)
        for end in (lo, hi):
            line(end, y - 4, end, y + 4, teal, 1.7)
        drawing.add(Circle(best, y, 4.2, fillColor=teal, strokeColor=None))
        label(best, y + 8, f'{estimate["best"]:.1f}'.replace(".", ","), size=11, anchor="middle", bold=True)

    canvas = renderSVG.SVGCanvas((drawing.width, drawing.height))
    renderSVG.draw(drawing, canvas, 0, 0)
    title = f'Odhady globálního oteplení v letech {data["periods"][period]}'
    description = ("Bod označuje nejlepší odhad, úsečka velmi pravděpodobné rozpětí. "
                   "Pět emisních scénářů podle tabulky SPM.1, IPCC 2021.")
    for tag, content in (("title", title), ("desc", description)):
        canvas.doc.getElementsByTagName(tag)[0].firstChild.data = content
    for element in canvas.doc.getElementsByTagName("text"):
        style = element.getAttribute("style").replace(
            "font-family: Helvetica-Bold;", "font-family: Arial, sans-serif; font-weight: bold;"
        ).replace("font-family: Helvetica;", "font-family: Arial, sans-serif;")
        element.setAttribute("style", style)
    canvas.save(str(folder / f"otepleni-{period}.svg"))


if __name__ == "__main__":
    for key in data["periods"]:
        panel(key)
