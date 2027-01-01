"""Vykreslí grafy článku O kolik se může zkrátit sněhová sezona v horách?

Čísla převzatá ze studií čte ze souboru data.json, vlastní výpočty ze souboru vypocty.json.
Vyžaduje ReportLab. Spuštění: python3 graf.py
"""

import json
from pathlib import Path

from reportlab.graphics import renderSVG
from reportlab.graphics.shapes import Circle, Drawing, Line, Polygon, PolyLine, Rect, String
from reportlab.lib.colors import HexColor

ROOT = Path(__file__).resolve().parent
DATA = json.loads((ROOT / "data.json").read_text(encoding="utf-8"))
OWN = json.loads((ROOT / "vypocty.json").read_text(encoding="utf-8"))
WHITE = HexColor("#ffffff")
INK, MUTED, GRID, PALE = [HexColor(v) for v in ("#16383b", "#455c62", "#dce5e2", "#aebfc0")]
OBS, MODEL, CLIMATE = HexColor("#16383b"), HexColor("#8a5a2b"), HexColor("#3e5b7a")
# Stejný scénář má ve všech grafech stejnou barvu a stejný název jako v textu.
SCENARIO = {"RCP2.6": HexColor("#096e73"), "RCP4.5": HexColor("#a56a12"), "RCP8.5": HexColor("#8f2d1a")}
BAND = {"RCP2.6": HexColor("#cfe5e4"), "RCP4.5": HexColor("#ecdcc0"), "RCP8.5": HexColor("#f0d8d1")}
KEY = {"RCP2.6": "rcp26", "RCP8.5": "rcp85"}
WIDTH = 440


def cz(value, digits=0, sign=False):
    out = f"{value:+.{digits}f}" if sign else f"{value:.{digits}f}"
    return out.replace(".", ",").replace("-", "−")


def text(d, x, y, value, size=12, color=INK, bold=False, anchor="start"):
    d.add(String(x, y, value, fontName="Helvetica-Bold" if bold else "Helvetica", fontSize=size, fillColor=color, textAnchor=anchor))


def line(d, x1, y1, x2, y2, color=GRID, width=1, dash=None):
    if dash:  # Čárkovanou úsečku SVG výstup ReportLabu kreslí spolehlivě jen jako lomenou čáru.
        return path(d, [(x1, y1), (x2, y2)], color, width, dash)
    d.add(Line(x1, y1, x2, y2, strokeColor=color, strokeWidth=width))


def label(d, x, y, value, color, anchor="end", size=12):
    """Tučný popisek na bílém podkladu, aby jím neprocházela mřížka."""
    w = 6.4 * len(value)
    d.add(Rect(x - w if anchor == "end" else x, y - 2, w, size, fillColor=WHITE, strokeColor=None))
    text(d, x, y, value, size, color, True, anchor)


def series(d, points, color, width=2, dash=None):
    """Čára přerušená tam, kde v řadě chybí zimy. Bod označí každou zimu s údajem."""
    part = []
    for p in points + [None]:
        if part and (p is None or p[2] - part[-1][2] > 1):
            if len(part) > 1:
                path(d, [q[:2] for q in part], color, width, dash)
            part = []
        if p:
            part.append(p)
            dot(d, p[0], p[1], color, 1.8)


def path(d, points, color, width=2, dash=None):
    d.add(PolyLine([c for p in points for c in p], strokeColor=color, strokeWidth=width, strokeDashArray=dash))


def area(d, xs, low, high, color):
    pts = [(a, b) for a, b in zip(xs, high)] + [(a, b) for a, b in zip(reversed(xs), reversed(low))]
    d.add(Polygon([c for p in pts for c in p], fillColor=color, strokeColor=None))


def dot(d, x, y, color, r=5, hollow=False):
    d.add(Circle(x, y, r, fillColor=WHITE if hollow else color, strokeColor=color, strokeWidth=2 if hollow else 0))


def bar(d, x0, x1, y, height, color):
    d.add(Rect(min(x0, x1), y - height / 2, abs(x1 - x0), height, fillColor=color, strokeColor=None))


