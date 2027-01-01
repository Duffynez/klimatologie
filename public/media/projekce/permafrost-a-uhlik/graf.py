"""Vykreslí grafy článku o uhlíku z rozmrzajícího permafrostu.

Všechna čísla čte ze souboru data.json, kde má každá hodnota uvedený původ.
Vyžaduje ReportLab. Spuštění: python3 graf.py
"""

import json
from pathlib import Path

from reportlab.graphics import renderSVG
from reportlab.graphics.shapes import Circle, Drawing, Line, Polygon, PolyLine, Rect, String
from reportlab.lib.colors import HexColor

ROOT = Path(__file__).resolve().parent
DATA = json.loads((ROOT / "data.json").read_text(encoding="utf-8"))
WHITE = HexColor("#ffffff")
INK, MUTED, GRID = [HexColor(v) for v in ("#16383b", "#455c62", "#dce5e2")]
TEAL, RUST, SLATE, OCHRE, ORANGE, SAND = [HexColor(v) for v in ("#096e73", "#8f2d1a", "#3e5b7a", "#a56a12", "#c2571a", "#f2efe6")]
# Stejný scénář má ve všech grafech stejnou barvu.
SCENARIO = {"RCP2.6": TEAL, "SSP1-2.6": TEAL, "RCP4.5": OCHRE, "SSP2-4.5": OCHRE,
            "SSP3-7.0": ORANGE, "RCP8.5": RUST, "SSP5-8.5": RUST}
WIDTH = 440


def cz(value, digits=0):
    return f"{value:.{digits}f}".replace(".", ",").replace("-", "−")


def text(d, x, y, value, size=13, color=INK, bold=False, anchor="start"):
    d.add(String(x, y, value, fontName="Helvetica-Bold" if bold else "Helvetica",
                 fontSize=size, fillColor=color, textAnchor=anchor))


def line(d, x1, y1, x2, y2, color=GRID, width=1, dash=None):
    d.add(Line(x1, y1, x2, y2, strokeColor=color, strokeWidth=width, strokeDashArray=dash))


def diamond(d, x, y, color, r=5):
    d.add(Polygon([x, y + r, x + r, y, x, y - r, x - r, y], fillColor=color, strokeColor=WHITE, strokeWidth=1))


def dot(d, x, y, color, r=4.5, filled=True):
    d.add(Circle(x, y, r, fillColor=color if filled else WHITE, strokeColor=color, strokeWidth=1.8))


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
    for node in svg.doc.getElementsByTagName("path"):
        path = node.getAttribute("d")
        if path.count("L") == 1 and path.endswith(" Z"):
            node.setAttribute("d", path[:-2])  # úsečka bez zpětného tahu, aby byla čárkovaná čára vidět
    svg.save(str(ROOT / name))


def xaxis(d, scale, ticks, bottom, top, label, fmt=lambda v: cz(v)):
    for tick in ticks:
        line(d, scale(tick), bottom, scale(tick), top, GRID)
        text(d, scale(tick), bottom - 15, fmt(tick), 12, MUTED, anchor="middle")
    text(d, (scale(ticks[0]) + scale(ticks[-1])) / 2, bottom - 31, label, 12, MUTED, anchor="middle")


def yaxis(d, scale, ticks, left, right, label, fmt=lambda v: cz(v)):
    for tick in ticks:
        line(d, left, scale(tick), right, scale(tick), GRID)
        text(d, left - 6, scale(tick) - 4, fmt(tick), 12, MUTED, anchor="end")
    text(d, right, scale(ticks[-1]) + 6, label, 12, MUTED, anchor="end")


def span(d, scale, y, low, high, color, dash=None):
    line(d, scale(low), y, scale(high), y, color, 2.8, dash)
    for tip in (low, high):
        line(d, scale(tip), y - 5, scale(tip), y + 5, color, 2)


def direction(d, zero, y):
    text(d, zero - 12, y, "← ztráta", 12, MUTED, anchor="end")
    text(d, zero + 12, y, "přírůstek →", 12, MUTED)


