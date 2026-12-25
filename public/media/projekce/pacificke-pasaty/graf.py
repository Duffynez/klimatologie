"""Vykreslí grafy článku Jak se může změnit El Niño a proudění nad rovníkovým Pacifikem?

Čísla čte z tabulek CSV, které vytvořil vypocet.py, a obrys pevniny ze souboru data.json.
Vyžaduje ReportLab. Spuštění: python3 graf.py
"""
import csv
import json
from pathlib import Path

from reportlab.graphics import renderSVG
from reportlab.graphics.shapes import Circle, Drawing, Line, Polygon, PolyLine, Rect, String
from reportlab.lib.colors import HexColor

ROOT = Path(__file__).resolve().parent
DATA = json.loads((ROOT / "data.json").read_text(encoding="utf-8"))
WHITE = HexColor("#ffffff")
INK, MUTED, GRID, LAND = [HexColor(v) for v in ("#16383b", "#455c62", "#dce5e2", "#d9d5c9")]
MODEL, OBS, OISST, RAIN = [HexColor(v) for v in ("#2f6f9f", "#8a5a2b", "#6b3f8f", "#1f7a6b")]
SCENARIO = {"ssp126": HexColor("#096e73"), "ssp245": HexColor("#a56a12"),
            "ssp370": HexColor("#c2571a"), "ssp585": HexColor("#8f2d1a")}
PALE = {"ssp126": HexColor("#b5d3d5"), "ssp245": HexColor("#ead9bd"),
        "ssp370": HexColor("#f0cdbb"), "ssp585": HexColor("#e2c0b9")}
LABEL = {"ssp126": ("Nízké emise", "SSP1-2.6"), "ssp245": ("Střední emise", "SSP2-4.5"),
         "ssp370": ("Vysoké emise", "SSP3-7.0"), "ssp585": ("Velmi vysoké emise", "SSP5-8.5")}
WIDTH = 440
CREDIT = "Data: CMIP6 (Google Cloud). Výpočet a graf: Klimatologie.eu."


def read(name):
    with (ROOT / name).open(encoding="utf-8") as file:
        return list(csv.DictReader(file))


MODELS, COURSES, PROFILE = read("modely.csv"), read("prubehy.csv"), read("profil.csv")
MEASURED, NOVEMBERS = read("mereni.csv"), read("listopady.csv")


def column(scenario, name, rows=None):
    return [float(r[name]) for r in rows or MODELS if r["scenar"] == scenario and r[name]]


def percentile(values, q):
    """Percentil s lineární interpolací, stejně jako numpy.percentile."""
    v = sorted(values)
    pos = (len(v) - 1) * q / 100
    lo = int(pos)
    hi = min(lo + 1, len(v) - 1)
    return v[lo] + (v[hi] - v[lo]) * (pos - lo)


def stats(values):
    return {"n": len(values), "median": percentile(values, 50),
            **{f"p{q}": percentile(values, q) for q in (5, 17, 83, 95)}}


def fit(years, values):
    mx, my = sum(years) / len(years), sum(values) / len(values)
    slope = sum((x - mx) * (y - my) for x, y in zip(years, values)) / sum((x - mx) ** 2 for x in years)
    return slope, my - slope * mx


def cz(value, digits=0, sign=False):
    out = f"{value:+.{digits}f}" if sign else f"{value:.{digits}f}"
    return out.replace(".", ",").replace("-", "−")


def text(d, x, y, value, size=12, color=INK, bold=False, anchor="start"):
    d.add(String(x, y, value, fontName="Helvetica-Bold" if bold else "Helvetica",
                 fontSize=size, fillColor=color, textAnchor=anchor))


def line(d, x1, y1, x2, y2, color=GRID, width=1, dash=None):
    d.add(Line(x1, y1, x2, y2, strokeColor=color, strokeWidth=width, strokeDashArray=dash))


def curve(d, points, color, width=2.4, dash=None):
    d.add(PolyLine([c for p in points for c in p], strokeColor=color, strokeWidth=width, strokeDashArray=dash))


def area(d, xs, low, high, color):
    points = list(zip(xs, low)) + list(zip(xs, high))[::-1]
    d.add(Polygon([c for p in points for c in p], fillColor=color, strokeColor=None))


def dot(d, x, y, color, r=4):
    d.add(Circle(x, y, r, fillColor=color, strokeColor=None))


def ring(d, x, y, color, r=4):
    d.add(Circle(x, y, r, fillColor=WHITE, strokeColor=color, strokeWidth=1.8))


def diamond(d, x, y, color, r=7):
    d.add(Polygon([x, y + r, x + r, y, x, y - r, x - r, y], fillColor=color, strokeColor=WHITE, strokeWidth=1))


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


def scale(lo, hi, left=150, right=420):
    return lambda value: left + (value - lo) * (right - left) / (hi - lo)


