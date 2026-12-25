"""Vykreslí grafy článku o ohřevu světového oceánu do roku 2100.

Čísla z publikovaných prací čte z data.json, vlastní výpočty ze souborů CSV a souhrn.json,
které vytvoří skript vypocet.py. Vyžaduje ReportLab. Spuštění: python3 graf.py
"""

import csv
import json
from pathlib import Path

from reportlab.graphics import renderSVG
from reportlab.graphics.shapes import Circle, Drawing, Line, Path as Shape, Polygon, PolyLine, Rect, String
from reportlab.lib.colors import HexColor

ROOT = Path(__file__).resolve().parent
DATA = json.loads((ROOT / "data.json").read_text(encoding="utf-8"))
OWN = json.loads((ROOT / "souhrn.json").read_text(encoding="utf-8"))
WHITE = HexColor("#ffffff")
INK, MUTED, GRID, SAND, MEASURED = [HexColor(v) for v in ("#16383b", "#455c62", "#dce5e2", "#f2efe6", "#3e5b7a")]
# Stejný scénář má ve všech grafech stejnou barvu.
COLOR = {k: HexColor(v) for k, v in {"SSP1-2.6": "#096e73", "SSP2-4.5": "#a56a12", "SSP3-7.0": "#c2571a", "SSP5-8.5": "#8f2d1a"}.items()}
TINT = {"SSP1-2.6": HexColor("#c4dcdc"), "SSP5-8.5": HexColor("#e6cbc3")}
COLOR["RCP4.5"], COLOR["RCP8.5"] = COLOR["SSP2-4.5"], COLOR["SSP5-8.5"]
KEY = {"ssp126": "SSP1-2.6", "ssp245": "SSP2-4.5", "ssp370": "SSP3-7.0", "ssp585": "SSP5-8.5"}
WIDTH = 440


def rows(name):
    with open(ROOT / name, encoding="utf-8") as f:
        return list(csv.DictReader(f))


def cz(value, digits=0):
    whole, _, part = f"{abs(value):.{digits}f}".partition(".")
    if len(whole) > 3:
        whole = whole[:-3] + " " + whole[-3:]
    return ("−" if value < 0 else "") + whole + ("," + part if part else "")


def text(d, x, y, value, size=12, color=INK, bold=False, anchor="start"):
    d.add(String(x, y, value, fontName="Helvetica-Bold" if bold else "Helvetica",
                 fontSize=size, fillColor=color, textAnchor=anchor))


def line(d, x1, y1, x2, y2, color=GRID, width=1, dash=None):
    d.add(Line(x1, y1, x2, y2, strokeColor=color, strokeWidth=width, strokeDashArray=dash))


def path(d, points, color, width=2.4, dash=None):
    d.add(PolyLine([v for p in points for v in p], strokeColor=color, strokeWidth=width, strokeDashArray=dash))


def band(d, lower, upper, color):
    pts = lower + upper[::-1]
    d.add(Polygon([v for p in pts for v in p], fillColor=color, strokeColor=None, strokeWidth=0))


def diamond(d, x, y, color, r=5):
    d.add(Polygon([x, y + r, x + r, y, x, y - r, x - r, y], fillColor=color, strokeColor=WHITE, strokeWidth=1))


def dot(d, x, y, color, r=4.5, filled=True):
    d.add(Circle(x, y, r, fillColor=color if filled else WHITE, strokeColor=color, strokeWidth=1.5))


def bar(d, scale, y, low, mid, high, color, dash=None, mark=diamond):
    line(d, scale(low), y, scale(high), y, color, 2.8, dash)
    for tip in (low, high):
        line(d, scale(tip), y - 5, scale(tip), y + 5, color, 2)
    mark(d, scale(mid), y, color)


def canvas(height, title):
    d = Drawing(WIDTH, height)
    d.add(Rect(0, 0, WIDTH, height, fillColor=WHITE, strokeColor=None))
    text(d, 14, height - 24, title, 15, bold=True)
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
    for node in svg.doc.getElementsByTagName("path"):
        p = node.getAttribute("d")
        if p.count("L") == 1 and p.endswith(" Z"):
            node.setAttribute("d", p[:-2])  # úsečka bez zpětného tahu, aby byla čárkovaná čára vidět
    svg.save(str(ROOT / name))
    file = ROOT / name  # překryv sousedních polí mapy se nesmí vyrušit
    file.write_text(file.read_text(encoding="utf-8").replace("fill-rule: evenodd", "fill-rule: nonzero"), encoding="utf-8")


