"""Vykreslí grafy článku Co se stane s globální teplotou, když čisté emise CO₂ klesnou na nulu?

Všechna čísla čte ze souboru data.json, který vedle něj leží a který připravil skript vypocet.py.
U každé skupiny hodnot je v něm původní práce nebo datový soubor.
Vyžaduje ReportLab. Spuštění: python3 graf.py
"""

import json
from pathlib import Path
from statistics import mean, median

from reportlab.graphics import renderSVG
from reportlab.graphics.shapes import Circle, Drawing, Line, Polygon, PolyLine, Rect, String
from reportlab.lib.colors import HexColor

ROOT = Path(__file__).resolve().parent
DATA = json.loads((ROOT / "data.json").read_text(encoding="utf-8"))
WHITE = HexColor("#ffffff")
INK, MUTED, GRID, PALE = [HexColor(v) for v in ("#16383b", "#455c62", "#dce5e2", "#b9cfd0")]
# Barva i tvar značky drží typ modelu ve všech grafech stejný.
KIND = {"ESM": HexColor("#2f6f9f"), "EMIC": HexColor("#c2571a")}
KIND_LIGHT = {"ESM": HexColor("#8db3cf"), "EMIC": HexColor("#e2ab8c")}
OBS = HexColor("#8a5a2b")
CO2_ONLY, ALL = HexColor("#096e73"), HexColor("#8f2d1a")
CO2_BAND, ALL_BAND = HexColor("#cfe3e3"), HexColor("#efd8d2")
WIDTH = 440
MODELS = DATA["zecmip"]["1000"]["models"]


def cz(value, digits=2, sign=True):
    value = round(value, digits) + 0.0
    out = f"{value:+.{digits}f}" if sign and value else f"{value:.{digits}f}"
    return out.replace(".", ",").replace("-", "−")


def text(d, x, y, value, size=12, color=INK, bold=False, anchor="start"):
    d.add(String(x, y, value, fontName="Helvetica-Bold" if bold else "Helvetica",
                 fontSize=size, fillColor=color, textAnchor=anchor))


def line(d, x1, y1, x2, y2, color=GRID, width=1, dash=None):
    if dash:  # u prvku Line se přerušování do SVG nepřenese
        path(d, [(x1, y1), (x2, y2)], color, width, dash)
    else:
        d.add(Line(x1, y1, x2, y2, strokeColor=color, strokeWidth=width))


def path(d, points, color, width=1.4, dash=None):
    d.add(PolyLine([v for p in points for v in p], strokeColor=color, strokeWidth=width, strokeDashArray=dash,
                   strokeLineJoin=1, fillColor=None))


def mark(d, x, y, kind, r=4.6):
    """Složitý model je plný kruh, zjednodušený model kosočtverec."""
    if kind == "ESM":
        d.add(Circle(x, y, r, fillColor=KIND[kind], strokeColor=WHITE, strokeWidth=1))
    else:
        r += 1
        d.add(Polygon([x, y + r, x + r, y, x, y - r, x - r, y], fillColor=KIND[kind], strokeColor=WHITE, strokeWidth=1))


def ring(d, x, y, color, r=5.5):
    d.add(Circle(x, y, r, fillColor=WHITE, strokeColor=color, strokeWidth=2.2))


def whisker(d, x1, x2, y, color, width=2, tip=5):
    line(d, x1, y, x2, y, color, width)
    for x in (x1, x2):
        line(d, x, y - tip, x, y + tip, color, width)


def canvas(height, title, subtitle=None):
    d = Drawing(WIDTH, height)
    d.add(Rect(0, 0, WIDTH, height, fillColor=WHITE, strokeColor=None))
    text(d, 14, height - 24, title, 16, bold=True)
    if subtitle:
        text(d, 14, height - 43, subtitle, 12, MUTED)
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


def scale(lo, hi, left, right):
    return lambda value: left + (value - lo) * (right - left) / (hi - lo)


def grid_x(d, x, ticks, bottom, top, digits=1, unit="", sign=True):
    for tick in ticks:
        line(d, x(tick), bottom, x(tick), top, MUTED if tick == 0 else GRID, 1.4 if tick == 0 else 1)
        text(d, x(tick), bottom - 16, cz(tick, digits, sign) + unit, 11, MUTED, anchor="middle")