def x_axis(d, x, ticks, bottom, top, digits=0, unit="", sign=True):
    for tick in ticks:
        line(d, x(tick), bottom, x(tick), top, MUTED if tick == 0 else GRID, 1.4 if tick == 0 else 1)
        text(d, x(tick), bottom - 15, cz(tick, digits if tick else 0, sign and tick != 0) + unit, 11, MUTED, anchor="middle")


def y_axis(d, y, ticks, left, right, digits=0, unit="", sign=True):
    for tick in ticks:
        line(d, left, y(tick), right, y(tick), MUTED if tick == 0 else GRID, 1.4 if tick == 0 else 1)
        text(d, left - 6, y(tick) - 4, cz(tick, digits if tick else 0, sign and tick != 0) + unit, 11, MUTED, anchor="end")


def years_axis(d, x, ticks, bottom):
    for tick in ticks:
        line(d, x(tick), bottom, x(tick), bottom - 4, MUTED)
        text(d, x(tick), bottom - 17, str(tick), 11, MUTED, anchor="middle")


def spread(d, x, y, s, color, height=11):
    """Tenká čára 5. až 95. percentil, sloupec 17. až 83. percentil, bílá čárka medián."""
    line(d, x(s["p5"]), y, x(s["p95"]), y, color, 2)
    for end in ("p5", "p95"):
        line(d, x(s[end]), y - 5, x(s[end]), y + 5, color, 2)
    d.add(Rect(x(s["p17"]), y - height / 2, x(s["p83"]) - x(s["p17"]), height, fillColor=color, strokeColor=None))
    line(d, x(s["median"]), y - height / 2 - 2, x(s["median"]), y + height / 2 + 2, WHITE, 3)


def legend_spread(d, y, color=MUTED):
    line(d, 14, y, 74, y, color, 2)
    d.add(Rect(29, y - 5, 30, 10, fillColor=color, strokeColor=None))
    line(d, 44, y - 7, 44, y + 7, WHITE, 3)
    text(d, 84, y - 4, "medián, 17.–83. percentil (sloupec), 5.–95. percentil (čára)", 10, MUTED)


def scenario_rows(d, x, top, name, step=42, digits=2, unit="", values_dots=True, label_right=None):
    """Čtyři scénáře pod sebou s tečkou pro každý model. Vrací statistiky."""
    out = {}
    for i, scenario in enumerate(SCENARIO):
        y = top - step * i
        values = column(scenario, name)
        s = out[scenario] = stats(values)
        text(d, 14, y + 3, LABEL[scenario][0], 12, INK, True)
        text(d, 14, y - 11, f"{LABEL[scenario][1]}, {s['n']} modelů", 10, MUTED)
        inside = [v for v in sorted(values) if x.lo <= v <= x.hi]
        for k, v in enumerate(inside):
            dot(d, x(v), y + 11 + (k % 3) * 4, PALE[scenario], 1.9)
        if s["p95"] > x.hi:
            s = {**s, "p95": x.hi}
        spread(d, x, y, s, SCENARIO[scenario])
    return out


class Scale:
    def __init__(self, lo, hi, left=150, right=420):
        self.lo, self.hi, self.f = lo, hi, scale(lo, hi, left, right)

    def __call__(self, value):
        return self.f(value)


def main_result():
    d = canvas(560, "Slábne rozdíl teplot i tlaku", "Rovníkový Pacifik, 2081–2100 oproti 1850–1900, modely CMIP6")
    text(d, 14, 490, "A. Rozdíl teplot hladiny mezi západem a východem", 12, bold=True)
    x = Scale(-1.5, 0.5, 150, 402)
    x_axis(d, x, (-1.5, -1, -0.5, 0, 0.5), 312, 480, 1, " °C")
    t = scenario_rows(d, x, 456, "zmena_rozdilu_teplot_C")
    text(d, 14, 266, "B. Rozdíl tlaku vzduchu mezi východem a západem", 12, bold=True)
    x_axis(d, x, (-1.5, -1, -0.5, 0, 0.5), 88, 256, 1, " hPa")
    p = scenario_rows(d, x, 232, "zmena_rozdilu_tlaku_hPa")
    legend_spread(d, 48)
    text(d, 14, 26, "Tečka je jeden model. Vlevo od nuly rozdíl slábne.", 10, MUTED)
    text(d, 14, 10, CREDIT, 10, MUTED)

    def words(s):
        return ", ".join(f"{LABEL[k][0].lower()} {cz(v['median'], 2)} ({cz(v['p5'], 2)} až {cz(v['p95'], 2, True)})" for k, v in s.items())
    save(d, "hlavni-vysledek.svg", "Změna rozdílu teplot a tlaku nad rovníkovým Pacifikem podle scénáře",
         f"Medián a prostředních 90 % modelů. Rozdíl teplot v °C: {words(t)}. Rozdíl tlaku v hPa: {words(p)}.")