def whisker(d, x0, x1, y, color, width=2):
    line(d, x0, y, x1, y, color, width)
    for x in (x0, x1):
        line(d, x, y - 5, x, y + 5, color, width)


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
        node.setAttribute("style", node.getAttribute("style").replace(
            "font-family: Helvetica-Bold;", "font-family: Arial, sans-serif; font-weight: bold;").replace(
            "font-family: Helvetica;", "font-family: Arial, sans-serif;"))
    svg.save(str(ROOT / name))


def name(sc):
    return DATA["scenarios"][sc][0].upper() + DATA["scenarios"][sc][1:]


def scale(lo, hi, left, right):
    return lambda v: left + (v - lo) * (right - left) / (hi - lo)


def xaxis(d, x, ticks, bottom, top, fmt=str):
    for t in ticks:
        line(d, x(t), bottom, x(t), top, MUTED if t == 0 else GRID, 1.4 if t == 0 else 1)
        text(d, x(t), bottom - 14, fmt(t), 11, MUTED, anchor="middle")


def runs(n):
    return f"{n} výpočet" if n == 1 else f"{n} výpočty" if n < 5 else f"{n} výpočtů"


def main_result():
    j = DATA["jenicek2021"]
    b = OWN["dny"]["borderUplands"]["600-1000"]
    d = canvas(500, "O kolik dní se sněhem přijdeme")
    text(d, 14, 456, "Změna počtu dní se sněhem do konce století", 12, MUTED)
    x = scale(-100, 0, 160, 416)
    text(d, 14, 426, "A. Horská povodí v Česku", 13, bold=True)
    text(d, 14, 410, "59 povodí, 2070–2099 proti 1980–2005", 11, MUTED)
    xaxis(d, x, range(-100, 1, 20), 274, 398, cz)
    chains = [c["snowDays"][1] - c["snowDays"][0] for c in (j["boundaryChains"]["snowPoorDry"], j["boundaryChains"]["snowRichDry"])]
    for sc, y in (("RCP2.6", 378), ("RCP8.5", 338)):
        v = j["snowDaysChange"][sc]
        text(d, 14, y + 2, name(sc), 12)
        text(d, 14, y - 12, runs(j["chainsByScenario"][sc]), 11, MUTED)
        bar(d, x(0), x(v), y, 18, SCENARIO[sc])
        text(d, x(v) - 6, y - 4, cz(v), 13, bold=True, anchor="end") if v > -80 else text(d, x(v) + 8, y - 4, cz(v), 13, WHITE, True)
    text(d, 14, 302, "Dva krajní výpočty", 12)
    text(d, 14, 288, "studie", 11, MUTED)
    whisker(d, x(chains[0]), x(chains[1]), 296, MUTED)
    text(d, x(chains[0]) + 2, 304, cz(chains[0]), 11, MUTED, True)
    text(d, x(chains[1]) - 2, 304, cz(chains[1]), 11, MUTED, True, "end")

    text(d, 14, 226, "B. Vrchoviny jižně od české hranice", 13, bold=True)
    text(d, 14, 210, "600–1 000 m, 2071–2100 proti 2001–2020", 11, MUTED)
    xaxis(d, x, range(-100, 1, 20), 92, 198, cz)
    for sc, y in (("RCP2.6", 176), ("RCP8.5", 126)):
        v = b[KEY[sc]]["2071to2100"]["change_days"]
        text(d, 14, y + 2, name(sc), 12)
        text(d, 14, y - 12, runs(v["n"]), 11, MUTED)
        bar(d, x(0), x(v["mean"]), y, 18, SCENARIO[sc])
        whisker(d, x(v["min"]), x(v["max"]), y - 16, SCENARIO[sc])
        text(d, x(v["mean"]) - 6, y - 4, cz(v["mean"]), 13, bold=True, anchor="end")
        text(d, x(v["min"]) - 6, y - 20, f"{cz(v['min'])} až {cz(v['max'])}", 11, MUTED, anchor="end")
    text(d, 14, 48, "Sloupec: průměr. Tenká čára: nejnižší a nejvyšší výpočet.", 11, MUTED)
    text(d, 14, 32, "Panely se liší výchozím obdobím i definicí dne se sněhem.", 11, MUTED)
    text(d, 14, 14, "A: Jeníček a kol. (2021). B: vlastní výpočet z dat Matiu a Hanzer (2022).", 11, MUTED)
    save(d, "hlavni-vysledek.svg", "Změna počtu dní se sněhem do konce století podle emisního scénáře",
         "V 59 horských povodích Česka ubude do let 2070–2099 při nízkých emisích 22 dní se sněhem a při velmi vysokých 82 dní, "
         f"dva krajní výpočty dávají {-chains[1]} a {-chains[0]} dní. Ve vrchovinách jižně od české hranice ubude při nízkých emisích 14 dní "
         "s rozpětím 4 až 29 a při velmi vysokých 47 dní s rozpětím 31 až 57.")