def scenario_label(d, row, y, color):
    text(d, 14, y - 2, row["label"], 13, color, True)
    text(d, 14, y - 16, row["scenario"], 11, MUTED)


def in_year(row, year):
    return next(v for v in row["values"] if v["year"] == year)


def stock():
    """Zásoba uhlíku v oblasti severního permafrostu."""
    d = canvas(250, "Uhlík v oblasti permafrostu (miliardy tun)")
    x = lambda v: 190 + 0.172 * v
    xaxis(d, x, [0, 500, 1000], 52, 212, "miliardy tun uhlíku", lambda v: "1 000" if v == 1000 else cz(v))
    y = 188
    for row in DATA["stock"]["rows"]:
        first, _, rest = row["label"].partition(" hlouběji")
        text(d, 14, y - (4 if not rest else -2), first, 13, INK, True)
        if rest:
            text(d, 14, y - 14, "hlouběji" + rest, 12, MUTED)
        d.add(Rect(x(0), y - 11, x(row["value"]) - x(0), 22, fillColor=SLATE, strokeColor=None))
        low, high = row["value"] - row["error"], row["value"] + row["error"]
        line(d, x(low), y, x(high), y, INK, 2)
        for tip in (low, high):
            line(d, x(tip), y - 6, x(tip), y + 6, INK, 2)
        label = "1 035" if row["value"] == 1035 else cz(row["value"])
        if row["value"] > 1000:
            text(d, x(low) - 8, y - 4, f"{label} ± {row['error']}", 12, WHITE, True, "end")
        else:
            text(d, x(high) + 7, y - 4, f"{label} ± {row['error']}", 12, SLATE, True)
        y -= 48
    save(d, "zasoba.svg", "Zásoba uhlíku v oblasti severního permafrostu",
         "V půdě do hloubky tří metrů je 1 035 ± 150 miliard tun uhlíku, v hlubších usazeninách yedoma 181 ± 54 "
         "a v hlubších usazeninách říčních delt 91 ± 52 miliard tun. Hugelius a kol. 2014, 95% interval.")


def calculation():
    """Schéma cesty od scénáře k číslu v článku a příklad pro velmi vysoké emise."""
    d = canvas(446, "Jak vzniká číslo 87 miliard tun")
    ex = DATA["thawed"]
    boxes = [
        ("1  Scénář emisí", "RCP8.5, velmi vysoké emise do konce století"),
        ("2  Oteplení Země a Arktidy", "klimatická citlivost a zesílení směrem k pólu"),
        ("3  Hloubka rozmrznutí", "čtyři druhy zmrzlé půdy v severojižních pásmech"),
        ("4  Rozmrzlý uhlík", f"{ex['thawedBy2100']['median']} z asi {ex['frozenPool']} miliard tun do roku 2100"),
        ("5  Rozklad mikroorganismy", "rychlá, pomalá a téměř netečná část, s kyslíkem i bez"),
        ("6  Uhlík v ovzduší", f"{ex['releasedBy2100']['median']} miliard tun jako CO₂, medián 500 výpočtů"),
    ]
    top = 398
    for index, (title, note) in enumerate(boxes):
        y = top - index * 68
        color = SLATE if index < 2 else INK if index < 5 else RUST
        d.add(Rect(14, y - 42, 412, 48, rx=6, ry=6, fillColor=SAND, strokeColor=color, strokeWidth=1.6))
        text(d, 26, y - 14, title, 14, color, True)
        text(d, 26, y - 32, note, 12.5, INK)
        if index < len(boxes) - 1:
            line(d, 220, y - 42, 220, y - 56, MUTED, 1.4)
            d.add(Polygon([214, y - 54, 226, y - 54, 220, y - 61], fillColor=MUTED, strokeColor=None))
    save(d, "vypocet.svg", "Šest kroků výpočtu uvolněného uhlíku",
         "Scénář emisí, oteplení Země a Arktidy, hloubka rozmrznutí, rozmrzlý uhlík, rozklad mikroorganismy a uhlík v ovzduší. "
         "Při velmi vysokých emisích rozmrzne do roku 2100 367 z asi 750 miliard tun uhlíku a 87 miliard tun se uvolní jako CO₂.")