def grid_y(d, y, ticks, left, right, digits=1, sign=True):
    for tick in ticks:
        line(d, left, y(tick), right, y(tick), MUTED if tick == 0 else GRID, 1.4 if tick == 0 else 1)
        text(d, left - 6, y(tick) - 4, cz(tick, digits, sign), 11, MUTED, anchor="end")


def years(d, x, ticks, bottom, label, label_x):
    for tick in ticks:
        line(d, x(tick), bottom, x(tick), bottom - 4, MUTED)
        text(d, x(tick), bottom - 17, str(tick), 11, MUTED, anchor="middle")
    text(d, label_x, bottom - 33, label, 11, MUTED, anchor="middle")


def legend_kind(d, y, lines=False):
    for x, kind, label in ((14, "ESM", "složitý model (ESM)"), (190, "EMIC", "zjednodušený model (EMIC)")):
        if lines:
            line(d, x, y + 4, x + 20, y + 4, KIND[kind], 2, None if kind == "ESM" else [5, 3])
        else:
            mark(d, x + 10, y + 4, kind)
        text(d, x + 26, y, label, 11, MUTED)


def spread_labels(items, gap):
    """Rozestoupí popisky podél svislé osy tak, aby se nepřekrývaly."""
    items = sorted(items, key=lambda i: i[0])
    out = []
    for y, value in items:
        out.append([max(y, out[-1][0] + gap) if out else y, value])
    shift = mean(o[0] for o in out) - mean(i[0] for i in items)
    return [(y - shift, value) for y, value in out]


def main_result():
    rows = sorted(MODELS, key=lambda r: -r["table5_zec50"])
    values = [r["table5_zec50"] for r in rows]
    avg = mean(values)
    sd = (sum((v - avg) ** 2 for v in values) / (len(values) - 1)) ** 0.5
    d = canvas(570, "Po 50 letech bez emisí se teplota mění málo", "Změna globální teploty oproti chvíli, kdy emise CO₂ skončily")
    x = scale(-0.5, 0.5, 130, 420)
    top, bottom = 508, 96
    d.add(Rect(x(avg - sd), bottom, x(avg + sd) - x(avg - sd), top - bottom, fillColor=HexColor("#edf3f2"), strokeColor=None))
    grid_x(d, x, (-0.4, -0.2, 0, 0.2, 0.4), bottom, top, 1, " °C")
    line(d, x(avg), bottom, x(avg), top, INK, 1.6, [5, 3])
    for i, r in enumerate(rows):
        y, v = 496 - 22.4 * i, r["table5_zec50"]
        text(d, 14, y - 4, r["model"], 11.5)
        line(d, x(0), y, x(v), y, KIND_LIGHT[r["type"]], 2)
        mark(d, x(v), y, r["type"])
        right = v >= 0
        text(d, x(v) + (9 if right else -9), y - 4, cz(v), 11, INK, True, "start" if right else "end")
    legend_kind(d, 54)
    text(d, 14, 34, f"Čárkovaně průměr {cz(avg)} °C, šedý pruh jedna směrodatná odchylka ({cz(sd, 2, False)} °C).", 10.5, MUTED)
    text(d, 14, 14, "Data: MacDougall a kol. 2020, tabulka 5 (CC BY 4.0). Graf: Klimatologie.eu.", 10.5, MUTED)
    save(d, "hlavni-vysledek.svg", "Změna globální teploty 50 let po zastavení emisí CO₂ v osmnácti modelech",
         f"Průměr osmnácti modelů je {cz(avg)} °C a směrodatná odchylka {cz(sd, 2, False)} °C. Nejvíc se ochlazuje model "
         f"{rows[-1]['model']} ({cz(values[-1])} °C), nejvíc se dál otepluje model {rows[0]['model']} ({cz(values[0])} °C). "
         f"Ochlazení vychází v {sum(v < 0 for v in values)} modelech, oteplení v {sum(v > 0 for v in values)}.")


def box(d, y, h, title, lines):
    color = KIND["ESM"]
    d.add(Rect(14, y, 412, h, fillColor=WHITE, strokeColor=color, strokeWidth=1.6, rx=6, ry=6))
    text(d, 24, y + h - 19, title, 13, color, True)
    for i, value in enumerate(lines):
        text(d, 24, y + h - 37 - 15.5 * i, value, 12)


def arrow(d, top, bottom):
    line(d, 220, top, 220, bottom + 6, MUTED, 1.6)
    d.add(Polygon([220, bottom, 215, bottom + 8, 225, bottom + 8], fillColor=MUTED, strokeColor=None))


