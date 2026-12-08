"""Vykreslí grafy článku Kolik může ve střední Evropě napršet za nejdeštivější den roku?

Modelové hodnoty čte ze souborů rx1day-modely.csv (Hauser, cmip_indices_regional, CC BY-SA 4.0)
a srazky-prumer.csv (vlastní výpočet skriptem atlas_srazky.py z Atlasu IPCC, CC BY 4.0).
Čísla převzatá ze studií čte ze souboru data.json, kde je u každé hodnoty místo v původní práci.
Vyžaduje ReportLab. Spuštění: python3 graf.py
"""

import csv
import json
from collections import defaultdict
from pathlib import Path
from statistics import median

from reportlab.graphics import renderSVG
from reportlab.graphics.shapes import Circle, Drawing, Line, Polygon, Rect, String
from reportlab.lib.colors import HexColor

ROOT = Path(__file__).resolve().parent
DATA = json.loads((ROOT / "data.json").read_text(encoding="utf-8"))
WHITE = HexColor("#ffffff")
INK, MUTED, GRID, PALE = [HexColor(v) for v in ("#16383b", "#455c62", "#dce5e2", "#b9cfd0")]
MODEL, OBS, MEAN = [HexColor(v) for v in ("#2f6f9f", "#8a5a2b", "#7d8c90")]
# Úrovně oteplení mají ve všech grafech stejnou barvu.
LEVEL = {"1.5": HexColor("#5b8fb9"), "2.0": HexColor("#2f6f9f"), "3.0": HexColor("#1f4f7a"), "4.0": HexColor("#10304f")}
# Stejný scénář má ve všech grafech stejnou barvu a stejný název jako v textu.
SCENARIO = {"ssp119": HexColor("#2f6fa8"), "ssp126": HexColor("#096e73"), "ssp245": HexColor("#a56a12"),
            "ssp370": HexColor("#c2571a"), "ssp585": HexColor("#8f2d1a")}
LABEL = {"ssp119": "SSP1-1.9", "ssp126": "SSP1-2.6", "ssp245": "SSP2-4.5", "ssp370": "SSP3-7.0", "ssp585": "SSP5-8.5"}
LEVELS = ("1.5", "2.0", "3.0", "4.0")
WIDTH = 440


def read(name):
    with (ROOT / name).open(encoding="utf-8") as file:
        return list(csv.DictReader(line for line in file if not line.startswith("#")))


RX = read("rx1day-modely.csv")
PR = read("srazky-prumer.csv")


def percentile(values, q):
    """Percentil s lineární interpolací, stejně jako numpy.percentile."""
    v = sorted(values)
    pos = (len(v) - 1) * q / 100
    lo = int(pos)
    hi = min(lo + 1, len(v) - 1)
    return v[lo] + (v[hi] - v[lo]) * (pos - lo)


def stats(values):
    return {"n": len(values), "median": median(values), "p5": percentile(values, 5), "p17": percentile(values, 17),
            "p83": percentile(values, 83), "p95": percentile(values, 95), "min": min(values), "max": max(values)}


def rx(region, level, exp=None):
    return [float(r[level]) for r in RX if r["abbrevs"] == region and r[level] and (exp is None or r["exp"] == exp)]


def rx_models(region, level):
    return len({r["model"] for r in RX if r["abbrevs"] == region and r[level]})


def cz(value, digits=0, sign=False):
    out = f"{value:+.{digits}f}" if sign else f"{value:.{digits}f}"
    return out.replace(".", ",").replace("-", "−")


def level_name(level):
    return f"{cz(float(level), 1 if level == '1.5' else 0)} °C"


def text(d, x, y, value, size=13, color=INK, bold=False, anchor="start"):
    d.add(String(x, y, value, fontName="Helvetica-Bold" if bold else "Helvetica",
                 fontSize=size, fillColor=color, textAnchor=anchor))


def line(d, x1, y1, x2, y2, color=GRID, width=1, dash=None):
    d.add(Line(x1, y1, x2, y2, strokeColor=color, strokeWidth=width, strokeDashArray=dash))


def dot(d, x, y, color, r=5):
    d.add(Circle(x, y, r, fillColor=color, strokeColor=None))


