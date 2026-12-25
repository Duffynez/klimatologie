"""Vykreslí grafy článku Jak se bude měnit pH povrchového oceánu při různých emisích CO₂?

Modelové hodnoty čte ze souborů CSV, které vytvořil skript vypocet_ph.py z veřejných výstupů modelů CMIP6.
Čísla převzatá ze studií čte ze souboru data.json, kde je u každé hodnoty místo v původní práci.
Vyžaduje ReportLab, NumPy a PyCO2SYS. Spuštění: python3 graf.py
"""

import csv
import json
from collections import defaultdict
from pathlib import Path

import numpy as np
import PyCO2SYS as pyco2
from reportlab.graphics import renderSVG
from reportlab.graphics.shapes import Circle, Drawing, Line, Polygon, PolyLine, Rect, String
from reportlab.lib.colors import HexColor

ROOT = Path(__file__).resolve().parent
DATA = json.loads((ROOT / "data.json").read_text(encoding="utf-8"))
WHITE = HexColor("#ffffff")
INK, MUTED, GRID, PALE = [HexColor(v) for v in ("#16383b", "#455c62", "#dce5e2", "#b9cfd0")]
MODEL, OBS = HexColor("#2f6f9f"), HexColor("#8a5a2b")
# Stejný scénář má ve všech grafech stejnou barvu a stejný název jako v textu.
SCENARIO = {"ssp119": HexColor("#2f6fa8"), "ssp126": HexColor("#096e73"), "ssp245": HexColor("#a56a12"),
            "ssp370": HexColor("#c2571a"), "ssp585": HexColor("#8f2d1a"), "ssp534-over": HexColor("#6b4a8a")}
LABEL = {"ssp119": "SSP1-1.9", "ssp126": "SSP1-2.6", "ssp245": "SSP2-4.5", "ssp370": "SSP3-7.0", "ssp585": "SSP5-8.5"}
MODELS = ["CESM2", "CESM2-WACCM", "CMCC-ESM2", "CNRM-ESM2-1", "CanESM5", "CanESM5-CanOE", "GFDL-ESM4", "IPSL-CM6A-LR",
          "MIROC-ES2L", "MPI-ESM1-2-HR", "MPI-ESM1-2-LR", "NorESM2-LM", "NorESM2-MM", "UKESM1-0-LL"]
MAIN = ("ssp119", "ssp126", "ssp245", "ssp370", "ssp585")
WIDTH = 440


def rows(name):
    with (ROOT / name).open(encoding="utf-8") as file:
        return list(csv.DictReader(file))


PH = defaultdict(dict)
for r in rows("ph-modely.csv"):
    PH[(r["model"], r["scenar"])][int(r["rok"])] = float(r["pH"])
CO2 = {int(r["rok"]): r for r in rows("co2-scenare.csv")}
COP = {int(r["rok"]): float(r["pH"]) for r in rows("rekonstrukce-copernicus.csv")}


def mean(series, start, end):
    values = [series[y] for y in range(start, end + 1) if y in series]
    return sum(values) / len(values)


BASE = {m: mean(PH[(m, "historical")], 1870, 1899) for m in MODELS}


def models(exp):
    return [m for m in MODELS if (m, exp) in PH]


def change(exp, start=2080, end=2099):
    return [mean(PH[(m, exp)], start, end) - BASE[m] for m in models(exp)]


def stats(values):
    v = np.array(values)
    return {"n": len(v), "mean": v.mean(), "sd": v.std(ddof=1), "min": v.min(), "max": v.max()}


def full(m, exp="ssp245"):
    return {**PH[(m, "historical")], **PH[(m, exp)]}


def slope(series, start, end):
    years = [y for y in range(start, end + 1) if y in series]
    return np.polyfit(years, [series[y] for y in years], 1)[0] * 10


def co2(exp, year):
    return float(CO2[year]["historical" if year <= 2014 else exp])


def equilibrium(ppm):
    w = DATA["mcneil2006"]["stavVodyProRovnovahu"]
    return pyco2.sys(par1=w["alkalinita_umol_kg"], par2=np.asarray(ppm, float) * 0.975, par1_type=1, par2_type=4,
                     temperature=w["teplota_C"], salinity=w["slanost"], opt_k_carbonic=10, opt_pH_scale=1)["pH_total"]


def cz(value, digits=2, sign=False):
    out = f"{value:+.{digits}f}" if sign else f"{value:.{digits}f}"
    return out.replace(".", ",").replace("-", "−")


def text(d, x, y, value, size=13, color=INK, bold=False, anchor="start"):
    d.add(String(x, y, value, fontName="Helvetica-Bold" if bold else "Helvetica", fontSize=size, fillColor=color, textAnchor=anchor))


def line(d, x1, y1, x2, y2, color=GRID, width=1, dash=None):
    d.add(Line(x1, y1, x2, y2, strokeColor=color, strokeWidth=width, strokeDashArray=dash))


def dot(d, x, y, color, r=4, stroke=None):
    d.add(Circle(x, y, r, fillColor=color, strokeColor=stroke))


def ring(d, x, y, color, r=5):
    d.add(Circle(x, y, r, fillColor=WHITE, strokeColor=color, strokeWidth=2))


def curve(d, points, color, width=2, dash=None):
    d.add(PolyLine([round(c, 1) for p in points for c in p], strokeColor=color, strokeWidth=width, strokeDashArray=dash, fillColor=None))


def band(d, xs, low, high, color, opacity=0.22):
    points = list(zip(xs, low)) + list(zip(xs, high))[::-1]
    d.add(Polygon([round(c, 1) for p in points for c in p], fillColor=color, strokeColor=None, fillOpacity=opacity))