def xaxis(d, scale, ticks, bottom, top, label, fmt=cz):
    for t in ticks:
        line(d, scale(t), bottom, scale(t), top)
        text(d, scale(t), bottom - 15, fmt(t), 12, MUTED, anchor="middle")
    text(d, (scale(ticks[0]) + scale(ticks[-1])) / 2, bottom - 32, label, 12, MUTED, anchor="middle")


def yaxis(d, scale, ticks, left, right, label, fmt=cz):
    for t in ticks:
        line(d, left, scale(t), right, scale(t))
        text(d, left - 6, scale(t) - 4, fmt(t), 12, MUTED, anchor="end")
    text(d, 14, scale(ticks[-1]) + 12, label, 12, MUTED)


def calculation():
    d = canvas(432, "Jak vzniká jedno číslo projekce")
    boxes = [
        ("1  Scénář emisí", "předepsané množství plynů a částic v ovzduší, 2015–2100"),
        ("2  Klimatický model", "počítá záření, vítr, proudění a teplotu vody"),
        ("3  Tok tepla přes hladinu", "wattů na m² v každém místě a měsíci"),
        ("4  Odečtení kontrolního výpočtu", "odstraní pomalý posun, který s emisemi nesouvisí"),
        ("5  Součet přes oceán a roky 2024–2100", "28 modelů, výsledek v zettajoulech (ZJ)"),
        ("6  Zúžení podle měření", "naměřená plocha ledu u Antarktidy, 4,41 mil. km²"),
    ]
    for i, (title, note) in enumerate(boxes):
        y, color = 386 - i * 64, MEASURED if i in (0, 5) else COLOR["SSP1-2.6"]
        d.add(Rect(14, y - 40, 412, 46, rx=6, ry=6, fillColor=SAND, strokeColor=color, strokeWidth=1.6))
        text(d, 26, y - 14, title, 14, color, True)
        text(d, 26, y - 31, note, 12, MUTED)
        if i < 5:
            line(d, 220, y - 40, 220, y - 53, MUTED, 1.4)
            d.add(Polygon([214, y - 51, 226, y - 51, 220, y - 58], fillColor=MUTED, strokeColor=None))
    save(d, "vypocet.svg", "Šest kroků výpočtu ohřevu oceánu",
         "Scénář emisí, klimatický model, tok tepla přes hladinu, odečtení kontrolního výpočtu, součet přes oceán a roky 2024 až 2100 a zúžení podle naměřené plochy ledu u Antarktidy.")


def main_result():
    d = canvas(372, "Teplo pohlcené oceánem 2024–2100 (ZJ)")
    x = lambda v: 128 + 0.098 * v
    xaxis(d, x, [0, 1000, 2000, 3000], 48, 332, "zettajoulů (ZJ), celý oceán od hladiny ke dnu")
    m = DATA["measured1971_2018"]
    text(d, 14, 309, "Naměřeno", 13, MEASURED, True)
    text(d, 14, 294, "1971–2018", 12, MUTED)
    bar(d, x, 306, m["low"], m["value"], m["high"], MEASURED, mark=dot)
    text(d, x(m["high"]) + 8, 302, cz(m["value"]), 13, MEASURED, True)
    y = 258
    for r in DATA["projection"]["rows"]:
        c = COLOR[r["scenario"]]
        text(d, 14, y - 1, r["label"], 13, c, True)
        text(d, 14, y - 16, r["scenario"], 12, MUTED)
        lo, hi = r["constrained"] - r["constrainedCI"], r["constrained"] + r["constrainedCI"]
        bar(d, x, y + 4, lo, r["constrained"], hi, c)
        left = r["scenario"] in ("SSP3-7.0", "SSP5-8.5")
        text(d, x(lo) - 8 if left else x(hi) + 8, y, f"{cz(r['constrained'])} ± {r['constrainedCI']}", 13, c, True, "end" if left else "start")
        line(d, x(r["prior"] - r["priorCI"]), y - 14, x(r["prior"] + r["priorCI"]), y - 14, MUTED, 1.6, [4, 3])
        dot(d, x(r["prior"]), y - 14, MUTED, 3.2, False)
        y -= 52
    save(d, "hlavni-vysledek.svg", "Teplo, které oceán pohltí v letech 2024 až 2100",
         "Při nízkých emisích 1 244 ± 141 ZJ, při středních 1 678 ± 129 ZJ, při vysokých 2 193 ± 270 ZJ a při velmi vysokých 2 595 ± 208 ZJ. "
         "V letech 1971 až 2018 přibylo podle měření 396 ZJ, pravděpodobně 329 až 463 ZJ. Původní soubor modelů bez zúžení dává 1 205, 1 528, 1 981 a 2 273 ZJ.")


