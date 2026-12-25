"""Vykreslí grafy článku Vytápění a chlazení domů.

Převzatá čísla čte ze souboru data.json, vlastní výpočty ze souboru vypocty.json.
Vyžaduje ReportLab. Spuštění: python3 graf.py
"""

import json
import unicodedata
from pathlib import Path

from reportlab.graphics import renderSVG
from reportlab.graphics.shapes import Circle, Drawing, Line, Polygon, PolyLine, Rect, String
from reportlab.lib.colors import HexColor
from reportlab.pdfbase.pdfmetrics import stringWidth

ROOT = Path(__file__).resolve().parent
DATA = json.loads((ROOT / "data.json").read_text(encoding="utf-8"))
OWN = json.loads((ROOT / "vypocty.json").read_text(encoding="utf-8"))
WHITE = HexColor("#ffffff")
INK, MUTED, GRID, PALE = [HexColor(v) for v in ("#16383b", "#455c62", "#dce5e2", "#aebfc0")]
TEAL, BLUE, RED, BROWN = [HexColor(v) for v in ("#096e73", "#3e5b7a", "#8f2d1a", "#8a5a2b")]
SAND = HexColor("#f3ece3")
WIDTH = 440


def cz(value, digits=0, sign=False):
    out = f"{value:+.{digits}f}" if sign else f"{value:.{digits}f}"
    return out.replace(".", ",").replace("-", "−")


def text(d, x, y, value, size=12, color=INK, bold=False, anchor="start"):
    font = "Helvetica-Bold" if bold else "Helvetica"
    if anchor != "start":  # ReportLab neumí změřit česká písmena, šířku proto počítáme z textu bez háčků a čárek.
        plain = "".join(c for c in unicodedata.normalize("NFD", value) if not unicodedata.combining(c))
        x -= stringWidth(plain.replace("−", "+"), font, size) / (2 if anchor == "middle" else 1)
    d.add(String(x, y, value, fontName=font, fontSize=size, fillColor=color))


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


def dashed_box(d, x0, y0, x1, y1, color):
    d.add(PolyLine([x0, y0, x1, y0, x1, y1, x0, y1, x0, y0], strokeColor=color, strokeWidth=1.8, strokeDashArray=[5, 3]))


def february():
    gas = OWN["plyn"]
    usual = gas["obvykly_unor_1991_2020"]
    d = canvas(330, "Plyn v domácnostech a službách za únor", "Miliardy kWh")
    y = scale(0, 4, 74, 270)
    yaxis(d, y, range(0, 5), 34, 426)
    for x, key, label, temperature, color in (
        (90, "2024-02", "únor 2024", gas["teplota_unora_c"]["2024"], RED),
        (220, "2025-02", "únor 2025", gas["teplota_unora_c"]["2025"], BLUE),
    ):
        value = gas["mesice"][key]["plyn_gwh"] / 1000
        rect(d, x - 38, y(0), x + 38, y(value), color)
        text(d, x, y(value) + 8, cz(value, 1), 15, color, True, "middle")
        text(d, x, 54, label, 13, bold=True, anchor="middle")
        text(d, x, 38, f"{cz(temperature, 1)} °C", 12, MUTED, anchor="middle")
    value = usual["plyn_gwh"] / 1000
    dashed_box(d, 312, y(0), 388, y(value), INK)
    line(d, 350, y(usual["p5_gwh"] / 1000), 350, y(usual["p95_gwh"] / 1000), INK, 2)
    for edge in ("p5_gwh", "p95_gwh"):
        line(d, 344, y(usual[edge] / 1000), 356, y(usual[edge] / 1000), INK, 2)
    text(d, 362, y(value) + 8, cz(value, 1), 15, bold=True)
    text(d, 350, 54, "obvyklý únor", 13, bold=True, anchor="middle")
    text(d, 350, 38, f"{cz(gas['teplota_unora_c']['1991-2020'], 1)} °C (1991–2020)", 12, MUTED, anchor="middle")
    text(d, 14, 12, "Plné sloupce: vykázaná spotřeba. Čárkovaný sloupec: náš odhad s rozpětím.", 11.5, MUTED)
    save(d, "unor.svg", "Spotřeba plynu v domácnostech a službách v únoru 2024 a 2025",
         "Únor 2024 2,3 miliardy kWh při 6,4 °C, únor 2025 3,3 miliardy při −0,4 °C, odhad pro obvyklý únor 3,2 miliardy.")