def canvas(height, title):
    d = Drawing(WIDTH, height)
    d.add(Rect(0, 0, WIDTH, height, fillColor=WHITE, strokeColor=None))
    text(d, 14, height - 24, title, 16, bold=True)
    return d


def save(d, name, title, desc, paths=()):
    svg = renderSVG.SVGCanvas((d.width, d.height))
    renderSVG.draw(d, svg, 0, 0)
    for tag, value in (("title", title), ("desc", desc)):
        svg.doc.getElementsByTagName(tag)[0].firstChild.data = value
    for node in svg.doc.getElementsByTagName("text"):
        node.setAttribute("style", node.getAttribute("style")
                          .replace("font-family: Helvetica-Bold;", "font-family: Arial, sans-serif; font-weight: bold;")
                          .replace("font-family: Helvetica;", "font-family: Arial, sans-serif;"))
    # Pole mapy se zapíší jako jedna cesta na barvu, tisíce obdélníků by soubor zbytečně zvětšily.
    for fill, shape in paths:
        node = svg.doc.createElement("path")
        node.setAttribute("d", shape)
        node.setAttribute("fill", fill)
        svg.doc.documentElement.appendChild(node)
    svg.save(str(ROOT / name))


def scale(lo, hi, a, b):
    return lambda value: a + (value - lo) * (b - a) / (hi - lo)


def name(exp):
    value = DATA["scenare"][exp]
    return value[0].upper() + value[1:]


def interval(d, x, y, s, color):
    line(d, x(s["min"]), y, x(s["max"]), y, color, 8)
    for end in ("min", "max"):
        line(d, x(s[end]), y - 7, x(s[end]), y + 7, color, 2)


def main_result():
    d = canvas(430, "Čím víc emisí, tím větší pokles pH")
    text(d, 14, 386, "Průměr světového oceánu u hladiny, 2080–2099 oproti 1870–1899", 12, MUTED)
    x = scale(-0.5, 0, 150, 424)
    for t in np.arange(-0.5, 0.01, 0.1):
        line(d, x(t), 88, x(t), 368, MUTED if abs(t) < 1e-9 else GRID, 1.4 if abs(t) < 1e-9 else 1)
        text(d, x(t), 72, cz(t + 0.0 if abs(t) > 1e-9 else 0, 1), 11, MUTED, anchor="middle")
    text(d, x(-0.25), 55, "změna pH", 11, MUTED, anchor="middle")
    today = stats(change("ssp245", 2015, 2024))
    line(d, x(today["mean"]), 88, x(today["mean"]), 368, INK, 1.4, [4, 3])
    text(d, x(today["mean"]) + 5, 104, "už v letech", 10, INK)
    text(d, x(today["mean"]) + 5, 92, "2015–2024", 10, INK)
    out = {}
    for i, exp in enumerate(MAIN):
        y, s = 340 - 54 * i, stats(change(exp))
        out[exp] = s
        text(d, 14, y + 2, name(exp), 13, INK, True)
        text(d, 14, y - 13, f"{LABEL[exp]}, {s['n']} {'modely' if s['n'] < 5 else 'modelů'}", 11, MUTED)
        interval(d, x, y, s, SCENARIO[exp])
        # U velmi nízkých emisí by popisek překrýval čáru dosavadního poklesu, proto stojí vlevo.
        near = abs(s["mean"] - today["mean"]) < 0.02
        text(d, x(s["mean"]) - (8 if near else 0), y - 5 if near else y + 12, cz(s["mean"]), 13, SCENARIO[exp], True, "end" if near else "middle")
        k = DATA["kwiatkowski2020"]["CMIP6"].get(exp)
        if k:
            ring(d, x(k[0]), y - 16, MUTED, 4)
    line(d, 14, 34, 44, 34, MODEL, 8)
    text(d, 52, 30, "od nejnižšího po nejvyšší model, číslo je průměr (výpočet Klimatologie.eu)", 10, MUTED)
    ring(d, 29, 14, MUTED, 4)
    text(d, 52, 10, "průměr publikovaný v práci Kwiatkowski a kol. (2020), tab. 4", 10, MUTED)
    save(d, "hlavni-vysledek.svg", "Změna průměrného pH povrchového oceánu na konci století podle emisního scénáře",
         "V letech 2080–2099 vychází pH oproti letům 1870–1899 nižší: " + ", ".join(
             f"{DATA['scenare'][e]} {cz(out[e]['mean'])} (modely {cz(out[e]['min'], 3)} až {cz(out[e]['max'], 3)})" for e in MAIN)
         + f". V letech 2015–2024 byl pokles v modelech {cz(today['mean'])}.")


def box(d, x, y, w, h, title, lines, color):
    d.add(Rect(x, y, w, h, fillColor=WHITE, strokeColor=color, strokeWidth=1.6, rx=6, ry=6))
    text(d, x + 10, y + h - 18, title, 13, color, True)
    for i, value in enumerate(lines):
        text(d, x + 10, y + h - 35 - 15 * i, value, 12, INK)


def arrow(d, x, top, bottom):
    line(d, x, top, x, bottom + 6, MUTED, 1.6)
    d.add(Polygon([x, bottom, x - 5, bottom + 8, x + 5, bottom + 8], fillColor=MUTED, strokeColor=None))


