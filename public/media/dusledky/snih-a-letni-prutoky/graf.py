"""Vykreslí grafy článku Zimní sníh a letní průtoky řek.

Převzatá čísla čte ze souboru data.json, roční údaje z měření ze souboru leta.json
a vlastní výpočty ze souboru vypocty.json. Vyžaduje ReportLab. Spuštění: python3 graf.py
"""

import datetime as dt
import json
from pathlib import Path

from reportlab.graphics import renderSVG
from reportlab.graphics.shapes import Circle, Drawing, Line, Polygon, PolyLine, Rect, String
from reportlab.lib.colors import HexColor

ROOT = Path(__file__).resolve().parent
DATA = json.loads((ROOT / "data.json").read_text(encoding="utf-8"))
OWN = json.loads((ROOT / "vypocty.json").read_text(encoding="utf-8"))
YEARS = json.loads((ROOT / "leta.json").read_text(encoding="utf-8"))
WHITE = HexColor("#ffffff")
INK, MUTED, GRID, PALE = [HexColor(v) for v in ("#16383b", "#455c62", "#dce5e2", "#aebfc0")]
TEAL, BLUE, RED, BROWN = [HexColor(v) for v in ("#096e73", "#3e5b7a", "#8f2d1a", "#8a5a2b")]
SAND = HexColor("#f3ece3")
WIDTH = 440


def cz(value, digits=0, sign=False):
    out = f"{value:+.{digits}f}" if sign else f"{value:.{digits}f}"
    return out.replace(".", ",").replace("-", "−")


def text(d, x, y, value, size=12, color=INK, bold=False, anchor="start"):
    d.add(String(x, y, value, fontName="Helvetica-Bold" if bold else "Helvetica", fontSize=size, fillColor=color, textAnchor=anchor))


def line(d, x1, y1, x2, y2, color=GRID, width=1, dash=None):
    if dash:  # Čárkovanou úsečku SVG výstup ReportLabu kreslí spolehlivě jen jako lomenou čáru.
        d.add(PolyLine([x1, y1, x2, y2], strokeColor=color, strokeWidth=width, strokeDashArray=dash))
    else:
        d.add(Line(x1, y1, x2, y2, strokeColor=color, strokeWidth=width))


def dot(d, x, y, color, r=5, hollow=False):
    d.add(Circle(x, y, r, fillColor=WHITE if hollow else color, strokeColor=color, strokeWidth=2 if hollow else 0))


def rect(d, x0, y0, x1, y1, color, hollow=False):
    d.add(Rect(min(x0, x1), min(y0, y1), abs(x1 - x0), abs(y1 - y0), fillColor=WHITE if hollow else color,
               strokeColor=color if hollow else None, strokeWidth=1.6 if hollow else 0))


def whisker(d, x0, x1, y, color, width=2):
    line(d, x0, y, x1, y, color, width)
    for x in (x0, x1):
        line(d, x, y - 5, x, y + 5, color, width)


def scale(lo, hi, start, end):
    return lambda v: start + (v - lo) * (end - start) / (hi - lo)


def canvas(height, title, subtitle):
    d = Drawing(WIDTH, height)
    d.add(Rect(0, 0, WIDTH, height, fillColor=WHITE, strokeColor=None))
    text(d, 14, height - 24, title, 16, bold=True)
    text(d, 14, height - 43, subtitle, 12, MUTED)
    return d


def yaxis(d, y, ticks, left, right, fmt=cz):
    for t in ticks:
        line(d, left, y(t), right, y(t), MUTED if t == 0 else GRID, 1.4 if t == 0 else 1)
        text(d, left - 6, y(t) - 4, fmt(t), 11, MUTED, anchor="end")


def xaxis(d, x, ticks, bottom, top, fmt=cz):
    for t in ticks:
        line(d, x(t), bottom, x(t), top, MUTED if t == 0 else GRID, 1.4 if t == 0 else 1)
        text(d, x(t), bottom - 15, fmt(t), 11, MUTED, anchor="middle")


