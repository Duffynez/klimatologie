"""Vykreslí grafy článku Jak dlouho mohou trvat vlny veder v Evropě?

Všechna čísla čte ze souboru data.json, kde je u každé hodnoty uvedeno místo v původní studii.
Vlastní výpočet (srovnání začátku křivky modelů s měřením) provádí tento skript.
Vyžaduje ReportLab. Spuštění: python3 graf.py
"""

import json
from pathlib import Path

from reportlab.graphics import renderSVG
from reportlab.graphics.shapes import Circle, Drawing, Line, Polygon, Rect, String
from reportlab.lib.colors import HexColor

ROOT = Path(__file__).resolve().parent
DATA = json.loads((ROOT / "data.json").read_text(encoding="utf-8"))
WHITE = HexColor("#ffffff")
INK, MUTED, GRID = [HexColor(v) for v in ("#16383b", "#455c62", "#dce5e2")]
# Oblast má ve všech grafech stejnou barvu: Středomoří červenohnědě, severní a střední Evropa modře.
REGION = {"MED": HexColor("#8f2d1a"), "NEU": HexColor("#2f6f9f"), "CEU": HexColor("#096e73")}
PALE = {"MED": HexColor("#e8c9bf"), "NEU": HexColor("#c4d9e8")}
NAMES = {"MED": "Středomoří", "NEU": "Severní a střední Evropa", "CEU": "Střední Evropa"}
WIDTH = 440


def cz(value, digits=1):
    return f"{value:.{digits}f}".replace(".", ",").replace("-", "−")


def text(d, x, y, value, size=13, color=INK, bold=False, anchor="start"):
    d.add(String(x, y, value, fontName="Helvetica-Bold" if bold else "Helvetica",
                 fontSize=size, fillColor=color, textAnchor=anchor))


def line(d, x1, y1, x2, y2, color=GRID, width=1, dash=None):
    d.add(Line(x1, y1, x2, y2, strokeColor=color, strokeWidth=width, strokeDashArray=dash))


def dot(d, x, y, color, r=4.8):
    d.add(Circle(x, y, r, fillColor=color, strokeColor=None))


def ring(d, x, y, color, r=5):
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


def rate(quantity, region):
    for row in DATA["perkinsGibson2017"]["perDegree"]["rows"]:
        if row[0] == quantity and row[1] == region:
            return row[2:]
    raise KeyError((quantity, region))


LONGEST = "délka nejdelší vlny (dny)"
DAYS = "dny ve vlnách veder za sezónu"


def at_level(quantity, region, warming):
    """Změna odečtená z obrázku 2 při dané úrovni oteplení (medián 27 modelů)."""
    levels = DATA["perkinsGibson2017"]["changeAtLevel"]
    return levels[quantity][region][levels["levels"].index(warming)]


def model_trend(quantity, region):
    """Tempo za desetiletí při naměřeném oteplování: celý první stupeň, jeho první a druhá polovina."""
    trend = DATA["hadcrut5"]["trendPerDecade"]
    half, one = at_level(quantity, region, 0.5), at_level(quantity, region, 1)
    return one * trend, 2 * half * trend, 2 * (one - half) * trend