def ring(d, x, y, color, r=5.5):
    d.add(Circle(x, y, r, fillColor=WHITE, strokeColor=color, strokeWidth=2))


def canvas(height, title):
    d = Drawing(WIDTH, height)
    d.add(Rect(0, 0, WIDTH, height, fillColor=WHITE, strokeColor=None))
    text(d, 14, height - 24, title, 16, bold=True)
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


def axis(d, x, ticks, bottom, top, label_y, unit=" %"):
    for tick in ticks:
        line(d, x(tick), bottom, x(tick), top, MUTED if tick == 0 else GRID, 1.4 if tick == 0 else 1)
        text(d, x(tick), label_y, f"{cz(tick, sign=tick != 0)}{unit}", 11, MUTED, anchor="middle")


def spread(d, x, y, s, color, height=12, jitter=None):
    """Tenká čára 5.–95. percentil, sloupec 17.–83. percentil, bílá čárka medián."""
    line(d, x(s["p5"]), y, x(s["p95"]), y, color, 2)
    for end in ("p5", "p95"):
        line(d, x(s[end]), y - 5, x(s[end]), y + 5, color, 2)
    d.add(Rect(x(s["p17"]), y - height / 2, x(s["p83"]) - x(s["p17"]), height, fillColor=color, strokeColor=None))
    line(d, x(s["median"]), y - height / 2 - 2, x(s["median"]), y + height / 2 + 2, WHITE, 3)


def legend_spread(d, y, color=MODEL):
    x0 = 14
    line(d, x0, y, x0 + 60, y, color, 2)
    d.add(Rect(x0 + 15, y - 5, 30, 10, fillColor=color, strokeColor=None))
    line(d, x0 + 30, y - 7, x0 + 30, y + 7, WHITE, 3)
    text(d, x0 + 70, y - 4, "medián, 17.–83. percentil (sloupec), 5.–95. percentil (čára)", 10, MUTED)


def main_result():
    d = canvas(440, "Nejdeštivější den roku vydatnější o 7 až 18 %")
    text(d, 14, 396, "Západní a střední Evropa, změna oproti 1850–1900, modely CMIP6", 12, MUTED)
    x = scale(-5, 35)
    axis(d, x, range(0, 31, 10), 92, 372, 76)
    text(d, x(15), 58, "změna nejvyššího denního úhrnu roku", 11, MUTED, anchor="middle")
    for i, level in enumerate(LEVELS):
        y = 336 - 72 * i
        values = rx("WCE", level)
        s = stats(values)
        text(d, 14, y + 6, f"Oteplení o {level_name(level)}", 13, INK, True)
        text(d, 14, y - 10, f"{rx_models('WCE', level)} modelů, {len(values)} výpočtů", 11, MUTED)
        for k, v in enumerate(sorted(values)):
            dot(d, x(v), y + 18 + (k % 4) * 4, PALE, 2)
        spread(d, x, y, s, LEVEL[level])
        text(d, x(s["p95"]) + 8, y - 4, f"{cz(s['median'], 1, sign=True)} %", 12, INK, True)
    legend_spread(d, 40)
    text(d, 14, 22, "Tečky: jednotlivé dvojice model a scénář.", 10, MUTED)
    text(d, 14, 8, "Data: Hauser, cmip_indices_regional (CC BY-SA 4.0). Graf: Klimatologie.eu.", 10, MUTED)
    s = {level: stats(rx("WCE", level)) for level in LEVELS}
    save(d, "hlavni-vysledek.svg", "Změna nejvyššího denního úhrnu srážek v roce v západní a střední Evropě",
         "Při globálním oteplení o 1,5, 2, 3 a 4 °C oproti letům 1850–1900 vychází v modelech CMIP6 medián změny "
         f"{cz(s['1.5']['median'], 1, True)}, {cz(s['2.0']['median'], 1, True)}, {cz(s['3.0']['median'], 1, True)} "
         f"a {cz(s['4.0']['median'], 1, True)} %. Prostředních 90 % výpočtů leží při 2 °C mezi "
         f"{cz(s['2.0']['p5'], 1, True)} a {cz(s['2.0']['p95'], 1, True)} %, při 4 °C mezi "
         f"{cz(s['4.0']['p5'], 1, True)} a {cz(s['4.0']['p95'], 1, True)} %.")