def map_regions():
    d = canvas(292, "Kde se teplota, tlak a vítr měří")
    left, right, bottom = 14, 426, 128
    x = scale(75, 290, left, right)
    k = (right - left) / 215

    def y(lat):
        return bottom + (lat + 30) * k
    d.add(Rect(left, bottom, right - left, 60 * k, fillColor=HexColor("#eaf2f4"), strokeColor=None))
    for shape in DATA["map"]:
        d.add(Polygon([v for lon, lat in shape for v in (x(lon), y(lat))], fillColor=LAND, strokeColor=None))
    for lon, label in ((90, "90° v. d."), (135, "135° v. d."), (180, "180°"), (225, "135° z. d."), (270, "90° z. d.")):
        line(d, x(lon), bottom, x(lon), bottom - 4, MUTED)
        text(d, x(lon), bottom - 16, label, 10, MUTED, anchor="middle")
    line(d, left, y(0), right, y(0), MUTED, 0.8, (2, 3))

    def region(west, east, south, north, color, fill=None, dash=None):
        d.add(Rect(x(west), y(south), x(east) - x(west), (north - south) * k, fillColor=fill, strokeColor=color,
                   strokeWidth=1.8, strokeDashArray=dash, fillOpacity=0.35 if fill else None))
    region(110, 180, -5, 5, HexColor("#b2462c"), HexColor("#e9a58f"))
    region(180, 280, -5, 5, MODEL, HexColor("#a9cbe3"))
    region(190, 240, -5, 5, INK, None, (5, 3))
    region(80, 160, -7, 7, OISST, None, (2, 2))
    region(200, 280, -7, 7, OISST, None, (2, 2))
    text(d, x(145), y(10), "západ, teplá voda", 11, HexColor("#b2462c"), True, "middle")
    text(d, x(236), y(10), "východ, chladnější voda", 11, MODEL, True, "middle")
    # šipka pasátů
    yy = y(-12)
    line(d, x(262), yy, x(172), yy, INK, 2.6)
    d.add(Polygon([x(167), yy, x(173), yy + 6, x(173), yy - 6], fillColor=INK, strokeColor=None))
    text(d, x(215), yy - 15, "pasáty vanou od východu na západ", 11, INK, anchor="middle")
    items = (("Rozdíl teplot: červená oblast minus modrá", HexColor("#b2462c"), None),
             ("Rozdíl tlaku: východní fialová oblast minus západní", OISST, (2, 2)),
             ("El Niño a La Niña: oblast Niño3.4", INK, (5, 3)))
    for i, (label, color, dash) in enumerate(items):
        line(d, 14, 88 - 18 * i, 40, 88 - 18 * i, color, 2.4, dash)
        text(d, 48, 84 - 18 * i, label, 11)
    text(d, 14, 26, "Všechny oblasti sahají od 5° j. š. do 5° s. š. Tlakové jsou zakreslené větší kvůli čitelnosti.", 9.5, MUTED)
    text(d, 14, 10, "Obrys pevniny: Natural Earth. Mapa: Klimatologie.eu.", 10, MUTED)
    save(d, "oblasti.svg", "Oblasti rovníkového Pacifiku použité ve výpočtu",
         "Mapa pásu mezi 30° j. š. a 30° s. š. Teplota hladiny se porovnává mezi 110–180° v. d. a 180–80° z. d., "
         "tlak mezi 160–80° z. d. a 80–160° v. d. Oblast Niño3.4 leží mezi 170 a 120° z. d. Pasáty vanou od východu na západ.")


def box(d, y, h, title, lines, color):
    d.add(Rect(14, y, 412, h, fillColor=WHITE, strokeColor=color, strokeWidth=1.6, rx=6, ry=6))
    text(d, 26, y + h - 19, title, 13, color, True)
    for i, value in enumerate(lines):
        text(d, 26, y + h - 37 - 16 * i, value, 12)


def arrow(d, top, bottom):
    line(d, 220, top, 220, bottom + 6, MUTED, 1.6)
    d.add(Polygon([220, bottom, 215, bottom + 8, 225, bottom + 8], fillColor=MUTED, strokeColor=None))