def main_result():
    curves = DATA["perkinsGibson2017"]["changeAtLevel"]
    levels = curves["levels"]
    d = canvas(620, "O kolik se prodlouží nejdelší vlna veder léta")
    text(d, 14, 574, "A. Prodloužení proti klimatu let 1861–1890, dny", 13, INK, True)
    x = lambda w: 50 + 74 * w
    y = lambda days: 256 + 5 * days
    for tick in range(0, 61, 10):
        line(d, x(0), y(tick), x(5), y(tick))
        text(d, x(0) - 8, y(tick) - 4, str(tick), 11, MUTED, anchor="end")
    for w in range(0, 6):
        line(d, x(w), y(0), x(w), y(0) - 5, MUTED)
        text(d, x(w), y(0) - 18, f"+{w} °C" if w else "0 °C", 11, MUTED, anchor="middle")
    text(d, x(2.5), 220, "Globální oteplení vůči letům 1861–1890", 12, MUTED, anchor="middle")
    for region in ("MED", "NEU"):
        points = list(zip(levels, curves["longestWave"][region]))
        for (w1, v1), (w2, v2) in zip(points, points[1:]):
            line(d, x(w1), y(v1), x(w2), y(v2), REGION[region], 2.6)
        for w, v in points:
            dot(d, x(w), y(v), REGION[region], 5 if w in (2, 4) else 3)
    for w in (2, 4):
        med, neu = at_level("longestWave", "MED", w), at_level("longestWave", "NEU", w)
        text(d, x(w) - 6, y(med) + 10, f"+{med:.0f} dní", 12, REGION["MED"], True, "end")
        text(d, x(w) + 6, y(neu) - 17, f"+{neu:.0f} dní", 12, REGION["NEU"], True)
    line(d, 64, 538, 84, 538, REGION["MED"], 2.6)
    text(d, 90, 534, "Středomoří, medián 27 modelů", 12)
    line(d, 64, 518, 84, 518, REGION["NEU"], 2.6)
    text(d, 90, 514, "Severní a střední Evropa, medián", 12)
    text(d, 14, 186, "B. Průměrné tempo mezi 0,5 a 5 °C, dny na 1 °C", 13, INK, True)
    r = lambda v: 110 + 15 * v
    for tick in range(0, 21, 5):
        line(d, r(tick), 74, r(tick), 172)
        text(d, r(tick), 58, str(tick), 11, MUTED, anchor="middle")
    for i, (region, name) in enumerate((("MED", ["Středomoří"]), ("NEU", ["Severní", "a střední Evropa"]))):
        median, low, high = rate(LONGEST, region)
        yy = 146 - 46 * i
        for j, part in enumerate(name):
            text(d, 14, yy - 4 + 7 * (len(name) - 1) - 14 * j, part, 11, INK, True)
        line(d, r(low), yy, r(high), yy, PALE[region], 10)
        ring(d, r(median), yy, REGION[region], 5)
        text(d, r(median), yy + 10, cz(median), 12, REGION[region], True, "middle")
    text(d, 14, 34, "Pruh v části B: 1. až 99. percentil modelů. Část A rozpětí nemá,", 11, MUTED)
    text(d, 14, 20, "studie ho pro jednotlivé úrovně neuvádí. Část A je náš odečet z obr. 2c,", 11, MUTED)
    text(d, 14, 6, "část B tabulka 1. Perkins-Kirkpatrick a Gibson (2017).", 11, MUTED)
    save(d, "hlavni-vysledek.svg", "Prodloužení nejdelší vlny veder podle globálního oteplení",
         "Při globálním oteplení o 2 °C oproti letům 1861–1890 je nejdelší vlna veder sezóny podle mediánu "
         "27 modelů ve Středomoří asi o 7 dní delší, v severní a střední Evropě asi o 6 dní. Při 4 °C je to asi "
         "30 a 14 dní. Průměrné tempo mezi 0,5 a 5 °C je ve Středomoří 8,5 dne na 1 °C s rozpětím modelů 4 až 17,5, "
         "v severní a střední Evropě 4,2 dne s rozpětím 1,9 až 13.")


def box(d, x, y, w, h, title, lines, color):
    d.add(Rect(x, y, w, h, fillColor=WHITE, strokeColor=color, strokeWidth=1.6, rx=6, ry=6))
    text(d, x + 10, y + h - 18, title, 13, color, True)
    for i, value in enumerate(lines):
        text(d, x + 10, y + h - 35 - 15 * i, value, 12, INK)