def box(d, x, y, w, h, title, lines, color):
    d.add(Rect(x, y, w, h, fillColor=WHITE, strokeColor=color, strokeWidth=1.6, rx=6, ry=6))
    text(d, x + 10, y + h - 18, title, 13, color, True)
    for i, value in enumerate(lines):
        text(d, x + 10, y + h - 35 - 15 * i, value, 12, INK)


def arrow(d, x, top, bottom):
    line(d, x, top, x, bottom + 6, MUTED, 1.6)
    d.add(Polygon([x, bottom, x - 5, bottom + 8, x + 5, bottom + 8], fillColor=MUTED, strokeColor=None))


def calculation():
    example = next(r for r in RX if r["abbrevs"] == "WCE" and r["model"] == "MPI-ESM1-2-LR" and r["exp"] == "ssp245")
    window = next(r for r in PR if r["model"] == "MPI-ESM1-2-LR" and r["exp"] == "ssp245" and r["warming_level"] == "2.0")
    blue = MODEL
    d = canvas(700, "Jak vznikne jedno číslo projekce")
    box(d, 14, 598, 412, 64, "1. Zadání: emisní scénář",
        ["Například střední emise (SSP2-4.5).", "Scénář předepíše vývoj plynů a aerosolů do 2100."], blue)
    arrow(d, 220, 598, 578)
    box(d, 14, 498, 412, 80, "2. Globální klimatický model",
        ["Počítá počasí den po dni v síti buněk", "pokrývající celou Zemi.",
         "Příklad: model MPI-ESM1-2-LR."], blue)
    arrow(d, 220, 498, 478)
    box(d, 14, 398, 412, 80, "3. Nejdeštivější den každého roku",
        ["V každé buňce se z 365 denních úhrnů vybere", "nejvyšší. Hodnoty buněk se zprůměrují",
         "přes západní a střední Evropu."], blue)
    arrow(d, 220, 398, 378)
    box(d, 14, 284, 412, 94, "4. Kdy model dosáhne úrovně oteplení",
        ["Prvních 20 let, jejichž průměrná teplota Země", "přesáhne 1850–1900 o 2 °C.",
         f"V příkladu zhruba roky {window['start_year']}–{window['end_year']}",
         "(náš přepočet z teploty v Atlasu IPCC)."], blue)
    arrow(d, 220, 284, 264)
    box(d, 14, 170, 412, 94, "5. Změna v procentech",
        ["Průměr 20 let se porovná s průměrem 1850–1900.",
         f"V příkladu: {cz(float(example['2.0']), 2, True)} % u nejdeštivějšího dne,",
         f"{cz(float(window['pr_change_pct']), 2, True)} % u průměrných ročních srážek.",
         "Totéž se spočítá pro každý model a scénář."], blue)
    arrow(d, 220, 170, 150)
    box(d, 14, 52, 412, 98, "6. Souhrn přes modely",
        [f"Při 2 °C vznikne {len(rx('WCE', '2.0'))} čísel z {rx_models('WCE', '2.0')} modelů.",
         "Medián je prostřední hodnota, percentily",
         "ukazují rozptyl mezi modely.",
         "Nejde o pravděpodobnost budoucího vývoje."], blue)
    text(d, 14, 14, "Postup podle IPCC-WG1/Chapter-11 a cmip_warming_levels (Hauser a kol.).", 11, MUTED)
    save(d, "vypocet.svg", "Schéma výpočtu změny nejdeštivějšího dne roku",
         "Emisní scénář řídí globální klimatický model. Z jeho denních srážek se v každém roce vybere nejvyšší denní "
         "úhrn, zprůměruje se přes západní a střední Evropu a porovná se dvacetiletý průměr kolem dosažení úrovně "
         f"oteplení s průměrem let 1850–1900. U modelu MPI-ESM1-2-LR při středních emisích vychází při 2 °C "
         f"{cz(float(example['2.0']), 2, True)} %. Nakonec se spočítá medián a percentily přes všechny modely.")


