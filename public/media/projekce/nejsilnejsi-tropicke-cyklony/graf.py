"""Vykreslí grafy článku Jaká část tropických cyklon dosáhne v teplejším světě nejvyšších kategorií?

Všechna čísla čte ze souboru data.json, kde je u každé hodnoty uvedeno místo v původní studii.
Vlastní výpočty (změna podílu bouří 4. a 5. kategorie z počtů v práci Knutson a kol. 2015
a ověření podílu v práci Yoshida a kol. 2017) provádí tento skript a vypisuje je.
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
# Každá práce má ve všech grafech stejnou barvu.
STUDY = {
    "knutson2020": HexColor("#16383b"),
    "knutson2015": HexColor("#2f6f9f"),
    "yoshida2017": HexColor("#8f2d1a"),
}
PALE = {"knutson2020": HexColor("#c9d3d4"), "knutson2015": HexColor("#c4d9e8"), "yoshida2017": HexColor("#e8c9bf")}
WARM15, WARM20 = HexColor("#c98a1e"), HexColor("#6b3f8f")
OBS = HexColor("#16383b")
WIDTH = 440


def cz(value, digits=1):
    return f"{value:.{digits}f}".replace(".", ",").replace("-", "−")


def signed(value, digits=0):
    return ("+" if value > 0 else "") + cz(value, digits)


def text(d, x, y, value, size=13, color=INK, bold=False, anchor="start"):
    d.add(String(x, y, value, fontName="Helvetica-Bold" if bold else "Helvetica",
                 fontSize=size, fillColor=color, textAnchor=anchor))


def line(d, x1, y1, x2, y2, color=GRID, width=1, dash=None):
    d.add(Line(x1, y1, x2, y2, strokeColor=color, strokeWidth=width, strokeDashArray=dash))


def dot(d, x, y, color, r=5):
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


def proportion_change(all_pct, cat45_pct):
    """Změna podílu bouří 4. a 5. kategorie ze změny jejich počtu a změny počtu všech bouří, v procentech."""
    return ((1 + cat45_pct / 100) / (1 + all_pct / 100) - 1) * 100


def knutson2015_proportion():
    f = DATA["knutson2015"]["future"]
    return proportion_change(f["allTcPercent"], f["cat45Percent"])


def main_result():
    k20 = DATA["knutson2020"]["proportionCat45"]["median"]
    y17 = DATA["yoshida2017"]["cat45ProportionPercent"]
    k15 = knutson2015_proportion()
    rows = [
        ("knutson2020", "Hodnocení 11 autorů (Knutson a kol. 2020)", "medián studií, oteplení o 2 °C proti 1986–2005", k20),
        ("yoshida2017", "Yoshida a kol. 2017, model 60 km", "oteplení o 4 °C proti předindustriálnímu stavu", y17),
        ("knutson2015", "Knutson a kol. 2015, model 6 km", "střední emise, 2081–2100 proti 2001–2020", k15),
    ]
    d = canvas(330, "Podíl bouří 4. a 5. kategorie roste")
    text(d, 14, 288, "Změna podílu mezi všemi tropickými cyklonami, %", 12, MUTED)
    x = lambda pct: 30 + 6.4 * pct
    for tick in range(0, 61, 10):
        line(d, x(tick), 70, x(tick), 270)
        text(d, x(tick), 54, f"+{tick}" if tick else "0", 11, MUTED, anchor="middle")
    line(d, x(0), 70, x(0), 270, MUTED, 1.4)
    for i, (key, name, condition, value) in enumerate(rows):
        yy = 238 - 64 * i
        text(d, x(0) + 4, yy + 14, name, 12, INK, True)
        text(d, x(0) + 4, yy - 26, condition, 11, MUTED)
        d.add(Rect(x(0), yy - 9, x(value) - x(0), 14, fillColor=STUDY[key], strokeColor=None))
        text(d, x(value) + 6, yy - 6, f"+{cz(value, 0)} %", 13, STUDY[key], True)
    text(d, 14, 34, "Každá hodnota platí jen za uvedené podmínky. Výpočty modelů, ne měření.", 11, MUTED)
    text(d, 14, 20, "Hodnota pro Knutson a kol. 2015 je náš přepočet z počtu bouří (tab. 3).", 11, MUTED)
    save(d, "hlavni-vysledek.svg", "Změna podílu tropických cyklon 4. a 5. kategorie ve třech výpočtech",
         f"Hodnocení Knutson a kol. 2020 uvádí pro oteplení o 2 °C proti letům 1986–2005 medián +{k20} %. "
         f"Model s mřížkou 60 km dává při oteplení o 4 °C +{y17} %. Model s mřížkou 6 km dává při středních "
         f"emisích na konci století +{cz(k15, 0)} %.")
    return k15


def calculation():
    y = DATA["yoshida2017"]
    d = canvas(560, "Jak vzniká změna podílu silných bouří")
    steps = [
        ("1. Zadání", "teplota moře a skleníkové plyny pro současnost a budoucnost"),
        ("2. Model atmosféry", "spočítá počasí na mřížce, zde 60 km, po desítky let"),
        ("3. Hledání bouří", "program najde víry s teplým jádrem a sleduje jejich dráhu"),
        ("4. Kategorie bouře", "nejvyšší vítr za celý život bouře, po opravě podle měření"),
        ("5. Podíl", "bouře 4. a 5. kategorie dělené počtem všech bouří"),
    ]
    for i, (head, body) in enumerate(steps):
        yy = 486 - 44 * i
        d.add(Rect(14, yy - 12, 412, 34, fillColor=WHITE, strokeColor=STUDY["yoshida2017"], strokeWidth=1.2, rx=5, ry=5))
        text(d, 24, yy + 4, head, 12, STUDY["yoshida2017"], True)
        text(d, 24, yy - 8, body, 11, INK)
    text(d, 14, 248, "Příklad: Yoshida a kol. 2017, oteplení o 4 °C", 13, INK, True)
    base_y = 74
    h = lambda v: 1.4 * v
    groups = [("Všechny bouře", 100, 100 + y["allTcPercent"]), ("Bouře 4. a 5. kat.", 100, 100 + y["cat45Percent"])]
    for g, (label, now, future) in enumerate(groups):
        gx = 40 + 190 * g
        d.add(Rect(gx, base_y, 44, h(now), fillColor=PALE["yoshida2017"], strokeColor=None))
        d.add(Rect(gx + 54, base_y, 44, h(future), fillColor=STUDY["yoshida2017"], strokeColor=None))
        text(d, gx + 22, base_y + h(now) + 6, "100", 12, INK, True, "middle")
        text(d, gx + 76, base_y + h(future) + 6, cz(future, 0), 12, STUDY["yoshida2017"], True, "middle")
        text(d, gx + 49, base_y - 16, label, 12, INK, anchor="middle")
        text(d, gx + 22, base_y + 6, "dnes", 10, INK, anchor="middle")
        text(d, gx + 76, base_y + 6, "+4 °C", 10, WHITE, anchor="middle")
    ratio = (100 + y["cat45Percent"]) / (100 + y["allTcPercent"])
    text(d, 14, 34, f"Podíl: {cz(100 + y['cat45Percent'], 0)} / {cz(100 + y['allTcPercent'], 0)} = {cz(ratio, 2)}, tedy o {cz((ratio - 1) * 100, 0)} % vyšší než dnes,", 12, INK, True)
    text(d, 14, 18, "přestože bouří 4. a 5. kategorie ubude. Počty jsou převedeny na index, dnes = 100.", 11, MUTED)
    save(d, "vypocet.svg", "Postup výpočtu a příklad změny podílu silných bouří",
         f"Pět kroků od zadání teploty moře po podíl bouří 4. a 5. kategorie. V příkladu ubude všech bouří o "
         f"{-y['allTcPercent']} % a bouří 4. a 5. kategorie o {-y['cat45Percent']} %, takže jejich podíl vzroste "
         f"asi o {round((ratio - 1) * 100)} %.")
    return ratio


def count_and_share():
    k15f = DATA["knutson2015"]["future"]
    y17 = DATA["yoshida2017"]
    k20 = DATA["knutson2020"]
    groups = [
        ("knutson2015", "Knutson a kol. 2015", [k15f["allTcPercent"], k15f["cat45Percent"], knutson2015_proportion()], None),
        ("yoshida2017", "Yoshida a kol. 2017", [y17["allTcPercent"], y17["cat45Percent"], y17["cat45ProportionPercent"]], None),
        ("knutson2020", "Hodnocení, +2 °C", [k20["tcFrequency"]["median"], None, k20["proportionCat45"]["median"]],
         (k20["tcFrequency"]["low"], k20["tcFrequency"]["high"])),
    ]
    labels = ["všechny bouře", "počet 4. a 5. kat.", "podíl 4. a 5. kat."]
    d = canvas(430, "Počet silných bouří a jejich podíl")
    text(d, 14, 388, "Změna proti výchozímu klimatu dané práce, %", 12, MUTED)
    y0 = 190
    yy = lambda pct: y0 + 2.4 * pct
    for tick in range(-40, 61, 20):
        line(d, 50, yy(tick), 430, yy(tick))
        text(d, 44, yy(tick) - 4, signed(tick), 11, MUTED, anchor="end")
    line(d, 50, yy(0), 430, yy(0), MUTED, 1.4)
    for g, (key, name, values, whisker) in enumerate(groups):
        gx = 64 + 126 * g
        text(d, gx + 48, 36, name, 12, STUDY[key], True, "middle")
        for b, value in enumerate(values):
            bx = gx + 34 * b
            if value is None:
                text(d, bx + 13, yy(0) + 6, "neuv.", 9, MUTED, anchor="middle")
                continue
            fill = STUDY[key] if b == 2 else (PALE[key] if b == 0 else WHITE)
            d.add(Rect(bx, min(yy(0), yy(value)), 26, abs(yy(value) - yy(0)), fillColor=fill,
                       strokeColor=STUDY[key], strokeWidth=1.4))
            label_y = yy(value) + 5 if value > 0 else yy(value) - 14
            if b == 0 and whisker:
                label_y = yy(whisker[0]) - 14
            text(d, bx + 13, label_y, signed(value), 10, INK, True, "middle")
            if b == 0 and whisker:
                line(d, bx + 13, yy(whisker[0]), bx + 13, yy(whisker[1]), INK, 1.4)
                line(d, bx + 7, yy(whisker[0]), bx + 19, yy(whisker[0]), INK, 1.4)
                line(d, bx + 7, yy(whisker[1]), bx + 19, yy(whisker[1]), INK, 1.4)
    for i, (label, style) in enumerate(zip(labels, ("pale", "white", "full"))):
        lx = 60 + 130 * i
        color = STUDY["knutson2015"]
        fill = {"pale": PALE["knutson2015"], "white": WHITE, "full": color}[style]
        d.add(Rect(lx, 360, 12, 12, fillColor=fill, strokeColor=color, strokeWidth=1.4))
        text(d, lx + 18, 361, label, 11)
    text(d, 14, 14, "Úsečka: rozsah odhadů počtu všech bouří v hodnocení (−28 až +22 %).", 11, MUTED)
    save(d, "pocet-a-podil.svg", "Změna počtu všech bouří, počtu bouří 4. a 5. kategorie a jejich podílu",
         "Ve všech třech výpočtech celkový počet bouří klesá a podíl bouří 4. a 5. kategorie roste. "
         "U Knutsona a kol. 2015 přibude bouří 4. a 5. kategorie o 28 %, u Yoshidy a kol. 2017 jich o 13 % "
         "ubude, a jejich podíl přesto vzroste o 30 %.")


def categories():
    w = DATA["wehner2018"]["differences"]["rows"]
    d = canvas(380, "Slabších bouří ubývá, silných přibývá")
    text(d, 14, 338, "Změna počtu bouří za rok proti letům 1996–2015, podle kategorie", 12, MUTED)
    y0 = 200
    yy = lambda v: y0 + 13 * v
    for tick in range(-8, 5, 2):
        line(d, 50, yy(tick), 430, yy(tick))
        text(d, 44, yy(tick) - 4, signed(tick), 11, MUTED, anchor="end")
    line(d, 50, yy(0), 430, yy(0), MUTED, 1.4)
    for i, (cat, v15, s15, v20, s20) in enumerate(w):
        gx = 66 + 60 * i
        for j, (value, sig, color) in enumerate(((v15, s15, WARM15), (v20, s20, WARM20))):
            bx = gx + 20 * j
            d.add(Rect(bx, min(yy(0), yy(value)), 17, max(abs(yy(value) - yy(0)), 1), fillColor=color if sig else WHITE,
                       strokeColor=color, strokeWidth=1.6))
        text(d, gx + 18, 76, cat, 13, INK, True, "middle")
    text(d, 240, 56, "Kategorie bouře, 0 = tropická bouře bez kategorie", 11, MUTED, "middle")
    for i, (label, color) in enumerate((("oteplení o 1,5 °C", WARM15), ("oteplení o 2,0 °C", WARM20))):
        lx = 60 + 170 * i
        d.add(Rect(lx, 304, 12, 12, fillColor=color, strokeColor=color))
        text(d, lx + 18, 305, label, 12)
    d.add(Rect(60, 284, 12, 12, fillColor=WHITE, strokeColor=MUTED, strokeWidth=1.6))
    text(d, 78, 285, "prázdný sloupec: změna není průkazná na hladině 1 %", 11, MUTED)
    text(d, 14, 32, "Model CAM5 s mřížkou 28 km, pokus HAPPI, 60 let pro každou úroveň oteplení.", 11, MUTED)
    text(d, 14, 18, "Výpočet, ne měření. Oteplení je vztaženo k předindustriálnímu stavu.", 11, MUTED)
    save(d, "kategorie.svg", "Změna ročního počtu bouří podle kategorie při oteplení o 1,5 a 2,0 °C",
         "Při oteplení o 2,0 °C ubude za rok 7,2 tropické bouře nultého stupně a přibude 1,4 bouře 4. kategorie "
         "a 1,2 bouře 5. kategorie. Při 1,5 °C přibude 2,1 bouře 4. a 1,2 bouře 5. kategorie.")


def observed():
    k = DATA["kossin2020"]["rows"]
    d = canvas(360, "Podíl silných hurikánů podle družic")
    text(d, 14, 318, "Podíl odhadů síly nad 100 uzly mezi odhady nad 65 uzly", 12, MUTED)
    x = lambda p: 200 + 520 * (p - 0.1)
    for tick in (0.1, 0.2, 0.3, 0.4):
        line(d, x(tick), 50, x(tick), 300)
        text(d, x(tick), 36, cz(tick, 1), 11, MUTED, anchor="middle")
    for i, (name, early, late, trend, sig) in enumerate(k):
        yy = 280 - 34 * i
        text(d, 14, yy - 4, name, 12, INK, i == 0)
        line(d, x(early), yy, x(late), yy, INK, 1.6)
        ring(d, x(early), yy, INK)
        dot(d, x(late), yy, INK)
    ring(d, 20, 18, INK)
    text(d, 30, 14, "1979–1997", 11)
    dot(d, 110, 18, INK)
    text(d, 120, 14, "1998–2017", 11)
    text(d, 200, 14, "Měření ADT-HURSAT, Kossin a kol. 2020", 11, MUTED)
    save(d, "mereni.svg", "Naměřený podíl silných hurikánů v letech 1979–1997 a 1998–2017",
         "V celém světě vzrostl podíl odhadů síly nad 100 uzly z 0,27 na 0,31. Nejvíc v severním Atlantiku, "
         "z 0,18 na 0,34. V severozápadním Pacifiku a severním Indickém oceánu se nezměnil.")


def models_vs_obs():
    rows = DATA["knutson2015"]["present"]["cat45"]
    d = canvas(380, "Kolik bouří 4. a 5. kategorie model vytvoří")
    text(d, 14, 338, "Průměrný počet za rok, 1980–2008", 12, MUTED)
    x = lambda v: 186 + 13.5 * v
    for tick in range(0, 17, 4):
        line(d, x(tick), 50, x(tick), 320)
        text(d, x(tick), 36, str(tick), 11, MUTED, anchor="middle")
    for i, (name, obs, hur, glob) in enumerate(rows):
        yy = 300 - 38 * i
        text(d, 14, yy - 4, name, 12, INK, i == 0)
        d.add(Rect(x(0), yy, x(obs) - x(0), 10, fillColor=OBS, strokeColor=None))
        d.add(Rect(x(0), yy - 12, x(hur) - x(0), 10, fillColor=WHITE, strokeColor=STUDY["knutson2015"], strokeWidth=1.6))
        text(d, x(obs) + 4, yy + 1, cz(obs), 10, OBS, True)
        text(d, x(hur) + 4, yy - 11, cz(hur), 10, STUDY["knutson2015"], True)
    d.add(Rect(14, 12, 12, 10, fillColor=OBS, strokeColor=None))
    text(d, 30, 13, "měření", 11)
    d.add(Rect(84, 12, 12, 10, fillColor=WHITE, strokeColor=STUDY["knutson2015"], strokeWidth=1.6))
    text(d, 100, 13, "model 6 km (globální model 50 km: 0)", 11)
    save(d, "srovnani-s-merenim.svg", "Počet bouří 4. a 5. kategorie v měření a v modelu",
         "V letech 1980–2008 bylo na světě v průměru 15,3 bouře 4. a 5. kategorie za rok, hurikánový model "
         "s mřížkou 6 km jich vytvořil 12,7. Globální model s mřížkou 50 km nevytvořil žádnou.")


def europe():
    h = DATA["haarsma2013"]["hurricaneForceStormsAugOct"]
    d = canvas(230, "Bouře o síle hurikánu u západní Evropy")
    text(d, 14, 188, "Počet za 30 simulovaných sezón srpen až říjen", 12, MUTED)
    x = lambda v: 150 + 18 * v
    for tick in range(0, 15, 2):
        line(d, x(tick), 70, x(tick), 170)
        text(d, x(tick), 56, str(tick), 11, MUTED, anchor="middle")
    for i, (label, value, color) in enumerate((("2002–2006", h["present"], HexColor("#b9d8d6")),
                                               ("2094–2098", h["future"], HexColor("#096e73")))):
        yy = 140 - 44 * i
        text(d, 14, yy, label, 12, INK, True)
        d.add(Rect(x(0), yy - 6, x(value) - x(0), 20, fillColor=color, strokeColor=None))
        text(d, x(value) + 6, yy, str(value), 13, INK, True)
    text(d, 14, 32, "Norsko, Severní moře a Biskajský záliv, vítr nad 32,6 m/s.", 11, MUTED)
    text(d, 14, 18, "Model EC-Earth 25 km, konec století. Haarsma a kol. 2013. Výpočet.", 11, MUTED)
    save(d, "evropa.svg", "Bouře o síle hurikánu u západní Evropy v současném a budoucím klimatu modelu",
         "V 30 simulovaných sezónách současného klimatu vznikly u západní Evropy 2 bouře o síle hurikánu, "
         "v budoucím klimatu 13. Budoucí bouře jsou téměř všechny tropického původu.")


if __name__ == "__main__":
    k15 = main_result()
    ratio = calculation()
    count_and_share()
    categories()
    observed()
    models_vs_obs()
    europe()
    print("Knutson a kol. 2015, změna podílu 4. a 5. kategorie:", round(k15, 1), "%")
    print("Yoshida a kol. 2017, kontrola podílu z počtů:", round((ratio - 1) * 100, 1), "%")
    for name, obs, hur, glob in DATA["knutson2015"]["present"]["cat45"][:1]:
        print("Podíl 4. a 5. kategorie, měření:", round(100 * obs / DATA["knutson2015"]["present"]["allTcGlobal"][0], 1), "%")
        print("Podíl 4. a 5. kategorie, model 6 km:", round(100 * hur / DATA["knutson2015"]["present"]["allTcGlobal"][1], 1), "%")