def calculation():
    """Schéma: ilustrační denní maxima, místní hranice a určení nejdelší vlny."""
    color = REGION["NEU"]
    d = canvas(560, "Jak se z denních teplot určí délka vlny")
    text(d, 14, 518, "A. Ilustrační léto v jednom poli modelu (vymyšlená čísla)", 13, INK, True)
    days = [27, 29, 31, 32, 30, 28, 31, 33, 34, 33, 32, 31, 29, 27, 26, 28, 31, 32, 31, 28]
    threshold = 30
    x = lambda i: 40 + 19 * i
    y = lambda t: 300 + 18 * (t - 24)
    line(d, x(0) - 8, y(threshold), x(19) + 8, y(threshold), MUTED, 1.4, [4, 3])
    text(d, x(12) + 6, y(threshold) + 19, "hranice:", 11, MUTED)
    text(d, x(12) + 6, y(threshold) + 6, "90. percentil", 11, MUTED)
    runs, start = [], None
    for i, t in enumerate(days + [0]):
        if t > threshold and start is None:
            start = i
        if t <= threshold and start is not None:
            runs.append((start, i - 1))
            start = None
    waves = [r for r in runs if r[1] - r[0] + 1 >= 3]
    longest = max(waves, key=lambda r: r[1] - r[0])
    for a, b in waves:
        fill = color if (a, b) == longest else PALE["NEU"]
        d.add(Rect(x(a) - 8, y(24), x(b) - x(a) + 16, 6, fillColor=fill, strokeColor=None))
    for i, t in enumerate(days):
        line(d, x(i), y(24) + 10, x(i), y(t), GRID, 1)
        if t > threshold:
            dot(d, x(i), y(t), color, 4.2)
        else:
            ring(d, x(i), y(t), MUTED, 3.6)
    text(d, 14, y(24) - 20, "Den 1 až 20. Plné body jsou nad hranicí. Proužek dole označuje vlnu veder.", 11, MUTED)
    text(d, 14, y(24) - 34, "Úsek 3.–4. dne má jen dva dny, vlnou veder není.", 11, MUTED)
    text(d, 14, y(24) - 48, "Vlny: 7.–12. den (6 dní, nejdelší, tmavě) a 17.–19. den (3 dny).", 11, MUTED)
    box(d, 14, 112, 412, 104, "B. Od jednoho léta k číslu v článku",
        ["1. Hranice z let 1861–1890 v témže modelu a poli.", "2. Každé léto: délka nejdelší vlny (dny).",
         "3. Průměr za pět let, kdy model drží danou úroveň oteplení.", "4. Změna proti letům 1861–1890, medián 27 modelů (obr. 2c)."],
        color)
    box(d, 14, 20, 412, 80, "C. Článek",
        ["Prodloužení při dané úrovni čteme z křivky v obr. 2c.", "Sklon z tab. 1 udává jen průměrné tempo na 1 °C."], color)
    save(d, "vypocet.svg", "Schéma určení délky vlny veder",
         "Ilustrační řada dvaceti denních maxim. Dny nad místní hranicí tvoří vlnu veder, jen když jdou nejméně "
         "tři po sobě. Ukázka má dvě vlny, nejdelší trvá šest dní. Z pěti let, kdy model drží danou úroveň "
         "oteplení, se spočítá průměrná délka a z 27 modelů medián její změny proti letům 1861–1890.")