def main_result():
    """Hlavní výsledek: uvolnění uhlíku do roku 2100 podle scénáře."""
    rows = [r for r in DATA["release"]["rows"] if r["scenario"] != "RCP6.0"]
    d = canvas(260, "Uhlík uvolněný do roku 2100 (miliardy tun)")
    x = lambda v: 160 + 1.55 * v
    xaxis(d, x, [0, 50, 100, 150], 52, 222, "miliardy tun uhlíku ve formě CO₂")
    y = 192
    for row in rows:
        color, value = SCENARIO[row["scenario"]], in_year(row, 2100)
        scenario_label(d, row, y, color)
        span(d, x, y, value["low"], value["high"], color, [5, 3])
        diamond(d, x(value["median"]), y, color, 6)
        text(d, x(value["median"]), y + 11, cz(value["median"]), 14, color, True, "middle")
        y -= 54
    save(d, "hlavni-vysledek.svg", "Uhlík uvolněný z nově rozmrzlé půdy do roku 2100",
         "Do roku 2100 se uvolní 36 miliard tun uhlíku při nízkých emisích (20 až 58), 54 při středních (28 až 92) "
         "a 87 při velmi vysokých (42 až 141). Medián a prostředních 68 % z 500 výpočtů. Schneider von Deimling a kol. 2015.")


def after_2100():
    """Průběh uvolňování v letech 2050 až 2300."""
    rows = [r for r in DATA["release"]["rows"] if r["scenario"] != "RCP6.0"]
    d = canvas(390, "Uvolňování pokračuje i po roce 2100")
    x = lambda year: 62 + 1.24 * (year - 2050)
    y = lambda v: 62 + 0.84 * v
    yaxis(d, y, [0, 100, 200, 300], 50, 425, "")
    text(d, 14, 346, "Součet od předprůmyslové doby v miliardách tun uhlíku", 12.5, MUTED)
    line(d, x(2100), y(0), x(2100), y(300), MUTED, 1, [2, 3])
    for year in (2050, 2100, 2200, 2300):
        text(d, x(year), 44, str(year), 12, MUTED, anchor="middle")
    for index, row in enumerate(rows):
        color, dx = SCENARIO[row["scenario"]], (index - 1) * 9
        points = []
        for v in row["values"]:
            px = x(v["year"]) + dx
            line(d, px, y(v["low"]), px, y(v["high"]), color, 2.6)
            for tip in (v["low"], v["high"]):
                line(d, px - 4, y(tip), px + 4, y(tip), color, 2)
            points += [px, y(v["median"])]
        for i in range(0, len(points) - 2, 2):
            line(d, *points[i:i + 4], color, 2, [5, 4])
        for i in range(0, len(points), 2):
            diamond(d, points[i], points[i + 1], color)
        end = row["values"][-1]
        text(d, x(2300) + 18, points[-1] - 4, cz(end["median"]), 13, color, True)
    for index, row in enumerate(rows):
        text(d, [14, 140, 278][index], 16, row["label"], 12.5, SCENARIO[row["scenario"]], True)
    save(d, "po-roce-2100.svg", "Uhlík uvolněný z nově rozmrzlé půdy v letech 2050 až 2300",
         "Do roku 2050 se uvolní 17 až 20 miliard tun uhlíku téměř bez ohledu na scénář. Do roku 2300 64 miliard tun při nízkých emisích "
         "(40 až 98), 155 při středních (104 až 216) a 228 při velmi vysokých (157 až 313). Schneider von Deimling a kol. 2015.")