def calculation():
    r = next(r for r in MODELS if r["model"] == "MPI-ESM1-2-LR" and r["scenar"] == "ssp245")
    v = {k: float(r[k]) for k in ("rozdil_teplot_1850_1900_C", "zmena_rozdilu_teplot_C", "otepleni_C")}
    old, change = v["rozdil_teplot_1850_1900_C"], v["zmena_rozdilu_teplot_C"]
    s = stats(column("ssp245", "zmena_rozdilu_teplot_C"))
    d = canvas(500, "Jak vznikne jedno číslo")
    box(d, 392, 66, "1. Vstup", ["Budoucí množství skleníkových plynů a aerosolů,", "zde střední emise (SSP2-4.5)"], SCENARIO["ssp245"])
    arrow(d, 390, 376)
    box(d, 292, 82, "2. Model Země, zde MPI-ESM1-2-LR", ["Počítá společně ovzduší, oceán, led a pevninu", "od roku 1850 do roku 2100, výsledkem jsou",
                                                           "měsíční mapy teploty hladiny a tlaku"], MODEL)
    arrow(d, 290, 276)
    box(d, 192, 82, "3. Rozdíl západ minus východ", [f"průměr let 1850–1900: {cz(old, 2)} °C", f"průměr let 2081–2100: {cz(old + change, 2)} °C",
                                                      f"změna: {cz(change, 2)} °C"], INK)
    arrow(d, 190, 176)
    box(d, 40, 134, f"4. Totéž ve {s['n']} modelech", [f"medián {cz(s['median'], 2)} °C, prostředních 90 % {cz(s['p5'], 2)} až {cz(s['p95'], 2)} °C"], SCENARIO["ssp245"])
    x = scale(-1, 0.2, 60, 380)
    x_axis(d, x, (-1, -0.5, 0), 72, 114, 1, " °C")
    for i, value in enumerate(sorted(column("ssp245", "zmena_rozdilu_teplot_C"))):
        dot(d, x(value), 96 + (i % 3) * 5, PALE["ssp245"], 2.2)
    dot(d, x(change), 101, MODEL, 4)
    spread(d, x, 82, s, SCENARIO["ssp245"], 9)
    text(d, 14, 14, CREDIT + " Modrá tečka je model z příkladu.", 9.5, MUTED)
    save(d, "vypocet.svg", "Postup výpočtu změny rozdílu teplot od scénáře po rozpětí modelů",
         f"Scénář emisí vstupuje do modelu Země. V modelu MPI-ESM1-2-LR klesne rozdíl teplot z {cz(old, 2)} na {cz(old + change, 2)} °C, "
         f"tedy o {cz(-change, 2)} °C. Stejný výpočet ve {s['n']} modelech dává medián {cz(s['median'], 2)} °C.")


def measured():
    d = canvas(620, "Rozdíly i pasáty od roku 1979 zesílily", "Roční průměry nad rovníkovým Pacifikem, 1979–2025")
    x = scale(1978, 2026, 56, 424)
    panels = (("Rozdíl teplot hladiny, západ minus východ", "rozdil_teplot_ERA5_C", 1, 4, (1, 2, 3, 4), 1, " °C"),
              ("Rozdíl tlaku, východ minus západ", "rozdil_tlaku_ERA5_hPa", -1, 3, (-1, 0, 1, 2, 3), 1, " hPa"),
              ("Rychlost východního větru", "vitr_ERA5_m_s", 1, 7, (1, 3, 5, 7), -1, " m/s"))
    out = []
    for i, (label, name, lo, hi, ticks, sign, unit) in enumerate(panels):
        bottom = 434 - 170 * i
        y = scale(lo, hi, bottom, bottom + 108)
        text(d, 14, bottom + 118, label, 12, bold=True)
        for tick in ticks:
            line(d, 56, y(tick), 424, y(tick))
            text(d, 50, y(tick) - 4, f"{cz(tick)}{unit}", 10, MUTED, anchor="end")
        rows = [(int(r["rok"]), sign * float(r[name])) for r in MEASURED if r[name]]
        slope, start = fit(*zip(*rows))
        curve(d, [(x(a), y(b)) for a, b in rows], OBS, 1.8)
        for a, b in rows:
            dot(d, x(a), y(b), OBS, 2)
        if i == 0:
            curve(d, [(x(int(r["rok"])), y(float(r["rozdil_teplot_OISST_C"]))) for r in MEASURED if r["rozdil_teplot_OISST_C"]],
                  OISST, 1.4, (3, 2))
        line(d, x(1979), y(start + slope * 1979), x(2025), y(start + slope * 2025), INK, 2.4)
        text(d, 424, bottom + 118, f"{cz(10 * slope, 2, True)}{unit} za 10 let", 11, anchor="end")
        years_axis(d, x, (1980, 1990, 2000, 2010, 2020), bottom)
        out.append(10 * slope)
    line(d, 14, 34, 36, 34, OBS, 2)
    text(d, 42, 30, "ERA5", 11)
    line(d, 90, 34, 112, 34, OISST, 1.6, (3, 2))
    text(d, 118, 30, "NOAA OISST", 11)
    line(d, 204, 34, 226, 34, INK, 2.4)
    text(d, 232, 30, "přímka trendu ERA5", 11)
    text(d, 14, 10, "Data: ERA5 (Copernicus), NOAA OISST v2.1. Výpočet a graf: Klimatologie.eu.", 10, MUTED)
    save(d, "mereni.svg", "Rozdíl teplot, rozdíl tlaku a východní vítr nad rovníkovým Pacifikem v měření",
         f"Trendy v letech 1979–2025 podle ERA5: rozdíl teplot {cz(out[0], 2, True)} °C, rozdíl tlaku {cz(out[1], 2, True)} hPa "
         f"a východní vítr {cz(out[2], 2, True)} m/s za deset let. Jednotlivé roky kolísají mnohem víc, nejnižší hodnoty mají roky silného El Niño.")