def save(d, name, title, desc):
    svg = renderSVG.SVGCanvas((d.width, d.height))
    renderSVG.draw(d, svg, 0, 0)
    for tag, value in (("title", title), ("desc", desc)):
        svg.doc.getElementsByTagName(tag)[0].firstChild.data = value
    for node in svg.doc.getElementsByTagName("text"):
        node.setAttribute("style", node.getAttribute("style").replace(
            "font-family: Helvetica-Bold;", "font-family: Arial, sans-serif; font-weight: bold;").replace(
            "font-family: Helvetica;", "font-family: Arial, sans-serif;"))
    svg.save(str(ROOT / name))


def path(d, points, color, width=2, dash=None):
    d.add(PolyLine([v for p in points for v in p], strokeColor=color, strokeWidth=width, strokeDashArray=dash))


def band(d, xs, low, high, color):
    points = list(zip(xs, low)) + list(zip(xs, high))[::-1]
    d.add(Polygon([v for p in points for v in p], fillColor=color, strokeColor=None))


def vwhisker(d, x, y0, y1, color, width=2):
    line(d, x, y0, x, y1, color, width)
    for y in (y0, y1):
        line(d, x - 5, y, x + 5, y, color, width)


def range_row(d, x, y, item, color, hollow=False):
    lo, hi = item["interval95"]
    whisker(d, x(lo), x(min(hi, 60)), y, color)
    if hi > 60:  # Horní mez leží mimo osu, šipka to ukazuje.
        d.add(Polygon([x(60) + 8, y, x(60) - 1, y + 6, x(60) - 1, y - 6], fillColor=color, strokeColor=None))
    dot(d, x(item["zmena_procent"]), y, color, 5.5, hollow)


def vydra_summers():
    rows = {int(k): v for k, v in YEARS["vydra_leta_m3s"].items()}
    normal = OWN["vydra"]["prumer_1991_2020_m3s"]
    d = canvas(320, "Letní průtok Vydry v Modravě", "Průměr června, července a srpna, m³ za sekundu")
    y, x = scale(0, 8, 46, 258), scale(1931, 2025, 46, 420)
    yaxis(d, y, range(0, 9), 38, 428)
    for year, value in rows.items():
        rect(d, x(year) - 1.5, y(0), x(year) + 1.5, y(value), RED if value < 1.1 else PALE)
    for year in range(1940, 2021, 20):
        text(d, x(year), 28, str(year), 11, MUTED, anchor="middle")
    line(d, 38, y(normal), 428, y(normal), INK, 2, [6, 4])
    text(d, 46, y(7.3), f"čárkovaně průměr let 1991–2020: {cz(normal, 2)}", 12, bold=True)
    text(d, x(1950), y(1.04) + 86, "1950", 12, RED, True, "middle")
    text(d, x(1950), y(1.04) + 73, "1,04", 12, RED, True, "middle")
    line(d, x(1950), y(1.04) + 70, x(1950), y(1.04) + 4, RED, 1)
    text(d, 428, y(1.0) + 92, "2025", 12, RED, True, "end")
    text(d, 428, y(1.0) + 79, "1,00", 12, RED, True, "end")
    line(d, x(2025), y(1.0) + 76, x(2025), y(1.0) + 4, RED, 1)
    text(d, 14, 8, "Každý sloupec je jedno změřené léto. Roky 1941–1948 chybějí.", 11, MUTED)
    save(d, "vydra-leta.svg", "Letní průtok Vydry v Modravě v letech 1931–2025",
         "Sloupcový graf 87 úplně změřených let. Nejnižší průměr 1,00 m³ za sekundu má rok 2025, druhý nejnižší 1,04 rok 1950. Průměr let 1991–2020 je 2,67.")


