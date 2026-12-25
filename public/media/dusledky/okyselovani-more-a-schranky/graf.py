"""Vykreslí grafy článku Okyselování moře a život se schránkami.

Převzatá čísla čte ze souboru data.json, vlastní výpočty ze souboru vypocty.json.
Vyžaduje ReportLab. Spuštění: python3 graf.py
"""

import json
from decimal import ROUND_HALF_UP, Decimal
from pathlib import Path

from reportlab.graphics import renderSVG
from reportlab.graphics.shapes import Circle, Drawing, Line, Polygon, PolyLine, Rect, String
from reportlab.lib.colors import HexColor

ROOT = Path(__file__).resolve().parent
DATA = json.loads((ROOT / "data.json").read_text(encoding="utf-8"))
OWN = json.loads((ROOT / "vypocty.json").read_text(encoding="utf-8"))
WHITE = HexColor("#ffffff")
INK, MUTED, GRID, PALE = [HexColor(v) for v in ("#16383b", "#455c62", "#dce5e2", "#aebfc0")]
TEAL, BLUE, RED, BROWN = [HexColor(v) for v in ("#096e73", "#3e5b7a", "#8f2d1a", "#8a5a2b")]
SAND = HexColor("#f3ece3")
WIDTH = 440


def cz(value, digits=0, sign=False):
    """České desetinné číslo: poloviny zaokrouhluje nahoru, tisíce odděluje mezerou."""
    rounded = Decimal(str(value)).quantize(Decimal(1).scaleb(-digits), ROUND_HALF_UP)
    out = f"{rounded:+,f}" if sign else f"{rounded:,f}"
    return out.replace(",", "\u00a0").replace(".", ",").replace("-", "−")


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



def ybar(d, x0, x1, y, value, color, hollow=False):
    rect(d, x0, y(0), x1, y(value), color, hollow)


def yrange(d, x, low, high, color=INK, width=1.6):
    line(d, x, low, x, high, color, width)
    for v in (low, high):
        line(d, x - 4, v, x + 4, v, color, width)


def hatchery():
    made, usual = DATA["lihen_2008"]["vyroba_2008"], OWN["obvykla_sezona_mld_larev"]
    d = canvas(196, "Larvy z líhně Whiskey Creek v roce 2008", "Miliardy ústřičích larev za sezonu")
    x = scale(0, 10, 128, 384)
    xaxis(d, x, (0, 2, 4, 6, 8, 10), 52, 140)
    for y, label, value, color, hollow in ((104, "rok 2008", made, RED, False), (62, "obvyklá sezona", usual, MUTED, True)):
        rect(d, x(0), y, x(value), y + 26, color, hollow)
        text(d, 118, y + 9, label, 12, bold=not hollow, anchor="end")
        text(d, x(value) + 8, y + 9, ("asi " if hollow else "") + cz(value, 0 if hollow else 1), 13, INK if hollow else RED, True)
    text(d, 14, 10, "Plný pruh je údaj z provozu líhně, prázdný dopočet z podílu 25 %.", 11, MUTED)
    save(d, "lihen-2008.svg", "Výroba ústřičích larev v líhni Whiskey Creek v roce 2008 a v obvyklé sezoně",
         "Vodorovné pruhy. V roce 2008 líheň vyrobila asi 2,5 miliardy larev, tedy čtvrtinu obvyklé sezony. Té odpovídá přibližně 10 miliard.")