def course(name, scenario):
    rows = [r for r in COURSES if r["scenar"] == scenario and r["velicina"] == name]
    return [int(r["stred_okna"]) for r in rows], {k: [float(r[k]) for r in rows] for k in ("p5", "p17", "median", "p83", "p95")}


def lines_legend(d, y, x0=14):
    for i, scenario in enumerate(SCENARIO):
        a = x0 + 104 * i
        line(d, a, y, a + 22, y, SCENARIO[scenario], 2.6)
        text(d, a + 28, y - 4, LABEL[scenario][1], 11)


def time_course():
    d = canvas(400, "Slábnutí se v průměru modelů teprve rozbíhá", "Změna rozdílu teplot hladiny oproti 1850–1900")
    x, y = scale(1861, 2091, 58, 424), scale(-1.2, 0.5, 100, 336)
    years, s = course("rozdil_teplot_C", "ssp245")
    area(d, [x(v) for v in years], [y(v) for v in s["p5"]], [y(v) for v in s["p95"]], HexColor("#f5ecdc"))
    area(d, [x(v) for v in years], [y(v) for v in s["p17"]], [y(v) for v in s["p83"]], PALE["ssp245"])
    y_axis(d, y, (-1, -0.5, 0, 0.5), 58, 424, 1, " °C")
    for scenario in SCENARIO:
        years, m = course("rozdil_teplot_C", scenario)
        curve(d, [(x(a), y(b)) for a, b in zip(years, m["median"]) if scenario == "ssp245" or a >= 2005], SCENARIO[scenario])
    years_axis(d, x, (1875, 1900, 1925, 1950, 1975, 2000, 2025, 2050, 2075), 100)
    lines_legend(d, 62)
    text(d, 14, 42, "Čára je medián modelů. Tmavší pás ukazuje 17.–83. a světlejší", 10, MUTED)
    text(d, 14, 28, "5.–95. percentil při středních emisích (SSP2-4.5). Rok je střed dvacetiletí.", 10, MUTED)
    text(d, 14, 10, CREDIT, 10, MUTED)
    end = {k: course("rozdil_teplot_C", k)[1]["median"][-1] for k in SCENARIO}
    save(d, "prubeh.svg", "Průběh změny rozdílu teplot hladiny od roku 1850 do roku 2100",
         "Medián modelů zůstává do začátku 21. století blízko nuly a potom klesá. V letech 2081–2100 vychází "
         + ", ".join(f"{LABEL[k][0].lower()} {cz(v, 2)} °C" for k, v in end.items()) + ".")


def along_equator():
    d = canvas(480, "Východ se ohřeje víc, déšť přibude uprostřed", "Rovník, střední emise (SSP2-4.5), 2081–2100 oproti 1850–1900")
    x = scale(120, 280, 60, 420)
    found = {}
    for i, (name, label, lo, hi, ticks, unit, color, pale) in enumerate((
            ("teplota_hladiny_C", "Teplota hladiny", 1, 4, (1, 2, 3, 4), " °C", HexColor("#b2462c"), HexColor("#f1cfc5")),
            ("srazky_mm_den", "Srážky", -2, 4, (-2, 0, 2, 4), " mm/den", RAIN, HexColor("#c6e2dc")))):
        bottom = 268 - 188 * i
        y = scale(lo, hi, bottom, bottom + 132)
        rows = [r for r in PROFILE if r["velicina"] == name]
        centres = [x(float(r["delka_od_v_d"]) + 5) for r in rows]
        area(d, centres, [y(float(r["p5"])) for r in rows], [y(float(r["p95"])) for r in rows], pale)
        y_axis(d, y, ticks, 60, 420, 0, " °C" if i == 0 else " mm")
        curve(d, list(zip(centres, [y(float(r["median"])) for r in rows])), color, 2.8)
        text(d, 14, bottom + 144, label, 12, bold=True)
        for lon, tick in ((120, "120° v."), (150, "150° v."), (180, "180°"), (210, "150° z."), (240, "120° z."), (270, "90° z.")):
            line(d, x(lon), bottom, x(lon), bottom - 4, MUTED)
            text(d, x(lon), bottom - 16, tick, 10, MUTED, anchor="middle")
        found[name] = [(float(r["median"]), int(r["delka_od_v_d"])) for r in rows]
    text(d, 60, 50, "Indonésie", 10, MUTED, True)
    text(d, 420, 50, "Jižní Amerika", 10, MUTED, True, "end")
    text(d, 14, 28, f"Čára je medián, pás 5.–95. percentil modelů. Srážky v mm za den, 5° j. š. až 5° s. š.", 10, MUTED)
    text(d, 14, 10, CREDIT, 10, MUTED)
    sst, rain = found["teplota_hladiny_C"], found["srazky_mm_den"]
    save(d, "podel-rovniku.svg", "Změna teploty hladiny a srážek podél rovníku v Pacifiku při středních emisích",
         f"Medián oteplení hladiny roste od {cz(min(sst)[0], 1)} °C na západě po {cz(max(sst)[0], 1)} °C na východě. "
         f"Srážek přibude v mediánu nejvíc kolem 180° zeměpisné délky, o {cz(max(rain)[0], 1)} mm za den, u Indonésie se medián téměř nemění.")