def calculation():
    m = "IPSL-CM6A-LR"
    late = mean(PH[(m, "ssp245")], 2080, 2099)
    ppm = np.mean([co2("ssp245", y) for y in range(2080, 2100)])
    s = stats(change("ssp245"))
    d = canvas(690, "Jak vznikne jedno číslo projekce")
    box(d, 14, 586, 412, 64, "1. Zadání: emisní scénář", ["Například střední emise (SSP2-4.5).", "Vývoj emisí CO₂ a dalších látek do roku 2100."], MODEL)
    arrow(d, 220, 586, 566)
    box(d, 14, 486, 412, 80, "2. Přepočet emisí na koncentraci CO₂",
        ["Jednoduchý model MAGICC7, pro všechny stejný.", f"V letech 2080–2099 vychází průměr {cz(ppm, 0)} ppm.", "Do složitých modelů vstupuje až tato koncentrace."], OBS)
    arrow(d, 220, 486, 466)
    box(d, 14, 386, 412, 80, "3. Model Země s chemií oceánu",
        ["Počítá proudění, teplotu, výměnu CO₂ přes hladinu,", "život v moři a z nich pH v každé buňce sítě.", f"Příklad: model {m}."], MODEL)
    arrow(d, 220, 386, 366)
    box(d, 14, 286, 412, 80, "4. Průměr světového oceánu", ["Buňky svrchní vrstvy vážené svou plochou.", f"Příklad: pH {cz(BASE[m], 3)} v letech 1870–1899,", f"pH {cz(late, 3)} v letech 2080–2099."], MODEL)
    arrow(d, 220, 286, 266)
    box(d, 14, 201, 412, 65, "5. Rozdíl obou období", [f"{cz(late, 3)} − {cz(BASE[m], 3)} = {cz(late - BASE[m], 3)}", "Odchylka výchozí hodnoty modelu se tím odečte."], MODEL)
    arrow(d, 220, 201, 181)
    box(d, 14, 86, 412, 95, "6. Souhrn přes modely", [f"14 modelů dá 14 čísel od {cz(s['min'], 3)} do {cz(s['max'], 3)}.", f"Jejich průměr je {cz(s['mean'], 3)}, zaokrouhleně {cz(s['mean'])}.", "Rozpětí neobsahuje nejistotu kroku 2,", "protože koncentrace je všem předepsaná."], MODEL)
    text(d, 14, 52, "Modře kroky, ve kterých se modely mohou lišit nebo je počítáme zvlášť", 11, MUTED)
    text(d, 14, 36, "pro každý model. Hnědě krok společný pro všechny modely.", 11, MUTED)
    text(d, 14, 14, "Schéma: Klimatologie.eu.", 11, MUTED)
    save(d, "vypocet.svg", "Schéma výpočtu projekce pH povrchového oceánu",
         f"Emisní scénář se převede na koncentraci CO₂, ta vstoupí do modelu Země s chemií oceánu. Model {m} má při středních emisích pH "
         f"{cz(BASE[m], 3)} v letech 1870–1899 a {cz(late, 3)} v letech 2080–2099, rozdíl je {cz(late - BASE[m], 3)}. Průměr 14 modelů je {cz(s['mean'], 3)}.")


def co2_vs_ph():
    d = canvas(430, "pH sleduje koncentraci CO₂ ve vzduchu")
    text(d, 14, 386, "Změna průměrného pH u hladiny oproti 1870–1899", 12, MUTED)
    x, y = scale(250, 1150, 56, 424), scale(-0.5, 0.02, 92, 366)
    for t in (300, 500, 700, 900, 1100):
        line(d, x(t), 92, x(t), 366)
        text(d, x(t), 76, str(t), 11, MUTED, anchor="middle")
    for t in (0, -0.1, -0.2, -0.3, -0.4, -0.5):
        line(d, 56, y(t), 424, y(t), MUTED if t == 0 else GRID)
        text(d, 50, y(t) - 4, cz(t, 1), 11, MUTED, anchor="end")
    text(d, 240, 59, "koncentrace CO₂ ve vzduchu (ppm)", 11, MUTED, anchor="middle")
    base = np.mean([co2("ssp245", yr) for yr in range(1870, 1900)])
    ppm = np.linspace(280, 1135, 60)
    curve(d, [(x(p), y(v)) for p, v in zip(ppm, equilibrium(ppm) - float(equilibrium(base)))], INK, 2, [5, 3])
    for exp in ("ssp585", "ssp370", "ssp245", "ssp126"):
        for start in range(2015, 2100, 5):
            years = range(start, start + 5)
            p = np.mean([co2(exp, yr) for yr in years])
            dot(d, x(p), y(np.mean([mean(PH[(m, exp)], start, start + 4) - BASE[m] for m in MODELS])), SCENARIO[exp], 3.6)
    for start in range(1850, 2010, 10):
        p = np.mean([co2("ssp245", yr) for yr in range(start, start + 10)])
        dot(d, x(p), y(np.mean([mean(PH[(m, "historical")], start, start + 9) - BASE[m] for m in MODELS])), MUTED, 3)
    d.add(Rect(244, 226, 160, 116, fillColor=WHITE, strokeColor=None))
    line(d, 250, 332, 280, 332, INK, 2, [5, 3])
    text(d, 286, 328, "voda v rovnováze", 11, INK)
    text(d, 286, 314, "se vzduchem", 11, INK)
    for i, exp in enumerate(("ssp126", "ssp245", "ssp370", "ssp585")):
        dot(d, 265, 298 - 15 * i, SCENARIO[exp])
        text(d, 286, 294 - 15 * i, DATA["scenare"][exp], 11, SCENARIO[exp])
    dot(d, 265, 238, MUTED, 3)
    text(d, 286, 234, "1850–2009", 11, MUTED)
    text(d, 14, 36, "Body: průměr 14 modelů za 5 let (šedě za 10 let). Rozdíly mezi modely jsou", 10, MUTED)
    text(d, 14, 23, "menší než velikost bodu. Čára: chemický výpočet pro 18 °C, slanost 34,7", 10, MUTED)
    text(d, 14, 10, "a alkalinitu 2 270 µmol/kg (PyCO2SYS). Výpočet a graf: Klimatologie.eu.", 10, MUTED)
    late = {e: np.mean([co2(e, yr) for yr in range(2080, 2100)]) for e in MAIN}
    print("rovnovaha", {e: (round(late[e], 1), round(float(equilibrium(late[e]) - equilibrium(base)), 4)) for e in MAIN}, "zaklad", round(base, 1))
    save(d, "co2-a-ph.svg", "Závislost pH povrchového oceánu na koncentraci CO₂ ve vzduchu",
         f"Body všech scénářů leží na společné křivce. Při koncentraci {cz(late['ssp126'], 0)} ppm je pH asi o 0,16 nižší než v letech 1870–1899, při "
         f"{cz(late['ssp245'], 0)} ppm o 0,26 a při {cz(late['ssp585'], 0)} ppm o 0,44. Chemický výpočet pro vodu v rovnováze se vzduchem dává o jednotky procent větší pokles.")