def months():
    rows = OWN["plyn"]["mesice"]
    keys = list(rows)
    d = canvas(430, "Zima a spotřeba plynu měsíc po měsíci", "Česko, květen 2023 až prosinec 2025")
    x = scale(0, len(keys) - 1, 48, 418)
    top, low = scale(0, 600, 238, 360), scale(0, 4, 48, 180)
    text(d, 14, 370, "Vytápěcí denostupně (°C × den)", 12, BLUE, True)
    yaxis(d, top, range(0, 601, 200), 40, 426)
    text(d, 14, 192, "Plyn v domácnostech a službách (miliardy kWh)", 12, RED, True)
    yaxis(d, low, range(0, 5), 40, 426)
    for n, key in enumerate(keys):
        rect(d, x(n) - 4.4, top(0), x(n) + 4.4, top(rows[key]["denostupne"]), BLUE)
        rect(d, x(n) - 4.4, low(0), x(n) + 4.4, low(rows[key]["plyn_gwh"] / 1000), RED)
        year, month = key.split("-")
        if month in ("01", "07"):
            for bottom in (238, 48):
                text(d, x(n), bottom - 14, "leden" if month == "01" else "červenec", 10.5, MUTED, anchor="middle")
                text(d, x(n), bottom - 26, year, 10.5, MUTED, anchor="middle")
    for key, label in (("2024-02", "únor 2024"), ("2025-02", "únor 2025")):
        n = keys.index(key)
        text(d, x(n) + 7, low(rows[key]["plyn_gwh"] / 1000) + (4 if key == "2024-02" else 8), label, 11.5, bold=True)
        line(d, x(n), low(rows[key]["plyn_gwh"] / 1000) + 1, x(n) + 6, low(rows[key]["plyn_gwh"] / 1000) + 6, INK, 1.2)
    text(d, 14, 6, "Obě části jsou úřední měsíční údaje, žádný sloupec není odhad.", 11.5, MUTED)
    save(d, "mesice.svg", "Vytápěcí denostupně a spotřeba plynu od května 2023 do prosince 2025",
         "Obě veličiny mají vrchol v prosinci a lednu a v létě klesají téměř k nule. V únoru 2024 klesly obě.")


def straight():
    gas = OWN["plyn"]
    fit = gas["primka"]
    d = canvas(370, "Chladnější měsíc znamená víc plynu", "Každý bod je jeden z 32 měsíců")
    x, y = scale(0, 600, 46, 420), scale(0, 4, 62, 310)
    yaxis(d, y, range(0, 5), 40, 426)
    xaxis(d, x, range(0, 601, 100), 62, 310)
    line(d, x(0), y(fit["zaklad_gwh"] / 1000), x(600), y((fit["zaklad_gwh"] + 600 * fit["gwh_na_denostupen"]) / 1000), INK, 2, [6, 4])
    for key, row in gas["mesice"].items():
        special = key in ("2024-02", "2025-02")
        dot(d, x(row["denostupne"]), y(row["plyn_gwh"] / 1000), RED if special else BLUE, 6 if special else 4)
    first, second = gas["mesice"]["2024-02"], gas["mesice"]["2025-02"]
    text(d, x(first["denostupne"]) - 8, y(first["plyn_gwh"] / 1000) + 10, "únor 2024", 12, RED, True, "end")
    text(d, x(second["denostupne"]) - 9, y(second["plyn_gwh"] / 1000) + 8, "únor 2025", 12, RED, True, "end")
    text(d, x(440), y(0.8), f"Na každý denostupeň {cz(fit['gwh_na_denostupen'], 1)} milionu kWh", 12, bold=True, anchor="middle")
    text(d, x(440), y(0.8) - 16, "(sklon čárkované přímky)", 12, MUTED, anchor="middle")
    text(d, 233, 30, "vytápěcí denostupně za měsíc (°C × den)", 12, MUTED, anchor="middle")
    text(d, 14, 8, "Svisle: plyn v domácnostech a službách, miliardy kWh. Body: záznamy. Přímka: výpočet.", 10.5, MUTED)
    save(d, "primka.svg", "Vztah denostupňů a spotřeby plynu v Česku",
         "Body leží těsně kolem přímky, která stoupá o 6,2 milionu kWh na každý denostupeň.")