def days_vs_events():
    r = DATA["ruosteenojaJylha2023"]["factorAt2C"]["rows"]
    d = canvas(330, "Dnů ve vlnách přibývá rychleji než vln")
    text(d, 14, 288, "Násobek hodnoty z let 1977–1996 při oteplení o 2,0 °C", 12, MUTED)
    x = lambda f: 170 + 34 * f
    for tick in range(0, 8):
        line(d, x(tick), 70, x(tick), 270)
        text(d, x(tick), 54, f"{tick}×", 11, MUTED, anchor="middle")
    line(d, x(1), 70, x(1), 270, MUTED, 1.4, [3, 3])
    labels = [("Severní Evropa", "dny ve vlnách"), ("Východní Evropa", "dny ve vlnách"),
              ("Jihovýchodní Evropa", "dny ve vlnách"), ("Celá Evropa", "počet vln")]
    for i, (row, (name, what)) in enumerate(zip(r, labels)):
        yy = 240 - 50 * i
        text(d, 14, yy, name, 12, INK, True)
        text(d, 14, yy - 14, what, 11, MUTED)
        low, high = row[2], row[3]
        color = REGION["NEU"] if what != "počet vln" else MUTED
        if high is None:
            line(d, x(low), yy - 5, x(7.3), yy - 5, color, 9)
            d.add(Polygon([x(7.3), yy + 2, x(7.6), yy - 5, x(7.3), yy - 12], fillColor=color, strokeColor=None))
            text(d, x(low) - 6, yy - 9, "více než 6×", 12, INK, True, "end")
        elif high == low:
            line(d, x(low) - 3, yy - 5, x(low) + 3, yy - 5, color, 9)
            text(d, x(low) + 10, yy - 9, f"asi {low}×", 12, INK, True)
        else:
            line(d, x(low), yy - 5, x(high), yy - 5, color, 9)
            text(d, x(high) + 8, yy - 9, f"{low}–{high}×", 12, INK, True)
    text(d, 14, 30, "25 modelů CMIP6, střední emise (SSP2-4.5).", 11, MUTED)
    text(d, 14, 16, "Ruosteenoja a Jylhä (2023), abstrakt a oddíly 3.1 a 5.2.", 11, MUTED)
    save(d, "dny-a-vlny.svg", "Násobek dnů ve vlnách veder a počtu vln při oteplení o 2 °C",
         "Při globálním oteplení o 2,0 °C je dnů ve vlnách veder v severní Evropě třikrát až čtyřikrát více než "
         "v letech 1977–1996, ve východní Evropě asi pětkrát a v jihovýchodní Evropě více než šestkrát. Počet "
         "samostatných vln se v celé Evropě zhruba ztrojnásobí.")


def observed_vs_models():
    """Vlastní srovnání: naměřený trend délky nejdelší vlny a tempo modelů při oteplení od 0 do 1 °C."""
    observed = {row[0]: row[3] for row in DATA["perkinsLewis2020"]["rows"]}
    d = canvas(340, "Naměřené prodlužování a výpočet modelů")
    text(d, 14, 298, "Změna délky nejdelší vlny veder, dny za desetiletí, 1950–2017", 12, MUTED)
    x = lambda v: 170 + 300 * v
    for tick in (0, 0.2, 0.4, 0.6, 0.8):
        line(d, x(tick), 96, x(tick), 284)
        text(d, x(tick), 80, cz(tick), 11, MUTED, anchor="middle")
    layout = (("NEU", "Severní a střední Evropa", 266, (("NEU", "měření, severní Evropa"), ("CEU", "měření, střední Evropa"))),
              ("MED", "Středomoří", 168, (("MED", "měření"),)))
    rows = []
    for region, name, top, measured in layout:
        text(d, 14, top, name, 12, INK, True)
        for j, (key, label) in enumerate(measured):
            yy = top - 20 - 20 * j
            text(d, 14, yy - 4, label, 11, MUTED)
            dot(d, x(observed[key]), yy, REGION[region], 5.5)
            text(d, x(observed[key]) + 10, yy - 4, cz(observed[key], 2), 12, INK, True)
        yy = top - 20 - 20 * len(measured)
        middle, first, second = model_trend("longestWave", region)
        text(d, 14, yy - 4, "modely, 0 až 1 °C", 11, MUTED)
        line(d, x(first), yy, x(second), yy, PALE[region], 9)
        ring(d, x(middle), yy, REGION[region], 5)
        text(d, x(second) + 8, yy - 4, cz(middle, 2), 12, REGION[region], True)
        rows.append((region, middle, first, second, *[observed[key] for key, _ in measured]))
    text(d, 14, 54, "Plný bod: měření (Berkeley Earth). Kroužek: medián 27 modelů, prodloužení", 11, MUTED)
    text(d, 14, 40, "při 1 °C krát oteplování 0,15 °C za desetiletí podle HadCRUT5.", 11, MUTED)
    text(d, 14, 26, "Pruh: totéž pro první a druhou polovinu stupně, ne rozpětí modelů.", 11, MUTED)
    text(d, 14, 12, "Definice vlny shodná, výchozí období hranice různé.", 11, MUTED)
    save(d, "srovnani-s-merenim.svg", "Naměřený trend délky nejdelší vlny veder a trend podle modelů",
         "Nejdelší vlna veder se v letech 1950–2017 prodlužovala v severní Evropě o 0,23 dne za desetiletí a ve střední "
         "Evropě o 0,36 dne. Medián modelů pro obě oblasti dohromady dává při stejném oteplování 0,37 dne. Ve Středomoří je "
         "naměřený trend 0,61 dne za desetiletí, podle modelů 0,53 dne.")
    return rows