def timeline():
    d = canvas(450, "Jen nízké emise pokles pH zastaví")
    text(d, 14, 406, "Průměrné pH u hladiny světového oceánu, změna oproti 1870–1899", 12, MUTED)
    x, y = scale(1850, 2100, 50, 352), scale(-0.52, 0.02, 82, 390)
    for t in range(1850, 2101, 50):
        line(d, x(t), 82, x(t), 390)
        text(d, x(t), 66, str(t), 11, MUTED, anchor="middle")
    for t in (0, -0.1, -0.2, -0.3, -0.4, -0.5):
        line(d, 50, y(t), 352, y(t), MUTED if t == 0 else GRID)
        text(d, 44, y(t) - 4, cz(t, 1), 11, MUTED, anchor="end")

    def draw(exp, years, color):
        ms = models(exp)
        a = np.array([[PH[(m, exp)][yr] - BASE[m] for yr in years] for m in ms])
        xs = [x(v) for v in years]
        band(d, xs, [y(v) for v in a.min(0)], [y(v) for v in a.max(0)], color, 0.35)
        curve(d, [(p, y(v)) for p, v in zip(xs, a.mean(0))], color, 1.8)
        return a.mean(0)
    draw("historical", range(1850, 2015), INK)
    ends = {}
    for exp in MAIN:
        ends[exp] = draw(exp, range(2015, 2101), SCENARIO[exp])
    for exp in MAIN:
        text(d, 358, y(ends[exp][-1]) - 4, DATA["scenare"][exp].replace(" emise", ""), 11, SCENARIO[exp], True)
        text(d, 358, y(ends[exp][-1]) - 16, cz(ends[exp][-1]), 11, SCENARIO[exp])
    line(d, x(2014.5), 82, x(2014.5), 390, MUTED, 1.2, [4, 3])
    text(d, x(2014.5) - 6, 130, "modely s naměřenou", 11, INK, anchor="end")
    text(d, x(2014.5) - 6, 116, "koncentrací CO₂", 11, INK, anchor="end")
    text(d, x(2014.5) + 5, 364, "scénáře od roku 2015", 11, INK)
    text(d, 14, 38, "Čára průměr, pás nejnižší až nejvyšší model (14 modelů, u velmi nízkých emisí 3).", 10, MUTED)
    text(d, 14, 24, "Čísla vpravo: průměr modelů pro rok 2100. Celá křivka je výpočet, ne měření.", 10, MUTED)
    text(d, 14, 10, "Výpočet z výstupů CMIP6 a graf: Klimatologie.eu.", 10, MUTED)
    for exp in ("ssp119", "ssp126"):
        print("minimum", exp, 2015 + int(ends[exp].argmin()), round(ends[exp].min(), 4), "2100", round(ends[exp][-1], 4))
    save(d, "prubeh.svg", "Vývoj průměrného pH povrchového oceánu v letech 1850–2100 podle modelů CMIP6",
         "Do roku 2014 klesá pH v modelech asi o 0,10. V roce 2100 vychází změna " + ", ".join(
             f"{DATA['scenare'][e]} {cz(ends[e][-1])}" for e in MAIN) + ". Při velmi nízkých emisích je pH nejnižší kolem roku 2047, při nízkých kolem roku 2067, potom mírně roste.")


BINS = [(-0.40, "#5a1a10"), (-0.35, "#8f2d1a"), (-0.30, "#c2571a"), (-0.28, "#dd8a3c"), (-0.26, "#ecb46b"), (-0.24, "#f4d7a4"), (-0.22, "#cfe0c4")]