def arrow(d, x0, y0, x1, y1):
    line(d, x0, y0, x1, y1, MUTED, 2)
    dx, dy = x1 - x0, y1 - y0
    n = (dx * dx + dy * dy) ** 0.5
    ux, uy = dx / n, dy / n
    d.add(Polygon([x1, y1, x1 - 8 * ux + 5 * uy, y1 - 8 * uy - 5 * ux, x1 - 8 * ux - 5 * uy, y1 - 8 * uy + 5 * ux], fillColor=MUTED, strokeColor=None))


def path():
    d = canvas(420, "Jak počasí určuje spotřebu energie", "Vlevo zima, vpravo léto")

    def box(x, y, color, title, *rows):
        height = 26 + 15 * len(rows)
        d.add(Rect(x, y - height, 196, height, fillColor=SAND, strokeColor=color, strokeWidth=1.6))
        text(d, x + 98, y - 18, title, 13, color, True, "middle")
        for n, row in enumerate(rows):
            text(d, x + 98, y - 34 - 15 * n, row, 11.5, anchor="middle")

    for x, color, steps in (
        (14, BLUE, (("Venku je chladno", "denní průměr do 15 °C"), ("Dům ztrácí teplo", "přes zdi, okna, střechu", "a větráním"),
                    ("Topení ztrátu doplňuje", "podle nastavené teploty", "a účinnosti kotle"), ("Energie na vytápění", "v Česku 46,8 miliardy kWh", "za rok 2024"))),
        (230, RED, (("Venku je horko", "denní průměr od 24 °C"), ("Byt se zahřívá", "sluncem v oknech", "a teplým vzduchem"),
                    ("Lidé větrají, stíní", "nebo chladí, pokud mají", "klimatizaci"), ("Energie na chlazení", "v Česku 0,2 miliardy kWh", "za rok 2024"))),
    ):
        tops = (362, 298, 219, 140)
        for n, (top, step) in enumerate(zip(tops, steps)):
            box(x, top, color, *step)
            if n < 3:
                arrow(d, x + 98, top - 26 - 15 * (len(step) - 1), x + 98, tops[n + 1] + 2)
    text(d, 14, 52, "Zimní cesta končí spotřebou skoro v každém domě.", 12, bold=True)
    text(d, 14, 34, "Letní cesta končí spotřebou jen tam, kde je klimatizace.", 12, bold=True)
    text(d, 14, 16, "Jinde zůstává horko v bytě a spotřeba ho nezachytí.", 12)
    save(d, "cesta.svg", "Cesta od počasí k energii na vytápění a chlazení",
         "V zimě dům ztrácí teplo a topení je doplňuje. V létě se byt zahřívá a energii spotřebuje jen klimatizace.")