def vydra_event():
    event = YEARS["vydra_2025"]
    start = dt.date(2024, 11, 1).toordinal()
    end = dt.date(2025, 8, 31).toordinal()
    x = scale(start, end, 48, 424)
    at = lambda stamp: x(dt.date.fromisoformat(stamp).toordinal())
    d = canvas(600, "Zima 2024/2025 a léto 2025 na Vydře", "Skutečný průběh a obvyklý stav let 1991–2020")

    text(d, 14, 528, "A. Voda ve sněhu, Filipova Huť (mm)", 12, bold=True)
    y = scale(0, 300, 388, 516)
    rows = event["snih"]
    band(d, [at(r[0]) for r in rows], [y(r[2]) for r in rows], [y(r[4]) for r in rows], SAND)
    yaxis(d, y, (0, 100, 200, 300), 42, 428)
    path(d, [(at(r[0]), y(r[3])) for r in rows], MUTED, 1.8, [5, 3])
    path(d, [(at(r[0]), y(r[1])) for r in rows], BLUE, 2.4)
    for r in rows:
        dot(d, at(r[0]), y(r[1]), BLUE, 2.6)
    text(d, at("2025-05-08"), y(235), "obvykle", 12, MUTED, True)
    text(d, at("2025-02-06"), y(66), "2025", 12, BLUE, True)

    text(d, 14, 356, "B. Srážky za měsíc, Filipova Huť (mm)", 12, bold=True)
    y = scale(0, 150, 246, 344)
    yaxis(d, y, (0, 50, 100, 150), 42, 428)
    for month, value, usual in event["srazky"]:
        a = dt.date.fromisoformat(f"{month}-01")
        mid = x(a.toordinal() + 14.5)
        rect(d, mid - 14, y(0), mid + 14, y(value), TEAL)
        line(d, mid - 17, y(usual), mid + 17, y(usual), INK, 2.4)

    text(d, 14, 214, "C. Průtok Vydry v Modravě (m³/s)", 12, bold=True)
    y = scale(0, 12, 46, 202)
    rows = event["prutok"]
    week = lambda k, i: sum(r[k] for r in rows[max(0, i - 3):i + 4]) / len(rows[max(0, i - 3):i + 4])
    xs = [at(r[0]) for r in rows]
    band(d, xs, [y(week(2, i)) for i in range(len(rows))], [y(week(4, i)) for i in range(len(rows))], SAND)
    yaxis(d, y, (0, 3, 6, 9, 12), 42, 428)
    path(d, [(xs[i], y(week(3, i))) for i in range(len(rows))], MUTED, 1.8, [5, 3])
    path(d, [(xs[i], y(min(12, week(1, i)))) for i in range(len(rows))], RED, 2.4)
    text(d, at("2025-05-20"), y(6.6), "obvykle", 12, MUTED, True)
    text(d, at("2025-04-12"), y(0.45), "2025", 12, RED, True)
    names = ["11", "12", "1", "2", "3", "4", "5", "6", "7", "8"]
    for (month, *_), name in zip(event["srazky"], names):
        mid = x(dt.date.fromisoformat(f"{month}-01").toordinal() + 14.5)
        for base in (373, 231, 31):
            text(d, mid, base, name, 11, MUTED, anchor="middle")
    text(d, 14, 8, "Čísla pod osami jsou měsíce, první dva patří roku 2024.", 11, MUTED)
    save(d, "vydra-2025.svg", "Zima 2024/2025 a léto 2025 na Vydře",
         "Tři grafy na společné časové ose. Zásoba vody ve sněhu nepřekročila 50 mm a začátkem března zmizela, obvykle tehdy dosahuje 179 mm. Srážky byly od prosince do srpna každý měsíc pod průměrem. Průtok zůstal od dubna do srpna hluboko pod obvyklým rozpětím.")