def swings():
    d = canvas(570, "Déšť kolísá silněji, u teploty shoda chybí", "Výkyvy v oblasti Niño3.4, 2050–2099 oproti 1850–1899")
    x = Scale(-50, 300, 150, 404)
    text(d, 14, 500, "A. Výkyvy teploty hladiny", 12, bold=True)
    x_axis(d, x, (0, 100, 200, 300), 322, 490, 0, " %")
    t = scenario_rows(d, x, 466, "zmena_teplotnich_vykyvu_pct")
    text(d, 14, 276, "B. Výkyvy srážek", 12, bold=True)
    x_axis(d, x, (0, 100, 200, 300), 98, 266, 0, " %")
    p = scenario_rows(d, x, 242, "zmena_destovych_vykyvu_pct")
    legend_spread(d, 58)
    over = sum(v > 300 for k in SCENARIO for v in column(k, "zmena_destovych_vykyvu_pct"))
    text(d, 14, 36, "Tečka je jeden model. Vpravo od nuly výkyvy zesílí.", 10, MUTED)
    text(d, 14, 23, f"Mimo graf leží {over} výsledků nad +300 %.", 10, MUTED)
    text(d, 14, 8, CREDIT, 10, MUTED)

    def words(s):
        return ", ".join(f"{LABEL[k][0].lower()} {cz(v['median'], 0, True)} % ({cz(v['p5'], 0, True)} až {cz(v['p95'], 0, True)} %)" for k, v in s.items())
    save(d, "kolisani.svg", "Změna výkyvů teploty hladiny a srážek mezi El Niño a La Niña podle scénáře",
         f"Medián a prostředních 90 % modelů. Výkyvy teploty: {words(t)}. Výkyvy srážek: {words(p)}.")


def swings_in_time():
    d = canvas(560, "Výkyvy deště rostou celé století", "Změna výkyvů v oblasti Niño3.4 oproti 1850–1899")
    x = scale(1865, 2085, 58, 424)
    ends = {}
    for i, (name, label, hi, ticks) in enumerate((("destove_vykyvy_pct", "A. Výkyvy srážek", 220, (0, 50, 100, 150, 200)),
                                                  ("teplotni_vykyvy_pct", "B. Výkyvy teploty hladiny", 70, (0, 20, 40, 60)))):
        bottom, top = ((300, 478), (100, 252))[i]
        y = scale(-30 if i == 0 else -20, hi, bottom, top)
        text(d, 14, top + 8, label, 12, bold=True)
        years, s = course(name, "ssp245")
        area(d, [x(v) for v in years], [y(v) for v in s["p17"]], [y(v) for v in s["p83"]], PALE["ssp245"])
        y_axis(d, y, ticks, 58, 424, 0, " %")
        for scenario in ("ssp245", "ssp585"):
            years, s = course(name, scenario)
            curve(d, [(x(v), y(m)) for v, m in zip(years, s["median"]) if scenario == "ssp245" or v >= 2000],
                  SCENARIO[scenario], 2.8)
            ends[name, scenario] = s["median"][-1]
        years_axis(d, x, (1875, 1900, 1925, 1950, 1975, 2000, 2025, 2050, 2075), bottom)
    for a, scenario in ((14, "ssp245"), (200, "ssp585")):
        line(d, a, 62, a + 22, 62, SCENARIO[scenario], 2.8)
        text(d, a + 28, 58, f"{LABEL[scenario][0]} ({LABEL[scenario][1]})", 11)
    text(d, 14, 40, "Čára je medián modelů, pás 17.–83. percentil při středních emisích.", 10, MUTED)
    text(d, 14, 27, "Každý bod shrnuje třicet let, rok je jejich střed. Panely mají různá měřítka.", 10, MUTED)
    text(d, 14, 10, CREDIT, 10, MUTED)
    save(d, "kolisani-v-case.svg", "Průběh změny výkyvů srážek a teploty hladiny v oblasti Niño3.4",
         f"V třicetiletí se středem v roce 2085 je medián u srážek {cz(ends['destove_vykyvy_pct', 'ssp245'], 0, True)} % při středních a "
         f"{cz(ends['destove_vykyvy_pct', 'ssp585'], 0, True)} % při velmi vysokých emisích, u teploty "
         f"{cz(ends['teplotni_vykyvy_pct', 'ssp245'], 0, True)} a {cz(ends['teplotni_vykyvy_pct', 'ssp585'], 0, True)} %.")