def box(d, y, h, title, lines, color=SCENARIO["RCP2.6"]):
    d.add(Rect(14, y, 412, h, fillColor=WHITE, strokeColor=color, strokeWidth=1.6, rx=6, ry=6))
    text(d, 24, y + h - 18, title, 13, color, True)
    for i, value in enumerate(lines):
        text(d, 24, y + h - 36 - 15 * i, value, 12)


def arrow(d, top):
    line(d, 220, top, 220, top - 12, MUTED, 1.6)
    d.add(Polygon([220, top - 18, 215, top - 10, 225, top - 10], fillColor=MUTED, strokeColor=None))


def calculation():
    d = canvas(620, "Jak vznikne počet ztracených dní")
    box(d, 526, 56, "1. Emisní scénář", ["Nízké, střední, nebo velmi vysoké emise do roku 2100."])
    arrow(d, 526)
    box(d, 428, 80, "2. Klimatické modely", ["Globální model předá počasí regionálnímu modelu Evropy.", "Česká studie má 17 takových dvojic.", "Výstup: teplota a srážky pro každý den."])
    arrow(d, 428)
    box(d, 345, 65, "3. Oprava podle stanic", ["Denní teploty a srážky se upraví tak, aby v minulosti", "odpovídaly měření ČHMÚ."])
    arrow(d, 345)
    box(d, 232, 95, "4. Sněhový účet v povodí", ["Pod prahovou teplotou padá sníh a zásoba roste.", "Nad ní prší a sníh taje, tím rychleji, čím je tepleji.", "Počítá se každý den a zvlášť pro každých 100 m výšky.", "Nastaveno podle měřené vody ve sněhu a průtoku."])
    arrow(d, 232)
    box(d, 40, 174, "5. Dny se sněhem", ["Den se počítá, když ve sněhu leží víc než 5 mm vody.", "Příklad: výpočet nejchudší na sníh"])
    x = scale(0, 160, 120, 400)
    for y, label, v, c in ((132, "1980–2005", 131, PALE), (104, "2070–2099", 39, SCENARIO["RCP8.5"])):
        text(d, 24, y - 4, label, 12, MUTED)
        bar(d, x(0), x(v), y, 18, c)
        text(d, x(v) + 6, y - 4, f"{v} dní", 12, bold=True)
    text(d, 24, 72, "131 − 39 = 92 ztracených dní", 13, bold=True)
    text(d, 24, 54, "Zveřejněný výsledek je průměr povodí a výpočtů.", 12)
    text(d, 14, 14, "Podle oddílu 2 a tabulek 2 až 4 studie Jeníček a kol. (2021).", 11, MUTED)
    save(d, "vypocet.svg", "Postup výpočtu změny počtu dní se sněhem",
         "Emisní scénář vstupuje do klimatických modelů, jejich denní teploty a srážky se opraví podle stanic a hydrologický model vede "
         "denní účet sněhu. Ve výpočtu nejchudším na sníh klesne počet dní se sněhem ze 131 na 39, tedy o 92.")