def warming():
    """Dodatečné oteplení způsobené uvolněným uhlíkem."""
    d = canvas(320, "Dodatečné oteplení z permafrostu (°C)")
    x = lambda v: 160 + 650 * v
    xaxis(d, x, [0, 0.1, 0.2, 0.3], 52, 282, "°C navíc k oteplení ve scénáři", lambda v: cz(v, 1))
    y = 254
    for row in DATA["warming"]["rows"]:
        color = SCENARIO[row["scenario"]]
        scenario_label(d, row, y - 12, color)
        for year, dy in (("2100", 0), ("2300", -28)):
            value = row[year]
            span(d, x, y + dy, value["low"], value["high"], color, [5, 3])
            diamond(d, x(value["median"]), y + dy, color)
            text(d, x(value["high"]) + 8, y + dy - 4, f"{year}: {cz(value['median'], 2)}", 12, color, True)
        y -= 72
    save(d, "otepleni.svg", "Dodatečné oteplení Země způsobené uhlíkem z permafrostu",
         "Do roku 2100 přidá uhlík z permafrostu 0,06 °C při nízkých emisích, 0,08 °C při středních a 0,09 °C při velmi vysokých. "
         "Do roku 2300 0,11, 0,19 a 0,16 °C. Medián a prostředních 68 % z 500 výpočtů. Schneider von Deimling a kol. 2015.")


def abrupt():
    """Náhlé a postupné rozmrzání do roku 2300 při velmi vysokých emisích."""
    d = canvas(220, "Čistá ztráta do roku 2300 (miliardy tun)")
    x = lambda v: 160 + 0.4 * (v + 100)
    xaxis(d, x, [0, 200, 400], 52, 182, "miliardy tun uhlíku při RCP8.5")
    line(d, x(0), 52, x(0), 182, MUTED, 1.4)
    y = 154
    for row in DATA["abrupt"]["rows"]:
        text(d, 14, y - 4, row["label"], 13, RUST, True)
        span(d, x, y, row["value"] - row["error"], row["value"] + row["error"], RUST, [5, 3])
        diamond(d, x(row["value"]), y, RUST, 6)
        text(d, x(row["value"]), y + 12, f"{row['value']} ± {row['error']}", 12.5, RUST, True, "middle")
        y -= 58
    save(d, "nahle-rozmrzani.svg", "Čistá ztráta uhlíku náhlým a postupným rozmrzáním",
         "Při velmi vysokých emisích ubude do roku 2300 náhlým rozmrzáním 80 ± 19 miliard tun uhlíku a postupným 208 ± 307 miliard tun. "
         "Číslo za ± je směrodatná odchylka mezi modely. Turetsky a kol. 2020, postupné rozmrzání podle McGuira a kol. 2018.")


def balance():
    """Změna zásoby uhlíku v půdě, v rostlinách a celkem do roku 2299."""
    d = canvas(380, "Uhlík v půdě, v rostlinách a celkem")
    text(d, 14, 338, "Změna 2010–2299 v miliardách tun uhlíku", 12.5, MUTED)
    x = lambda v: 110 + 0.292 * (v + 660)
    xaxis(d, x, [-600, -400, -200, 0, 200, 400], 52, 326, "")
    direction(d, x(0), 21)
    line(d, x(0), 52, x(0), 326, INK, 1.4)
    y = 312
    for row in DATA["balance"]["rows"]:
        color = SCENARIO[row["scenario"]]
        text(d, 14, y, f"{row['label']} ({row['scenario']})", 13, color, True)
        y -= 24
        for key, name in (("soil", "Půda"), ("vegetation", "Rostliny"), ("total", "Celkem")):
            value = row[key]
            text(d, 14, y - 4, name, 13, INK, key == "total")
            span(d, x, y, value["low"], value["high"], color, [5, 3])
            diamond(d, x(value["mean"]), y, color, 6 if key == "total" else 5)
            label = ("+" if value["mean"] > 0 else "") + cz(value["mean"])
            if abs(value["mean"]) < 20:
                text(d, x(value["high"]) + 7, y - 4, label, 12, color, True)
            else:
                text(d, x(value["mean"]), y + 9, label, 12, color, True, "middle")
            y -= 34
        y -= 10
    save(d, "bilance.svg", "Změna zásoby uhlíku v oblasti permafrostu do roku 2299",
         "Při středních emisích půda přibere 3 miliardy tun uhlíku, rostliny 69 a celek 71. Při velmi vysokých emisích půda ztratí 341 miliard tun, "
         "rostliny přiberou 132 a celek ztratí 208. Průměr pěti modelů a rozdíl mezi nejnižším a nejvyšším. McGuire a kol. 2018.")