def constraint():
    fit = OWN["scenarios"]["ssp585"]["constrainedTotal"]
    d = canvas(372, "Led u Antarktidy a budoucí ohřev oceánu")
    x = lambda v: 62 + 42 * v
    y = lambda v: 62 + 0.145 * (v - 1600)
    obs, err = DATA["seaIce"]["value"], DATA["seaIce"]["error"]
    d.add(Rect(x(obs - err), 62, x(obs + err) - x(obs - err), y(3300) - 62, fillColor=HexColor("#dbe3ec"), strokeColor=None))
    yaxis(d, y, [1800, 2200, 2600, 3000], 62, 420, "ZJ, 2024–2100, velmi vysoké emise")
    for t in range(0, 9, 2):
        text(d, x(t), 45, str(t), 12, MUTED, anchor="middle")
    text(d, 240, 27, "plocha ledu v lednu a únoru 1980–2020 (mil. km²)", 12, MUTED, anchor="middle")
    line(d, x(obs), 62, x(obs), y(3300), MEASURED, 2)
    text(d, x(obs) + 5, 70, "družicové měření", 12, MEASURED, True)
    path(d, [(x(v), y(fit["intercept"] + fit["slope"] * v)) for v in (0, 8.2)], COLOR["SSP5-8.5"], 1.6, [5, 3])
    for r in rows("modely.csv"):
        if r["scenar"] == "ssp585":
            dot(d, x(float(r["led_leden_unor_1980_2020_mil_km2"])), y(float(r["ohrev_2024_2100_ZJ"])), COLOR["SSP5-8.5"], 4, False)
    line(d, 62, y(fit["centre"]), x(obs), y(fit["centre"]), COLOR["SSP5-8.5"], 1.6)
    diamond(d, x(obs), y(fit["centre"]), COLOR["SSP5-8.5"], 7)
    text(d, 68, y(fit["centre"]) + 6, "zúžený odhad", 12, COLOR["SSP5-8.5"], True)
    save(d, "zuzeni.svg", "Vztah mezi plochou ledu u Antarktidy a budoucím ohřevem oceánu ve 28 modelech",
         f"Modely s větší letní plochou ledu u Antarktidy pohltí v letech 2024 až 2100 více tepla, korelace je {cz(fit['r'], 2)}. "
         f"Při naměřené ploše 4,41 milionu km² leží přímka na hodnotě {cz(fit['centre'])} ZJ, polovina modelů má ledu méně než 2,5 milionu km².")