def cohorts():
    rows = DATA["ctyri_skupiny"]["skupiny"]
    d = canvas(420, "Voda v líhni a přežití zárodků", "Čtyři skupiny larev podle data vytření")
    centers = (104, 192, 292, 380)
    labels = ("5. srpna 2014", "12. srpna 2014", "28. května 2015", "5. června 2015")
    line(d, 242, 62, 242, 362, GRID, 1.4, [4, 4])

    text(d, 14, 352, "A. Nasycení vody aragonitem", 12, bold=True)
    y = scale(0, 6, 238, 336)
    yaxis(d, y, (0, 2, 4, 6), 48, 428)
    for cx, row in zip(centers, rows):
        for dx, value, color in ((-15, row["nasyceni"][0], RED), (15, row["nasyceni"][1], TEAL)):
            dot(d, cx + dx, y(value), color, 6, hollow=color is TEAL)
            text(d, cx + dx, y(value) - 18, cz(value, 1), 11, color, True, "middle")

    text(d, 14, 206, "B. Zárodky přeživší 48 hodin (%)", 12, bold=True)
    y = scale(0, 110, 84, 194)
    yaxis(d, y, (0, 50, 100), 48, 428)
    for cx, label, row in zip(centers, labels, rows):
        for dx, value, error, color in ((-15, row["preziti"][0], row["chyba"][0], RED), (15, row["preziti"][1], row["chyba"][1], TEAL)):
            ybar(d, cx + dx - 11, cx + dx + 11, y, value, color, hollow=color is TEAL)
            yrange(d, cx + dx, y(max(value - error, 0)), y(min(value + error, 110)))
        text(d, cx, 66, label, 11, anchor="middle")
    dot(d, 20, 42, RED, 6)
    text(d, 32, 38, "voda ze zátoky bez úpravy", 12)
    dot(d, 224, 42, TEAL, 6, hollow=True)
    text(d, 236, 38, "voda upravená sodou", 12)
    text(d, 14, 14, "Úsečky v panelu B ukazují střední chybu průměru.", 11, MUTED)
    save(d, "ctyri-skupiny.svg", "Nasycení vody aragonitem a přežití zárodků ústřic ve čtyřech skupinách z let 2014 a 2015",
         "Bez úpravy a s úpravou přežilo 5. srpna 2014 8 a 89 % zárodků, 12. srpna 2014 39 a 54 %, 28. května 2015 82 a 79 % a 5. června 2015 86 a 96 %. Nasycení neupravené vody bylo 2,3, 1,3, 3,2 a 1,9, upravené kolem 5 až 6.")


def pathway():
    d = canvas(470, "Jak oxid uhličitý oslabí schránku", "Kroky, které na sebe navazují")
    steps = [
        ("Víc CO₂ ve vzduchu", "Část ho pohltí hladina moře.", BROWN),
        ("Kyselejší voda, méně uhličitanů", "Klesá nasycení vody aragonitem.", BLUE),
        ("Dražší stavba první schránky", "Larva na ni má jen zásobu z vajíčka.", TEAL),
        ("Menší, slabší nebo mrtvé larvy", "Dospělí živočichové vydrží víc.", TEAL),
        ("Méně násady a slabší schránky", "V líhních i ve volném moři.", RED),
        ("Menší sklizeň, změny v potravní síti", "Tento krok doložila měření jen zčásti.", RED),
    ]
    helps = {1: ("místní voda", "řasy, řeky, výstup z hloubky"), 2: ("soda v nádrži", "a volba doby vytření"), 3: ("původ rodičů", "a šlechtění"), 4: ("dost potravy", "pomáhá opravovat")}
    top = 408
    for i, (head, note, color) in enumerate(steps):
        y0 = top - 66 * i - 48
        last = i == len(steps) - 1
        d.add(Rect(14, y0, 252, 48, fillColor=WHITE, strokeColor=color, strokeWidth=1.8, strokeDashArray=[5, 4] if last else None))
        text(d, 24, y0 + 28, head, 12.5, bold=True)
        text(d, 24, y0 + 11, note, 11, MUTED)
        if not last:
            line(d, 140, y0, 140, y0 - 12, INK, 1.8)
            d.add(Polygon([135, y0 - 10, 145, y0 - 10, 140, y0 - 18], fillColor=INK, strokeColor=None))
        if i in helps:
            line(d, 266, y0 + 24, 288, y0 + 24, TEAL, 1.6, [4, 3])
            text(d, 294, y0 + 28, helps[i][0], 12, TEAL, True)
            text(d, 294, y0 + 12, helps[i][1], 11, MUTED)
    text(d, 294, 424, "Co krok mění", 11, MUTED)
    save(d, "cesta.svg", "Cesta od oxidu uhličitého ke schránkám a ke sklizni",
         "Šest kroků pod sebou: víc CO₂ ve vzduchu, kyselejší voda s menším nasycením, dražší stavba první schránky, menší nebo mrtvé larvy, méně násady a slabší schránky, menší sklizeň a změny v potravní síti. Poslední krok je čárkovaný, protože ho měření dokládají jen zčásti. Účinek mění místní voda, úprava vody sodou, původ rodičů a potrava.")