def extremes():
    d = canvas(370, "Zim s vydatným deštěm na východě přibývá", "Zimy se srážkami nad 5 mm za den v oblasti Niño3, ze sta")
    x = Scale(0, 50, 150, 420)
    x_axis(d, x, (0, 10, 20, 30, 40, 50), 96, 306, 0, "", False)
    text(d, x(25), 64, "počet zim ze sta", 11, MUTED, anchor="middle")
    found = []
    for i, scenario in enumerate(SCENARIO):
        rows = [r for r in MODELS if r["scenar"] == scenario and r["sikmost_deste_1900_1999"]
                and float(r["sikmost_deste_1900_1999"]) > 1 and float(r["zimy_s_destem_nad_5_mm_1900_1999_pct"]) > 0]
        old, new = (stats([float(r[f"zimy_s_destem_nad_5_mm_{p}_pct"]) for r in rows]) for p in ("1900_1999", "2000_2099"))
        y = 280 - 50 * i
        text(d, 14, y + 1, LABEL[scenario][0], 12, INK, True)
        text(d, 14, y - 13, f"{LABEL[scenario][1]}, {len(rows)} modelů", 10, MUTED)
        spread(d, x, y + 9, old, MUTED, 9)
        spread(d, x, y - 9, new, SCENARIO[scenario], 9)
        found.append(f"{LABEL[scenario][0].lower()} {cz(old['median'], 1 if old['median'] % 1 else 0)} a {cz(new['median'])}")
    d.add(Rect(14, 41, 14, 9, fillColor=MUTED, strokeColor=None))
    text(d, 34, 41, "1900–1999", 11)
    for k, scenario in enumerate(SCENARIO):
        d.add(Rect(110 + 8 * k, 41, 8, 9, fillColor=SCENARIO[scenario], strokeColor=None))
    text(d, 148, 41, "2000–2099", 11)
    text(d, 14, 25, "Bílá čárka medián, sloupec 17.–83. a čára 5.–95. percentil modelů.", 10, MUTED)
    text(d, 14, 10, CREDIT, 10, MUTED)
    save(d, "vydatne-zimy.svg", "Počet zim s deštěm nad 5 mm za den ve východním rovníkovém Pacifiku",
         "Medián modelů ze sta zim v letech 1900–1999 a 2000–2099: " + ", ".join(found) + ".")


def comparison():
    d = canvas(430, "Modely pozorované zesílení nezachytily", "Trend v letech 1979–2025, modely při středních emisích (SSP2-4.5)")
    found = []
    items = (("Rozdíl teplot hladiny", "trend_rozdilu_teplot_1979_2025_C_na_10_let", "rozdil_teplot_ERA5_C", " °C", 1, 0.3, (-0.2, 0, 0.2)),
             ("Rozdíl tlaku", "trend_rozdilu_tlaku_1979_2025_hPa_na_10_let", "rozdil_tlaku_ERA5_hPa", " hPa", 1, 0.3, (-0.2, 0, 0.2)),
             ("Rychlost východního větru", "trend_vetru_1979_2025_m_s_na_10_let", "vitr_ERA5_m_s", " m/s", -1, 0.6, (-0.4, 0, 0.4)))
    for i, (label, name, measured_name, unit, sign, limit, ticks) in enumerate(items):
        y = 326 - 98 * i
        x = Scale(-limit, limit, 40, 400)
        values = [sign * v for v in column("ssp245", name)]
        s = stats(values)
        text(d, 14, y + 32, label, 12, bold=True)
        text(d, 426, y + 32, f"{s['n']} modelů, změna za 10 let", 10, MUTED, anchor="end")
        x_axis(d, x, ticks, y - 22, y + 24, 1, unit)
        for k, v in enumerate(sorted(values)):
            dot(d, x(v), y + 10 + (k % 3) * 4, HexColor("#b9d2e3"), 1.9)
        spread(d, x, y, s, MODEL)
        rows = [(int(r["rok"]), sign * float(r[measured_name])) for r in MEASURED if r[measured_name]]
        slope = 10 * fit(*zip(*rows))[0]
        diamond(d, x(slope), y, OBS)
        if i == 0:
            rows = [(int(r["rok"]), float(r["rozdil_teplot_OISST_C"])) for r in MEASURED if r["rozdil_teplot_OISST_C"]]
            ring(d, x(10 * fit(*zip(*rows))[0]), y + 15, OISST, 4.5)
        text(d, x(slope) + 14, y - 4, cz(slope, 2, True), 12, OBS, True)
        found.append(f"{label.lower()} měření {cz(slope, 2, True)}{unit}, modely {cz(s['median'], 2, True)} ({cz(s['p5'], 2, True)} až {cz(s['p95'], 2, True)}){unit}")
    diamond(d, 22, 74, OBS, 6)
    text(d, 34, 70, "ERA5, 1979–2025", 11)
    ring(d, 160, 74, OISST, 4.5)
    text(d, 172, 70, "OISST, 1982–2025", 11)
    legend_spread(d, 50, MODEL)
    text(d, 14, 28, "Světlá tečka je jeden model. Vpravo od nuly rozdíl nebo vítr zesiluje.", 10, MUTED)
    text(d, 14, 10, "Data: CMIP6, ERA5, NOAA OISST v2.1. Výpočet a graf: Klimatologie.eu.", 10, MUTED)
    save(d, "srovnani-s-merenim.svg", "Trendy rozdílu teplot, tlaku a větru v měření a v modelech",
         "Změna za deset let: " + "; ".join(found).replace(";", ",") + ". Žádný model nedosahuje změřené hodnoty.")