def consumption():
    rows = OWN["domacnosti"]["cesko"]
    years = [int(k) for k in rows]
    d = canvas(560, "Energie českých domácností", "Tři části mají různá měřítka")
    x = scale(2015, 2024, 62, 410)
    parts = (("Vytápění (miliardy kWh)", "vytapeni_twh", BLUE, scale(0, 70, 384, 486), range(0, 61, 20), 0, 496),
             ("Chlazení (miliardy kWh)", "chlazeni_twh", RED, scale(0, 0.25, 216, 318), (0, 0.1, 0.2), 1, 328))
    for label, key, color, y, ticks, digits, head in parts:
        text(d, 14, head, label, 12, color, True)
        yaxis(d, y, ticks, 40, 426, lambda v, n=digits: cz(v, n))
        for year in years:
            value = rows[str(year)][key]
            rect(d, x(year) - 13, y(0), x(year) + 13, y(value), color)
            text(d, x(year), y(0) - 15, str(year), 11, MUTED, anchor="middle")
            if year in (2015, 2021, 2024):
                text(d, x(year), y(value) + 4, cz(value, digits + 1 if key == "vytapeni_twh" else 2), 11.5, color, True, "middle")
    share = DATA["klimatizace_domacnosti_procent"]["roky"]
    y = scale(0, 5, 58, 150)
    x = scale(1997, 2021, 62, 410)
    text(d, 14, 160, "Domácnosti s klimatizací (%)", 12, TEAL, True)
    yaxis(d, y, (0, 2, 4), 40, 426)
    points = [(x(int(k)), y(v)) for k, v in share.items()]
    d.add(PolyLine([c for p in points for c in p], strokeColor=TEAL, strokeWidth=1.4, strokeDashArray=[4, 4]))
    for (px, py), (year, value) in zip(points, share.items()):
        dot(d, px, py, TEAL, 5)
        text(d, px, py + 9, cz(value, 1), 11.5, TEAL, True, "middle")
        text(d, px, 43, year, 11, MUTED, anchor="middle")
    text(d, 14, 22, "Vytápění a chlazení jsou úřední odhady ze šetření a energetické bilance.", 11, MUTED)
    text(d, 14, 8, "Body dole jsou čtyři šetření ČSÚ, čárka mezi nimi jen vede oko.", 11, MUTED)
    save(d, "spotreba.svg", "Vytápění, chlazení a klimatizace v českých domácnostech",
         "Vytápění kleslo z 63,9 miliardy kWh v roce 2021 na 46,8 v roce 2024. Chlazení vzrostlo z 0,05 na 0,22 miliardy. Klimatizaci mělo v roce 2021 3,8 % domácností.")


def groups():
    cold = OWN["chladne_byty_procent"]
    hot = DATA["horko_v_byte_2012_procent"]
    d = canvas(420, "Kdo má doma zimu a kdo horko", "Podíl lidí v Česku v procentech")
    x = scale(0, 30, 178, 408)
    text(d, 14, 354, "Nemohou si dovolit doma dost topit", 12.5, BLUE, True)
    xaxis(d, x, range(0, 31, 10), 164, 344)
    y = 328
    for label, key in (("Všichni", "vsichni"), ("Příjem pod hranicí chudoby", "prijem_pod_hranici_chudoby"), ("Samotní lidé od 65 let", "samotni_65_a_starsi")):
        text(d, 168, y - 20, label, 11.5, anchor="end")
        for n, (year, color) in enumerate((("2021", PALE), ("2023", BLUE), ("2025", TEAL))):
            value = cold[key][year]
            rect(d, x(0), y - 15 * n, x(value), y - 15 * n - 12, color)
            text(d, x(value) + 5, y - 15 * n - 10, f"{cz(value, 1)}  ({year})", 11, bold=year == "2023")
        y -= 58
    text(d, 14, 122, "Mají v létě byt nepříjemně horký (2012)", 12.5, RED, True)
    xaxis(d, x, range(0, 31, 10), 44, 112)
    for y, label, key in ((106, "Všichni", "vsichni"), (84, "Pětina s nejnižšími příjmy", "nejnizsi_petina_prijmu"), (62, "Pětina s nejvyššími příjmy", "nejvyssi_petina_prijmu")):
        text(d, 168, y - 11, label, 11.5, anchor="end")
        rect(d, x(0), y, x(hot[key]), y - 14, RED)
        text(d, x(hot[key]) + 5, y - 11, cz(hot[key], 1), 11.5, bold=True)
    text(d, 14, 8, "Odpovědi lidí ve výběrovém šetření o životních podmínkách.", 11.5, MUTED)
    save(d, "skupiny.svg", "Lidé, kteří si nemohou dovolit topit, a lidé s horkým bytem v létě",
         "Pod hranicí chudoby si v roce 2023 nemohlo dovolit dost topit 16,0 % lidí, ze všech 6,1 %. V létě mělo horký byt 21,8 % lidí.")