def saturation():
    d = canvas(500, "První schránka podle nasycení vody", "Podíl normálně vyvinutých larev po 48 hodinách (%)")
    panels = (("A. Ústřice velká", "ustrice_velka", 278), ("B. Slávka středomořská", "slavka_stredomorska", 82))
    x = scale(0, 6.6, 48, 424)
    for label, key, bottom in panels:
        y = scale(0, 105, bottom, bottom + 140)
        text(d, 14, bottom + 154, label, 12, bold=True)
        yaxis(d, y, (0, 50, 100), 48, 428)
        xaxis(d, x, range(0, 7), bottom, bottom + 140)
        line(d, x(1), bottom, x(1), bottom + 140, INK, 1.4, [5, 4])
        for r in DATA["nasyceni_a_larvy"][key]:
            value, spread = 100 * r["podil_normalnich"], 100 * r["smerodatna_odchylka"]
            color = RED if r["co2_uatm"] > 1000 else TEAL
            line(d, x(r["nasyceni"]), y(max(value - spread, 0)), x(r["nasyceni"]), y(min(value + spread, 105)), PALE, 1.4)
            dot(d, x(r["nasyceni"]), y(value), color, 4.6, hollow=color is TEAL)
    text(d, x(1) + 5, 286, "pod 1 se aragonit rozpouští", 11)
    text(d, 236, 48, "Nasycení vody aragonitem", 12, anchor="middle")
    dot(d, 20, 24, TEAL, 4.6, hollow=True)
    text(d, 30, 20, "CO₂ ve vodě pod 1 000 µatm", 11)
    dot(d, 228, 24, RED, 4.6)
    text(d, 238, 20, "CO₂ ve vodě nad 1 000 µatm", 11)
    save(d, "nasyceni.svg", "Podíl normálně vyvinutých larev ústřice a slávky podle nasycení vody aragonitem",
         "Dva bodové grafy po 32 pokusech. U ústřice velké je při nasycení pod 0,7 normálních průměrně 24 % larev, od 1,4 výš 91 %. U slávky středomořské 3 % a 86 %. Pokusy s málo i hodně CO₂ leží při stejném nasycení podobně vysoko.")