def mean_vs_extreme():
    d = canvas(460, "Průměr roste málo, nejdeštivější den víc")
    text(d, 14, 416, "Západní a střední Evropa, změna oproti 1850–1900, stejné běhy modelů", 12, MUTED)
    x = scale(-10, 30)
    axis(d, x, range(-10, 31, 10), 92, 392, 76)
    for i, level in enumerate(LEVELS):
        y = 356 - 74 * i
        runs = [r for r in PR if r["warming_level"] == level]
        keys = {(r["model"], r["exp"]) for r in runs}
        extreme = [float(r[level]) for r in RX if r["abbrevs"] == "WCE" and r[level] and (r["model"], r["exp"]) in keys]
        mean = [float(r["pr_change_pct"]) for r in runs]
        text(d, 14, y + 2, f"Oteplení o {level_name(level)}", 13, INK, True)
        text(d, 14, y - 14, f"{len(mean)} výpočtů", 11, MUTED)
        spread(d, x, y + 12, stats(mean), MEAN, 10)
        spread(d, x, y - 12, stats(extreme), LEVEL[level], 10)
        text(d, x(stats(mean)["p95"]) + 6, y + 8, f"{cz(stats(mean)['median'], 1, True)} %", 11, MUTED, True)
        text(d, x(stats(extreme)["p95"]) + 6, y - 16, f"{cz(stats(extreme)['median'], 1, True)} %", 11, INK, True)
    d.add(Rect(14, 38, 14, 9, fillColor=MEAN, strokeColor=None))
    text(d, 34, 38, "průměrné roční srážky (výpočet Klimatologie.eu z Atlasu IPCC)", 10, MUTED)
    d.add(Rect(14, 24, 14, 9, fillColor=MODEL, strokeColor=None))
    text(d, 34, 24, "nejvyšší denní úhrn roku (Hauser, cmip_indices_regional)", 10, MUTED)
    text(d, 14, 8, "Sloupec 17.–83. percentil, čára 5.–95. percentil, bílá čárka medián.", 10, MUTED)
    level = "2.0"
    keys = {(r["model"], r["exp"]) for r in PR if r["warming_level"] == level}
    mean2 = stats([float(r["pr_change_pct"]) for r in PR if r["warming_level"] == level])
    ext2 = stats([float(r[level]) for r in RX if r["abbrevs"] == "WCE" and r[level] and (r["model"], r["exp"]) in keys])
    save(d, "prumer-a-extrem.svg", "Změna průměrných ročních srážek a nejdeštivějšího dne v západní a střední Evropě",
         f"Při oteplení o 2 °C vzrostou v týchž výpočtech průměrné roční srážky v mediánu o {cz(mean2['median'], 1)} %, "
         f"nejvyšší denní úhrn roku o {cz(ext2['median'], 1)} %. Průměrný úhrn v části modelů klesá, "
         "nejdeštivější den roste ve všech modelech.")


def scenarios():
    d = canvas(380, "Při stejném oteplení na scénáři skoro nezáleží")
    text(d, 14, 336, "Oteplení o 2 °C, západní a střední Evropa, změna oproti 1850–1900", 12, MUTED)
    x = scale(0, 20)
    axis(d, x, range(0, 21, 5), 66, 314, 50)
    for i, exp in enumerate(("ssp119", "ssp126", "ssp245", "ssp370", "ssp585")):
        y = 290 - 54 * i
        values = rx("WCE", "2.0", exp)
        s = stats(values)
        name = DATA["scenarios"][exp]
        text(d, 14, y + 4, name[0].upper() + name[1:], 12, INK, True)
        text(d, 14, y - 11, f"{LABEL[exp]}, {len(values)} modelů", 11, MUTED)
        if len(values) >= 5:
            spread(d, x, y, s, SCENARIO[exp])
        for v in values:
            dot(d, x(v), y + 14, SCENARIO[exp], 2.4)
        text(d, x(s["max"]) + 8, y - 4, f"{cz(s['median'], 1, True)} %", 12, INK, True)
    text(d, 14, 26, "Tečky: jednotlivé modely. U velmi nízkých emisí jen tečky (4 modely).", 10, MUTED)
    text(d, 14, 10, "Data: Hauser, cmip_indices_regional (CC BY-SA 4.0). Graf: Klimatologie.eu.", 10, MUTED)
    med = {exp: median(rx("WCE", "2.0", exp)) for exp in SCENARIO}
    save(d, "scenare.svg", "Změna nejdeštivějšího dne při oteplení o 2 °C podle emisního scénáře",
         "Medián změny vychází při velmi nízkých, nízkých, středních, vysokých a velmi vysokých emisích "
         + ", ".join(f"{cz(med[e], 1, True)} %" for e in SCENARIO) + ". Rozdíly mezi scénáři jsou menší než "
         "rozdíly mezi modely.")