def calculation():
    m = next(r for r in MODELS if r["model"] == "CanESM5")
    after = m["warming_at_stop"] + m["zec50"]
    steps = (
        ("1. Zadání: CO₂ v ovzduší roste o 1 % ročně",
         ["Ostatní plyny, aerosoly i využití půdy zůstávají", "jako v roce 1850."]),
        ("2. Zastavení po 1 000 miliardách tun uhlíku",
         ["Model sám počítá, kolik uhlíku pohltila souš a oceán.",
          f"V příkladu, modelu CanESM5, k tomu dojde v 61. roce,", f"při {cz(m['co2_at_stop'], 0, False)} ppm CO₂ v ovzduší."]),
        ("3. Teplota při zastavení",
         ["Průměr 20 let kolem tohoto roku v běhu, kde CO₂", f"roste dál. V příkladu {cz(m['warming_at_stop'])} °C proti předprůmyslové době."]),
        ("4. Další desítky let bez emisí",
         ["Souš a oceán odebírají CO₂ z ovzduší. V příkladu ho", f"za 50 let ubylo {cz(-m['co2_series'][5], 0, False)} ppm."]),
        ("5. Teplota 50 let po zastavení",
         ["Průměr 40. až 59. roku bez emisí.", f"V příkladu {cz(after)} °C proti předprůmyslové době."]),
        ("6. Výsledek modelu",
         [f"{cz(after, 2, False)} − {cz(m['warming_at_stop'], 2, False)} = {cz(m['zec50'])} °C. Stejně se počítá",
          "každý z 18 modelů. Pak se vezme průměr a rozpětí."]),
    )
    heights = [32 + 15.5 * len(s[1]) for s in steps]
    height = sum(heights) + 20 * 5 + 84.5
    d = canvas(height, "Jak vznikne jedno číslo projekce")
    y = height - 42
    for i, ((title, lines), h) in enumerate(zip(steps, heights)):
        box(d, y - h, h, title, lines)
        y -= h
        if i < len(steps) - 1:
            arrow(d, y, y - 20)
            y -= 20
    text(d, 14, 14, "Postup podle Jones a kol. 2019 a MacDougall a kol. 2020, oddíl 2.3.", 10.5, MUTED)
    save(d, "vypocet.svg", "Schéma výpočtu změny teploty po zastavení emisí CO₂",
         "V modelu roste CO₂ o 1 % ročně, dokud lidstvo nevypustí 1 000 miliard tun uhlíku. Potom jsou emise nulové. Změna "
         "teploty je rozdíl průměru 40. až 59. roku po zastavení a průměru 20 let kolem zastavení. "
         f"U modelu CanESM5 vychází {cz(after, 2, False)} − {cz(m['warming_at_stop'], 2, False)} = {cz(m['zec50'])} °C.")


def panel_lines(d, rows, key, x, y, xs):
    for kind in ("EMIC", "ESM"):
        for r in rows:
            if r["type"] == kind and r.get(key):
                path(d, [(x(t), y(v)) for t, v in zip(xs, r[key])], KIND_LIGHT[kind], 1.3, None if kind == "ESM" else [5, 3])
    series = [r[key] for r in rows if r.get(key)]
    mid = [median(s[i] for s in series) for i in range(len(xs))]
    path(d, [(x(t), y(v)) for t, v in zip(xs, mid)], INK, 3)
    return mid, len(series)