def measurements():
    s = OWN["stanice"]
    avg = {int(k): v for k, v in s["average"]["days"].items()}
    years = sorted(avg)
    d = canvas(380, "Dní se sněhem na hranici Šumavy ubývá")
    text(d, 14, 338, "Počet dní v zimě se sněhem alespoň 1 cm, měření", 12, MUTED)
    x, y = scale(1962, 2018, 50, 420), scale(40, 200, 70, 318)
    for t in range(40, 201, 20):
        line(d, 50, y(t), 420, y(t))
        text(d, 44, y(t) - 4, str(t), 11, MUTED, anchor="end")
    for t in (1970, 1980, 1990, 2000, 2010):
        text(d, x(t), 54, str(t), 11, MUTED, anchor="middle")
    lo = [min(w[str(k)][0] for w in s["winters"].values() if str(k) in w) for k in years]
    hi = [max(w[str(k)][0] for w in s["winters"].values() if str(k) in w) for k in years]
    area(d, [x(k) for k in years], [y(v) for v in lo], [y(v) for v in hi], GRID)
    path(d, [(x(k), y(avg[k])) for k in years], OBS, 1.8)
    for a, b, v in ((1962, 1990, s["average"]["meanDays1962to1990"]), (1991, 2018, s["average"]["meanDays1991to2018"])):
        line(d, x(a), y(v), x(b), y(v), MODEL, 2.4, [6, 3])
        text(d, x((a + b) / 2), y(191 if a == 1962 else 186), f"průměr {v} dní", 12, MODEL, True, "middle")
    text(d, 14, 32, "Čára: průměr pěti stanic v 823 až 1 015 m. Šedý pás: nejnižší a nejvyšší stanice.", 11, MUTED)
    text(d, 14, 14, "Data: Deutscher Wetterdienst v souboru Matiu a kol. (2021).", 11, MUTED)
    save(d, "mereni.svg", "Naměřený počet dní se sněhem na pěti stanicích u šumavské hranice, zimy 1962–2018",
         f"Průměr pěti stanic klesl ze {s['average']['meanDays1962to1990']} dní v zimách 1962–1990 na {s['average']['meanDays1991to2018']} dní v zimách 1991–2018. "
         "Jednotlivé zimy kolísají zhruba od 80 do 190 dní.")