def windows():
    d = canvas(400, "Výsledek závisí na zvolených obdobích", "Změna výkyvů teploty hladiny v oblasti Niño3.4, stejné modely")
    x = Scale(-20, 80, 104, 340)
    x_axis(d, x, (-20, 0, 20, 40, 60, 80), 90, 336, 0, " %")
    found = []
    for i, (label, second, name) in enumerate((("1850–1899", "a 2050–2099", "zmena_teplotnich_vykyvu_pct"),
                                               ("1900–1999", "a 2000–2099", "zmena_teplotnich_vykyvu_1900_99_a_2000_99_pct"),
                                               ("1950–1999", "a 2050–2099", "zmena_teplotnich_vykyvu_1950_99_a_2050_99_pct"))):
        y = 296 - 80 * i
        text(d, 14, y + 4, label, 12, bold=True)
        text(d, 14, y - 11, second, 12, bold=True)
        for scenario, dy in (("ssp245", 12), ("ssp585", -14)):
            values = column(scenario, name)
            s = stats(values)
            spread(d, x, y + dy, s, SCENARIO[scenario], 10)
            up = sum(v > 0 for v in values)
            text(d, 354, y + dy - 4, f"{up} z {s['n']} modelů", 11, SCENARIO[scenario])
            found.append(f"{label} {second}, {LABEL[scenario][0].lower()}: {cz(s['median'], 0, True)} %, zesílení v {up} z {s['n']} modelů")
    for a, scenario in ((14, "ssp245"), (190, "ssp585")):
        d.add(Rect(a, 49, 14, 10, fillColor=SCENARIO[scenario], strokeColor=None))
        text(d, a + 20, 50, f"{LABEL[scenario][0]} ({LABEL[scenario][1]})", 11)
    text(d, 354, 340, "zesílení v", 11, MUTED)
    text(d, 14, 28, "Bílá čárka medián, sloupec 17.–83. a čára 5.–95. percentil modelů.", 10, MUTED)
    text(d, 14, 10, CREDIT, 10, MUTED)
    save(d, "srovnavana-obdobi.svg", "Změna výkyvů teploty hladiny při třech dvojicích srovnávaných období", ". ".join(found) + ".")


def central_europe():
    d = canvas(390, "Vliv na střední Evropu je slabý a nejistý", "Změna zimy na každý 1 °C oteplení oblasti Niño3.4")
    found = []
    for i, (label, name, limit, ticks, digits, unit) in enumerate((
            ("Zimní teplota", "evropa_teplota_{}_C_na_C", 0.8, (-0.8, -0.4, 0, 0.4, 0.8), 1, " °C"),
            ("Zimní srážky", "evropa_srazky_{}_pct_na_C", 10, (-10, -5, 0, 5, 10), 0, " %"))):
        top = 326 - 136 * i
        x = Scale(-limit, limit, 120, 410)
        text(d, 14, top, label, 12, bold=True)
        x_axis(d, x, ticks, top - 88, top - 8, digits, unit)
        for k, (span, title) in enumerate((("1950_1999", "1950–1999"), ("2050_2099", "2050–2099"))):
            y = top - 34 - 34 * k
            values = column("ssp245", name.format(span))
            s = stats(values)
            text(d, 14, y - 4, title, 12)
            for j, v in enumerate(sorted(values)):
                if abs(v) <= limit:
                    dot(d, x(v), y + 9 + (j % 3) * 4, PALE["ssp245"], 1.9)
            spread(d, x, y, s, MUTED if k == 0 else SCENARIO["ssp245"])
            found.append(f"{label.lower()} {title} {cz(s['median'], 2 if i == 0 else 1, True)}{unit} ({cz(s['p5'], 2 if i == 0 else 1, True)} až {cz(s['p95'], 2 if i == 0 else 1, True)}{unit})")
    legend_spread(d, 52)
    text(d, 14, 28, "Střední emise (SSP2-4.5), 47–52° s. š. a 8–20° v. d., prosinec až únor.", 10, MUTED)
    text(d, 14, 10, CREDIT, 10, MUTED)
    save(d, "stredni-evropa.svg", "Vztah teploty v oblasti Niño3.4 k zimě ve střední Evropě v modelech", "Medián a prostředních 90 % modelů: " + ", ".join(found) + ".")


if __name__ == "__main__":
    for draw in (main_result, map_regions, calculation, measured, time_course, along_equator, swings, swings_in_time,
                 extremes, comparison, windows, central_europe):
        draw()