def europe():
    rows = OWN["domacnosti"]["zeme_2024"]
    names = ["Řecko", "Itálie", "Španělsko", "Chorvatsko", "Maďarsko", "Francie", "Česko", "Německo", "Rakousko", "Finsko"]
    d = canvas(400, "Energie domácností na jednoho obyvatele", "Rok 2024, kWh na osobu")
    left, right = scale(0, 8000, 96, 250), scale(0, 350, 292, 410)
    text(d, 96, 334, "Vytápění", 12.5, BLUE, True)
    text(d, 292, 334, "Chlazení", 12.5, RED, True)
    xaxis(d, left, (0, 4000, 8000), 48, 326, lambda v: f"{v:,}".replace(",", "\u00a0"))
    xaxis(d, right, (0, 150, 300), 48, 326)
    for n, name in enumerate(names):
        y = 318 - 27 * n
        row, bold = rows[name], name == "Česko"
        text(d, 88, y - 12, name, 12, bold=bold, anchor="end")
        rect(d, left(0), y, left(row["vytapeni_kwh_na_osobu"]), y - 16, BLUE)
        text(d, left(row["vytapeni_kwh_na_osobu"]) + 4, y - 12, f"{row['vytapeni_kwh_na_osobu']:,}".replace(",", "\u00a0"), 11, bold=bold)
        rect(d, right(0), y, right(row["chlazeni_kwh_na_osobu"]), y - 16, RED)
        text(d, right(row["chlazeni_kwh_na_osobu"]) + 4, y - 12, cz(row["chlazeni_kwh_na_osobu"]), 11, bold=bold)
    text(d, 14, 12, "Pozor na měřítka: vpravo je osa asi osmnáctkrát podrobnější než vlevo.", 11.5, MUTED)
    save(d, "evropa.svg", "Vytápění a chlazení domácností v deseti evropských zemích v roce 2024",
         "Česko 4 294 kWh na vytápění a 20 kWh na chlazení na osobu, Řecko 2 039 a 319, Finsko 7 200 a 43.")


def protection():
    p = DATA["ochrana_uspora_energie_procent"]
    d = canvas(420, "O kolik ochrana domu snížila spotřebu", "Úspora v procentech, svislá osa nemá význam")
    x = scale(0, 60, 184, 416)
    xaxis(d, x, range(0, 61, 20), 50, 356)

    def row(y, label, sub):
        text(d, 176, y - 1, label, 12, anchor="end")
        text(d, 176, y - 15, sub, 11, MUTED, anchor="end")

    text(d, 14, 350, "Vytápění", 13, BLUE, True)
    m, a = p["polsko_zmereno"], p["polsko_audit"]
    row(326, "Polsko, 43 domů", "změřeno po zateplení")
    whisker(d, x(m["nejmene"]), x(m["nejvice"]), 322, BLUE)
    dot(d, x(m["prumer"]), 322, BLUE, 6)
    text(d, x(m["prumer"]), 332, cz(m["prumer"], 1), 12, BLUE, True, "middle")
    row(282, "Tytéž polské domy", "slib energetického auditu")
    whisker(d, x(a["nejmene"]), x(a["nejvice"]), 278, MUTED)
    dot(d, x(a["prumer"]), 278, MUTED, 6, True)
    text(d, x(a["prumer"]), 288, cz(a["prumer"], 1), 12, MUTED, True, "middle")
    for y, label, sub, key in ((238, "Anglie a Wales, zdi", "1. a 2. rok", "anglie_dutina_steny"), (194, "Anglie a Wales, půda", "1. a 2. rok", "anglie_puda")):
        row(y, label, sub)
        rect(d, x(0), y + 10, x(p[key]["rok_instalace"]), y - 2, BLUE)
        rect(d, x(0), y - 4, x(p[key]["dalsi_rok"]), y - 16, BLUE)
        text(d, x(p[key]["rok_instalace"]) + 5, y, cz(p[key]["rok_instalace"], 1), 12, BLUE, True)
        text(d, x(p[key]["dalsi_rok"]) + 5, y - 14, cz(p[key]["dalsi_rok"], 1), 12, BLUE, True)
    text(d, 14, 152, "Chlazení, venkovní rolety", 13, RED, True)
    for y, label, sub, key in ((126, "Proti oknu bez stínění", "zkušební domy, USA", "zaluzie_proti_zadnemu_stineni"), (82, "Proti vnitřním žaluziím", "tytéž domy", "zaluzie_proti_vnitrnim")):
        row(y, label, sub)
        rect(d, x(0), y + 6, x(p[key]["uspora"]), y - 12, RED)
        text(d, x(p[key]["uspora"]) + 5, y - 7, f"asi {p[key]['uspora']}", 12, RED, True)
    text(d, 14, 14, "Plné značky: měření. Prázdný bod: výpočet předem. Úsečka: nejmenší a největší dům.", 10.5, MUTED)
    save(d, "ochrana.svg", "Změřený účinek zateplení a venkovního stínění",
         "Zateplené polské domy ušetřily průměrně 30,2 %, audit sliboval 38,4 %. V Anglii a Walesu byla úspora v prvním roce 6,9 % a 4,0 % a rychle slábla. Venkovní rolety snížily chlazení asi o 20 %.")