def check():
    c = OWN["crocus"]["depthCheck"]
    d = canvas(560, "Model kopíruje zimy, sněhu má ale méně")
    text(d, 14, 518, "A. Největší výška sněhu v zimě, v centimetrech", 13, bold=True)
    x, y = scale(1962, 2015, 50, 420), scale(0, 260, 276, 500)
    for t in range(0, 251, 50):
        line(d, 50, y(t), 420, y(t))
        text(d, 44, y(t) - 4, str(t), 11, MUTED, anchor="end")
    for t in (1970, 1980, 1990, 2000, 2010):
        text(d, x(t), 260, str(t), 11, MUTED, anchor="middle")
    series(d, [(x(k), y(v), k) for k, v in zip(c["years"], c["obs_cm"])], OBS, 1.8)
    series(d, [(x(k), y(v), k) for k, v in zip(c["years"], c["model_cm"])], MODEL, 1.8, [4, 2])
    line(d, 50, 238, 74, 238, OBS, 2)
    text(d, 80, 234, f"měření, 3 stanice (průměr {c['mean_obs_cm']} cm)", 11)
    line(d, 262, 238, 286, 238, MODEL, 1.8, [4, 2])
    text(d, 292, 234, f"výpočet ({c['mean_model_cm']} cm)", 11)
    text(d, 14, 200, "B. Změna za deset let, zimy 1971–2015, v centimetrech", 13, bold=True)
    x = scale(-20, 10, 160, 416)
    xaxis(d, x, range(-20, 11, 5), 72, 184, cz)
    o, m = c["trend_obs_1971to2015"], c["trend_model_1971to2015"]
    for yy, first, second, t, color in ((164, "Měření", "3 stanice", o, OBS), (128, "Model Crocus", "skutečné počasí", m, MODEL)):
        text(d, 14, yy + 2, first, 12)
        text(d, 14, yy - 11, second, 11, MUTED)
        whisker(d, x(t["ci95"][0]), x(t["ci95"][1]), yy, color)
        dot(d, x(t["perDecade"]), yy, color, 5.5, hollow=color == MODEL)
        text(d, x(t["perDecade"]), yy + 9, cz(t["perDecade"], 1), 11, bold=True, anchor="middle")
    text(d, 14, 94, "Model Crocus", 12)
    text(d, 14, 81, "8 klimatických modelů", 11, MUTED)
    for r in c["climateRuns"].values():
        if r["trend"]:
            dot(d, x(r["trend"]["perDecade"]), 91, CLIMATE, 4.5)
    text(d, 14, 32, "Vodorovná čára: 95% interval trendu jedné řady. Modré body: jednotlivé výpočty.", 11, MUTED)
    text(d, 14, 14, "Vlastní srovnání z dat Matiu a kol. (2021) a Evin a kol. (2025).", 11, MUTED)
    vals = [r["trend"]["perDecade"] for r in c["climateRuns"].values() if r["trend"]]
    save(d, "srovnani-s-merenim.svg", "Největší výška sněhu v zimě podle měření a podle modelu Crocus na hranici Šumavy",
         f"Výpočet se skutečným počasím sleduje kolísání měřené výšky sněhu s korelací {cz(c['correlation'], 2)}, průměr má ale {c['mean_model_cm']} cm proti "
         f"naměřeným {c['mean_obs_cm']} cm. Měřený trend 1971–2015 je {cz(o['perDecade'], 1)} cm za desetiletí, vypočtený {cz(m['perDecade'], 1)} cm "
         f"a s počasím z osmi klimatických modelů {cz(min(vals), 1)} až {cz(max(vals), 1, True)} cm.")


def month_loss():
    m = OWN["mesice"]["monthlyDays"]
    order = [(9, "říjen"), (10, "listopad"), (11, "prosinec"), (0, "leden"), (1, "únor"), (2, "březen"), (3, "duben")]
    d = canvas(420, "Nejvíc dní se sněhem zmizí uprostřed zimy")
    text(d, 14, 378, "Dny se sněhem v měsíci, vrchoviny jižně od české hranice, 600–1 000 m", 11, MUTED)
    y = scale(0, 24, 96, 356)
    for t in range(0, 25, 4):
        line(d, 40, y(t), 426, y(t))
        text(d, 34, y(t) - 4, str(t), 11, MUTED, anchor="end")
    for k, (i, label) in enumerate(order):
        x0 = 46 + 55 * k
        for q, (v, color) in enumerate(((m["rcp85"]["past"][i], PALE), (m["rcp26"]["future"][i], SCENARIO["RCP2.6"]), (m["rcp85"]["future"][i], SCENARIO["RCP8.5"]))):
            d.add(Rect(x0 + 15 * q, y(0), 13, y(v) - y(0), fillColor=color, strokeColor=None))
            if q:
                past = m["rcp26" if q == 1 else "rcp85"]["past"][i]
                ch = m["rcp26" if q == 1 else "rcp85"]["change"][i]
                cx = x0 + 15 * q + 6.5
                if v > 0.5:
                    line(d, cx, y(max(0, past + ch["min"])), cx, y(max(0, past + ch["max"])), INK, 1.4)
        text(d, x0 + 21, 80, label, 11, MUTED, anchor="middle")
    for xx, color, caption in ((14, PALE, "výpočet 2001–2020"), (142, SCENARIO["RCP2.6"], "nízké emise"), (232, SCENARIO["RCP8.5"], "velmi vysoké emise")):
        d.add(Rect(xx, 50, 11, 11, fillColor=color, strokeColor=None))
        text(d, xx + 16, 51, caption, 11)
    text(d, 360, 51, "(2071–2100)", 11, MUTED)
    text(d, 14, 32, "Svislá čára: nejnižší a nejvyšší výpočet (4 pro nízké, 23 pro velmi vysoké emise).", 11, MUTED)
    text(d, 14, 14, "Vlastní výpočet z dat Matiu a Hanzer (2022).", 11, MUTED)
    c = m["rcp85"]["change"]
    save(d, "mesice.svg", "Dny se sněhem v jednotlivých měsících dnes a na konci století",
         f"Při velmi vysokých emisích ubude nejvíc dní v lednu ({cz(-c[0]['mean'], 0)}), únoru ({cz(-c[1]['mean'], 0)}) a prosinci ({cz(-c[11]['mean'], 0)}), "
         f"v březnu {cz(-c[2]['mean'], 0)} a v listopadu {cz(-c[10]['mean'], 0)}.")