def groups():
    rows = DATA["larvy_a_co2"]["rady"]
    d = canvas(490, "Kdo okyselení snáší hůř", "Pokusy s larvami mlžů")
    text(d, 14, 424, "A. Larvy, které přežily pokus (%)", 12, bold=True)
    x = scale(0, 50, 190, 404)
    xaxis(d, x, (0, 10, 20, 30, 40, 50), 206, 412)
    for i, r in enumerate(rows):
        y0 = 366 - 50 * i
        name, _, second = r["nazev"].partition(" ")
        text(d, 14, y0 + 20, name + (" " + second if len(second) < 14 else ""), 12, bold=True)
        text(d, 14, y0 + 5, second if len(second) >= 14 else "", 11)
        text(d, 14, y0 - 9 if len(second) >= 14 else y0 + 5, f"{r['dny']} dní", 11, MUTED)
        for dy, value, color in ((14, r["preziti"][0], TEAL), (-6, r["preziti"][1], RED)):
            rect(d, x(0), y0 + dy, x(value), y0 + dy + 16, color, hollow=color is TEAL)
            text(d, x(value) + 6, y0 + dy + 4, cz(value, 1 if value % 1 else 0), 11, color, True)
    rect(d, 14, 168, 26, 178, TEAL, hollow=True)
    text(d, 32, 169, "CO₂ blízké dnešku (390–469)", 11)
    rect(d, 216, 168, 228, 178, RED)
    text(d, 234, 169, "vysoký CO₂ (1 294–1 599)", 11)

    text(d, 14, 134, "B. O kolik je menší první schránka slávky jedlé (%)", 12, bold=True)
    x = scale(0, 50, 190, 404)
    xaxis(d, x, (0, 10, 20, 30, 40, 50), 46, 122, lambda v: cz(-v))
    mussels = DATA["slavky_dve_more"]
    for y0, label, note, value in ((90, "Kielský fjord", "voda často bohatá na CO₂", mussels["kielsky_fjord"]), (54, "Severní moře, Sylt", "voda s vyšším pH", mussels["sylt"])):
        rect(d, x(0), y0, x(-value), y0 + 20, BLUE)
        text(d, x(-value) + 6, y0 + 6, cz(value), 12, BLUE, True)
        text(d, 14, y0 + 11, label, 12, bold=True)
        text(d, 14, y0 - 3, note, 11, MUTED)
    text(d, 14, 8, "Panel B srovnává vodu s 2 400 a 390 µatm CO₂.", 11, MUTED)
    save(d, "skupiny.svg", "Přežití larev mlžů při dnešním a vysokém CO₂ a rozdíl mezi slávkami ze dvou moří",
         "Panel A: Mercenaria mercenaria 20 a 6 %, Argopecten irradians 43 a 5,4 %, hřebenatka velká v prvním pokusu 45 a 12 %, ve druhém 18,2 a 3,1 %. Panel B: první schránka slávky z Kielského fjordu se zkrátí o 24 %, ze Severního moře o 38 %.")


def museum():
    own = OWN["schranky_v_case"]
    mussels, micro = own["slavky_tatoosh_zmena_pct"], own["dirkonosci_pacifik_zmena_pct"]
    sea = DATA["schranky_v_case"]["rady"][3]["zmena_pct"]
    rows = [
        ("Slávka jedlá", "Belgie, 1904 až 2016", 57, 57),
        ("Slávka kalifornská", "Tatoosh, od 60. a 70. let", mussels["60. a 70. léta → 2009–2011"], None),
        ("Slávka kalifornská", "Tatoosh, od let 663–1008", mussels["663–1008 → 2009–2011"], None),
        ("Dírkonošci", "Středozemní moře, 20. století", *sea),
        ("Dírkonošci", "Pacifik, od 70. let 19. století", min(micro), max(micro)),
    ]
    d = canvas(330, "Schránky ze sbírek a dnešní schránky", "Změna tloušťky nebo hmotnosti schránky (%)")
    x = scale(-90, 70, 176, 424)
    xaxis(d, x, (-80, -40, 0, 40), 48, 268, lambda v: cz(v, sign=v != 0))
    for i, (name, note, low, high) in enumerate(rows):
        y0 = 244 - 44 * i
        text(d, 14, y0 + 3, name, 12, bold=True)
        text(d, 14, y0 - 11, note, 10.5, MUTED)
        color = TEAL if low > 0 else RED
        if high is None or low == high:
            dot(d, x(low), y0, color, 6)
            text(d, x(low), y0 + 11, cz(low, sign=True), 11, color, True, "middle")
        else:
            line(d, x(low), y0, x(high), y0, color, 7)
            text(d, x(low) - 4, y0 + 9, cz(low, sign=True), 11, color, True, "middle")
            text(d, x(high) + 2, y0 + 9, cz(high, sign=True), 11, color, True, "middle")
    text(d, 14, 8, "Pruh spojuje nejmenší a největší výsledek podle druhu a vzorku.", 11, MUTED)
    save(d, "sbirky.svg", "Změna tloušťky nebo hmotnosti schránek proti starším sbírkám",
         "Belgické slávky mají proti roku 1904 o 57 % více schránky. Slávky z ostrova Tatoosh jsou o 24 % tenčí než v 60. a 70. letech a o 22 % tenčí než v letech 663–1008. Schránky dírkonošců ze Středozemního moře jsou o 7 až 35 % lehčí, v rovníkovém Pacifiku o 10 až 76 % tenčí.")