def deep_carbon():
    """Vliv hlubokého uhlíku na změnu zásoby do roku 2100."""
    d = canvas(300, "Hluboký uhlík mění přírůstek na ztrátu")
    text(d, 14, 258, "Změna zásoby 1900–2100 v miliardách tun uhlíku", 12.5, MUTED)
    x = lambda v: 190 + 1.75 * (v + 40)
    xaxis(d, x, [-40, 0, 40, 80], 70, 244, "")
    direction(d, x(0), 39)
    line(d, x(0), 70, x(0), 244, INK, 1.4)
    y = 218
    for row in DATA["deepCarbon"]["rows"]:
        color = SCENARIO[row["scenario"]]
        scenario_label(d, row, y, color)
        old, new = row["withoutDeep"], row["withDeep"]
        line(d, x(old), y - 4, x(new), y - 4, color, 1.6, [5, 3])
        d.add(Polygon([x(old), y + 2, x(old) + 6, y - 4, x(old), y - 10, x(old) - 6, y - 4], fillColor=WHITE, strokeColor=color, strokeWidth=1.8))
        diamond(d, x(new), y - 4, color, 7)
        text(d, x(old), y + 9, f"+{old}", 12, color, True, "middle")
        label = ("+" if new > 0 else "") + cz(new)
        if abs(new) < 10:
            text(d, x(new) - 11, y - 8, label, 12, color, True, "end")
        else:
            text(d, x(new), y + 9, label, 12, color, True, "middle")
        y -= 56
    text(d, 14, 14, "Prázdná značka: bez hlubokého uhlíku. Plná: s hlubokým uhlíkem.", 12, MUTED)
    save(d, "hluboky-uhlik.svg", "Změna zásoby půdního uhlíku na severu s hlubokým uhlíkem a bez něj",
         "Bez hlubokého uhlíku model počítá do roku 2100 přírůstek 87, 65 a 42 miliard tun při nízkých, vysokých a velmi vysokých emisích. "
         "S hlubokým uhlíkem přírůstek 41 miliard tun, ztrátu 3 a ztrátu 32 miliard tun. Xi a kol. 2026.")


def europe():
    """Uhlík v rašeliništích, která ztratí podnebí vhodné pro permafrost."""
    d = canvas(290, "Uhlík bez vhodného podnebí (miliardy tun)")
    x = lambda v: 160 + 5.6 * v
    xaxis(d, x, [0, 10, 20, 30, 40], 52, 252, "miliardy tun uhlíku v rašeliništích, 2090–2099")
    y = 226
    for row in DATA["europe"]["rows"]:
        color = SCENARIO[row["scenario"]]
        scenario_label(d, row, y, color)
        d.add(Rect(x(0), y - 15, x(row["value"]) - x(0), 22, fillColor=color, strokeColor=None))
        text(d, x(row["value"]) - 8, y - 8, cz(row["value"], 1), 13, WHITE, True, "end")
        y -= 48
    save(d, "evropa.svg", "Uhlík v rašeliništích Evropy a západní Sibiře, která ztratí podnebí pro permafrost",
         "Na konci století leží mimo podnebí vhodné pro permafrost rašeliniště s 24,9 miliardy tun uhlíku při nízkých emisích, "
         "37,0 při středních, 39,2 při vysokých a 39,5 při velmi vysokých. Fewster a kol. 2022.")