def elevation():
    a = OWN["dny"]["northEastAlps"]
    bands = ["1600-1800", "1400-1600", "1200-1400", "1000-1200", "800-1000", "600-800"]
    d = canvas(480, "Výš v horách ubude víc dní, ale menší díl")
    text(d, 14, 438, "Dny se sněhem za rok, severovýchodní Alpy", 12, MUTED)
    x = scale(0, 180, 116, 366)
    xaxis(d, x, range(0, 181, 30), 92, 404)
    text(d, 426, 414, "změna", 11, MUTED, anchor="end")
    for k, b in enumerate(bands):
        y = 382 - 50 * k
        lo, hi = b.split("-")
        fmt = lambda v: f"{int(v):,}".replace(",", " ")
        text(d, 14, y - 6, f"{fmt(lo)}–{fmt(hi)} m", 12)
        past = a[b]["rcp85"]["past"]["mean"]
        for sc, dy in (("RCP2.6", 8), ("RCP8.5", -10)):
            v = a[b][KEY[sc]]["2071to2100"]
            whisker(d, x(v["days"]["min"]), x(v["days"]["max"]), y + dy, SCENARIO[sc], 1.8)
            dot(d, x(v["days"]["mean"]), y + dy, SCENARIO[sc], 5)
            text(d, 426, y + dy - 4, f"{cz(v['change_percent']['mean'])} %", 12, SCENARIO[sc], True, "end")
        line(d, x(past), y - 18, x(past), y + 16, INK, 3)
    line(d, 20, 50, 20, 64, INK, 3)
    text(d, 28, 53, "2001–2020", 11)
    for xx, sc in ((108, "RCP2.6"), (204, "RCP8.5")):
        dot(d, xx, 57, SCENARIO[sc], 5)
        text(d, xx + 10, 53, DATA["scenarios"][sc], 11)
    text(d, 328, 53, "(2071–2100)", 11, MUTED)
    text(d, 14, 32, "Vodorovná čára: nejnižší a nejvyšší výpočet (4 pro nízké, 23 pro velmi vysoké).", 11, MUTED)
    text(d, 14, 14, "Vlastní výpočet z dat Matiu a Hanzer (2022).", 11, MUTED)
    p, q = a["600-800"]["rcp85"]["2071to2100"], a["1600-1800"]["rcp85"]["2071to2100"]
    save(d, "vyska.svg", "Dny se sněhem podle nadmořské výšky v severovýchodních Alpách",
         f"Při velmi vysokých emisích ubude mezi 600 a 800 m {cz(-p['change_days']['mean'])} dní, tedy {cz(-p['change_percent']['mean'])} %, "
         f"a mezi 1 600 a 1 800 m {cz(-q['change_days']['mean'])} dní, tedy {cz(-q['change_percent']['mean'])} %.")