def course():
    data = rows("prubeh.csv")
    d = canvas(372, "Změna obsahu tepla v oceánu od roku 2024 (ZJ)")
    x = lambda v: 60 + 2.36 * (v - 1960)
    y = lambda v: 88 + 0.073 * v
    yaxis(d, y, [0, 1000, 2000, 3000], 58, 392, "ZJ")
    for t in (1960, 1980, 2000, 2020, 2040, 2060, 2080, 2100):
        text(d, x(t), 34, str(t), 12, MUTED, anchor="middle")
    series = {k: [r for r in data if r["scenar"] == k] for k in KEY}
    past = [r for r in series["ssp585"] if int(r["rok"]) <= 2023]
    pt = lambda r, k: (x(int(r["rok"])), y(float(r[k])))
    band(d, [pt(r, "p17") for r in past], [pt(r, "p83") for r in past], GRID)
    path(d, [pt(r, "median_ZJ_od_konce_2023") for r in past], MUTED, 2.2, [5, 3])
    future = {k: [r for r in v if int(r["rok"]) >= 2023] for k, v in series.items()}
    for k in ("ssp585", "ssp126"):
        band(d, [pt(r, "p17") for r in future[k]], [pt(r, "p83") for r in future[k]], TINT[KEY[k]])
    for k, v in future.items():
        path(d, [pt(r, "median_ZJ_od_konce_2023") for r in v], COLOR[KEY[k]], 2.6, [5, 3])
    offs = {o["rok"]: float(o["mereni_ZJ"]) for o in rows("mereni.csv")}
    model2020 = next(float(r["median_ZJ_od_konce_2023"]) for r in past if r["rok"] == "2020")
    path(d, [(x(int(k)), y(v - offs["2020"] + model2020)) for k, v in offs.items()], MEASURED, 2.8)
    line(d, x(2024), 48, x(2024), y(3000), MUTED, 1, [2, 3])
    text(d, x(1961), y(0) + 12, "měření", 12, MEASURED, True)
    legend = [("ssp585", "velmi vysoké emise"), ("ssp370", "vysoké emise"), ("ssp245", "střední emise"), ("ssp126", "nízké emise")]
    for i, (k, name) in enumerate(legend):
        yy = y(2850) - i * 18
        line(d, 64, yy + 4, 84, yy + 4, COLOR[KEY[k]], 2.6, [5, 3])
        text(d, 89, yy, name, 12, COLOR[KEY[k]], True)
    text(d, 400, 12, "pásy: 17. až 83. percentil modelů", 11, MUTED, anchor="end")
    end = {k: float(v[-1]["median_ZJ_od_konce_2023"]) for k, v in future.items()}
    save(d, "prubeh.svg", "Průběh ohřevu oceánu v letech 1960 až 2100",
         "Do roku 2040 se scénáře téměř neliší. V roce 2100 je medián modelů " + ", ".join(f"{cz(end[k])} ZJ při scénáři {KEY[k]}" for k in KEY) + ".")


CLASSES = [(-9, "#9db8d3"), (0, "#fbeee0"), (0.5, "#f7d9b5"), (1, "#eeb585"), (1.5, "#df8a58"), (2, "#c45f36"), (3, "#96361d")]


def map_figure():
    data = rows("mapa.csv")
    d = canvas(506, "Kam se teplo uloží: horních 700 metrů")
    klass = lambda v: max(i for i, (low, _) in enumerate(CLASSES) if v >= low)
    s = 412 / 360
    for scenario, label, top in (("ssp126", "Nízké emise (SSP1-2.6)", 458), ("ssp585", "Velmi vysoké emise (SSP5-8.5)", 236)):
        text(d, 14, top, label, 13, COLOR[KEY[scenario]], True)
        base = top - 10
        d.add(Rect(14, base - 164 * s, 412, 164 * s, fillColor=HexColor("#c9d2cf"), strokeColor=None))
        lines = {}
        for r in data:
            if r["scenar"] == scenario and abs(float(r["sirka"])) < 82:
                lines.setdefault(float(r["sirka"]), {})[float(r["delka"])] = klass(float(r["W_na_m2"]))
        shapes = [Shape(fillColor=HexColor(c), strokeColor=None) for _, c in CLASSES]
        for lat, cells in lines.items():
            start = None
            for lon in [-179 + 2 * i for i in range(181)]:
                k = cells.get(lon)
                if start is not None and k != start[1]:
                    left, low = 14 + (start[0] + 179) * s, base - (83 - lat) * s
                    right, high = left + (lon - start[0]) * s, low + 2 * s + 0.5
                    p = shapes[start[1]]
                    p.moveTo(left, low), p.lineTo(right, low), p.lineTo(right, high), p.lineTo(left, high), p.closePath()
                    start = None
                if start is None and k is not None:
                    start = (lon, k)
        for p in shapes:
            if p.points:
                d.add(p)
    for i, (low, color) in enumerate(CLASSES):
        d.add(Rect(14 + i * 58, 24, 58, 10, fillColor=HexColor(color), strokeColor=None))
        if i:
            text(d, 14 + i * 58, 10, cz(low, 1 if low % 1 else 0), 11, MUTED, anchor="middle")
    text(d, 426, 10, "W/m²", 11, MUTED, anchor="end")
    save(d, "mapa.svg", "Mapa budoucího ohřevu horních 700 metrů oceánu",
         "Průměrná rychlost ohřevu mezi lety 2005–2014 a 2091–2100. Při velmi vysokých emisích se nejrychleji ohřívá severozápadní Atlantik a pás kolem 45 stupňů jižní šířky, při nízkých emisích je ohřev slabší a jižně od Islandu teplo z horní vrstvy mírně ubývá.")