def regions():
    rows = (("NEU", "Severní Evropa"), ("WCE", "Západní a střední Evropa"), ("EEU", "Východní Evropa"),
            ("MED", "Středomoří"), ("land", "Pevnina celého světa"))
    d = canvas(470, "Na sever víc, ke Středomoří méně")
    text(d, 14, 426, "Změna nejdeštivějšího dne roku oproti 1850–1900, modely CMIP6", 12, MUTED)
    x = scale(-10, 40, 190, 420)
    axis(d, x, range(-10, 41, 10), 82, 404, 66)
    for i, (code, label) in enumerate(rows):
        y = 380 - 62 * i
        text(d, 14, y - 6, label, 12, INK, code == "WCE")
        for k, level in enumerate(("2.0", "4.0")):
            s = stats(rx(code, level))
            spread(d, x, y - 14 * k, s, LEVEL[level], 9)
            text(d, x(s["p95"]) + 5, y - 14 * k - 4, f"{cz(s['median'], 1, True)} %", 10, INK, True)
    d.add(Rect(14, 40, 14, 9, fillColor=LEVEL["2.0"], strokeColor=None))
    text(d, 34, 40, "oteplení o 2 °C", 10, MUTED)
    d.add(Rect(134, 40, 14, 9, fillColor=LEVEL["4.0"], strokeColor=None))
    text(d, 154, 40, "oteplení o 4 °C", 10, MUTED)
    text(d, 14, 24, "Sloupec 17.–83. percentil, čára 5.–95. percentil, bílá čárka medián.", 10, MUTED)
    text(d, 14, 8, "Data: Hauser, cmip_indices_regional (CC BY-SA 4.0). Graf: Klimatologie.eu.", 10, MUTED)
    save(d, "oblasti.svg", "Změna nejdeštivějšího dne roku v evropských oblastech",
         "Při oteplení o 2 °C vychází medián změny v severní Evropě "
         f"{cz(median(rx('NEU', '2.0')), 1, True)} %, v západní a střední Evropě {cz(median(rx('WCE', '2.0')), 1, True)} %, "
         f"ve východní Evropě {cz(median(rx('EEU', '2.0')), 1, True)} % a ve Středomoří {cz(median(rx('MED', '2.0')), 1, True)} %. "
         f"Při 4 °C {cz(median(rx('NEU', '4.0')), 1, True)}, {cz(median(rx('WCE', '4.0')), 1, True)}, "
         f"{cz(median(rx('EEU', '4.0')), 1, True)} a {cz(median(rx('MED', '4.0')), 1, True)} %.")