def france():
    data = {int(y): v / 1000 for y, v in DATA["francie_ustrice"]["roky"].items()}
    changed = DATA["francie_ustrice"]["zmena_metodiky"]
    d = canvas(320, "Ústřice z francouzských chovů", "Tisíce tun za rok, ústřice velká")
    y, x = scale(0, 115, 74, 258), scale(2008, 2024, 62, 412)
    yaxis(d, y, (0, 25, 50, 75, 100), 46, 428)
    for year, value in data.items():
        ybar(d, x(year) - 8, x(year) + 8, y, value, RED if year in (2009, 2010) else PALE)
        if year in changed:
            line(d, x(year) - 11, y(0), x(year) - 11, y(110), INK, 1.4, [4, 3])
        if year in (2008, 2010, 2015, 2018, 2024):
            text(d, x(year), y(value) + 6, cz(value), 12, bold=True, anchor="middle")
        if year % 4 == 0:
            text(d, x(year), 57, str(year), 11, MUTED, anchor="middle")
    rect(d, 14, 30, 24, 40, RED)
    text(d, 30, 31, "první roky po vlně virových úhynů mladých ústřic", 11)
    line(d, 14, 14, 26, 14, INK, 1.4, [4, 3])
    text(d, 30, 10, "změna způsobu sběru dat", 11)
    save(d, "francie.svg", "Roční produkce ústřice velké ve francouzských chovech v letech 2008–2024",
         "Sloupcový graf podle Eurostatu. Produkce klesla ze 104 tisíc tun v roce 2008 na 80 tisíc v roce 2010 a 64 tisíc v roce 2015. V roce 2018 byla 92 tisíc a v roce 2024 80 tisíc tun. V letech 2018, 2023 a 2024 se měnil způsob sběru dat.")


def share():
    d = canvas(500, "Co přidal lidský oxid uhličitý", "Před průmyslovou dobou a dnes")
    text(d, 14, 434, "A. Plovoucí plži s vážně rozpuštěnou schránkou (%)", 12, bold=True)
    y = scale(0, 70, 294, 422)
    yaxis(d, y, (0, 20, 40, 60), 46, 428)
    centers = (98, 190, 290, 382)
    for cx, r in zip(centers, DATA["plovouci_plzi"]["radky"]):
        for dx, value, now in ((-17, r["podil"][0], False), (17, r["podil"][1], True)):
            ybar(d, cx + dx - 14, cx + dx + 14, y, value, RED if now else MUTED, hollow=True)
            text(d, cx + dx, y(value) + 5, cz(value), 12, RED if now else MUTED, True, "middle")
        text(d, cx, 278, f"{r['misto']}", 11, anchor="middle")
        text(d, cx, 264, str(r["rok"]), 11, MUTED, anchor="middle")
    text(d, 14, 228, "B. Larvy, které v pokusu přežily (%)", 12, bold=True)
    y = scale(0, 85, 88, 216)
    yaxis(d, y, (0, 20, 40, 60, 80), 46, 428)
    past = DATA["minulost_a_dnesek"]
    for cx, name, values in ((144, "Mercenaria mercenaria", past["mlz_mercenaria"]), (336, "Argopecten irradians", past["hrebenatka"])):
        for dx, value, now in ((-32, values[0], False), (32, values[1], True)):
            ybar(d, cx + dx - 24, cx + dx + 24, y, value, RED if now else MUTED)
            text(d, cx + dx, y(value) + 5, cz(value), 12, RED if now else MUTED, True, "middle")
        text(d, cx, 72, name, 11, anchor="middle")
    rect(d, 14, 40, 24, 50, MUTED)
    text(d, 30, 41, "předprůmyslová voda", 11)
    rect(d, 176, 40, 186, 50, RED)
    text(d, 192, 41, "voda z doby studie", 11)
    text(d, 14, 14, "Prázdné sloupce jsou výpočet z křivky, plné výsledek pokusu.", 11, MUTED)
    save(d, "podil-cloveka.svg", "Schránky a larvy v předprůmyslové a dnešní vodě",
         "Panel A, výpočet: u pobřeží 39 a 58 % v roce 2011, 36 a 56 % v roce 2013, dál od břehu 8 a 34 %, 12 a 37 %. Panel B, pokus: Mercenaria mercenaria 40 a 20 %, Argopecten irradians 74 a 43 % přeživších larev při 250 a 390 ppm CO₂.")