def world():
    d = canvas(360, "Nejvíc klesá pH v chladných mořích na severu")
    text(d, 14, 316, "Střední emise, 2080–2099 oproti 1870–1899, medián 14 modelů", 12, MUTED)
    x0, y0, k = 10, 82, 420 / 360
    d.add(Rect(x0, y0, 420, 180 * k, fillColor=HexColor("#eef1ef"), strokeColor=None))
    grid = defaultdict(dict)
    for r in rows("mapa.csv"):
        grid[int(r["sirka"])][int(r["delka"])] = float(r["ssp245"])
    edges = [b[0] for b in BINS]

    def color(v):
        i = max(j for j, e in enumerate(edges) if v >= e or j == 0)
        return i
    shapes = defaultdict(list)
    for lat in sorted(grid):
        lons = sorted(grid[lat])
        start = prev = lons[0]
        c = color(grid[lat][start])
        for lon in lons[1:] + [None]:
            n = None if lon is None else color(grid[lat][lon])
            if lon is None or lon != prev + 2 or n != c:
                shapes[BINS[c][1]].append((start - 1 + 180, lat - 1 + 90, prev - start + 2))
                start, c = lon, n
            prev = lon
    # Poloha pole od −180 do 180 stupňů, Greenwich uprostřed.
    for i in range(len(BINS)):
        d.add(Rect(38 + 52 * i, 52, 52, 12, fillColor=HexColor(BINS[i][1]), strokeColor=None))
    for i in range(1, len(BINS)):
        text(d, 38 + 52 * i, 38, cz(edges[i]), 10, MUTED, anchor="middle")
    text(d, 14, 68, "větší pokles", 10, MUTED)
    text(d, 424, 68, "menší pokles", 10, MUTED, anchor="end")
    text(d, 14, 22, "Pole 2° × 2°. Šedá je pevnina a pole, pro která má data méně než 10 modelů.", 10, MUTED)
    text(d, 14, 8, "Rozdíly mezi modely ukazuje následující graf. Výpočet a mapa: Klimatologie.eu.", 10, MUTED)
    save(d, "mapa.svg", "Mapa změny pH povrchového oceánu při středních emisích",
         "Pokles pH vychází všude. Nejmenší, asi 0,19 až 0,22, je u západního pobřeží Jižní a Střední Ameriky a v tropech, největší, přes 0,35, v moři kolem Grónska.",
         [(color, "".join(f"M{x0 + a * k:.2f} {360 - y0 - (b + 2) * k:.2f}h{n * k:.2f}v{2 * k:.2f}h{-n * k:.2f}z" for a, b, n in parts))
          for color, parts in shapes.items()])


def regions():
    order = ["Arktida (nad 70° s. š.)", "45–70° s. š.", "20–45° s. š.", "20° j. š. až 20° s. š.", "20–45° j. š.", "pod 45° j. š."]
    values = defaultdict(list)
    for r in rows("oblasti.csv"):
        values[(r["oblast"], r["scenar"])].append(float(r["zmena_pH"]))
    d = canvas(470, "Arktida klesá nejrychleji a nejméně jistě")
    text(d, 14, 426, "Změna pH u hladiny, 2080–2099 oproti 1870–1899", 12, MUTED)
    x = scale(-0.65, 0, 160, 424)
    for t in (-0.6, -0.4, -0.2, 0):
        line(d, x(t), 80, x(t), 408, MUTED if t == 0 else GRID)
        text(d, x(t), 64, cz(t, 1), 11, MUTED, anchor="middle")
    for i, region in enumerate(order):
        yy = 384 - 54 * i
        text(d, 14, yy - 4, region[0].upper() + region[1:], 11.5, INK, i == 0)
        for exp in ("ssp126", "ssp245", "ssp585"):
            s = stats(values[(region, exp)])
            line(d, x(s["min"]), yy, x(s["max"]), yy, SCENARIO[exp], 7)
            text(d, x(s["mean"]), yy + 9, cz(s["mean"]), 11, SCENARIO[exp], True, "middle")
    for i, exp in enumerate(("ssp126", "ssp245", "ssp585")):
        line(d, 14 + 140 * i, 42, 34 + 140 * i, 42, SCENARIO[exp], 7)
        text(d, 40 + 140 * i, 38, DATA["scenare"][exp], 11, SCENARIO[exp])
    text(d, 14, 22, "Pruh sahá od nejnižšího k nejvyššímu ze 14 modelů, číslo je průměr.", 10, MUTED)
    text(d, 14, 8, "Výpočet z výstupů CMIP6 a graf: Klimatologie.eu.", 10, MUTED)
    a, t = [{e: stats(values[(r, e)]) for e in ("ssp126", "ssp245", "ssp585")} for r in (order[0], order[3])]
    save(d, "oblasti.svg", "Změna pH povrchového oceánu podle zeměpisné šířky a scénáře",
         f"Arktida nad 70° severní šířky: nízké emise {cz(a['ssp126']['mean'])}, střední {cz(a['ssp245']['mean'])}, velmi vysoké {cz(a['ssp585']['mean'])}. "
         f"Tropy: {cz(t['ssp126']['mean'])}, {cz(t['ssp245']['mean'])} a {cz(t['ssp585']['mean'])}. Rozpětí modelů je v Arktidě několikrát širší.")


def seas():
    values = defaultdict(list)
    for r in rows("oblasti.csv"):
        values[(r["oblast"], r["scenar"])].append(float(r["zmena_pH"]))
    d = canvas(330, "Severní moře klesá víc než celý oceán")
    text(d, 14, 286, "Změna pH u hladiny, 2080–2099 oproti 1870–1899", 12, MUTED)
    x = scale(-0.6, 0, 130, 424)
    for t in (-0.6, -0.4, -0.2, 0):
        line(d, x(t), 80, x(t), 268, MUTED if t == 0 else GRID)
        text(d, x(t), 64, cz(t, 1), 11, MUTED, anchor="middle")
    for i, region in enumerate(("Severní moře", "Středozemní moře", "Světový oceán")):
        yy = 236 - 62 * i
        text(d, 14, yy - 4, region, 12, INK, i < 2)
        for exp in ("ssp126", "ssp245", "ssp585"):
            s = stats(values[(region, exp)] if i < 2 else change(exp))
            line(d, x(s["min"]), yy, x(s["max"]), yy, SCENARIO[exp], 7)
            text(d, x(s["mean"]), yy + 9, cz(s["mean"]), 11, SCENARIO[exp], True, "middle")
            print(region, exp, {k: round(float(v), 3) for k, v in s.items()})
    for i, exp in enumerate(("ssp126", "ssp245", "ssp585")):
        line(d, 14 + 140 * i, 42, 34 + 140 * i, 42, SCENARIO[exp], 7)
        text(d, 40 + 140 * i, 38, DATA["scenare"][exp], 11, SCENARIO[exp])
    text(d, 14, 22, "Pruh sahá od nejnižšího k nejvyššímu ze 14 modelů, číslo je průměr.", 10, MUTED)
    text(d, 14, 8, "Výpočet z výstupů CMIP6 a graf: Klimatologie.eu.", 10, MUTED)
    n, m = [{e: cz(stats(values[(r, e)])["mean"]) for e in ("ssp126", "ssp245", "ssp585")} for r in ("Severní moře", "Středozemní moře")]
    save(d, "evropska-more.svg", "Změna pH v Severním a Středozemním moři podle scénáře",
         f"Severní moře: nízké emise {n['ssp126']}, střední {n['ssp245']}, velmi vysoké {n['ssp585']}. "
         f"Středozemní moře: {m['ssp126']}, {m['ssp245']} a {m['ssp585']}.")