def long_term():
    data = rows("prodlouzeni.csv")
    d = canvas(352, "Ohřev oceánu po roce 2100 (tisíce ZJ)")
    x = lambda v: 44 + 1.36 * (v - 2024)
    y = lambda v: 52 + 0.0152 * v
    yaxis(d, y, [0, 4000, 8000, 12000, 16000], 42, 424, "tisíce ZJ od roku 2024", lambda v: cz(v / 1000))
    for t in (2050, 2100, 2150, 2200, 2250, 2300):
        text(d, x(t), 34, str(t), 12, MUTED, anchor="middle")
    line(d, x(2100), 52, x(2100), y(16000), MUTED, 1, [2, 3])
    for s in ("ssp126", "ssp585"):
        for m in sorted({r["model"] for r in data if r["scenar"] == s}):
            path(d, [(x(2023), y(0))] + [(x(int(r["rok"])), y(float(r["ohrev_ZJ_od_konce_2023"]))) for r in data if r["scenar"] == s and r["model"] == m],
                 COLOR[KEY[s]], 2.2, [5, 3])
    text(d, x(2108), y(12300), "velmi vysoké emise", 12, COLOR["SSP5-8.5"], True)
    text(d, x(2108), y(11300), "4 modely", 12, MUTED)
    text(d, x(2215), y(4200), "nízké emise", 12, COLOR["SSP1-2.6"], True)
    text(d, x(2215), y(200), "3 modely", 12, MUTED)
    text(d, 14, 12, "Každá čára je jeden výpočet jednoho modelu.", 11, MUTED)
    e = OWN["extension"]
    low = [v["to2299"] for k, v in e.items() if k.startswith("ssp126")]
    high = [v["to2299"] for k, v in e.items() if k.startswith("ssp585")]
    save(d, "po-roce-2100.svg", "Ohřev oceánu do roku 2300 v prodloužených výpočtech",
         f"Do konce roku 2299 pohltí oceán při nízkých emisích {cz(min(low))} až {cz(max(low))} ZJ, při velmi vysokých {cz(min(high))} až {cz(max(high))} ZJ. Ohřev v žádném výpočtu neskončí.")


def mediterranean():
    d = canvas(312, "Oteplení Středozemního moře podle hloubky (°C)")
    x = lambda v: 128 + 86 * v
    xaxis(d, x, [0, 1, 2, 3], 66, 270, "změna teploty vody, 2075–2100 proti 1980–2005", lambda v: cz(v))
    yy = 246
    for r in DATA["mediterranean"]["rows"]:
        text(d, 14, yy - 8, r["layer"], 13, INK, True)
        for key, off in (("RCP4.5", 0), ("RCP8.5", -16)):
            v, e = r[key]
            bar(d, x, yy + off, v - e, v, v + e, COLOR[key], [5, 3])
            text(d, x(v + e) + 8, yy + off - 4, cz(v, 1), 12, COLOR[key], True)
        yy -= 48
    text(d, 14, 12, "střední emise (RCP4.5)", 12, COLOR["RCP4.5"], True)
    text(d, 200, 12, "velmi vysoké emise (RCP8.5)", 12, COLOR["RCP8.5"], True)
    save(d, "stredozemni-more.svg", "Oteplení Středozemního moře podle hloubky do konce století",
         "U hladiny 1,2 ± 0,3 °C při středních a 2,7 ± 0,5 °C při velmi vysokých emisích, v hloubce 150 až 600 m 1,4 ± 0,3 a 2,2 ± 0,4 °C, pod 600 m asi 0,1 °C při obou scénářích.")


