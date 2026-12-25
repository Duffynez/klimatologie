"""Vykreslí grafy článku Nízká voda a říční plavba.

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


def freight():
    rows = {int(y): v[2] + v[3] for y, v in DATA["naklad_eurostat"]["ctvrtleti_mezinarodni_tis_t"].items()}
    low = {int(y): v[2] + v[3] for y, v in OWN["naklad_a_nizka_voda"]["dny_ve_ctvrtleti"].items()}
    d = canvas(350, "Mezinárodní náklad na českém Labi", "Tisíce tun za červenec až prosinec")
    y, x = scale(0, 720, 66, 290), scale(1997, 2025, 56, 416)
    yaxis(d, y, range(0, 701, 100), 46, 428)
    for year, value in rows.items():
        rect(d, x(year) - 5, y(0), x(year) + 5, y(value), RED if low[year] > 90 else PALE)
        if low[year] > 90 and value < 20:
            line(d, x(year) - 5, y(0) + 1.5, x(year) + 5, y(0) + 1.5, RED, 3)
        if year in (1997, 2003, 2010, 2018, 2025):
            text(d, x(year), 48, str(year), 11, INK if year in (2003, 2018) else MUTED, year in (2003, 2018), "middle")
    for year in (2003, 2010):
        text(d, x(year), y(rows[year]) + 6, cz(rows[year]), 12, RED if low[year] > 90 else MUTED, True, "middle")
    text(d, x(2018), y(0) + 8, "0", 12, RED, True, "middle")
    rect(d, 14, 24, 24, 34, RED)
    text(d, 30, 25, "nízká voda trvala víc než 90 ze 184 dnů", 11)
    rect(d, 254, 24, 264, 34, PALE)
    text(d, 270, 25, "ostatní roky", 11)
    text(d, 14, 6, "Všechny sloupce jsou statistický záznam, ne odhad.", 11, MUTED)
    save(d, "naklad.svg", "Mezinárodní náklad na českém Labi v druhém pololetí let 1997–2025",
         "Sloupcový graf podle Eurostatu. V druhém pololetí 2010 projelo 250 tisíc tun, v suchém roce 2003 106 tisíc tun a v roce 2018 méně než tisíc tun. Celkový pokles probíhal i v letech s dostatkem vody.")


def timeline():
    rain, quarters = OWN["srazky_povodi_labe"]["mesice"], DATA["naklad_eurostat"]["ctvrtleti_mezinarodni_tis_t"]
    d = canvas(530, "Déšť, voda a lodě na Labi", "Leden 2017 až prosinec 2019 na společné ose")
    months = [f"{y}-{m:02d}" for y in (2017, 2018, 2019) for m in range(1, 13)]
    x = scale(0, 36, 50, 426)
    d.add(Rect(x(12 + 5), 40, x(12 + 11) - x(12 + 5), 434, fillColor=SAND, strokeColor=None))

    text(d, 14, 458, "A. Srážky v povodí (% průměru 1991–2020)", 12, bold=True)
    y = scale(0, 220, 336, 448)
    yaxis(d, y, (0, 100, 200), 48, 428)
    for i, month in enumerate(months):
        value = rain[month]["procent_normalu"]
        rect(d, x(i) + 1.5, y(0), x(i + 1) - 1.5, y(value), BROWN if value < 75 else PALE)
    line(d, 48, y(100), 428, y(100), INK, 1.6)

    text(d, 14, 304, "B. Průtok v Děčíně (m³/s)", 12, bold=True)
    y = scale(0, 500, 188, 294)
    yaxis(d, y, (0, 200, 400), 48, 428)
    points = []
    for i, month in enumerate(months):
        points += [x(i + 0.5), y(min(OWN["prehrady"]["prutok_2017_2019_m3s"][month], 500))]
    line(d, 48, y(125), 428, y(125), RED, 1.8, [6, 4])
    d.add(PolyLine(points, strokeColor=BLUE, strokeWidth=2.6))
    text(d, 424, y(125) - 14, "mez 125", 11, RED, True, "end")

    text(d, 14, 158, "C. Mezinárodní náklad (tisíce tun za čtvrtletí)", 12, bold=True)
    y = scale(0, 90, 48, 148)
    yaxis(d, y, (0, 40, 80), 48, 428)
    for k, year in enumerate((2017, 2018, 2019)):
        for q in range(4):
            value = quarters[str(year)][q]
            i = 12 * k + 3 * q
            rect(d, x(i) + 3, y(0), x(i + 3) - 3, y(value), TEAL)
            text(d, x(i + 1.5), y(value) + 5, cz(value), 11, bold=value == 0, anchor="middle")
        for low_end, high_end in ((40, 148), (188, 294), (336, 448)):
            line(d, x(12 * k), low_end, x(12 * k), high_end, MUTED, 0.8)
        text(d, x(12 * k + 6), 26, str(year), 12, bold=True, anchor="middle")
    text(d, 14, 8, "Béžový pás: červen až listopad 2018.", 11, MUTED)
    save(d, "pocasi-a-naklad.svg", "Srážky, průtok Labe a mezinárodní náklad v letech 2017–2019",
         "Tři panely na společné ose. V červenci a srpnu 2018 spadlo 40 a 45 procent obvyklých srážek, průtok v Děčíně klesl pod 125 m³/s od června do listopadu a mezinárodní náklad ve třetím i čtvrtém čtvrtletí byl nulový.")


def pathway():
    d = canvas(500, "Od sucha k prázdné lodi", "Kroky, které na sebe navazují")
    steps = [
        ("Málo deště a teplý vzduch", "Půda i rostliny vracejí víc vody do ovzduší.", BROWN),
        ("Do řeky přitéká méně vody", "V suchu ji živí podzemní voda a přehrady.", BLUE),
        ("Hladina klesá", "Rozhoduje nejmělčí místo na celé trase.", BLUE),
        ("Loď smí naložit méně", "S každým decimetrem ubývá nákladu.", TEAL),
        ("Víc jízd, nebo zastavení", "Pod určitou hloubkou se plavba nevyplatí.", TEAL),
        ("Náklad čeká nebo jede jinudy", "Dražší doprava, menší výroba, méně výletů.", RED),
    ]
    top = 436
    for i, (title, note, color) in enumerate(steps):
        y = top - 68 * i
        d.add(Rect(14, y - 50, 292, 50, rx=5, ry=5, fillColor=WHITE, strokeColor=color, strokeWidth=2))
        text(d, 26, y - 21, title, 13, color, True)
        text(d, 26, y - 38, note, 11)
        if i < len(steps) - 1:
            line(d, 160, y - 50, 160, y - 62, MUTED, 2)
            d.add(Polygon([155, y - 61, 165, y - 61, 160, y - 68], fillColor=MUTED, strokeColor=None))
    for i, (first, second) in {1: ("Přehrady", "vodu přidají"), 2: ("Jezy hladinu", "podrží"), 3: ("Mělčí loď", "unese víc")}.items():
        y = top - 68 * i
        line(d, 306, y - 25, 322, y - 25, TEAL, 1.8, [4, 3])
        d.add(Rect(322, y - 46, 106, 42, rx=5, ry=5, fillColor=SAND, strokeColor=None))
        text(d, 375, y - 21, first, 11, TEAL, True, "middle")
        text(d, 375, y - 36, second, 11, anchor="middle")
    text(d, 14, 14, "Vpravo je to, co následek zmenšuje.", 11, MUTED)
    save(d, "cesta.svg", "Cesta od sucha k omezené říční plavbě",
         "Šest kroků pod sebou: málo deště a teplý vzduch, menší přítok do řeky, pokles hladiny, menší náklad na loď, víc jízd nebo zastavení plavby, zdržený či dražší náklad. Následek zmenšují přehrady, jezy a lodě s menším ponorem.")


def groups():
    data = OWN["naklad_a_nizka_voda"]["skupiny"]
    d = canvas(372, "Náklad podle počtu dnů s nízkou vodou", "Tisíce tun za čtvrtletí, mezinárodní přeprava")
    y = scale(0, 450, 96, 318)
    yaxis(d, y, range(0, 401, 100), 46, 428)
    kinds = [("nejvys_10_dnu", PALE), ("11_az_45_dnu", BLUE), ("vice_nez_45_dnu", RED)]
    for k, (period, rows) in enumerate(data.items()):
        for j, (key, color) in enumerate(kinds):
            row, x = rows[key], 74 + 126 * k + 34 * j
            rect(d, x - 13, y(0), x + 13, y(row["prumer_tis_t"]), color)
            if row["nejmene"] != row["nejvice"]:
                line(d, x, y(row["nejmene"]), x, y(row["nejvice"]), INK, 1.4)
                for v in (row["nejmene"], row["nejvice"]):
                    line(d, x - 4, y(v), x + 4, y(v), INK, 1.4)
            text(d, x, y(0) - 15, cz(row["prumer_tis_t"]), 12, RED if color == RED else INK, True, "middle")
        text(d, 108 + 126 * k, 62, period.replace("-", "–"), 12, bold=True, anchor="middle")
    for x, color, label in ((14, PALE, "nejvýš 10 dnů"), (134, BLUE, "11 až 45 dnů"), (246, RED, "víc než 45 dnů")):
        rect(d, x, 38, x + 10, 48, color)
        text(d, x + 16, 39, label, 11)
    text(d, 14, 20, "Čísla pod osou jsou průměry, úsečky spojují nejmenší a největší čtvrtletí.", 11, MUTED)
    text(d, 14, 5, "V letech 2007–2014 nastalo dlouhé nízké čtvrtletí jen jednou.", 11, MUTED)
    save(d, "naklad-podle-vody.svg", "Mezinárodní náklad na českém Labi podle počtu dnů s nízkou vodou",
         "Tři období. V letech 1997–2006 projelo při nejvýš 10 nízkých dnech 261 tisíc tun za čtvrtletí a při více než 45 dnech 103 tisíc. V letech 2007–2014 to bylo 111 a 24 tisíc, v letech 2015–2025 30 a 1 tisíc tun.")


def ships():
    d = canvas(300, "Kolik nákladu unese loď při nízké vodě", "Tuny při plném a při nejmenším provozním ponoru")
    x = scale(0, 3000, 24, 416)
    for k, ship in enumerate(DATA["lode_van_dorsser2020"]["lode"]):
        top = 226 - 66 * k
        text(d, 24, top + 8, ship["nazev"], 12, bold=True)
        full, low = ship["plny_naklad_t"], ship["nejmensi_naklad_t"]
        rect(d, x(0), top - 14, x(full), top + 1, PALE)
        rect(d, x(0), top - 32, x(low), top - 17, RED)
        inside = full > 2000
        text(d, x(full) - 6 if inside else x(full) + 6, top - 11, f"{cz(full)} t", 12, INK, True, "end" if inside else "start")
        text(d, x(low) + 6, top - 29, f"{cz(low)} t, tedy {cz(100 * low / full)} %", 12, RED, True)
    line(d, x(0), 40, x(0), 240, MUTED, 1.4)
    rect(d, 24, 18, 34, 28, PALE)
    text(d, 40, 19, "plný ponor", 11)
    rect(d, 130, 18, 140, 28, RED)
    text(d, 146, 19, "ponor 1,2 m u menší lodi, 1,4 m u dvou větších", 11)
    save(d, "lode.svg", "Náklad tří typů lodí při plném a nejmenším provozním ponoru",
         "Menší loď uveze 505 tun, při ponoru 1,2 metru 155. Tanker třídy V uveze 2 679 tun, při ponoru 1,4 metru 318. Kontejnerová loď uveze 2 882 tun, při ponoru 1,4 metru 461.")


def reservoirs():
    rows = OWN["prehrady"]
    d = canvas(346, "Labe v Děčíně v nejsušších srpnech", "Průměrný měsíční průtok v m³/s")
    y = scale(0, 140, 70, 286)
    yaxis(d, y, range(0, 126, 25), 46, 428)
    line(d, 46, y(125), 428, y(125), RED, 1.8, [6, 4])
    text(d, 424, y(125) + 5, "mez nízké vody 125", 11, RED, True, "end")
    for k, year in enumerate(rows["nejsussi_srpny"]):
        row, x = rows["srpen"][str(year)], 72 + 47 * k
        rect(d, x - 17, y(0), x - 1, y(row["bez_nadrzi"]), BLUE, hollow=True)
        rect(d, x + 1, y(0), x + 17, y(row["zmereno"]), TEAL)
        text(d, x - 9, y(row["bez_nadrzi"]) + 5, cz(row["bez_nadrzi"]), 11, BLUE, year == 2018, "middle")
        text(d, x + 9, y(row["zmereno"]) + 5, cz(row["zmereno"]), 11, TEAL, year == 2018, "middle")
        text(d, x, 52, str(year), 11, INK, year == 2018, "middle")
    rect(d, 14, 26, 24, 36, BLUE, hollow=True)
    text(d, 30, 27, "odhad bez přehrad a odběrů", 11)
    rect(d, 214, 26, 224, 36, TEAL)
    text(d, 230, 27, "skutečně naměřeno", 11)
    text(d, 14, 8, "Osm srpnů let 1979–2025 s nejmenším průtokem bez přehrad.", 11, MUTED)
    save(d, "prehrady.svg", "Průtok Labe v Děčíně v nejsušších srpnech, naměřený a přepočtený na stav bez přehrad",
         "Osm dvojic sloupců. V srpnu 2018 by bez přehrad teklo 30 m³/s a naměřeno bylo 85, v srpnu 2003 56 a 99. Ani s přehradami průtok v žádném z těchto srpnů nedosáhl 125 m³/s.")


def history():
    days = {int(y): v for y, v in OWN["nizka_voda"]["decin_dny_prutok_nejvys_125"].items()}
    means = OWN["nizka_voda"]["decin_prumer_dnu_za_rok"]
    d = canvas(340, "Dny s nízkou vodou na Labi v Děčíně", "Počet dnů v roce s průtokem nejvýš 125 m³/s")
    y, x = scale(0, 270, 56, 276), scale(1888, 2026, 48, 424)
    yaxis(d, y, range(0, 251, 50), 42, 428)
    for year, value in days.items():
        rect(d, x(year) - 1.05, y(0), x(year) + 1.05, y(value), RED if year in (2018, 2026) else PALE)
    for period, value in means.items():
        a, b = [int(v) for v in period.split("-")]
        line(d, x(a), y(value), x(b), y(value), INK, 2.6)
    for a, label, height in ((1920, "1888–1953: 81", 212), (1972, "1954–1990: 30", 160), (1996, "1991–2014: 37", 118)):
        rect(d, x(a) - 47, y(height) - 4, x(a) + 47, y(height) + 11, WHITE)
        text(d, x(a), y(height), label, 12, bold=True, anchor="middle")
    text(d, x(2015) - 5, y(206), "2015–2026: 106", 12, bold=True, anchor="end")
    text(d, x(2026) + 3, y(days[2026]) + 5, f"2026: {days[2026]}", 12, RED, True, "end")
    text(d, x(2018) - 5, y(days[2018]) - 14, f"2018: {days[2018]}", 12, RED, True, "end")
    for year in (1890, 1920, 1950, 1980, 2010):
        text(d, x(year), 38, str(year), 11, MUTED, anchor="middle")
    text(d, 14, 20, "Vodorovné čáry jsou průměry období. Sloupce jsou z měření.", 11, MUTED)
    text(d, 14, 5, "Rok 2026 do 24. prosince, z neověřených provozních údajů.", 11, MUTED)
    save(d, "vyvoj.svg", "Počet dnů s nízkou vodou na Labi v Děčíně v letech 1888–2026",
         "Sloupce pro každý rok. Průměr let 1888–1953 je 81 dnů, let 1954–1990 30, let 1991–2014 37 a let 2015–2026 106 dnů. V roce 2018 to bylo 199 dnů, v roce 2026 do 24. prosince 252.")


def warming():
    d = canvas(480, "O kolik oteplení zmenšilo průtok", "Rozdíl proti stejnému počasí bez oteplení (%)")
    x = scale(-55, 25, 104, 422)
    for k, (name, label) in enumerate((("Decin", "A. Labe v Děčíně"), ("Lobith", "B. Rýn v Lobithu"))):
        top = 402 - 186 * k
        text(d, 14, top + 14, label, 13, bold=True)
        xaxis(d, x, range(-50, 21, 10), top - 158, top + 4, lambda v: "")
        for i, (year, row) in enumerate(OWN["simulace_kettaren_2026"][name]["obdobi"].items()):
            y = top - 8 - 17.5 * i
            text(d, 14, y - 4, year + ("*" if year == "2026" else ""), 12, bold=year in ("2018", "2026"))
            color = RED if year in ("2018", "2026") else BLUE
            whisker(d, x(row["nejmensi"]), x(row["nejvetsi"]), y, color, 1.8)
            dot(d, x(row["zmena_procent"]), y, color, 4.5, hollow=True)
            text(d, 94, y - 4, cz(row["zmena_procent"], 0, True), 12, color, True, "end")
        for t in range(-40, 21, 20):
            text(d, x(t), top - 173, cz(t, 0, True) if t else "0", 11, MUTED, anchor="middle")
    text(d, 14, 26, "Červen až listopad, *rok 2026 duben až červenec.", 11, MUTED)
    text(d, 14, 10, "Kroužek: průměr pěti výpočtů. Úsečka: nejnižší a nejvyšší z nich.", 11, MUTED)
    save(d, "vliv-oteplovani.svg", "Změna průtoku Labe a Rýna způsobená oteplením v letech 2018–2026 podle simulací",
         "Výsledky modelu. V Děčíně byl průtok od června do listopadu 2018 kvůli oteplení o 4 procenta menší, s rozpětím 7 až 0. V roce 2022 o 35 a od dubna do července 2026 o 12 procent. V Lobithu to bylo 7, 17 a 27 procent.")


def outlook():
    sim = OWN["simulace_kettaren_2026"]
    d = canvas(520, "Nízká voda v teplejším světě", "Výsledky modelů, ne předpověď konkrétního roku")
    text(d, 14, 452, "A. Nejmenší týdenní průtok na konci století (%)", 12, bold=True)
    x = scale(-60, 20, 150, 422)
    xaxis(d, x, range(-60, 21, 20), 316, 440, lambda v: cz(v, 0, True) if v else "0")
    rhine, elbe = DATA["projekce_ryn_mkor2024"], DATA["projekce_labe_kliwas2014"]
    rows = [("Labe, Drážďany", elbe["Drazdany"]["2071-2100"], None, TEAL),
            ("Labe, Brandýs", elbe["Brandys"]["2071-2100"], None, TEAL),
            ("Rýn, Kaub", rhine["Kaub"]["2071-2100"]["cele_rozpeti"], rhine["Kaub"]["2071-2100"]["prunik"], BLUE),
            ("Rýn, Lobith", rhine["Lobith"]["2071-2100"]["cele_rozpeti"], rhine["Lobith"]["2071-2100"]["prunik"], BLUE)]
    for i, (label, wide, core, color) in enumerate(rows):
        y = 426 - 29 * i
        text(d, 14, y - 4, label, 12)
        if core:
            rect(d, x(core[0]), y - 6, x(core[1]), y + 6, PALE)
        whisker(d, x(wide[0]), x(wide[1]), y, color, 2.2)
    text(d, 14, 278, "Labe: střední emise (A1B), proti letům 1961–1990.", 11, MUTED)
    text(d, 14, 263, "Rýn: velmi vysoké emise (RCP8.5), léto, proti 1981–2010.", 11, MUTED)

    text(d, 14, 228, "B. Červenec 2026 v různě teplém světě", 12, bold=True)
    text(d, 14, 212, "Průtok v % hodnoty bez oteplení, stejné proudění vzduchu", 11, MUTED)
    y = scale(0, 120, 56, 196)
    yaxis(d, y, (0, 50, 100), 46, 428)
    for k, (name, label, color) in enumerate((("Decin", "Labe v Děčíně", TEAL), ("Lobith", "Rýn v Lobithu", BLUE))):
        july = sim[name]["cervenec_2026_m3s"]
        for j, (key, short) in enumerate((("PI", "bez"), ("PD", "dnes"), ("2K", "+2 °C"), ("3K", "+3 °C"))):
            value, cx = 100 * july[key] / july["PI"], 76 + 194 * k + 43 * j
            rect(d, cx - 15, y(0), cx + 15, y(value), color, hollow=True)
            text(d, cx, y(value) + 5, cz(value), 12, color, True, "middle")
            text(d, cx, 40, short, 11, anchor="middle")
        text(d, 140 + 194 * k, 24, label, 12, bold=True, anchor="middle")
    text(d, 14, 6, "Prázdné sloupce jsou průměry pěti výpočtů jednoho modelu.", 11, MUTED)
    save(d, "vyhled.svg", "Projekce nízkých průtoků Labe a Rýna",
         "Panel A: nejmenší sedmidenní průtok se má do konce století změnit v Drážďanech o minus 25 až plus 5 procent, v Brandýse o minus 30 až 0, v Kaubu o minus 54 až minus 5 a v Lobithu o minus 53 až minus 6. Panel B: v červenci 2026 by v Děčíně proti světu bez oteplení teklo dnes 79 procent, při oteplení o 2 stupně 69 a o 3 stupně 53. V Lobithu 73, 72 a 59 procent.")


if __name__ == "__main__":
    for draw in (freight, timeline, pathway, groups, ships, reservoirs, history, warming, outlook):
        draw()