def after_2100():
    d = canvas(440, "Po roce 2100 rozhodne, co bude s CO₂ ve vzduchu")
    text(d, 14, 396, "Průměrné pH u hladiny, změna oproti 1870–1899, jednotlivé modely", 12, MUTED)
    x, y = scale(2000, 2300, 50, 424), scale(-0.82, 0.02, 96, 380)
    for t in range(2000, 2301, 50):
        line(d, x(t), 96, x(t), 380, MUTED if t == 2100 else GRID)
        text(d, x(t), 80, str(t), 11, MUTED, anchor="middle")
    for t in (0, -0.2, -0.4, -0.6, -0.8):
        line(d, 50, y(t), 424, y(t), MUTED if t == 0 else GRID)
        text(d, 44, y(t) - 4, cz(t, 1), 11, MUTED, anchor="end")

    def draw(m, exp, color, dash=None):
        s = PH[(m, exp)]
        years = [v for v in sorted(s) if v >= 2000]
        curve(d, [(x(v), y(s[v] - BASE[m])) for v in years], color, 2, dash)
        return s
    draw("CESM2-WACCM", "historical", INK)
    draw("CESM2-WACCM", "ssp126-do-2299", SCENARIO["ssp126"])
    draw("CESM2-WACCM", "ssp585-do-2299", SCENARIO["ssp585"])
    draw("CESM2-WACCM", "ssp534-over", SCENARIO["ssp534-over"])
    draw("IPSL-CM6A-LR", "ssp534-over", SCENARIO["ssp534-over"], [4, 3])
    text(d, 190, 340, "nízké emise", 11, SCENARIO["ssp126"], True)
    text(d, 184, 262, "překročení a odčerpávání CO₂", 11, SCENARIO["ssp534-over"], True)
    text(d, 184, 249, "(čárkovaně druhý model)", 11, SCENARIO["ssp534-over"])
    text(d, 236, 166, "velmi vysoké emise", 11, SCENARIO["ssp585"], True)
    text(d, 14, 52, "Plné čáry: model CESM2-WACCM, čárkovaná: IPSL-CM6A-LR.", 10, MUTED)
    text(d, 14, 38, "Jde o výpočty jednoho a dvou modelů, rozptyl většího souboru nelze ukázat.", 10, MUTED)
    text(d, 14, 24, "Velmi vysoké emise po roce 2100 klesají a na nulu se dostanou v roce 2250.", 10, MUTED)
    text(d, 14, 10, "Výpočet z výstupů CMIP6 a graf: Klimatologie.eu.", 10, MUTED)
    v = {e: mean(PH[("CESM2-WACCM", e)], 2280, 2299) - BASE["CESM2-WACCM"] for e in ("ssp126-do-2299", "ssp585-do-2299", "ssp534-over")}
    print("2280-2299", {k: round(z, 4) for k, z in v.items()}, "IPSL", round(mean(PH[("IPSL-CM6A-LR", "ssp534-over")], 2280, 2299) - BASE["IPSL-CM6A-LR"], 4))
    save(d, "po-roce-2100.svg", "Vývoj pH povrchového oceánu do roku 2300",
         f"Při velmi vysokých emisích klesá pH v modelu CESM2-WACCM až na {cz(v['ssp585-do-2299'])} v letech 2280–2299 proti letům 1870–1899. Při nízkých emisích "
         f"a při překročení s následným odčerpáváním CO₂ se vrací na {cz(v['ssp126-do-2299'])}.")