def outlook():
    d = canvas(480, "Výhled do konce století", "Kyselost moře podle emisí a chov ve Středomoří")
    text(d, 14, 414, "A. Změna pH hladiny oceánu, 2080–2099", 12, bold=True)
    x = scale(-0.5, 0, 168, 404)
    xaxis(d, x, (-0.5, -0.4, -0.3, -0.2, -0.1, 0), 266, 402, lambda v: cz(v, 1))
    ph = DATA["vyhled_ph"]
    rows = [("roky 2015–2024", None, ph["dnes_2015_2024"], None)] + [(k, *v) for k, v in ph["scenare"].items()]
    for i, (label, low, mid, high) in enumerate(rows):
        y0 = 390 - 27 * i
        text(d, 158, y0 - 4, label, 12, bold=i == 0, anchor="end")
        if low is not None:
            whisker(d, x(low), x(high), y0, BLUE)
        dot(d, x(mid), y0, INK if low is None else BLUE, 5, hollow=low is not None)
        text(d, x(mid) + 14, y0 - 4, cz(mid, 2), 11, INK, True)

    text(d, 14, 218, "B. Živočichové, kteří přežili 14 měsíců (%)", 12, bold=True)
    y = scale(0, 100, 92, 206)
    yaxis(d, y, (0, 50, 100), 46, 428)
    thau = DATA["vyhled_thau"]
    for i, cond in enumerate(thau["podminky"]):
        cx = 98 + 94 * i
        for dx, value, color in ((-18, thau["ustrice"][i], TEAL), (18, thau["slavky"][i], RED)):
            if value:
                ybar(d, cx + dx - 15, cx + dx + 15, y, value, color)
            else:
                line(d, cx + dx - 15, y(0) + 1.5, cx + dx + 15, y(0) + 1.5, color, 3)
            text(d, cx + dx if value else cx + 1, y(value) + 6, cz(value) if value else "téměř 0", 11, color, True, "middle" if value else "start")
        text(d, cx, 75, "dnešní voda" if i == 0 else f"voda {cond}", 11.5, bold=True, anchor="middle")
        text(d, cx, 60, "" if i == 0 else f"+{cz(thau['teplota_navic'][i], 1)} °C, pH −{cz(-thau['ph_zmena'][i], 2)}", 10, MUTED, anchor="middle")
    rect(d, 14, 32, 24, 42, TEAL)
    text(d, 30, 33, "ústřice velká", 11)
    rect(d, 130, 32, 140, 42, RED)
    text(d, 146, 33, "slávka středomořská", 11)
    text(d, 14, 10, "Prázdné kroužky jsou modely s jejich rozpětím, sloupce pokus v laguně Thau.", 11, MUTED)
    save(d, "vyhled.svg", "Projekce pH hladiny oceánu a přežití ústřic a slávek v budoucích podmínkách",
         "Panel A: pokles pH proti letům 1870–1899 o 0,11 v letech 2015–2024 a o 0,16 při nízkých, 0,26 při středních, 0,36 při vysokých a 0,44 při velmi vysokých emisích na konci století. Panel B: ústřic přežilo 84 % v dnešních podmínkách i v podmínkách let 2050 a 2075 a 77 % v podmínkách roku 2100. Slávek přežilo 61 % v dnešních podmínkách a v budoucích téměř žádná.")


if __name__ == "__main__":
    hatchery()
    cohorts()
    pathway()
    saturation()
    groups()
    museum()
    france()
    share()
    outlook()