def development():
    own = OWN["denostupne"]
    rows = {int(k): v for k, v in own["roky"].items()}
    d = canvas(470, "Chlad a horko v Česku od roku 1961", "Průměr 13 stanic, denostupně za rok (°C × den)")
    x = scale(1961, 2025, 50, 418)
    for title, key, color, y, ticks, head, digits in (
        ("Vytápěcí denostupně", "vytapeci", BLUE, scale(0, 4500, 236, 384), range(0, 4001, 1000), 394, 0),
        ("Chladicí denostupně", "chladici", RED, scale(0, 120, 52, 190), range(0, 121, 40), 200, 0),
    ):
        text(d, 14, head, title, 12.5, color, True)
        yaxis(d, y, ticks, 44, 426, lambda v: f"{v:,}".replace(",", "\u00a0"))
        for year, row in rows.items():
            rect(d, x(year) - 2.1, y(0), x(year) + 2.1, y(row[key]), PALE if key == "vytapeci" else HexColor("#e0b4a8"))
            if year % 10 == 0:
                text(d, x(year), y(0) - 15, str(year), 11, MUTED, anchor="middle")
        for period, value in own[key]["prumery"].items():
            a, b = (int(v) for v in period.split("-"))
            if a == 1991:
                b = 2015  # Úsek 1991–2020 se s posledním desetiletím překrývá, kreslíme ho jen k jeho začátku.
            line(d, x(a) - 2, y(value), x(b) + 2, y(value), color, 3)
            label = cz(value) if value < 1000 else f"{round(value):,}".replace(",", "\u00a0")
            middle, up = (x(a) + x(b)) / 2, y(value) + 7
            rect(d, middle - 4 * len(label), up - 3, middle + 4 * len(label), up + 11, WHITE)
            text(d, middle, up, label, 12, color, True, "middle")
    text(d, 14, 20, "Sloupce: jednotlivé roky z měření. Čáry: průměry 1961–1990, 1991–2020 a 2016–2025.", 10.5, MUTED)
    text(d, 14, 6, "Druhá čára je kreslená jen do roku 2015, aby se nekryla s třetí.", 10.5, MUTED)
    save(d, "vyvoj.svg", "Vytápěcí a chladicí denostupně v Česku 1961–2025",
         "Vytápěcí denostupně klesly z průměru 3 651 v letech 1961–1990 na 3 093 v letech 2016–2025. Chladicí stouply z 9 na 38.")