def emission_driven():
    ms = ["CNRM-ESM2-1", "CanESM5-CanOE", "GFDL-ESM4", "MIROC-ES2L", "MPI-ESM1-2-LR", "MRI-ESM2-0", "UKESM1-0-LL"]
    fixed = {m: mean(PH[(m, "ssp585")], 2080, 2099) - mean(PH[(m, "historical")], 1870, 1899) for m in ms}
    free = {m: mean(PH[(m, "esm-ssp585")], 2080, 2099) - mean(PH[(m, "esm-hist")], 1870, 1899) for m in ms}
    a, b = stats(list(fixed.values())), stats(list(free.values()))
    d = canvas(330, "Když si modely CO₂ počítají samy, rozejdou se víc")
    text(d, 14, 286, "Velmi vysoké emise, změna pH 2080–2099 oproti 1870–1899", 12, MUTED)
    x = scale(-0.48, -0.36, 40, 410)
    for t in (-0.48, -0.44, -0.40, -0.36):
        line(d, x(t), 96, x(t), 268)
        text(d, x(t), 80, cz(t), 11, MUTED, anchor="middle")
    text(d, 14, 244, "Předepsaná koncentrace CO₂", 13, INK, True)
    text(d, 14, 110, "Předepsané emise CO₂", 13, INK, True)
    for m in ms:
        line(d, x(fixed[m]), 216, x(free[m]), 136, PALE, 1.4)
    for values, yy, s in ((fixed, 216, a), (free, 136, b)):
        for m in ms:
            dot(d, x(values[m]), yy, SCENARIO["ssp585"], 5)
        text(d, 410, yy + 28 if yy > 200 else yy - 26, f"rozdíl krajních modelů {cz(s['max'] - s['min'], 3)}", 11, SCENARIO["ssp585"], True, "end")
    text(d, 14, 52, "Bod je jeden model, šedá čára spojuje oba výpočty téhož modelu. Osa začíná u −0,48.", 10, MUTED)
    text(d, 14, 38, "Sedm modelů, které zveřejnily oba výpočty. U MPI-ESM1-2-LR chybí v druhém poslední rok.", 10, MUTED)
    text(d, 14, 24, "Výpočet z výstupů CMIP6 (ssp585, esm-ssp585) a graf: Klimatologie.eu.", 10, MUTED)
    print("emise", a, b, {m: round(v, 3) for m, v in free.items()})
    save(d, "emise-a-koncentrace.svg", "Rozdíly mezi modely při předepsané koncentraci a při předepsaných emisích CO₂",
         f"Sedm modelů s předepsanou koncentrací dává změnu pH od {cz(a['min'], 3)} do {cz(a['max'], 3)}. Stejné modely s předepsanými emisemi dávají od {cz(b['min'], 3)} do {cz(b['max'], 3)}.")


def observations():
    years = range(1985, 2025)
    ref = mean(COP, 1985, 1994)
    series = np.array([[full(m)[yr] - mean(full(m), 1985, 1994) for yr in years] for m in MODELS])
    d = canvas(420, "Modely klesají o málo rychleji než měření")
    text(d, 14, 376, "Průměrné pH u hladiny, změna oproti průměru let 1985–1994", 12, MUTED)
    x, y = scale(1985, 2024, 56, 420), scale(-0.07, 0.012, 100, 360)
    for t in (1985, 1995, 2005, 2015, 2024):
        line(d, x(t), 100, x(t), 360)
        text(d, x(t), 84, str(t), 11, MUTED, anchor="middle")
    for t in (0, -0.02, -0.04, -0.06):
        line(d, 56, y(t), 420, y(t), MUTED if t == 0 else GRID)
        text(d, 50, y(t) - 4, cz(t) if t else "0", 11, MUTED, anchor="end")
    xs = [x(v) for v in years]
    band(d, xs, [y(v) for v in series.min(0)], [y(v) for v in series.max(0)], MODEL, 0.3)
    curve(d, list(zip(xs, [y(v) for v in series.mean(0)])), MODEL, 2)
    for yr in years:
        ring(d, x(yr), y(COP[yr] - ref), OBS, 3)
    ring(d, 80, 142, OBS, 3)
    text(d, 92, 138, "rekonstrukce z lodních měření (Copernicus)", 11, OBS, True)
    line(d, 70, 124, 88, 124, MODEL, 2)
    text(d, 92, 120, "14 modelů CMIP6, průměr a rozpětí", 11, MODEL, True)
    text(d, 14, 52, "Modely do roku 2014 s naměřenou koncentrací CO₂, potom střední emise.", 10, MUTED)
    text(d, 14, 38, "Roční hodnoty rekonstrukce odečteny z grafu s přesností 0,0003.", 10, MUTED)
    text(d, 14, 24, "Nejistota jednoho ročního průměru rekonstrukce (68 %) je asi ±0,014.", 10, MUTED)
    text(d, 14, 10, "Data: E.U. Copernicus Marine Service Information, CMIP6. Graf: Klimatologie.eu.", 10, MUTED)
    print("2024", series[:, -1].mean(), series[:, -1].min(), series[:, -1].max(), COP[2024] - ref)
    trends = {(a, b): stats([slope(full(m), a, b) for m in MODELS]) for a, b in ((1985, 2024), (1991, 2011), (1982, 2021), (1985, 2021), (1985, 2014), (2015, 2024))}
    for (a, b), s in trends.items():
        print("trend", a, b, {k: round(float(v), 4) for k, v in s.items()}, "Copernicus", round(slope(COP, max(a, 1985), b), 4))
    m, o = trends[(1985, 2024)]["mean"], slope(COP, 1985, 2024)
    save(d, "srovnani-s-merenim.svg", "Pokles pH povrchového oceánu v modelech a v rekonstrukci z měření, 1985–2024",
         f"Průměr 14 modelů klesá o {cz(-m, 3)} za desetiletí, rekonstrukce Copernicus o {cz(-o, 3)} za desetiletí. V roce 2024 je průměr modelů {cz(series[:, -1].mean(), 3)} "
         f"a rekonstrukce {cz(COP[2024] - ref, 3)} proti průměru let 1985–1994.")


