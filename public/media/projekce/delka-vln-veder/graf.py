"""Vykreslí grafy článku Jak dlouho mohou trvat vlny veder v Evropě?

Všechna čísla čte ze souboru data.json, kde je u každé hodnoty uvedeno místo v původní studii.
Vlastní výpočty (násobení sklonu úrovní oteplení a srovnání s měřením) provádí tento skript.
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


def projected_lengthening():
    """Vlastní výpočet: sklon na 1 °C krát úroveň oteplení. Vrací tabulku pro text článku."""
    rows = []
    for region in ("NEU", "MED"):
        median, low, high = rate(LONGEST, region)
        for warming in (1.0, 1.5, 2.0, 3.0, 4.0):
            rows.append((region, warming, median * warming, low * warming, high * warming))
    return rows


def main_result():
    d = canvas(470, "O kolik se prodlouží nejdelší vlna veder léta")
    text(d, 14, 428, "Prodloužení proti klimatu let 1861–1890, dny", 12, MUTED)
    x = lambda w: 70 + 85 * w
    y = lambda days: 60 + 4.6 * days
    for tick in range(0, 71, 10):
        line(d, x(0), y(tick), x(4), y(tick))
        text(d, x(0) - 8, y(tick) - 4, str(tick), 11, MUTED, anchor="end")
    for w in range(0, 5):
        line(d, x(w), y(0), x(w), y(0) - 5, MUTED)
        text(d, x(w), y(0) - 18, f"+{w} °C", 11, MUTED, anchor="middle")
    text(d, x(2), 14, "Globální oteplení vůči letům 1861–1890", 12, MUTED, anchor="middle")
    for region in ("MED", "NEU"):
        median, low, high = rate(LONGEST, region)
        d.add(Polygon([x(0), y(0), x(4), y(4 * high), x(4), y(4 * low)],
                      fillColor=PALE[region], fillOpacity=0.55, strokeColor=None))
    for region in ("MED", "NEU"):
        median, low, high = rate(LONGEST, region)
        line(d, x(0), y(0), x(4), y(4 * median), REGION[region], 2.6)
        for w in (1.5, 2.0):
            dot(d, x(w), y(w * median), REGION[region])
    med2 = rate(LONGEST, "MED")[0] * 2
    neu2 = rate(LONGEST, "NEU")[0] * 2
    text(d, x(2) - 6, y(med2) + 10, f"+{med2:.0f} dní", 12, REGION["MED"], True, "end")
    text(d, x(2) + 8, y(neu2) - 16, f"+{cz(neu2)} dne", 12, REGION["NEU"], True)
    line(d, 84, 388, 104, 388, REGION["MED"], 2.6)
    text(d, 110, 384, "Středomoří, medián 27 modelů", 12)
    line(d, 84, 368, 104, 368, REGION["NEU"], 2.6)
    text(d, 110, 364, "Severní a střední Evropa, medián", 12)
    d.add(Rect(84, 342, 9, 10, fillColor=PALE["MED"], strokeColor=None))
    d.add(Rect(95, 342, 9, 10, fillColor=PALE["NEU"], strokeColor=None))
    text(d, 110, 343, "1. až 99. percentil modelů (rozpětí)", 12)
    save(d, "hlavni-vysledek.svg", "Prodloužení nejdelší vlny veder podle globálního oteplení",
         "Při globálním oteplení o 2 °C oproti letům 1861–1890 je nejdelší vlna veder sezóny ve Středomoří podle "
         "mediánu 27 modelů o 17 dní delší, v severní a střední Evropě o 8,4 dne. Rozpětí modelů sahá ve "
         "Středomoří od 8 do 35 dní, v severní a střední Evropě od 3,8 do 26 dní.")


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
         "3. Průměr přes pole oblasti a přes roky úrovně oteplení.", "4. Sklon: změna délky na 1 °C globálního oteplení."],
        color)
    box(d, 14, 20, 412, 80, "C. Článek",
        ["Sklon krát úroveň oteplení = prodloužení proti", "klimatu let 1861–1890 (náš přepočet)."], color)
    save(d, "vypocet.svg", "Schéma určení délky vlny veder",
         "Ilustrační řada dvaceti denních maxim. Dny nad místní hranicí tvoří vlnu veder, jen když jdou nejméně "
         "tři po sobě. Ukázka má dvě vlny, nejdelší trvá šest dní. Ze všech let a modelů se pak spočítá, o kolik se "
         "délka nejdelší vlny mění na jeden stupeň globálního oteplení.")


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
    """Vlastní srovnání: naměřený trend délky nejdelší vlny a trend, který odpovídá sklonu modelů."""
    trend = DATA["hadcrut5"]["trendPerDecade"]
    observed = {row[0]: row[3] for row in DATA["perkinsLewis2020"]["rows"]}
    d = canvas(310, "Naměřené prodlužování a sklon modelů")
    text(d, 14, 268, "Změna délky nejdelší vlny veder, dny za desetiletí, 1950–2017", 12, MUTED)
    x = lambda v: 170 + 85 * v
    for tick in (0, 0.5, 1.0, 1.5, 2.0, 2.5):
        line(d, x(tick), 80, x(tick), 250)
        text(d, x(tick), 64, cz(tick), 11, MUTED, anchor="middle")
    rows = []
    for i, region in enumerate(("NEU", "MED")):
        median, low, high = rate(LONGEST, region)
        yy = 230 - 80 * i
        text(d, 14, yy - 4, NAMES[region] if region == "MED" else "Severní Evropa", 12, INK, True)
        text(d, 14, yy - 34, "měření (Berkeley Earth)", 11, MUTED)
        text(d, 14, yy - 4 - 14, "modely × oteplení", 11, MUTED)
        line(d, x(low * trend), yy - 14, x(high * trend), yy - 14, PALE[region], 9)
        ring(d, x(median * trend), yy - 14, REGION[region], 5)
        text(d, x(high * trend) + 8, yy - 18, cz(median * trend, 2), 12, REGION[region], True)
        dot(d, x(observed[region]), yy - 30, REGION[region], 5.5)
        text(d, x(observed[region]) + 10, yy - 34, cz(observed[region], 2), 12, INK, True)
        rows.append((region, median * trend, low * trend, high * trend, observed[region]))
    text(d, 14, 40, "Plný bod: naměřený trend. Kroužek a pruh: sklon 27 modelů", 11, MUTED)
    text(d, 14, 26, "(medián, 1.–99. percentil) krát globální oteplení 0,15 °C za desetiletí", 11, MUTED)
    text(d, 14, 12, "podle HadCRUT5. Definice vlny shodná, výchozí období hranice různé.", 11, MUTED)
    save(d, "srovnani-s-merenim.svg", "Naměřený trend délky nejdelší vlny veder a trend podle modelů",
         "V severní Evropě se nejdelší vlna veder v letech 1950–2017 prodlužovala o 0,23 dne za desetiletí, "
         "sklon modelů krát naměřené globální oteplení dává 0,62 dne s rozpětím 0,28 až 1,92. Ve Středomoří "
         "je naměřený trend 0,61 dne za desetiletí, podle modelů 1,26 dne s rozpětím 0,59 až 2,59.")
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
    for row in projected_lengthening():
        print("prodloužení", row[0], row[1], [round(v, 2) for v in row[2:]])
    for row in rows:
        print("srovnání", row[0], [round(v, 2) for v in row[1:]])