def scheme():
    d = canvas(500, "Jak zimní sníh dojde do letní řeky", "Kroky, které rozhodly v českých horách")

    def box(x0, y0, w, h, lines, color, fill=WHITE, bold_first=True):
        d.add(Rect(x0, y0, w, h, rx=6, ry=6, fillColor=fill, strokeColor=color, strokeWidth=1.8))
        top = y0 + h / 2 + (len(lines) - 1) * 7.5 - 4
        for i, value in enumerate(lines):
            text(d, x0 + w / 2, top - i * 15, value, 12, INK, bold_first and i == 0, "middle")

    def arrow(points, color=MUTED, dash=None, width=2.2):
        path(d, points, color, width, dash)
        (x0, y0), (x1, y1) = points[-2:]
        if abs(x1 - x0) > abs(y1 - y0):
            s = 1 if x1 > x0 else -1
            tip = [x1 + 7 * s, y1, x1 - 2 * s, y1 + 6, x1 - 2 * s, y1 - 6]
        else:
            s = 1 if y1 > y0 else -1
            tip = [x1, y1 + 7 * s, x1 - 6, y1 - 2 * s, x1 + 6, y1 - 2 * s]
        d.add(Polygon(tip, fillColor=color, strokeColor=None))

    box(14, 384, 196, 58, ["Mrazivá zima", "srážky leží jako sníh"], BLUE)
    box(230, 384, 196, 58, ["Mírná zima", "prší, sníh průběžně taje"], RED)
    box(14, 286, 196, 58, ["Jarní tání", "voda přijde v dubnu a květnu"], BLUE)
    box(230, 286, 196, 58, ["Odtok už v zimě", "na jaře není co tát"], RED)
    arrow([(112, 384), (112, 353)], BLUE)
    arrow([(328, 384), (328, 353)], RED)
    box(14, 180, 196, 66, ["Podzemní voda", "část tající vody se vsákne", "a do řeky prosakuje týdny"], TEAL, SAND)
    arrow([(112, 286), (112, 255)], BLUE)
    arrow([(328, 286), (328, 213), (219, 213)], RED, [5, 3])
    text(d, 336, 246, "doplní se méně", 12, RED, True)
    box(14, 66, 412, 58, ["Letní průtok", "zbytek ze sněhu, podzemní voda a hlavně letní déšť"], INK)
    arrow([(112, 180), (112, 133)], TEAL)
    box(230, 154, 92, 34, ["Letní déšť"], TEAL)
    arrow([(276, 154), (276, 133)], TEAL, width=6)
    box(334, 154, 92, 34, ["Výpar"], BROWN)
    arrow([(380, 154), (380, 133)], BROWN)
    text(d, 14, 38, "Tloušťka šipky letního deště naznačuje jeho převahu, měřítko nemá.", 11, MUTED)
    text(d, 14, 22, "Čárkovaná šipka značí oslabené doplňování. Výpar vodu odebírá.", 11, MUTED)
    save(d, "cesta.svg", "Jak zimní sníh dojde do letní řeky",
         "Schéma. Po mrazivé zimě taje sníh v dubnu a květnu a část vody doplní podzemní zásobu, z níž řeka čerpá v létě. Po mírné zimě voda odteče už během zimy a zásoba se doplní méně. Letní průtok určuje hlavně letní déšť, výpar vodu odebírá.")