def stations():
    trend = DATA["stanice"]["trend"]
    values, starts = defaultdict(list), {}
    for r in rows("stanice-modely.csv"):
        values[r["stanice"]].append(float(r["trend_pH_za_desetileti"]))
        starts[r["stanice"]] = r["od"]
    d = canvas(500, "Na jednotlivých místech se shoda liší")
    text(d, 14, 456, "Změna pH za desetiletí, od začátku měření do roku 2012", 12, MUTED)
    x = scale(-0.034, 0, 180, 424)
    for t in (-0.03, -0.02, -0.01, 0):
        line(d, x(t), 84, x(t), 440, MUTED if t == 0 else GRID)
        text(d, x(t), 68, cz(t) if t else "0", 11, MUTED, anchor="middle")
    for i, station in enumerate(trend):
        yy = 416 - 50 * i
        s = stats(values[station])
        place, _, code = station.partition(" (")
        text(d, 14, yy, place, 12, INK, True)
        text(d, 14, yy - 14, (code.rstrip(")") + ", " if code else "") + f"od roku {starts[station]}", 11, MUTED)
        line(d, x(s["min"]), yy + 5, x(s["max"]), yy + 5, MODEL, 7)
        line(d, x(s["mean"]), yy - 1, x(s["mean"]), yy + 11, WHITE, 2.5)
        v, e = trend[station]
        line(d, x(v - 2 * e), yy - 10, x(v + 2 * e), yy - 10, OBS, 2)
        ring(d, x(v), yy - 10, OBS, 4.5)
    ring(d, 24, 44, OBS, 4.5)
    text(d, 36, 40, "měření na stanici ± dvě standardní chyby (Bates a kol. 2014, tab. 2)", 10, MUTED)
    line(d, 14, 28, 32, 28, MODEL, 7)
    text(d, 36, 24, "rozpětí 14 modelů v nejbližší buňce, bílá čárka je průměr", 10, MUTED)
    text(d, 14, 8, "Výpočet z výstupů CMIP6 a graf: Klimatologie.eu.", 10, MUTED)
    save(d, "stanice.svg", "Trend pH na sedmi oceánských stanicích v měření a v modelech",
         "Měření a průměr modelů za desetiletí: " + ", ".join(f"{k} {cz(v[0], 3)} a {cz(np.mean(values[k]), 3)}" for k, v in trend.items()) + ".")


def studies():
    k6, k5 = DATA["kwiatkowski2020"]["CMIP6"], DATA["kwiatkowski2020"]["CMIP5"]
    base = np.mean([co2("ssp245", yr) for yr in range(1870, 1900)])
    groups = (("Nízké emise", "ssp126", "rcp26"), ("Střední emise", "ssp245", "rcp45"), ("Velmi vysoké emise", "ssp585", "rcp85"))
    d = canvas(430, "Různé postupy dávají podobný pokles")
    text(d, 14, 386, "Změna pH u hladiny, 2080–2099 oproti 1870–1899", 12, MUTED)
    x = scale(-0.5, 0, 170, 424)
    for t in (-0.5, -0.4, -0.3, -0.2, -0.1, 0):
        line(d, x(t), 62, x(t), 370, MUTED if t == 0 else GRID)
        text(d, x(t), 46, cz(t, 1), 11, MUTED, anchor="middle")
    y = 354
    for title, ssp, rcp in groups:
        text(d, 14, y, title, 13, SCENARIO[ssp], True)
        own = stats(change(ssp))
        ppm = np.mean([co2(ssp, yr) for yr in range(2080, 2100)])
        items = (("14 modelů CMIP6, náš výpočet", own["mean"], own["sd"]), ("CMIP6, Kwiatkowski a kol.", *k6[ssp]),
                 ("CMIP5, Kwiatkowski a kol.", *k5[rcp]), ("Rovnováha se vzduchem", float(equilibrium(ppm) - equilibrium(base)), 0))
        for i, (label, v, sd) in enumerate(items):
            yy = y - 18 - 17 * i
            text(d, 14, yy - 4, label, 10.5, INK)
            line(d, x(v - 2 * sd), yy, x(v + 2 * sd), yy, SCENARIO[ssp], 2)
            (ring if i == 3 else dot)(d, x(v), yy, SCENARIO[ssp], 4)
            text(d, x(v) + 9, yy - 4, cz(v), 10.5, SCENARIO[ssp], True)
        y -= 100
    text(d, 14, 24, "Bod je průměr, čára ± dvě směrodatné odchylky mezi modely (kratší než bod).", 10, MUTED)
    text(d, 14, 10, "Kroužek: chemický výpočet bez klimatického modelu. Graf: Klimatologie.eu.", 10, MUTED)
    save(d, "srovnani-studii.svg", "Pokles pH na konci století podle různých postupů",
         "Nízké emise: CMIP6 −0,16, CMIP5 −0,14. Střední emise: CMIP6 −0,26, CMIP5 −0,21. Velmi vysoké emise: CMIP6 −0,44, CMIP5 −0,38. "
         "Chemický výpočet rovnováhy se vzduchem dává −0,16, −0,26 a −0,46.")


def report():
    """Vypíše čísla, která článek uvádí v textu, aby šla porovnat s grafy."""
    print("vychozi pH", stats(list(BASE.values())), "2015-2024", stats([mean(PH[(m, 'ssp245')], 2015, 2024) for m in MODELS]))
    print("2015-2024 zmena", stats(change("ssp245", 2015, 2024)))
    for exp in MAIN:
        for a, b in ((2041, 2060), (2080, 2099)):
            s = stats(change(exp, a, b))
            print(exp, a, {k: round(float(v), 4) for k, v in s.items()}, "H+ x", round(10 ** -s["mean"], 2), "pH", round(np.mean([mean(PH[(m, exp)], a, b) for m in models(exp)]), 3),
                  "CO2", round(np.mean([co2(exp, yr) for yr in range(a, b + 1)])))


if __name__ == "__main__":
    for draw in (main_result, calculation, co2_vs_ph, timeline, world, regions, seas, after_2100, emission_driven, observations, stations, studies, report):
        draw()