def carbon_and_heat():
    xs = [0, *range(10, 91, 10)]
    d = canvas(610, "Ubývá CO₂ i tepla ukládaného v oceánu")
    x = scale(0, 90, 58, 390)
    text(d, 14, 560, "A. Úbytek CO₂ v ovzduší od zastavení (ppm)", 13, INK, True)
    y1 = scale(-125, 0, 352, 542)
    grid_y(d, y1, (-120, -80, -40, 0), 58, 390, 0)
    co2, n1 = panel_lines(d, MODELS, "co2_series", x, y1, xs)
    text(d, 396, y1(co2[-1]) - 4, cz(co2[-1], 0), 12, INK, True)
    years(d, x, (0, 30, 60, 90), 346, "roky od zastavení emisí", 224)
    text(d, 14, 288, "B. Teplo, které Země přijímá navíc (W/m²)", 13, INK, True)
    y2 = scale(-0.25, 2, 104, 270)
    grid_y(d, y2, (0, 0.5, 1, 1.5, 2), 58, 390, 1, False)
    heat, n2 = panel_lines(d, MODELS, "heat_series", x, y2, xs)
    text(d, 396, y2(heat[-1]) - 4, cz(heat[-1], 1, False), 12, INK, True)
    years(d, x, (0, 30, 60, 90), 98, "roky od zastavení emisí", 224)
    line(d, 14, 48, 34, 48, INK, 3)
    text(d, 40, 44, f"prostřední model (medián, A: {n1} modelů, B: {n2} modelů)", 11, MUTED)
    legend_kind(d, 28, True)
    text(d, 14, 10, "Data: Tarshish a kol. 2026 (CC BY 4.0), model po modelu. Graf: Klimatologie.eu.", 10.5, MUTED)
    save(d, "co2-a-teplo.svg", "Úbytek CO₂ v ovzduší a toku tepla do oceánu po zastavení emisí",
         f"Po 50 letech bez emisí je v ovzduší v mediánu o {cz(-co2[5], 0, False)} ppm CO₂ méně a po 90 letech "
         f"o {cz(-co2[-1], 0, False)} ppm méně než při zastavení. Přebytek energie, který Země ukládá hlavně do oceánu, klesl "
         f"v mediánu z {cz(heat[0], 1, False)} na {cz(heat[5], 1, False)} a pak na {cz(heat[-1], 1, False)} W/m².")


def time_course():
    xs = [0, *range(10, 91, 5)]
    d = canvas(480, "Teplota kolísá kolem hodnoty při zastavení", "Změna globální teploty od konce emisí CO₂ (°C), 18 modelů")
    x, y = scale(0, 90, 48, 330), scale(-0.8, 0.45, 106, 418)
    grid_y(d, y, (-0.8, -0.6, -0.4, -0.2, 0, 0.2, 0.4), 48, 330)
    labels = []
    for r in sorted(MODELS, key=lambda r: r["type"]):
        points = [0, *r["series"]]
        path(d, [(x(t), y(v)) for t, v in zip(xs, points)], KIND[r["type"]], 1.5, None if r["type"] == "ESM" else [5, 3])
        if r["model"] in ("UKESM1-0-LL", "CNRM-ESM2-1", "IAPRAS", "MPI-ESM1.2-LR", "PLASIM-GENIE", "NorESM2-LM"):
            labels.append((y(points[-1]), r["model"]))
    for ly, name in spread_labels(labels, 13):
        text(d, 336, ly - 4, name, 11)
    line(d, x(50), 106, x(50), 418, MUTED, 1, [3, 3])
    text(d, x(50) + 4, 410, "50 let", 11, MUTED)
    years(d, x, (0, 30, 60, 90), 100, "roky od zastavení emisí", 189)
    legend_kind(d, 34, True)
    text(d, 14, 12, "Data: Tarshish a kol. 2026 (CC BY 4.0), 20leté průměry. Graf: Klimatologie.eu.", 10.5, MUTED)
    s = {k: DATA["zecmip"]["1000"][k] for k in ("zec25", "zec90")}
    save(d, "prubeh.svg", "Průběh globální teploty v devadesáti letech po zastavení emisí CO₂",
         f"Průměr osmnácti modelů je po 25 letech {cz(s['zec25']['mean'])} °C a po 90 letech {cz(s['zec90']['mean'])} °C oproti chvíli "
         f"zastavení. Po 90 letech leží modely mezi {cz(s['zec90']['min'])} °C (PLASIM-GENIE) a {cz(s['zec90']['max'])} °C (UKESM1-0-LL).")