def rain_and_snow():
    rows = YEARS["roky"]["135000"]
    base = OWN["vydra"]
    snow = sorted(r["snih_max_mm"] for r in rows.values())
    low, high = snow[11], snow[-12]
    d = canvas(420, "Letní déšť, zimní sníh a průtok Vydry", "Každá značka je jedno léto, 1981–2025")
    x, y = scale(30, 170, 52, 422), scale(20, 240, 62, 340)
    yaxis(d, y, (50, 100, 150, 200), 46, 428, lambda v: f"{v} %")
    xaxis(d, x, (50, 100, 150), 62, 340, lambda v: f"{v} %")
    text(d, 14, 354, "Letní průtok (100 % = průměr 1991–2020)", 11, MUTED)
    text(d, 237, 30, "Déšť od června do srpna (100 % = průměr 1991–2020)", 11, MUTED, anchor="middle")
    labels = {"2025": (9, -5), "2014": (8, -2), "2020": (5, -14), "2015": (9, -4)}
    for year, r in rows.items():
        px = x(100 * r["srazky_6_8_mm"] / base["srazky_6_8_prumer_mm"])
        py = y(100 * r["q_6_8"] / base["prumer_1991_2020_m3s"])
        if r["snih_max_mm"] <= low:
            dot(d, px, py, RED, 5.5)
        elif r["snih_max_mm"] >= high:
            dot(d, px, py, BLUE, 5, True)
        else:
            dot(d, px, py, PALE, 3.5)
        if year in labels:
            dx, dy = labels[year]
            text(d, px + dx, py + dy, year, 11, INK, year == "2025")
    dot(d, 22, 12, RED, 5.5)
    text(d, 32, 8, "málo sněhu", 12)
    dot(d, 118, 12, BLUE, 5, True)
    text(d, 128, 8, "hodně sněhu", 12)
    dot(d, 222, 12, PALE, 3.5)
    text(d, 231, 8, "zimy mezi nimi", 12)
    save(d, "dest-a-snih.svg", "Letní déšť, zimní sníh a průtok Vydry v letech 1981–2025",
         "Bodový graf 45 let. Průtok roste s letním deštěm. Léta po zimách s málo sněhu leží při stejném dešti většinou níž než léta po zimách bohatých. Nejníže je rok 2025 s 74 procenty deště a 37 procenty průtoku.")


def months():
    groups, same = OWN["skupiny"]["vsechna_povodi"], OWN["pri_stejnem_desti"]
    d = canvas(446, "O kolik méně vody po zimě s málo sněhem", "Deset českých horských povodí, 1981–2025")
    x = scale(-70, 60, 134, 424)

    def panel(title, rows, top):
        text(d, 14, top, title, 12, bold=True)
        bottom = top - 18 - 30 * len(rows)
        xaxis(d, x, (-60, -40, -20, 0, 20, 40), bottom, top - 10, lambda v: cz(v, 0, True) if v else "0")
        for i, (label, item, color, hollow) in enumerate(rows):
            py = top - 29 - 30 * i
            text(d, 14, py - 4, label, 12)
            range_row(d, x, py, item, color, hollow)
            value = cz(item["zmena_procent"], 0, True) if abs(item["zmena_procent"]) >= 0.5 else "0"
            text(d, x(item["zmena_procent"]), py + 9, value, 11, color, True, "middle")

    panel("A. Přímé srovnání chudých a bohatých zim (%)", [
        ("duben a květen", groups["q_4_5"], BLUE, False), ("červen", groups["q_6"], BLUE, False),
        ("červenec", groups["q_7"], BLUE, False), ("srpen", groups["q_8"], BLUE, False)], 378)
    panel("B. Výpočet pro celé léto, červen až srpen (%)", [
        ("málo sněhu,", same["vsechna_povodi"]["q_6_8"]["snih_chuda_proti_bohate"], RED, True),
        ("málo sněhu,", same["zapad"]["snih_chuda_proti_bohate"], RED, True),
        ("poloviční déšť", same["vsechna_povodi"]["q_6_8"]["letni_dest_polovicni"], TEAL, True)], 198)
    for i, value in enumerate(("stejný déšť", "stejný déšť, západ")):
        text(d, 14, 198 - 29 - 30 * i - 16, value, 11, MUTED)
    text(d, 14, 40, "Plné body: rozdíl spočítaný přímo z měření.", 11, MUTED)
    text(d, 14, 24, "Prázdné body: odhad výpočtu, který odděluje sníh od deště.", 11, MUTED)
    text(d, 14, 8, "Vodorovné čáry: 95% interval.", 11, MUTED)
    save(d, "mesice.svg", "Rozdíl průtoku po zimách s málo a s hodně sněhem",
         "Po chudé zimě teče v dubnu a květnu o 51 procent méně vody než po bohaté, v červnu o 24 procent méně, v červenci a srpnu rozdíl není průkazný. Při stejném dešti je celé léto o 12 procent slabší, v západních horách o 17 procent. Poloviční letní déšť snižuje průtok o 47 procent.")