def human():
    own = OWN["podil_cloveka"]["2011-2020"]
    models = own["modely"].values()
    d = canvas(330, "Desetiletí 2011–2020 s vlivem člověka a bez něj", "Průměr 13 českých stanic, denostupně za rok")

    def part(top, title, key, x, ticks, digits):
        real, without = own["skutecnost"][key], own["bez_vlivu_cloveka"][key]
        text(d, 14, top, title, 12.5, bold=True)
        xaxis(d, x, ticks, top - 100, top - 10, lambda v: f"{v:,}".replace(",", "\u00a0"))
        text(d, 100, top - 36, "skutečnost", 12, RED, True, "end")
        dot(d, x(real), top - 32, RED, 7)
        text(d, x(real) + (12 if key == "vytapeci" else 12), top - 36, cz(real) if real < 1000 else f"{round(real):,}".replace(",", "\u00a0"), 13, RED, True)
        text(d, 100, top - 72, "bez vlivu", 12, BLUE, True, "end")
        text(d, 100, top - 86, "člověka", 12, BLUE, True, "end")
        for m in models:
            dot(d, x(m[key]), top - 86, PALE, 3)
        whisker(d, x(without["p5"]), x(without["p95"]), top - 70, BLUE)
        dot(d, x(without["median"]), top - 70, BLUE, 6, True)
        value = without["median"]
        text(d, x(value), top - 58, cz(value) if value < 1000 else f"{round(value):,}".replace(",", "\u00a0"), 13, BLUE, True, "middle")

    part(268, "Vytápěcí denostupně (osa začíná na 3 000)", "vytapeci", scale(3000, 4000, 120, 410), range(3000, 4001, 250), 0)
    part(136, "Chladicí denostupně", "chladici", scale(0, 60, 120, 410), range(0, 61, 20), 0)
    text(d, 14, 5, "Plný bod: měření. Prázdný bod: střed 15 modelů, úsečka 5 až 95 %. Tečky: modely.", 10.5, MUTED)
    save(d, "podil-cloveka.svg", "Vytápěcí a chladicí denostupně v letech 2011–2020 s lidským vlivem a bez něj",
         "Skutečnost 3 164 vytápěcích denostupňů, bez vlivu člověka 3 557 (3 361 až 3 839). Chladicí 43 ve skutečnosti a 19 (12 až 31) bez vlivu člověka.")


def outlook():
    own = OWN["vyhled"]
    names = (("SSP1-2.6", "nízké emise", TEAL), ("SSP2-4.5", "střední emise", BLUE), ("SSP3-7.0", "vysoké emise", BROWN), ("SSP5-8.5", "velmi vysoké emise", RED))
    d = canvas(560, "Výhled pro Česko do konce století", "Denostupně za rok, průměr 13 stanic")
    fmt = lambda v: f"{v:,}".replace(",", "\u00a0")
    for title, key, top, x, ticks, usual in (
        ("Vytápění", "vytapeci", 490, scale(0, 4000, 150, 412), range(0, 4001, 1000), own["vychozi_1991_2020"]["vytapeci"]),
        ("Chlazení", "chladici", 254, scale(0, 600, 150, 412), range(0, 601, 200), own["vychozi_1991_2020"]["chladici"]),
    ):
        text(d, 14, top, title, 13, bold=True)
        xaxis(d, x, ticks, top - 200, top - 22, fmt)
        line(d, x(usual), top - 200, x(usual), top - 14, INK, 2, [5, 4])
        text(d, x(usual) + (4 if key == "chladici" else -4), top - 10, f"1991–2020: {fmt(round(usual))}", 11.5, bold=True, anchor="start" if key == "chladici" else "end")
        for block, (period, label) in enumerate((("2041-2060", "2041–2060"), ("2081-2100", "2081–2100"))):
            y0 = top - 34 - 90 * block
            text(d, 14, y0 + 1, label, 12, MUTED, True)
            for n, (scenario, name, color) in enumerate(names):
                y = y0 - 14 - 17 * n
                row = own[scenario][period][key]
                text(d, 142, y - 4, name, 11.5, color, anchor="end")
                whisker(d, x(row["p5"]), x(row["p95"]), y, color)
                dot(d, x(row["median"]), y, color, 5, True)
    text(d, 14, 22, "Čárkovaně: měření za roky 1991–2020. Prázdné body: střed modelů, úsečka 5 až 95 %.", 10.5, MUTED)
    text(d, 14, 8, "Všechny body jsou výpočet za podmínky daného scénáře, nikoli předpověď.", 10.5, MUTED)
    save(d, "vyhled.svg", "Vytápěcí a chladicí denostupně v Česku podle čtyř scénářů",
         "Při středních emisích vychází na konci století 2 738 vytápěcích (2 417 až 2 953) a 101 chladicích denostupňů (59 až 192), při velmi vysokých 2 129 a 306.")


if __name__ == "__main__":
    for draw in (february, months, straight, path, consumption, groups, europe, protection, development, human, outlook):
        draw()