def timeline():
    b = OWN["dny"]["borderUplands"]["600-1000"]
    r = OWN["crocus"]["running21"]
    d = canvas(620, "Scénáře se rozejdou po polovině století")
    text(d, 14, 578, "A. Dny se sněhem ve vrchovinách jižně od české hranice", 13, bold=True)
    x = scale(0, 80, 160, 416)
    xaxis(d, x, range(0, 81, 20), 406, 562)
    past = b["rcp85"]["past"]["mean"]
    text(d, 14, 542, "2001–2020", 12)
    bar(d, x(0), x(past), 546, 16, PALE)
    text(d, x(past) + 6, 542, cz(past), 12, bold=True)
    for k, (p, label) in enumerate((("2041to2070", "2041–2070"), ("2071to2100", "2071–2100"))):
        for q, sc in enumerate(("RCP2.6", "RCP8.5")):
            y = 514 - 56 * k - 24 * q
            v = b[KEY[sc]][p]["days"]
            if not q:
                text(d, 14, y - 14, label, 12)
            bar(d, x(0), x(v["mean"]), y, 14, SCENARIO[sc])
            line(d, x(v["min"]), y, x(v["max"]), y, INK, 1.6)
            text(d, x(max(v["max"], v["mean"])) + 6, y - 4, cz(v["mean"]), 12, SCENARIO[sc], True)
    text(d, 14, 352, "B. Největší zásoba sněhu v českých pohořích", 13, bold=True)
    text(d, 14, 336, "Klouzavý průměr 21 zim v procentech průměru zim 1981–2005", 11, MUTED)
    x, y = scale(1990, 2090, 46, 420), scale(0, 140, 92, 322)
    for t in range(0, 141, 20):
        line(d, 46, y(t), 420, y(t), MUTED if t == 100 else GRID)
        text(d, 40, y(t) - 4, str(t), 11, MUTED, anchor="end")
    for t in range(2000, 2081, 20):
        text(d, x(t), 76, str(t), 11, MUTED, anchor="middle")
    for sc in ("RCP4.5", "RCP8.5"):
        s = r[sc.replace(".", "")]
        yrs = range(s["years"][0], s["years"][1] + 1)
        area(d, [x(k) for k in yrs], [y(v) for v in s["min"]], [y(v) for v in s["max"]], BAND[sc])
    for sc, dash in (("RCP2.6", [2, 2]), ("RCP4.5", [6, 3]), ("RCP8.5", None)):
        s = r[sc.replace(".", "")]
        yrs = range(s["years"][0], s["years"][1] + 1)
        path(d, [(x(k), y(v)) for k, v in zip(yrs, s["mean"])], SCENARIO[sc], 2.4, dash)
    for xx, sc, n, dash in ((14, "RCP2.6", 2, [2, 2]), (142, "RCP4.5", 9, [6, 3]), (276, "RCP8.5", 9, None)):
        line(d, xx, 56, xx + 20, 56, SCENARIO[sc], 2.4, dash)
        text(d, xx + 25, 52, f"{DATA['scenarios'][sc]} ({n})", 11)
    text(d, 14, 32, "A: čára spojuje nejnižší a nejvyšší výpočet. B: pás totéž, v závorce počet výpočtů.", 11, MUTED)
    text(d, 14, 14, "Vlastní výpočet z dat Matiu a Hanzer (2022) a Evin a kol. (2025).", 11, MUTED)
    save(d, "prubeh.svg", "Vývoj počtu dní se sněhem a největší zásoby sněhu během století",
         f"Ve vrchovinách jižně od české hranice klesne počet dní se sněhem ze {cz(past)} na {cz(b['rcp26']['2041to2070']['days']['mean'])} při nízkých "
         f"a {cz(b['rcp85']['2041to2070']['days']['mean'])} při velmi vysokých emisích v letech 2041–2070 a na {cz(b['rcp26']['2071to2100']['days']['mean'])} "
         f"a {cz(b['rcp85']['2071to2100']['days']['mean'])} v letech 2071–2100. Zásoba sněhu v českých pohořích se při nízkých emisích po polovině století "
         "ustálí, při velmi vysokých dál klesá.")