def amount():
    common = DATA["zecmip"]["common"]
    d = canvas(600, "Čím větší oteplení, tím spíš pokračuje")
    text(d, 14, 552, "A. Podle množství vypuštěného uhlíku", 13, INK, True)
    text(d, 14, 536, "Stejných 11 modelů, změna teploty po 50 letech", 11, MUTED)
    x = scale(-0.5, 0.65, 130, 420)
    grid_x(d, x, (-0.4, -0.2, 0, 0.2, 0.4, 0.6), 340, 524, 1, "")
    for i, budget in enumerate(("750", "1000", "2000")):
        y = 496 - 60 * i
        rows = [r for r in DATA["zecmip"][budget]["models"] if r["model"] in common["models"]]
        s = common[budget]
        text(d, 14, y + 2, f"{'750' if budget == '750' else budget[0] + ' 000'} mld. tun", 12, INK, True)
        text(d, 14, y - 13, f"průměr {cz(s['mean'])} °C", 11, MUTED)
        for r in rows:
            mark(d, x(r["zec50"]), y + 9, r["type"], 3.8)
        whisker(d, x(s["mean"] - s["sd"]), x(s["mean"] + s["sd"]), y - 10, INK)
        ring(d, x(s["mean"]), y - 10, INK, 5)
    text(d, 14, 290, "B. Podle dosaženého oteplení", 13, INK, True)
    text(d, 14, 274, "Jediný model UKESM1.2, vždy tři běhy", 11, MUTED)
    x2 = scale(-0.2, 0.8, 130, 420)
    grid_x(d, x2, (-0.2, 0, 0.2, 0.4, 0.6, 0.8), 98, 264, 1, "")
    for i, (level, r) in enumerate([(k, v) for k, v in DATA["ukesm"].items() if k != "source"]):
        y = 248 - 32 * i
        text(d, 14, y - 6, f"zastavení při {level} °C", 11.5, INK, True)
        for key, yy, light in (("zec50", y + 4, True), ("zec140", y - 9, False)):
            v = r[key]
            color = KIND_LIGHT["ESM"] if light else KIND["ESM"]
            line(d, x2(min(v)), yy, x2(max(v)), yy, color, 2)
            for value in v:
                d.add(Circle(x2(value), yy, 3.6, fillColor=color, strokeColor=WHITE, strokeWidth=0.8))
    for x0, color, label in ((14, KIND_LIGHT["ESM"], "B: po 50 letech"), (130, KIND["ESM"], "B: po 140 letech")):
        d.add(Circle(x0 + 6, 65, 4, fillColor=color, strokeColor=None))
        text(d, x0 + 16, 61, label, 11, MUTED)
    ring(d, 262, 65, INK, 5)
    text(d, 274, 61, "A: průměr ± směr. odchylka", 11, MUTED)
    legend_kind(d, 40)
    text(d, 14, 22, "Obě osy: změna teploty od zastavení emisí (°C). Data: Tarshish a kol. 2026,", 10.5, MUTED)
    text(d, 14, 8, "Gibbs a kol. 2026. Graf: Klimatologie.eu.", 10.5, MUTED)
    u = DATA["ukesm"]
    save(d, "mnozstvi.svg", "Změna teploty po zastavení emisí podle vypuštěného CO₂ a dosaženého oteplení",
         "V jedenácti společných modelech je průměrná změna po 50 letech "
         f"{cz(common['750']['mean'])} °C při 750 miliardách tun uhlíku, {cz(common['1000']['mean'])} °C při 1 000 a "
         f"{cz(common['2000']['mean'])} °C při 2 000. V modelu UKESM1.2 je průměr tří běhů po 140 letech {cz(u['1,5']['mean140'])} °C "
         f"při zastavení na 1,5 °C, {cz(u['2']['mean140'])} °C na 2 °C, {cz(u['3']['mean140'])} °C na 3 °C, "
         f"{cz(u['4']['mean140'])} °C na 4 °C a {cz(u['5']['mean140'])} °C na 5 °C.")


def centuries():
    rows = [r for r in MODELS if r.get("long_series")]
    xs = [0, *range(50, 901, 50)]
    d = canvas(450, "Během staletí většina modelů mírně chladne", "Změna globální teploty od konce emisí CO₂ (°C)")
    x, y = scale(0, 900, 48, 330), scale(-1, 0.4, 106, 388)
    grid_y(d, y, (-1, -0.8, -0.6, -0.4, -0.2, 0, 0.2, 0.4), 48, 330)
    for r in rows:
        path(d, [(x(t), y(v)) for t, v in zip(xs, [0, *r["long_series"]])], KIND["EMIC"], 1.6, [5, 3])
    mid = [0, *(median(r["long_series"][i] for r in rows) for i in range(18))]
    path(d, [(x(t), y(v)) for t, v in zip(xs, mid)], INK, 3)
    for ly, name in spread_labels([(y(r["long_series"][-1]), r["model"]) for r in rows], 13):
        text(d, 336, ly - 4, name, 11)
    years(d, x, (0, 300, 600, 900), 100, "roky od zastavení emisí", 189)
    line(d, 14, 42, 34, 42, INK, 3)
    text(d, 40, 38, "prostřední model (medián)", 11, MUTED)
    line(d, 210, 42, 230, 42, KIND["EMIC"], 2, [5, 3])
    text(d, 236, 38, "8 zjednodušených modelů", 11, MUTED)
    text(d, 14, 14, "Data: Tarshish a kol. 2026 (CC BY 4.0), 20leté průměry. Graf: Klimatologie.eu.", 10.5, MUTED)
    last = {r["model"]: r["long_series"][-1] for r in rows}
    save(d, "staleti.svg", "Globální teplota v devíti stech letech po zastavení emisí CO₂",
         f"Medián osmi zjednodušených modelů je {cz(mid[4])} °C po 200 letech, {cz(mid[10])} °C po 500 a {cz(mid[18])} °C po 900 letech. "
         f"Po 900 letech leží modely mezi {cz(min(last.values()))} °C (PLASIM-GENIE) a {cz(max(last.values()))} °C (UVic ESCM).")


