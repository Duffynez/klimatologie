"""Vykreslí grafy článku Sucho a odumírání smrků.

Převzatá čísla čte ze souboru data.json, vlastní výpočty ze souboru vypocty.json.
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
TEAL, BLUE, RED, BROWN = [HexColor(v) for v in ("#096e73", "#3e5b7a", "#8f2d1a", "#8a5a2b")]
SAND = HexColor("#f3ece3")
WIDTH = 440


def cz(value, digits=0, sign=False):
    out = f"{value:+.{digits}f}" if sign else f"{value:.{digits}f}"
    return out.replace(".", ",").replace("-", "−")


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


def felling():
    rows = {int(y): r["hmyz"] / 1e6 for y, r in DATA["tezba_csu"]["roky"].items()}
    mean = OWN["tezba"]["prumer_2000_2014_m3"] / 1e6
    d = canvas(330, "Dřevo vytěžené kvůli hmyzu v Česku", "Miliony m³ bez kůry za rok")
    y = scale(0, 28, 46, 266)
    x = scale(2000, 2025, 48, 416)
    yaxis(d, y, range(0, 26, 5), 40, 426)
    for year, value in rows.items():
        rect(d, x(year) - 5.5, y(0), x(year) + 5.5, y(value), RED if 2018 <= year <= 2021 else PALE)
        if year % 5 == 0:
            text(d, x(year), 28, str(year), 11, MUTED, anchor="middle")
    line(d, 40, y(mean), x(2014) + 6, y(mean), INK, 2.4, [6, 4])
    text(d, 46, y(mean) + 62, "Obvyklý stav: průměr", 12, bold=True)
    text(d, 46, y(mean) + 47, f"let 2000–2014 je {cz(mean, 1)}", 12)
    text(d, x(2020), y(rows[2020]) + 6, cz(rows[2020], 1), 12, RED, True, "middle")
    text(d, x(2025), y(rows[2025]) + 6, cz(rows[2025], 1), 12, MUTED, True, "middle")
    text(d, x(2016) - 40, y(17), "2018–2021", 12, RED, True, "middle")
    text(d, x(2016) - 40, y(17) - 15, f"celkem {cz(OWN['tezba']['soucet_2018_2021_m3'] / 1e6, 1)}", 12, anchor="middle")
    text(d, 14, 8, "Všechny sloupce jsou evidovaná těžba podle výkazů majitelů lesů.", 11, MUTED)
    save(d, "tezba.svg", "Dřevo vytěžené kvůli hmyzu v Česku v letech 2000–2025",
         "Sloupcový graf těžby po hmyzu podle ČSÚ. Průměr let 2000–2014 je 1,2 milionu m³, nejvyšší hodnota 26,2 milionu v roce 2020, v roce 2025 klesla na 1,3 milionu.")


def weather():
    normal = DATA["pocasi_chmu"]["normal_1991_2020"]
    met = {int(y): r for y, r in DATA["pocasi_chmu"]["roky"].items()}
    wood = {y: DATA["tezba_csu"]["roky"][str(y)]["hmyz"] / 1e6 for y in met}
    d = canvas(520, "Počasí a těžba po hmyzu v Česku", "Roky 2014–2025 na společné časové ose")
    x = scale(2014, 2025, 64, 412)
    d.add(Rect(x(2018) - 16, 36, x(2020) - x(2018) + 32, 428, fillColor=SAND, strokeColor=None))

    text(d, 14, 448, "A. Srážky, rozdíl proti průměru 1991–2020 (mm)", 12, bold=True)
    y = scale(-200, 120, 328, 436)
    yaxis(d, y, (-200, -100, 0, 100), 48, 426)
    for year, row in met.items():
        value = row["srazky_mm"] - normal["srazky_mm"]
        rect(d, x(year) - 10, y(0), x(year) + 10, y(value), BROWN if value < 0 else BLUE)
        text(d, x(year), y(value) + (4 if value >= 0 else -13), cz(value, 0, True), 11, anchor="middle")

    text(d, 14, 296, "B. Teplota, rozdíl proti průměru 1991–2020 (°C)", 12, bold=True)
    y = scale(-0.6, 2.4, 196, 286)
    yaxis(d, y, (0, 1, 2), 48, 426)
    for year, row in met.items():
        value = row["teplota_c"] - normal["teplota_c"]
        line(d, x(year), y(0), x(year), y(value), INK, 2)
        dot(d, x(year), y(value), INK)
        text(d, x(year), y(value) + (8 if value >= 0 else -17), cz(value, 1, True), 11, anchor="middle")

    text(d, 14, 172, "C. Dřevo vytěžené kvůli hmyzu (miliony m³)", 12, bold=True)
    y = scale(0, 30, 42, 162)
    yaxis(d, y, (0, 10, 20), 48, 426)
    for year, value in wood.items():
        rect(d, x(year) - 10, y(0), x(year) + 10, y(value), RED)
        text(d, x(year), y(value) + 4, cz(value, 1), 11, anchor="middle")
        text(d, x(year), 26, str(year), 11, MUTED, anchor="middle")
    text(d, 14, 8, "Podbarvené jsou roky 2018–2020.", 11, MUTED)
    save(d, "pocasi-a-tezba.svg", "Srážky, teplota a těžba po hmyzu v Česku v letech 2014–2025",
         "Tři grafy pod sebou. Srážky chyběly nejvíc v letech 2015 a 2018, teplo bylo téměř každý rok, těžba po hmyzu vyvrcholila v roce 2020. Suchý rok 2025 nový vzestup nepřinesl.")


def pathway():
    d = canvas(470, "Jak sucho vede k odumření smrku", "Kroky, které v českých lesích rozhodly")

    def box(x0, y0, w, h, head, rows, color, fill=WHITE):
        d.add(Rect(x0, y0, w, h, rx=6, ry=6, fillColor=fill, strokeColor=color, strokeWidth=1.8))
        text(d, x0 + w / 2, y0 + h - 18, head, 12.5, color, True, "middle")
        for i, row in enumerate(rows):
            text(d, x0 + w / 2, y0 + h - 34 - 14 * i, row, 11.5, anchor="middle")

    def arrow(points, color=MUTED):
        d.add(PolyLine([c for p in points for c in p], strokeColor=color, strokeWidth=2))
        (x0, y0), (x1, y1) = points[-2:]
        length = ((x1 - x0) ** 2 + (y1 - y0) ** 2) ** 0.5
        ux, uy = (x1 - x0) / length, (y1 - y0) / length
        d.add(Polygon([x1, y1, x1 - 9 * ux - 5 * uy, y1 - 9 * uy + 5 * ux, x1 - 9 * ux + 5 * uy, y1 - 9 * uy - 5 * ux],
                      fillColor=color, strokeColor=None))

    box(14, 350, 196, 60, "Málo deště", ["půda ztrácí vodu"], BROWN)
    box(230, 350, 196, 60, "Teplo", ["rychlejší výpar i vývoj brouků"], RED)
    arrow([(112, 350), (112, 322)])
    arrow([(328, 350), (328, 322)])
    arrow([(230, 366), (190, 322)])
    box(14, 248, 196, 74, "Oslabený smrk", ["méně pryskyřice a zásob,", "hůř odráží nálet"], BROWN)
    box(230, 248, 196, 74, "Víc kůrovců", ["další pokolení v létě,", "víc brouků na jeden strom"], RED)
    arrow([(112, 248), (170, 216)])
    arrow([(328, 248), (270, 216)])
    box(110, 146, 220, 70, "Úspěšný nálet", ["larvy zničí lýko, strom odumře", "a vylétne z něj nové pokolení"], INK)
    arrow([(330, 180), (410, 180), (410, 248)], RED)
    text(d, 404, 162, "zesílení", 11.5, RED, True, "end")
    arrow([(220, 146), (220, 116)])
    box(60, 22, 320, 94, "Kolik smrků nakonec odumře, určuje les", ["podíl smrku a vzdálenost mezi smrky", "stáří a tloušťka stromů", "stanoviště a zásoba vody v půdě", "včasné odvezení napadených stromů"], TEAL)
    arrow([(14, 285), (4, 285), (4, 180), (110, 180)], BROWN)
    text(d, 12, 196, "při krajním suchu", 11, BROWN)
    text(d, 12, 164, "i bez kůrovce", 11, BROWN)
    save(d, "cesta.svg", "Schéma cesty od sucha k odumření smrku",
         "Málo deště a teplo oslabují smrk, teplo zároveň zrychluje množení kůrovců. Úspěšný nálet dá vzniknout dalším broukům. Konečný počet odumřelých stromů určuje podíl, stáří a rozmístění smrků, stanoviště a péče o les.")


def differences():
    d = canvas(330, "Které smrky byly zasaženy víc", "Dvě studie s různými veličinami")
    x = scale(0, 100, 150, 410)
    text(d, 14, 262, "A. Porosty s kůrovcem podle letního nedostatku vody", 12, bold=True)
    text(d, 14, 247, "Rakouské státní lesy 2009–2016, % porostů", 11, MUTED)
    xaxis(d, x, (0, 25, 50, 75, 100), 166, 238)
    for i, (name, value) in enumerate(DATA["porosty_netherer2019"]["tridy"]):
        y = 225 - 23 * i
        text(d, 142, y - 4, name, 12, anchor="end")
        rect(d, x(0), y - 8, x(value), y + 8, BROWN)
        text(d, x(value) + 6, y - 4, cz(value, 1), 12, bold=True)
    text(d, 14, 118, "B. Smrky tlusté 50 cm, které kůrovce přežijí", 12, bold=True)
    text(d, 14, 103, "Šumava a okolí, odhad modelu, % stromů", 11, MUTED)
    xaxis(d, x, (0, 25, 50, 75, 100), 42, 94)
    for i, (name, value) in enumerate(DATA["stromy_korolyova2022"]["hodnoty"]):
        y = 80 - 24 * i
        text(d, 142, y - 4, name, 11.5, anchor="end")
        rect(d, x(0), y - 8, x(value), y + 8, TEAL, hollow=True)
        text(d, x(value) + 6, y - 4, cz(value), 12, bold=True)
    text(d, 14, 8, "Plné sloupce jsou evidence, prázdné odhad modelu.", 11, MUTED)
    save(d, "rozdily.svg", "Rozdíly mezi smrkovými porosty podle vody",
         "Porosty s nedostatkem vody do 20 mm měly kůrovce v 8,2 % případů, nad 40 mm v 35,0 %. Padesáticentimetrový smrk na nejvlhčím stanovišti přežije podle modelu v 78 % případů, na nejsušším ve 43 %.")


def mixture():
    d = canvas(310, "Smrky odumřelé ve směsi a v čisté smrčině", "Pokus v Durynsku, % smrků za léta 2019–2023")
    x = scale(0, 32, 142, 412)
    xaxis(d, x, (0, 10, 20, 30), 62, 252)
    names = {1: "jen smrk", 2: "2 druhy", 3: "3 druhy", 4: "4 druhy"}
    for i, row in enumerate(DATA["smisene_jactel2025"]["radky"]):
        y = 230 - 46 * i
        text(d, 134, y + 1, names[row["druhu"]], 12, bold=True, anchor="end")
        text(d, 134, y - 13, f"smrku {row['podil_smrku']} %", 11, MUTED, anchor="end")
        if row["druhu"] > 1:
            rect(d, x(0), y - 16, x(row["ocekavano"]), y - 3, MUTED, hollow=True)
            text(d, x(row["ocekavano"]) + 6, y - 14, cz(row["ocekavano"], 1), 11.5, MUTED)
        rect(d, x(0), y, x(row["namereno"]), y + 13, RED)
        text(d, x(row["namereno"]) + 5, y + 2, cz(row["namereno"], 1), 12, bold=True)
    rect(d, 14, 24, 28, 36, RED)
    text(d, 34, 26, "napočítáno", 11.5)
    rect(d, 124, 24, 138, 36, MUTED, hollow=True)
    text(d, 144, 26, "očekávání jen podle nižšího podílu smrku", 11.5)
    text(d, 14, 6, "Čistou smrčinu zastupují jen dvě dílčí plochy.", 11, MUTED)
    save(d, "smiseny-les.svg", "Úmrtnost smrků podle počtu druhů stromů",
         "V čisté smrčině odumřelo 29,2 % smrků, ve směsi dvou druhů 5,4 %, tří 0,8 % a čtyř 1,1 %. Samotnému nižšímu podílu smrku by odpovídalo 14,6, 9,6 a 7,3 %.")


def episodes():
    d = canvas(300, "Kůrovcové kalamity v Česku", "Průměr za jeden rok kalamity, miliony m³")
    x = scale(0, 9, 104, 412)
    xaxis(d, x, (0, 2, 4, 6, 8), 48, 240)
    for i, row in enumerate(DATA["gradace_brazdil2022"]["obdobi"]):
        y = 220 - 37 * i
        text(d, 96, y - 4, row["nazev"], 12, bold=True, anchor="end")
        if row.get("odhad"):
            value, total = 1.0, "8–10 celkem, odhad"
            rect(d, x(0), y - 10, x(value), y + 10, MUTED, hollow=True)
            shown = "0,9–1,0"
        else:
            value, total = row["objem"] / row["roku"], f"{cz(row['objem'], 1)} celkem"
            rect(d, x(0), y - 10, x(value), y + 10, RED if row["objem"] > 10 else BROWN)
            shown = cz(value, 1)
        if value < 5:
            text(d, x(value) + 7, y - 4, shown, 12, bold=True)
            text(d, x(value) + 7 + 8 * len(shown), y - 4, f"({total})", 11.5, MUTED)
        else:
            text(d, x(value) + 7, y - 4, shown, 12, bold=True)
            text(d, x(value) - 8, y - 4, total, 11.5, WHITE, anchor="end")
    text(d, 14, 10, "Plné sloupce jsou výkazy těžby, prázdný sloupec starší odhad.", 11, MUTED)
    save(d, "kalamity.svg", "Srovnání pěti kůrovcových kalamit v českých zemích",
         "Za rok kalamity připadalo v letech 1944–1954 asi 0,9 až 1,0 milionu m³, 1982–1987 1,0, 1992–1995 1,4, 2007–2010 1,7 a 2015–2021 7,9 milionu m³.")


def europe():
    d = canvas(304, "Sucho a neobvyklé odumírání lesů v Evropě", "Pravděpodobnost, že odumře víc lesa než obvykle, %")
    y = scale(0, 100, 76, 246)
    x = {-1: 108, -2: 236, -3: 364}
    yaxis(d, y, (0, 25, 50, 75, 100), 48, 426)
    names = {-1: "mírné sucho", -2: "silné sucho", -3: "krajní sucho"}
    for level, value, low, high in DATA["evropa_senf2020"]["radky"]:
        line(d, x[level], y(low), x[level], y(high), BROWN, 2)
        for v in (low, high):
            line(d, x[level] - 6, y(v), x[level] + 6, y(v), BROWN, 2)
        dot(d, x[level], y(value), BROWN, 6, hollow=True)
        text(d, x[level] + 13, y(value) - 4, cz(value), 13, bold=True)
        text(d, x[level], 56, names[level], 12, bold=True, anchor="middle")
        text(d, x[level], 42, "1 odchylka" if level == -1 else f"{-level} odchylky", 11, MUTED, anchor="middle")
    text(d, 14, 22, "Směrodatné odchylky vodní bilance (březen až červenec) pod průměrem.", 11, MUTED)
    text(d, 14, 8, "Prázdné body jsou odhad modelu ze satelitních dat 1987–2016.", 11, MUTED)
    save(d, "evropa.svg", "Pravděpodobnost nadprůměrného odumírání evropských lesů podle síly sucha",
         "Při vodní bilanci jednu směrodatnou odchylku pod průměrem 43 % (33 až 56), dvě odchylky 56 % (45 až 68), tři odchylky 92 % (84 až 98).")


def warming():
    d = canvas(450, "Stejné proudění vzduchu, jiné klima", "Letní půda v letech 2018–2022 podle modelu")
    names = {"PI": ("bez oteplení", "předprůmyslové"), "PD": ("dnešní", "klima"), "3K": ("teplejší svět", "+3 °C")}
    colors = {"PI": BLUE, "PD": BROWN, "3K": RED}

    def panel(block, x, bottom, top, ticks, digits):
        xaxis(d, x, ticks, bottom, top, lambda v: cz(v, 1 if digits == 2 else 0))
        for i, climate in enumerate(("PI", "PD", "3K")):
            row, y = block[climate], top - 22 - 36 * i
            text(d, 116, y + 1, names[climate][0], 12, bold=True, anchor="end")
            text(d, 116, y - 12, names[climate][1], 11, MUTED, anchor="end")
            rect(d, x(0), y - 9, x(row["prumer"]), y + 9, colors[climate], hollow=True)
            whisker(d, x(row["nejmensi"]), x(row["nejvetsi"]), y, colors[climate])
            yield row, y

    text(d, 14, 380, "A. Česko: voda ve dvou metrech půdy (mm)", 12, bold=True)
    text(d, 14, 365, "Rozdíl proti létům 1980–2017", 11, MUTED)
    x = scale(-70, 0, 132, 416)
    for row, y in panel(OWN["voda_v_pude_cesko_mm"], x, 238, 354, (-60, -40, -20, 0), 1):
        text(d, x(row["nejmensi"]) - 7, y - 4, cz(row["prumer"]), 12, bold=True, anchor="end")
    text(d, 14, 196, "B. Evropa: rozloha půdního sucha (miliony km²)", 12, bold=True)
    text(d, 14, 181, "Zkoumaná oblast má 5,2 milionu km²", 11, MUTED)
    x = scale(0, 1.9, 132, 416)
    for row, y in panel(OWN["rozloha_sucha_evropa_mil_km2"], x, 54, 170, (0, 0.5, 1, 1.5), 2):
        text(d, x(row["nejvetsi"]) + 7, y - 4, cz(row["prumer"], 2), 12, bold=True)
    text(d, 14, 22, "Sloupec je průměr pěti výpočtů, úsečka jejich nejmenší a největší výsledek.", 11, MUTED)
    text(d, 14, 8, "Počet odumřelých smrků v jednotlivých klimatech vyčíslen není.", 11, MUTED)
    save(d, "vliv-oteplovani.svg", "Půdní sucho let 2018–2022 v klimatu bez oteplení, v dnešním a v teplejším",
         "V Česku by ve dvou metrech půdy v létě chybělo 15 mm vody bez oteplení, 28 mm v dnešním klimatu a 52 mm ve světě teplejším o 3 °C. V Evropě by sucho zasáhlo 0,29, 0,63 a 1,49 milionu km².")


def outlook():
    d = canvas(480, "Výhled do konce století", "Projekce dvou studií, každá s jinou veličinou")
    colors = {"RCP2.6": TEAL, "RCP4.5": BLUE, "RCP8.5": RED}
    emissions = {"RCP2.6": "nízké", "RCP4.5": "střední", "RCP8.5": "velmi vysoké"}  # Názvy scénářů jako v textu.
    text(d, 14, 412, "A. Česká krajina: roky s vysušujícím vzduchem", 12, bold=True)
    text(d, 14, 397, "% roků nad mezí pro vznik kalamity, podle budoucích emisí", 11, MUTED)
    x = scale(0, 100, 150, 414)
    xaxis(d, x, (0, 25, 50, 75, 100), 252, 388)
    for i, (period, scenario, value, low, high) in enumerate(DATA["vyhled_das2025"]["radky"]):
        y = 375 - 26 * i
        text(d, 68, y - 4, period, 11, anchor="end")
        text(d, 144, y - 4, emissions.get(scenario, scenario), 11.5, colors.get(scenario, INK), True, "end")
        if low is None:
            dot(d, x(value), y, INK)
            text(d, x(value) + 10, y - 4, cz(value), 12, bold=True)
        else:
            whisker(d, x(low), x(high), y, colors[scenario])
            dot(d, x(value), y, colors[scenario], 5.5, hollow=True)
            text(d, x(high) + 8, y - 4, cz(value), 12, bold=True)
    text(d, 14, 206, "B. Evropa: les narušený kůrovcem", 12, bold=True)
    text(d, 14, 191, "Tisíce hektarů za rok, podle budoucích emisí", 11, MUTED)
    x = scale(0, 70, 150, 414)
    xaxis(d, x, (0, 20, 40, 60), 62, 182)
    for i, (period, scenario, value, margin) in enumerate(DATA["vyhled_grunig2026"]["radky"]):
        y = 167 - 28 * i
        text(d, 68, y - 4, period, 11, anchor="end")
        text(d, 144, y - 4, emissions.get(scenario, scenario), 11.5, colors.get(scenario, INK), True, "end")
        rect(d, x(0), y - 9, x(value), y + 9, colors.get(scenario, INK), hollow=margin is not None)
        if margin is not None:
            whisker(d, x(value - margin), x(value + margin), y, colors[scenario])
        text(d, x(value + (margin or 0)) + 8, y - 4, cz(value), 12, bold=True)
    text(d, 14, 24, "Plné značky jsou měření, prázdné projekce. Úsečky v A ukazují nejnižší", 11, MUTED)
    text(d, 14, 10, "a nejvyšší ze 14 klimatických modelů, v B rozmezí uvedené autory.", 11, MUTED)
    save(d, "vyhled.svg", "Výhled podmínek pro odumírání smrků",
         "Mez vysušení vzduchu v české krajině nepřekročil v letech 1961–1990 žádný rok. V letech 2071–2100 ji překročí 19 % roků při středních a 46 % při velmi vysokých emisích. Kůrovec v Evropě zasáhne na konci století 34, 41 a 59 tisíc hektarů ročně při nízkých, středních a velmi vysokých emisích proti 32 tisícům v letech 1986–2020.")


for draw in (felling, weather, pathway, differences, mixture, episodes, europe, warming, outlook):
    draw()