def studies():
    j, m = DATA["jenicek2021"], DATA["matiuHanzer2022"]["band800to1000m"]
    b = OWN["dny"]["borderUplands"]["600-1000"]
    c = OWN["crocus"]["change_percent"]
    d = canvas(520, "Různé postupy dávají podobný podíl")
    text(d, 14, 478, "Změna do konce století v procentech výchozího stavu", 12, MUTED)
    x = scale(-100, 0, 190, 420)

    def rows(top, title, groups):
        text(d, 14, top, title, 13, bold=True)
        y = top - 28
        bottom = y - sum(19 * len(items) + 12 for _, _, items in groups) + 6
        xaxis(d, x, range(-100, 1, 20), bottom, top - 12, cz)
        for first, second, items in groups:
            text(d, 14, y - 2, first, 12)
            text(d, 14, y - 16, second, 11, MUTED)
            for sc, mean, rng in items:
                if rng:
                    line(d, x(rng[0]), y, x(rng[1]), y, SCENARIO[sc], 2)
                dot(d, x(mean), y, SCENARIO[sc], 5.5)
                left = rng[0] if rng else mean
                label(d, x(left) - 9, y - 4, cz(mean), SCENARIO[sc])
                y -= 19
            y -= 12
        return y

    def own(e):
        v = e["2071to2100"]["change_percent"]
        return v["mean"], (v["min"], v["max"])

    def cro(sc):
        v = c[sc]["2070to2099"]["all"]
        return v["mean"], (v["min"], v["max"])

    p = j["snowDaysChange_percent"]
    y = rows(448, "A. Dny se sněhem", [
        ("Horská povodí v Česku", "Jeníček a kol. 2021", [("RCP2.6", p["RCP2.6"], None), ("RCP8.5", p["RCP8.5"], None)]),
        ("Vrchoviny u hranice", "vlastní výpočet", [("RCP2.6", *own(b["rcp26"])), ("RCP8.5", *own(b["rcp85"]))]),
        ("Celé Alpy, 800–1 000 m", "Matiu a Hanzer 2022", [("RCP2.6", m["RCP2.6"]["percent"], None), ("RCP8.5", m["RCP8.5"]["percent"], None)]),
    ])
    rows(y - 48, "B. Největší zásoba vody ve sněhu", [
        ("Horská povodí v Česku", "Jeníček a kol. 2021", [("RCP2.6", j["SWEmaxChange_percent"]["RCP2.6"], None), ("RCP8.5", j["SWEmaxChange_percent"]["RCP8.5"], None)]),
        ("Česká pohoří, Crocus", "vlastní výpočet", [("RCP2.6", *cro("RCP26")), ("RCP4.5", *cro("RCP45")), ("RCP8.5", *cro("RCP85"))]),
    ])
    for xx, sc in ((20, "RCP2.6"), (120, "RCP4.5"), (226, "RCP8.5")):
        dot(d, xx, 46, SCENARIO[sc], 5)
        text(d, xx + 10, 42, DATA["scenarios"][sc], 11)
    text(d, 14, 24, "Bod: průměr. Čára: nejnižší a nejvyšší výpočet, kde jej lze určit.", 11, MUTED)
    text(d, 14, 8, "Výchozí období se liší: 1980–2005, u hranice a v Alpách 2001–2020.", 11, MUTED)
    save(d, "srovnani-studii.svg", "Relativní změna počtu dní se sněhem a zásoby sněhu v různých studiích",
         f"Dny se sněhem: česká povodí {cz(p['RCP2.6'])} a {cz(p['RCP8.5'])} %, vrchoviny u hranice {cz(own(b['rcp26'])[0])} a {cz(own(b['rcp85'])[0])} %, "
         f"Alpy v 800 až 1 000 m −22 a −64 % při nízkých a velmi vysokých emisích. Zásoba sněhu: česká povodí −29 a −68 %, model Crocus "
         f"{cz(cro('RCP26')[0])}, {cz(cro('RCP45')[0])} a {cz(cro('RCP85')[0])} % při nízkých, středních a velmi vysokých emisích.")


if __name__ == "__main__":
    for draw in (main_result, calculation, measurements, check, month_loss, elevation, timeline, studies):
        draw()