def basins():
    groups = OWN["skupiny"]["povodi"]
    d = canvas(560, "Jarní a letní průtok po zimě s málo sněhem", "Rozdíl proti zimám s hodně sněhem, v procentech")
    x = scale(-80, 60, 128, 418)
    xaxis(d, x, (-80, -60, -40, -20, 0, 20, 40, 60), 66, 488, lambda v: cz(v, 0, True) if v else "0")
    py = 474
    last = None
    for code, item in groups.items():
        info = YEARS["povodi"][code]
        if info["oblast"] != last:
            last = info["oblast"]
            text(d, 14, py - 4, "Západ: Šumava, Krušné hory, Krkonoše" if last == "západ" else "Východ: Jeseníky a Beskydy", 12, MUTED, True)
            py -= 24
        text(d, 14, py - 9, info["tok"], 12, bold=True)
        range_row(d, x, py, item["q_4_5"], BLUE)
        range_row(d, x, py - 14, item["q_6_8"], RED, True)
        py -= 35
    dot(d, 22, 34, BLUE, 5.5)
    text(d, 33, 30, "duben a květen", 12)
    dot(d, 150, 34, RED, 5.5, True)
    text(d, 161, 30, "červen až srpen", 12)
    text(d, 14, 10, "Čáry jsou 95% intervaly, šipka značí, že interval pokračuje za okraj.", 11, MUTED)
    save(d, "povodi.svg", "Jarní a letní průtok deseti povodí po zimě s málo sněhem",
         "Bodový graf. Jarní průtok je po chudé zimě nižší ve všech deseti povodích, o 34 až 62 procent. Letní průtok je průkazně nižší jen na Vydře, Teplé Vltavě, Rolavě a Úpě, na východě rozdíl průkazný není.")