def comparison():
    data = rows("mereni.csv")
    d = canvas(356, "Obsah tepla v oceánu: měření a modely (ZJ)")
    x = lambda v: 60 + 6.05 * (v - 1960)
    y = lambda v: 246 + 0.45 * v
    yaxis(d, y, [-400, -300, -200, -100, 0, 100], 58, 424, "ZJ proti průměru let 2006–2020")
    for t in range(1960, 2021, 10):
        text(d, x(t), 40, str(t), 12, MUTED, anchor="middle")
    pt = lambda r, v: (x(int(r["rok"])), y(v))
    band(d, [pt(r, float(r["modely_p17"])) for r in data], [pt(r, float(r["modely_p83"])) for r in data], TINT["SSP5-8.5"])
    path(d, [pt(r, float(r["modely_median"])) for r in data], COLOR["SSP5-8.5"], 2.4, [5, 3])
    path(d, [pt(r, float(r["mereni_ZJ"])) for r in data], MEASURED, 2.8)
    for sign in (-1, 1):
        path(d, [pt(r, float(r["mereni_ZJ"]) + sign * float(r["nejistota_mereni_ZJ"])) for r in data], MEASURED, 1)
    line(d, 226, 106, 252, 106, MEASURED, 2.8)
    text(d, 258, 102, "měření a jeho nejistota", 12, MEASURED, True)
    line(d, 226, 86, 252, 86, COLOR["SSP5-8.5"], 2.4, [5, 3])
    text(d, 258, 82, "medián 28 modelů", 12, COLOR["SSP5-8.5"], True)
    text(d, 14, 14, "Pás ukazuje 17. až 83. percentil modelů.", 11, MUTED)
    save(d, "srovnani-s-merenim.svg", "Naměřený a vypočtený obsah tepla v oceánu v letech 1960 až 2020",
         "Měření i medián 28 modelů ukazují mezi lety 1971 a 2020 přírůstek asi 350 ZJ. Prostřední dvě třetiny modelů dávají 300 až 444 ZJ.")


def studies():
    d = canvas(396, "Stejná veličina čtyřmi postupy (ZJ)")
    x = lambda v: 170 + 0.082 * v
    xaxis(d, x, [0, 1000, 2000, 3000], 64, 352, "růst obsahu tepla, 2081–2100 proti 1995–2014")
    ipcc = {r["scenario"]: r for r in DATA["ipcc"]["rows"]}
    def ipcc_row(k, field):
        v = ipcc[KEY[k]][field]
        return v["low"], v["median"], v["high"]
    def own(k):
        v = OWN["scenarios"][k]["change1995_2014_to_2081_2100"]
        return v["p17"], v["median"], v["p83"]
    def tight(k):
        v = OWN["scenarios"][k]["constrainedChange"]
        return v["centre"] - v["sd"], v["centre"], v["centre"] + v["sd"]
    items = [("Dvouvrstvý model", "IPCC, celý oceán", lambda k: ipcc_row(k, "twoLayerModel")),
             ("Modely CMIP6", "celý oceán, náš přepočet", own),
             ("CMIP6 zúžené ledem", "celý oceán, náš přepočet", tight),
             ("Modely CMIP6", "IPCC, jen do 2 000 m", lambda k: ipcc_row(k, "cmip6Upper2000m"))]
    yy = 328
    for i, (name, note, values) in enumerate(items):
        if i == 3:
            line(d, 14, yy + 25, 426, yy + 25, MUTED, 1, [2, 3])
        text(d, 14, yy - 4, name, 12, INK, True)
        text(d, 14, yy - 19, note, 11, MUTED)
        for k, off in (("ssp126", 2), ("ssp585", -16)):
            lo, mid, hi = values(k)
            bar(d, x, yy + off, lo, mid, hi, COLOR[KEY[k]], [5, 3])
            text(d, x(hi) + 7, yy + off - 4, cz(mid), 12, COLOR[KEY[k]], True)
        yy -= 66
    text(d, 14, 12, "nízké emise", 12, COLOR["SSP1-2.6"], True)
    text(d, 110, 12, "velmi vysoké emise", 12, COLOR["SSP5-8.5"], True)
    a, b = OWN["scenarios"]["ssp126"], OWN["scenarios"]["ssp585"]
    save(d, "srovnani-studii.svg", "Růst obsahu tepla v oceánu podle čtyř postupů",
         "Dvouvrstvý model 1 180 ZJ při nízkých a 2 230 ZJ při velmi vysokých emisích, modely CMIP6 pro celý oceán "
         f"{cz(a['change1995_2014_to_2081_2100']['median'])} a {cz(b['change1995_2014_to_2081_2100']['median'])} ZJ, po zúžení {cz(a['constrainedChange']['centre'])} a {cz(b['constrainedChange']['centre'])} ZJ. "
         "Modely CMIP6 jen do hloubky 2 000 m 1 060 a 1 890 ZJ.")


if __name__ == "__main__":
    for draw in (calculation, main_result, constraint, course, map_figure, long_term, mediterranean, comparison, studies):
        draw()