def frequency():
    k = DATA["kharin2018"]["rows"]
    li = DATA["li2021"]
    d = canvas(520, "Vzácný liják přichází častěji")
    text(d, 14, 476, "Kolikrát častěji než ve světě teplejším o 1 °C", 12, MUTED)
    text(d, 14, 448, "A. Den, který přicházel jednou za 20 let, CMIP5", 13, INK, True)
    x = scale(1, 2, 220, 420)
    for tick in (1, 1.25, 1.5, 1.75, 2):
        line(d, x(tick), 270, x(tick), 432, MUTED if tick == 1 else GRID, 1.4 if tick == 1 else 1)
        text(d, x(tick), 256, f"{cz(tick, 2)}×", 11, MUTED, anchor="middle")
    for i, row in enumerate(k):
        y = 414 - 40 * i
        text(d, 14, y - 6, row["region"].split(" (")[0], 12, INK, i == 0)
        for j, (key, level) in enumerate((("r20_15", "1.5"), ("r20_20", "2.0"))):
            yy = y - 12 * j
            line(d, x(1), yy, x(row[key]), yy, LEVEL[level], 8)
            text(d, x(row[key]) + 5, yy - 4, f"{cz(row[key], 2)}×", 10, INK, True)
    text(d, 14, 234, "B. Den, který přicházel jednou za 50 let, CMIP6", 13, INK, True)
    text(d, 14, 218, "Pevnina celého světa, medián a prostředních 90 % modelů", 11, MUTED)
    x2 = scale(1, 5, 150, 420)
    for tick in range(1, 6):
        line(d, x2(tick), 80, x2(tick), 204, MUTED if tick == 1 else GRID, 1.4 if tick == 1 else 1)
        text(d, x2(tick), 66, f"{tick}×", 11, MUTED, anchor="middle")
    for i, level in enumerate(("1.5", "2.0", "4.0")):
        y = 186 - 46 * i
        f = li["frequency50_ratio"][level]
        inten = li["intensity50_percent"][level]
        text(d, 14, y - 2, f"Oteplení o {level_name(level)}", 12, INK, True)
        text(d, 14, y - 16, f"intenzita {cz(inten['median'], 1, True)} %", 11, MUTED)
        line(d, x2(f["low"]), y, x2(f["high"]), y, LEVEL[level], 2)
        dot(d, x2(f["median"]), y, LEVEL[level], 5)
        text(d, x2(f["high"]) + 8, y - 4, f"{cz(f['median'], 1)}×", 11, INK, True)
    text(d, 14, 40, "Tmavší pruh a bod: oteplení o 2 °C, světlejší: o 1,5 °C, nejtmavší: o 4 °C.", 10, MUTED)
    text(d, 14, 24, "A: Kharin a kol. (2018), tab. 1c, 26 modelů, jen mediány.", 10, MUTED)
    text(d, 14, 8, "B: Li a kol. (2021), oddíly 3b a 3d, 20 modelů. Graf: Klimatologie.eu.", 10, MUTED)
    save(d, "cetnost.svg", "Jak často přijde vzácně vydatný den při dalším oteplení",
         "Ve střední Evropě by se den, který ve světě teplejším o 1 °C přichází jednou za 20 let, vracel podle 26 "
         f"modelů CMIP5 {cz(k[0]['r20_15'], 2)}krát častěji při oteplení o 1,5 °C a {cz(k[0]['r20_20'], 2)}krát "
         "častěji při 2 °C. Na pevnině celého světa by den, který přicházel jednou za 50 let, byl podle 20 modelů "
         f"CMIP6 {cz(li['frequency50_ratio']['2.0']['median'], 1)}krát častější při 2 °C a "
         f"{cz(li['frequency50_ratio']['4.0']['median'], 1)}krát častější při 4 °C, přičemž by byl vydatnější o "
         f"{cz(li['intensity50_percent']['2.0']['median'], 1)} a {cz(li['intensity50_percent']['4.0']['median'], 1)} %.")