def trends():
    series, slopes = OWN["prumer_povodi_podle_roku"], OWN["trendy_1981_2025"]
    d = canvas(690, "Sníh, déšť a průtoky v letech 1981–2025", "Průměr deseti povodí, 100 % = průměr 1991–2020")
    x = scale(1981, 2025, 52, 420)
    panels = [("snih_max_mm", "A. Největší zásoba vody ve sněhu", BLUE, 300, 100), ("srazky_6_8_mm", "B. Letní déšť", TEAL, 200, 100),
              ("q_4_5", "C. Průtok v dubnu a květnu", INK, 200, 100), ("q_6_8", "D. Průtok od června do srpna", RED, 240, 100)]
    top = 624
    for key, title, color, limit, step in panels:
        info = slopes[key]
        y = scale(0, limit, top - 118, top - 22)
        text(d, 14, top, title, 12, bold=True)
        lo, hi = info["interval95"]
        text(d, 14, top - 15, f"za deset let {cz(info['procentni_body_za_desetileti'], 0, True)} % průměru ({cz(lo, 0, True)} až {cz(hi, 0, True)})", 11, MUTED)
        yaxis(d, y, range(0, limit + 1, step), 46, 428, lambda v: f"{v}")
        values = {int(k): v for k, v in series[key].items()}
        path(d, [(x(k), y(min(v, limit))) for k, v in values.items()], PALE, 1.2)
        for k, v in values.items():
            dot(d, x(k), y(min(v, limit)), color, 2.6)
        slope = info["procentni_body_za_desetileti"] / 10
        middle = sorted(values.values())[len(values) // 2]
        path(d, [(x(k), y(middle + slope * (k - 2003))) for k in (1981, 2025)], color, 2.4, None if info["p"] < 0.05 else [6, 4])
        for k in (1985, 1995, 2005, 2015, 2025):
            text(d, x(k), top - 132, str(k), 11, MUTED, anchor="middle")
        top -= 157
    text(d, 14, 8, "Plná přímka: průkazná změna. Čárkovaná: změna neprokázaná.", 11, MUTED)
    save(d, "vyvoj.svg", "Vývoj sněhu, deště a průtoků v deseti českých horských povodích",
         "Čtyři časové grafy. Zásoba vody ve sněhu klesala o 17 procent průměru za deset let, jarní průtok o 13 a letní průtok o 10. Letní déšť se průkazně nezměnil.")


def dam():
    rows = OWN["lipno_leto_m3s"]
    years = ("2003", "2015", "2017", "2018", "2019", "2025")
    d = canvas(330, "Vltava pod Lipnem v suchých létech", "Průměr června až srpna ve Vyšším Brodě, m³/s")
    y = scale(0, 12, 60, 268)
    yaxis(d, y, range(0, 13, 3), 38, 428)
    for i, year in enumerate(years):
        mid = 74 + i * 64
        natural, real = rows[year]["prirozeny"], rows[year]["skutecny"]
        rect(d, mid - 24, y(0), mid - 2, y(natural), BLUE, True)
        rect(d, mid + 2, y(0), mid + 24, y(real), TEAL)
        text(d, mid - 13, y(natural) + 5, cz(natural, 1), 11, BLUE, True, "middle")
        text(d, mid + 13, y(real) + 5, cz(real, 1), 11, TEAL, True, "middle")
        text(d, mid, 44, year, 12, anchor="middle")
    rect(d, 16, 10, 30, 22, BLUE, True)
    text(d, 36, 11, "bez nádrže a odběrů (výpočet)", 12)
    rect(d, 236, 10, 250, 22, TEAL)
    text(d, 256, 11, "skutečný průtok (měření)", 12)
    save(d, "lipno.svg", "Vltava ve Vyšším Brodě se zásobou Lipna a bez ní",
         "Dvojice sloupců pro šest suchých let. V roce 2025 by přirozeně teklo 3,8 m³ za sekundu, skutečně teklo 7,2. Ve všech šesti letech byl skutečný průtok o 45 až 106 procent vyšší.")


def alps():
    rows = DATA["alpy_nadmorska_vyska"]["procent"]
    d = canvas(270, "Kdy po zimě s málo sněhem klesne i řeka", "Podíl sněhových such v Rakousku a Švýcarsku, %")
    x = scale(0, 40, 172, 416)
    xaxis(d, x, (0, 10, 20, 30, 40), 46, 208)
    for i, (label, value) in enumerate(rows.items()):
        py = 190 - i * 40
        parts = label.split(" bez ")
        text(d, 14, py - (4 if len(parts) == 1 else -3), parts[0], 12)
        if len(parts) > 1:
            text(d, 14, py - 12, "bez ledovců", 12)
        rect(d, x(0), py - 11, x(value), py + 11, BLUE if value > 4 else PALE)
        text(d, x(value) + 6, py - 4, "méně než 4" if value == 4 else str(value), 12, INK, True)
    text(d, 14, 8, "Zjištěné případy z let 1961–2020 ve 149 povodích.", 11, MUTED)
    save(d, "alpy.svg", "Podíl sněhových such, po nichž přišlo sucho v řece, podle nadmořské výšky",
         "Vodorovné sloupce. Pod 1300 metry méně než 4 procenta, mezi 1300 a 1600 metry 23 procent, nad 1900 metry 29 procent a v povodích bez ledovců v této výšce 37 procent.")


def human():
    rows = DATA["lidsky_vliv_na_snih"]["povodi"]
    d = canvas(330, "Kolik sněhu ubylo vlivem člověka", "Březnová zásoba, % za deset let, 1981–2020")
    x = scale(-12, 0, 92, 416)
    xaxis(d, x, range(-12, 1, 2), 62, 270)
    for i, r in enumerate(rows):
        py = 252 - i * 34
        text(d, 14, py - 4, r["nazev"], 12, bold=True)
        lo = -11.4 if r["od"] is None else r["od"]
        rect(d, x(lo), py - 9, x(r["do"]), py + 9, RED, not r["shoda"])
        if r["od"] is None:
            d.add(Polygon([x(lo) - 9, py, x(lo) + 1, py + 9, x(lo) + 1, py - 9], fillColor=RED, strokeColor=None))
        label = "víc než 10" if r["od"] is None else f"{cz(-r['do'])} až {cz(-r['od'])}"
        right = r["do"] < -5
        text(d, x(r["do"]) + 8 if right else x(lo) - 8, py - 4, f"úbytek {label} %", 12, anchor="start" if right else "end")
    rect(d, 16, 26, 30, 38, RED)
    text(d, 36, 27, "odhady se shodují na úbytku", 12)
    rect(d, 220, 26, 234, 38, RED, True)
    text(d, 240, 27, "odhady se neshodují", 12)
    text(d, 14, 8, "Šířka obdélníku je krok barevné stupnice, z níž jsme četli.", 11, MUTED)
    save(d, "podil-cloveka.svg", "Změna březnového sněhu připsaná lidskému vlivu v šesti evropských povodích",
         "Visla úbytek větší než 10 procent za deset let, Odra 7 až 8, Dunaj 6 až 7, Rhôna a Pád 3 až 4, Rýn 2 až 3 procenta. Shoda odhadů je u Visly a Dunaje. Labe v mapě chybí.")


def outlook():
    snow, runoff = DATA["vyhled_ceske_hory"], DATA["vyhled_jarni_odtok"]["procent"]
    d = canvas(420, "Sníh a jarní průtok na konci století", "Změna proti nedávné minulosti, v procentech")
    x = scale(-80, 0, 138, 408)
    text(d, 14, 352, "A. Největší zásoba sněhu v českých horách", 12, bold=True)
    xaxis(d, x, range(-80, 1, 20), 236, 342)
    for i, (label, key) in enumerate((("nízké emise", "RCP2.6"), ("velmi vysoké emise", "RCP8.5"))):
        py = 324 - i * 32
        text(d, 14, py - 4, label, 12)
        dot(d, x(snow["procent"][key]), py, BLUE, 6, True)
        text(d, x(snow["procent"][key]) + 11, py - 4, cz(snow["procent"][key]), 12, BLUE, True)
    lo, hi = snow["nejmirnejsi_a_nejtezsi_vypocet"]
    text(d, 14, 256, "všechny výpočty", 12)
    whisker(d, x(hi), x(lo), 260, BLUE)
    text(d, 14, 194, "B. Odtok od dubna do července, úbytkem sněhu", 12, bold=True)
    xaxis(d, x, range(-80, 1, 20), 50, 184)
    for i, (label, value) in enumerate(runoff.items()):
        py = 168 - i * 30
        text(d, 14, py - 4, label, 12)
        line(d, x(0), py, x(value), py, RED, 2)
        dot(d, x(value), py, RED, 6, True)
        text(d, x(value) - 11, py - 4, cz(value, 1), 12, RED, True, "end")
    text(d, 14, 8, "Všechny body jsou výpočty. Část B: střední emise, bez rozpětí.", 11, MUTED)
    save(d, "vyhled.svg", "Výhled sněhu v českých horách a jarního odtoku evropských řek",
         "Zásoba sněhu v českých horách klesne podle scénáře nízkých emisí o 29 procent, podle velmi vysokých o 68, jednotlivé výpočty dávají úbytek 13 až 76. Jarní odtok způsobený úbytkem sněhu klesne při středních emisích na Dunaji o 41 procent, na Pádu o 40,5, na Volze o 39,5 a na Rýně o 33.")


if __name__ == "__main__":
    for draw in (vydra_summers, vydra_event, scheme, rain_and_snow, months, basins, trends, dam, alps, human, outlook):
        draw()