def all_emissions():
    d = canvas(640, "Bez aerosolů se Země nejdřív ohřeje", "Změna globální teploty oproti roku 2024 (°C), model FaIR")
    x = scale(2000, 2200, 48, 390)
    ticks = (-0.8, -0.4, 0, 0.4)
    for name, title, bottom, color, band in (("co2", "A. Skončí jen emise CO₂", 366, CO2_ONLY, CO2_BAND),
                                            ("all", "B. Skončí všechny lidské emise i s aerosoly", 104, ALL, ALL_BAND)):
        s = {int(k): v for k, v in DATA["fair"][name]["change_series"].items()}
        y = scale(-0.8, 0.55, bottom, bottom + 190)
        text(d, 14, bottom + 202, title, 13, INK, True)
        keys = sorted(s)
        future = [k for k in keys if k >= 2024]
        d.add(Polygon([v for k in future for v in (x(k), y(s[k][4]))] + [v for k in reversed(future) for v in (x(k), y(s[k][0]))],
                      fillColor=band, strokeColor=None))
        grid_y(d, y, ticks, 48, 390)
        path(d, [(x(k), y(s[k][2])) for k in keys if k <= 2024], MUTED, 2.2, [2, 3])
        path(d, [(x(k), y(s[k][2])) for k in future], color, 3)
        line(d, x(2024), bottom, x(2024), bottom + 190, MUTED, 1, [3, 3])
        text(d, x(2024) + 4, bottom + 6, "konec emisí v roce 2024", 11, MUTED)
        text(d, 394, y(s[2200][2]) - 4, cz(s[2200][2]), 12, INK, True)
        years(d, x, (2000, 2050, 2100, 2150, 2200), bottom - 4, "rok", 219)
    text(d, 14, 44, "Tečkovaně model do roku 2024, plně medián 841 nastavení modelu, která", 10.5, MUTED)
    text(d, 14, 30, "odpovídají měření. Barevný pás: 5. až 95. percentil.", 10.5, MUTED)
    text(d, 14, 12, "Data: Tarshish a kol. 2026 (CC BY 4.0). Graf: Klimatologie.eu.", 10.5, MUTED)
    c, a = DATA["fair"]["co2"], DATA["fair"]["all"]
    save(d, "vsechny-emise.svg", "Globální teplota po zastavení emisí CO₂ a po zastavení všech lidských emisí v roce 2024",
         f"Po zastavení samotných emisí CO₂ je medián změny do roku 2100 {cz(c['change']['2100'][2])} °C s rozpětím "
         f"{cz(c['change']['2100'][0])} až {cz(c['change']['2100'][4])} °C. Po zastavení všech emisí teplota nejprve stoupne, v roce 2030 "
         f"v mediánu o {cz(a['change']['2030'][2], 2, False)} °C, a v roce 2100 je {cz(a['change']['2100'][2])} °C s rozpětím "
         f"{cz(a['change']['2100'][0])} až {cz(a['change']['2100'][4])} °C.")