def strongest():
    r = DATA["ruosteenojaJylha2023"]["strongestHeatwave"]
    d = canvas(300, "Dřívější výjimečná vlna se stává běžnou")
    text(d, 14, 258, "Roční pravděpodobnost při oteplení o 2,0 °C, %", 12, MUTED)
    x = lambda pct: 170 + 2.3 * pct
    for tick in range(0, 101, 20):
        line(d, x(tick), 80, x(tick), 240)
        text(d, x(tick), 64, str(tick), 11, MUTED, anchor="middle")
    for i, (wave, part, before, low, high) in enumerate(r["rows"]):
        yy = 220 - 38 * i
        text(d, 14, yy - 4, f"{wave[0].upper()}{wave[1:]}, {part}", 12, INK, True)
        color = REGION["MED"] if part == "jih" else REGION["NEU"]
        line(d, x(0), yy, x(low), yy, color, 12)
        if high > low:
            line(d, x(low), yy, x(high), yy, PALE["MED"], 12)
        line(d, x(before), yy - 9, x(before), yy + 9, INK, 2)
        label = f"{low}–{high} %" if high > low else f"asi {low} %"
        text(d, x(high) + 8, yy - 4, label, 12, INK, True)
    text(d, 14, 40, "Svislá čárka: pravděpodobnost v letech 1977–1996 (10 % a 1 %).", 11, MUTED)
    text(d, 14, 26, "25 modelů CMIP6, střední emise (SSP2-4.5). Výpočet, ne měření.", 11, MUTED)
    text(d, 14, 12, "Ruosteenoja a Jylhä (2023), abstrakt.", 11, MUTED)
    save(d, "nejsilnejsi-vlna.svg", "Pravděpodobnost dřívější desetileté a stoleté vlny veder při oteplení o 2 °C",
         "Vlna veder, která v letech 1977–1996 přicházela jednou za deset let, má při oteplení o 2,0 °C každý rok "
         "šanci asi 50 % na severu Evropy a 80 až 90 % na jihu. Vlna, která přicházela jednou za sto let, má "
         "šanci asi 20 % na severu a 60 % na jihu.")


if __name__ == "__main__":
    main_result()
    calculation()
    days_vs_events()
    strongest()
    rows = observed_vs_models()
    for region in ("NEU", "MED"):
        print("prodloužení", region, [(w, at_level("longestWave", region, w)) for w in (1, 1.5, 2, 3, 4)])
        print("dny ve vlnách za desetiletí", region, [round(v, 2) for v in model_trend("heatwaveDays", region)])
    for row in rows:
        print("srovnání", row[0], [round(v, 2) for v in row[1:]])