def observations():
    obs = DATA["observedScaling"]["rows"]
    sens = [float(r["2.0"]) / 2 for r in RX if r["abbrevs"] == "WCE" and r["2.0"]]
    s = stats(sens)
    d = canvas(440, "Stanice ukazují rychlejší růst než modely")
    text(d, 14, 396, "Změna nejdeštivějšího dne na 1 °C oteplení, v procentech", 12, MUTED)
    x = scale(0, 10, 190, 420)
    for tick in range(0, 11, 2):
        line(d, x(tick), 92, x(tick), 380, GRID)
        text(d, x(tick), 76, f"{tick} %", 11, MUTED, anchor="middle")
    cc = DATA["observedScaling"]["clausiusClapeyron"]
    line(d, x(cc), 92, x(cc), 380, MUTED, 1.4, [4, 3])
    text(d, x(cc), 58, "růst nasycené páry", 10, MUTED, anchor="middle")
    y = 352
    text(d, 14, y - 2, "Modely CMIP6, západní", 12, INK, True)
    text(d, 14, y - 16, "a střední Evropa, při 2 °C", 11, MUTED)
    spread(d, x, y - 6, s, MODEL)
    text(d, x(s["median"]), y + 6, f"{cz(s['median'], 1)} %", 11, MODEL, True, "middle")
    labels = [("Stanice střední Evropy", "1901–2013, Zeder a Fischer"),
              ("Stanice Evropy", "1950–2018, Sun a kol., přibližně"),
              ("Stanice celého světa", "1950–2018, Sun a kol."),
              ("Stanice celého světa", "1900–2009, Westra a kol.")]
    for i, (row, (title, sub)) in enumerate(zip(obs, labels)):
        yy = 292 - 52 * i
        text(d, 14, yy - 2, title, 12, INK, True)
        text(d, 14, yy - 16, sub, 11, MUTED)
        if row["low"] is not None:
            line(d, x(row["low"]), yy - 6, x(row["high"]), yy - 6, OBS, 2, [5, 3] if row["value"] is None else None)
            for end in ("low", "high"):
                line(d, x(row[end]), yy - 11, x(row[end]), yy - 1, OBS, 2)
        if row["value"] is not None:
            ring(d, x(row["value"]), yy - 6, OBS)
            text(d, x(row["value"]) - 10, yy + 6, f"{cz(row['value'], 1)} %", 11, OBS, True, "end")
        else:
            text(d, x(row["low"]) - 8, yy - 10, f"{cz(row['low'], 1)}–{cz(row['high'], 1)} %", 11, OBS, True, "end")
    text(d, 14, 38, "Modře výpočet: medián, 17.–83. a 5.–95. percentil ze 112 výpočtů.", 10, MUTED)
    text(d, 14, 24, "Hnědě měření: kroužek odhad, čára interval nebo rozdíl variant (čárkovaně).", 10, MUTED)
    text(d, 14, 8, "Měření vůči teplotě Země nebo severní polokoule, modely vůči teplotě Země.", 10, MUTED)
    save(d, "srovnani-s-merenim.svg", "Citlivost nejdeštivějšího dne na oteplení v modelech a v měření",
         f"V modelech CMIP6 roste nejdeštivější den v západní a střední Evropě v mediánu o {cz(s['median'], 1)} % "
         f"na 1 °C globálního oteplení, prostředních 90 % výpočtů od {cz(s['p5'], 1)} do {cz(s['p95'], 1)} %. "
         "Stanice střední Evropy ukazují za léta 1901–2013 6,2 % na 1 °C, evropské stanice za léta 1950–2018 "
         "přibližně 7 % a stanice celého světa 6,6 % s intervalem 5,1 až 8,2 %.")


def report():
    """Vypíše čísla, která článek uvádí v textu, aby šla porovnat s grafy."""
    for region in ("WCE", "NEU", "EEU", "MED", "land"):
        for level in LEVELS:
            s = stats(rx(region, level))
            print(region, level, {k: round(v, 2) for k, v in s.items()}, rx_models(region, level))
    for level in LEVELS:
        keys = {(r["model"], r["exp"]) for r in PR if r["warming_level"] == level}
        mean = [float(r["pr_change_pct"]) for r in PR if r["warming_level"] == level]
        ext = {(r["model"], r["exp"]): float(r[level]) for r in RX if r["abbrevs"] == "WCE" and r[level]}
        pairs = [(float(r["pr_change_pct"]), ext[(r["model"], r["exp"])]) for r in PR if r["warming_level"] == level]
        print("prumer", level, {k: round(v, 2) for k, v in stats(mean).items()},
              "modelu", len({r["model"] for r in PR if r["warming_level"] == level}),
              "extrem>prumer", sum(e > m for m, e in pairs), "prumer<0", sum(m < 0 for m, _ in pairs),
              "extrem stejne behy", round(median([e for _, e in pairs]), 2), len(keys))
    for exp in SCENARIO:
        v = rx("WCE", "2.0", exp)
        print("scenar 2.0", exp, len(v), round(median(v), 2) if v else None)
    sens = [float(r["2.0"]) / 2 for r in RX if r["abbrevs"] == "WCE" and r["2.0"]]
    print("citlivost", {k: round(v, 2) for k, v in stats(sens).items()})
    years = defaultdict(list)
    for r in PR:
        years[(r["warming_level"], r["exp"])].append(int(r["start_year"]) + 10)
    for key in sorted(years):
        print("rok", key, len(years[key]), median(years[key]))


if __name__ == "__main__":
    main_result()
    calculation()
    mean_vs_extreme()
    scenarios()
    regions()
    frequency()
    observations()
    report()