def central_europe():
    models = DATA["europe"]["models"]
    order = sorted(models, key=lambda m: models[m]["zec50"]["central_europe"])
    d = canvas(520, "Střední Evropa kolísá mnohem víc než Země", "Změna teploty 50 let po zastavení emisí CO₂ (°C)")
    x = scale(-1.6, 0.8, 172, 424)
    grid_x(d, x, (-1.5, -1, -0.5, 0, 0.5), 92, 458, 1)
    names = (("world", "celá Země", CO2_ONLY), ("band_30_60N", "pás 30–60° s. š.", MUTED), ("central_europe", "střední Evropa", ALL))
    for i, m in enumerate(order):
        y = 440 - 90 * i
        text(d, 14, y, m, 13, INK, True)
        for k, (key, label, color) in enumerate(names):
            yy = y - 17 - 17 * k
            v, sd = models[m]["zec50"][key], models[m]["variability_1sd"][key]
            text(d, 24, yy - 4, label, 11, MUTED)
            whisker(d, x(v - 2 * sd), x(v + 2 * sd), yy, color, 1.8, 4)
            d.add(Circle(x(v), yy, 5, fillColor=color, strokeColor=WHITE, strokeWidth=1))
            text(d, 166, yy - 4, cz(v), 11, INK, True, "end")
    text(d, 14, 52, "Bod: rozdíl z jednoho běhu modelu. Čára: dvě směrodatné odchylky", 10.5, MUTED)
    text(d, 14, 38, "vlastního kolísání modelu v běhu bez růstu CO₂. Střední Evropa: 45–55° s. š., 5–25° v. d.", 10.5, MUTED)
    text(d, 14, 14, "Data: CMIP6 (CC BY-SA 4.0). Výpočet a graf: Klimatologie.eu.", 10.5, MUTED)
    save(d, "stredni-evropa.svg", "Změna teploty ve střední Evropě a na celé Zemi 50 let po zastavení emisí CO₂ ve čtyřech modelech",
         "Střední Evropa se ochlazuje " + ", ".join(f"o {cz(-models[m]['zec50']['central_europe'], 2, False)} °C v modelu {m}" for m in order)
         + ". Změna celé Země v týchž modelech je " + ", ".join(cz(models[m]["zec50"]["world"]) for m in order)
         + " °C. Dvě směrodatné odchylky vlastního kolísání střední Evropy jsou "
         + ", ".join(cz(2 * models[m]["variability_1sd"]["central_europe"], 1, False) for m in order) + " °C.")


def observations():
    h, o = DATA["historical"], DATA["observed"]["warming_2016_2025"]
    f = DATA["fossil_emissions_1850_2014_gtc"]
    d = canvas(510, "Modely proti měření do dneška")
    text(d, 14, 462, "A. Oteplení v letech 2016–2025 oproti 1850–1900 (°C)", 13, INK, True)
    x = scale(0.6, 2, 130, 420)
    grid_x(d, x, (0.6, 0.8, 1, 1.2, 1.4, 1.6, 1.8, 2), 196, 448, 1, "", False)
    d.add(Rect(x(o[1]), 196, x(o[2]) - x(o[1]), 252, fillColor=HexColor("#f1e6da"), strokeColor=None))
    text(d, 14, 430, "Měření", 12, INK, True)
    whisker(d, x(o[1]), x(o[2]), 434, OBS, 2.4)
    ring(d, x(o[0]), 434, OBS)
    text(d, x(o[2]) + 9, 430, cz(o[0], 2, False), 12, INK, True)
    for i, r in enumerate(sorted(h["models"], key=lambda r: -r["warming_2016_2025"])):
        y = 408 - 24 * i
        text(d, 14, y - 4, r["model"], 11.5)
        mark(d, x(r["warming_2016_2025"]), y, "ESM")
        text(d, x(r["warming_2016_2025"]) + 9, y - 4, cz(r["warming_2016_2025"], 2, False), 11, INK, True)
    text(d, 14, 148, "B. Fosilní emise 1850–2014 (miliardy tun uhlíku)", 13, INK, True)
    x2 = scale(300, 500, 130, 420)
    grid_x(d, x2, (300, 350, 400, 450, 500), 80, 136, 0, "", False)
    for y, label, (v, sd), measured in ((120, "Evidence emisí", f["inventory"], True), (95, "9 modelů", f["models"], False)):
        text(d, 14, y - 4, label, 12, INK, measured)
        whisker(d, x2(v - sd), x2(v + sd), y, OBS if measured else KIND["ESM"])
        if measured:
            ring(d, x2(v), y, OBS)
        else:
            mark(d, x2(v), y, "ESM", 5)
        text(d, x2(v + sd) + 7, y - 4, str(v), 12, INK, True)
    text(d, 14, 42, "Hnědý kroužek: měření nebo evidence. A: velmi pravděpodobné rozpětí měření.", 10.5, MUTED)
    text(d, 14, 28, "B: jedna směrodatná odchylka. Modrý bod: jeden běh modelu, v části B průměr.", 10.5, MUTED)
    text(d, 14, 10, "Data: Forster 2026, Iturbide 2022, Liddicoat 2021. Graf: Klimatologie.eu.", 10.5, MUTED)
    s = h["summary"]
    save(d, "srovnani-s-merenim.svg", "Srovnání modelů s naměřeným oteplením a s evidencí fosilních emisí",
         f"Naměřené oteplení v letech 2016–2025 je {cz(o[0], 2, False)} °C s rozpětím {cz(o[1], 2, False)} až {cz(o[2], 2, False)} °C. Devět modelů má průměr "
         f"{cz(s['mean'], 2, False)} °C a leží mezi {cz(s['min'], 2, False)} °C (NorESM2-LM) a {cz(s['max'], 2, False)} °C (CanESM5). Fosilní emise slučitelné s vývojem CO₂ "
         f"vycházejí v modelech na {f['models'][0]} ± {f['models'][1]} miliard tun uhlíku, evidence udává {f['inventory'][0]} ± {f['inventory'][1]}.")