def measured():
    """Měření a modely: zimní uvolňování a celoroční bilance."""
    d = canvas(400, "Měření a modely v oblasti permafrostu")
    w = DATA["winter"]
    text(d, 14, 348, "Zimní uvolňování CO₂, říjen až duben 2003–2017", 13, INK, True)
    x = lambda v: 160 + 98 * v
    xaxis(d, x, [0, 1, 2], 256, 338, "miliardy tun uhlíku za zimu")
    m, p = w["measured"], w["models"]
    text(d, 14, 314, "Odhad z měření", 13, INK, True)
    span(d, x, 318, m["value"] - m["error"], m["value"] + m["error"], INK)
    dot(d, x(m["value"]), 318, INK, 5.5)
    text(d, x(m["value"]), 326, cz(m["value"], 1), 12, INK, True, "middle")
    text(d, 14, 278, "Pět modelů", 13, SLATE, True)
    span(d, x, 282, p["low"], p["high"], SLATE, [5, 3])
    diamond(d, x(p["value"]), 282, SLATE, 6)
    text(d, x(p["value"]), 290, cz(p["value"], 1), 12, SLATE, True, "middle")
    text(d, 14, 196, "Celoroční bilance CO₂, 2000–2020", 13, INK, True)
    x2 = lambda v: 160 + 142 * (v + 1.4)
    xaxis(d, x2, [-1, -0.5, 0], 52, 186, "miliardy tun uhlíku za rok, záporně pohlcování", lambda v: cz(v, 1))
    line(d, x2(0), 52, x2(0), 186, INK, 1.4)
    y = 162
    for row in DATA["annual"]["rows"]:
        is_measured = row["kind"] == "measured"
        color = INK if is_measured else SLATE
        text(d, 14, y - 4, row["label"], 13, color, True)
        span(d, x2, y, row["low"], row["high"], color, None if is_measured else [5, 3])
        (dot(d, x2(row["value"]), y, color, 5.5) if is_measured else diamond(d, x2(row["value"]), y, color, 6))
        text(d, x2(row["value"]), y + 9, cz(row["value"], 2), 12, color, True, "middle")
        y -= 40
    save(d, "srovnani-s-merenim.svg", "Uvolňování a pohlcování CO₂ v oblasti permafrostu podle měření a podle modelů",
         "Zimní uvolňování: z měření 1,7 ± 0,8 miliardy tun uhlíku, modely 1,0 s rozpětím 0,5 až 1,3. "
         "Roční bilance: z měření −0,22 miliardy tun s rozpětím −0,74 až 0,30, modely bez požárů −0,45 a s požáry −0,35. "
         "Natali a kol. 2019 a Hugelius a kol. 2024.")


def studies():
    """Srovnání dvou nezávislých výpočtů do roku 2100."""
    d = canvas(300, "Dva nezávislé výpočty do roku 2100")
    x = lambda v: 40 + 2.5 * v
    xaxis(d, x, [0, 50, 100, 150], 70, 262, "miliardy tun uhlíku")
    y = 246
    for row in DATA["studies"]["rows"]:
        text(d, 40, y, f"{row['study']} ({row['short']})", 12, INK, True)
        for index, key in enumerate(("RCP2.6", "RCP8.5")):
            value, cy, color = row[key], y - 24 - 32 * index, SCENARIO[key]
            span(d, x, cy, value["low"], value["high"], color, [5, 3])
            diamond(d, x(value["median"]), cy, color, 6)
            text(d, x(value["median"]), cy + 9, cz(value["median"]), 12, color, True, "middle")
        y -= 90
    text(d, 14, 14, "Zeleně nízké emise (RCP2.6), červeně velmi vysoké (RCP8.5).", 12, MUTED)
    save(d, "srovnani-studii.svg", "Uhlík uvolněný do roku 2100 podle dvou nezávislých výpočtů",
         "Schneider von Deimling a kol. 2015: 36 miliard tun při nízkých emisích (20 až 58) a 87 při velmi vysokých (42 až 141). "
         "MacDougall a Knutti 2016: 46 (19 až 75) a 75 (31 až 120). Prostředních 68 % výpočtů.")


if __name__ == "__main__":
    stock()
    calculation()
    main_result()
    after_2100()
    warming()
    abrupt()
    balance()
    deep_carbon()
    europe()
    measured()
    studies()