def studies():
    z, fl, fa = DATA["zecmip"]["1000"], DATA["flat10mip"], DATA["fair"]["a1"]
    published = [r["table5_zec50"] for r in MODELS]
    d = canvas(390, "Tři postupy, stejný výsledek kolem nuly", "Změna teploty 50 let po zastavení emisí, vypuštěno 1 000 mld. tun uhlíku")
    x = scale(-0.5, 0.5, 158, 424)
    grid_x(d, x, (-0.4, -0.2, 0, 0.2, 0.4), 92, 328, 1, " °C")
    y = 290
    text(d, 14, y + 8, "ZECMIP", 13, INK, True)
    text(d, 14, y - 7, "18 modelů, 2020", 11, MUTED)
    text(d, 14, y - 21, f"průměr {cz(mean(published))} °C", 11, MUTED)
    for r in MODELS:
        mark(d, x(r["table5_zec50"]), y + 9, r["type"], 3.8)
    whisker(d, x(min(published)), x(max(published)), y - 11, INK)
    ring(d, x(mean(published)), y - 11, INK, 5)
    y = 212
    text(d, 14, y + 8, "flat10MIP", 13, INK, True)
    text(d, 14, y - 7, "10 modelů, 2025", 11, MUTED)
    text(d, 14, y - 21, f"průměr {cz(fl['zec50']['mean'])} °C", 11, MUTED)
    for r in fl["models"]:
        mark(d, x(r["zec50"]), y + 9, "EMIC" if r["model"].startswith("UVic") else "ESM", 3.8)
    whisker(d, x(fl["zec50"]["min"]), x(fl["zec50"]["max"]), y - 11, INK)
    ring(d, x(fl["zec50"]["mean"]), y - 11, INK, 5)
    y = 134
    p = fa["zec50"]
    text(d, 14, y + 8, "FaIR", 13, INK, True)
    text(d, 14, y - 7, "841 nastavení, 2026", 11, MUTED)
    text(d, 14, y - 21, f"medián {cz(p[2])} °C", 11, MUTED)
    whisker(d, x(p[0]), x(p[4]), y - 4, CO2_ONLY)
    d.add(Rect(x(p[1]), y - 10, x(p[3]) - x(p[1]), 12, fillColor=CO2_ONLY, strokeColor=None))
    line(d, x(p[2]), y - 12, x(p[2]), y + 4, WHITE, 3)
    legend_kind(d, 52)
    text(d, 14, 34, "Kroužek průměr, čára nejnižší a nejvyšší model. FaIR: 5.–95. percentil,", 10.5, MUTED)
    text(d, 14, 21, "sloupec 17.–83. percentil. Data: MacDougall 2020, Sanderson 2025 (opravená),", 10.5, MUTED)
    text(d, 14, 8, "Tarshish 2026. Graf: Klimatologie.eu.", 10.5, MUTED)
    save(d, "srovnani-studii.svg", "Změna teploty 50 let po zastavení emisí CO₂ podle tří postupů",
         f"Průměr osmnácti modelů ZECMIP je {cz(mean(published))} °C s rozpětím {cz(min(published))} až {cz(max(published))} °C. Průměr deseti modelů "
         f"flat10MIP je {cz(fl['zec50']['mean'])} °C s rozpětím {cz(fl['zec50']['min'])} až {cz(fl['zec50']['max'])} °C. Medián modelu FaIR je {cz(p[2])} °C "
         f"a prostředních 90 % výpočtů leží mezi {cz(p[0])} a {cz(p[4])} °C.")


if __name__ == "__main__":
    main_result()
    calculation()
    carbon_and_heat()
    time_course()
    amount()
    centuries()
    all_emissions()
    central_europe()
    observations()
    studies()
