"""Vykreslí grafy článku Jak se do konce století změní letní průtok řek napájených sněhem?

Všechna čísla čte ze souboru data.json, kde je u každé hodnoty uvedeno místo v původní studii.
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
SNOW, RAIN, OBS = [HexColor(v) for v in ("#2f6f9f", "#8a5a2b", "#16383b")]
# Stejný scénář má ve všech grafech stejnou barvu a stejný název jako v textu.
SCENARIO = {
    "RCP2.6": HexColor("#096e73"),
    "RCP4.5": HexColor("#3e5b7a"),
    "RCP8.5": HexColor("#8f2d1a"),
}
NAMES = DATA["scenarios"]
WIDTH = 440


def cz(value, digits=0, sign=False):
    out = f"{value:+.{digits}f}" if sign else f"{value:.{digits}f}"
    return out.replace(".", ",").replace("-", "−")


def text(d, x, y, value, size=13, color=INK, bold=False, anchor="start"):
    d.add(String(x, y, value, fontName="Helvetica-Bold" if bold else "Helvetica",
                 fontSize=size, fillColor=color, textAnchor=anchor))


def line(d, x1, y1, x2, y2, color=GRID, width=1, dash=None):
    d.add(Line(x1, y1, x2, y2, strokeColor=color, strokeWidth=width, strokeDashArray=dash))


def dot(d, x, y, color, r=5):
    d.add(Circle(x, y, r, fillColor=color, strokeColor=None))


def ring(d, x, y, color, r=5.5):
    d.add(Circle(x, y, r, fillColor=WHITE, strokeColor=color, strokeWidth=2))


def bar(d, x0, x1, y, height, color, hollow=False):
    left, right = min(x0, x1), max(x0, x1)
    d.add(Rect(left, y - height / 2, right - left, height,
               fillColor=WHITE if hollow else color, strokeColor=color if hollow else None, strokeWidth=2))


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


def axis(d, x, ticks, bottom, top, label_y, fmt=lambda t: f"{cz(t, sign=t != 0)} %"):
    for tick in ticks:
        line(d, x(tick), bottom, x(tick), top, MUTED if tick == 0 else GRID, 1.4 if tick == 0 else 1)
        text(d, x(tick), label_y, fmt(tick), 11, MUTED, anchor="middle")


def name(scenario):
    value = NAMES[scenario]
    return value[0].upper() + value[1:]


def scale(lo, hi, left=190, right=410):
    return lambda pct: left + (pct - lo) * (right - left) / (hi - lo)


def value_label(d, x, value, y, digits=0, size=11):
    """Popisek hodnoty stojí vždy za koncem sloupce na straně od nuly, nebo za nulou u záporných hodnot."""
    if value >= 0:
        text(d, x(value) + 6, y - 4, f"{cz(value, digits, sign=True)} %", size, INK, True)
    else:
        text(d, x(0) + 6, y - 4, f"{cz(value, digits)} %", size, INK, True)


def main_result():
    """Hlavní graf: úbytek sněhu v Česku a změna letního průtoku ve Švýcarsku podle scénáře."""
    j = DATA["jenicek2021"]
    m = DATA["muelchi2021regime"]["summerChangeAllCatchments"]
    snow = j["snowByScenario2070to2099"]["SWEmaxChange_percent"]
    chain = j["snowChainRange2070to2099"]
    d = canvas(520, "Sněhu ubude výrazně, letní průtok méně")
    text(d, 14, 476, "Změna 2070–2099 oproti výchozímu období, v procentech", 12, MUTED)
    x = scale(-80, 20, 170, 420)

    text(d, 14, 446, "A. Česko, 59 horských povodí", 13, INK, True)
    text(d, 14, 430, "Největší zásoba vody ve sněhu, oproti 1980–2005", 12, MUTED)
    axis(d, x, range(-80, 1, 20), 300, 418, 286)
    line(d, x(chain["mostSnowPoorChain_percent"]), 400, x(chain["mostSnowRichChain_percent"]), 400, GRID, 9)
    text(d, 14, 402, "Rozpětí řetězců", 12)
    text(d, 14, 389, f"{cz(chain['mostSnowPoorChain_percent'])} až {cz(chain['mostSnowRichChain_percent'])} %", 11, MUTED)
    for i, scenario in enumerate(("RCP2.6", "RCP8.5")):
        y = 366 - 36 * i
        chains = j["setup"]["chainsByScenario"][scenario]
        text(d, 14, y + 2, name(scenario), 12)
        text(d, 14, y - 12, f"{chains} {'řetězec' if chains == 1 else 'řetězců'}", 11, MUTED)
        bar(d, x(0), x(snow[scenario]), y, 16, SCENARIO[scenario])
        value_label(d, x, snow[scenario], y, size=12)
    text(d, 14, 262, "Střední emise: studie číslo uvádí jen v obrázku.", 11, MUTED)

    text(d, 14, 228, "B. Švýcarsko, 93 povodí", 13, INK, True)
    text(d, 14, 212, "Průměrný průtok v červnu až srpnu, oproti 1981–2010", 12, MUTED)
    axis(d, x, range(-80, 1, 20), 92, 200, 78)
    for i, scenario in enumerate(("RCP2.6", "RCP8.5")):
        y = 176 - 44 * i
        row = m[scenario]
        chains = DATA["muelchi2021regime"]["setup"]["chains"][scenario]
        text(d, 14, y + 2, name(scenario), 12)
        text(d, 14, y - 12, f"{chains} řetězců", 11, MUTED)
        line(d, x(row["min"]), y - 14, x(row["max"]), y - 14, SCENARIO[scenario], 2)
        line(d, x(row["min"]), y - 18, x(row["min"]), y - 10, SCENARIO[scenario], 2)
        line(d, x(row["max"]), y - 18, x(row["max"]), y - 10, SCENARIO[scenario], 2)
        bar(d, x(0), x(row["mean"]), y, 14, SCENARIO[scenario])
        value_label(d, x, row["mean"], y, size=12)
    text(d, 14, 46, "Sloupec: průměr přes povodí. Tenká čára: rozpětí mezi povodími", 11, MUTED)
    text(d, 14, 32, f"({cz(m['RCP2.6']['min'])} až {cz(m['RCP2.6']['max'], sign=True)} % a "
                    f"{cz(m['RCP8.5']['min'])} až {cz(m['RCP8.5']['max'])} %).", 11, MUTED)
    text(d, 14, 14, "Jeníček a kol. (2021), oddíly 3.1 a 5. Muelchi a kol. (2021a), oddíl 4.1.", 11, MUTED)
    save(d, "hlavni-vysledek.svg", "Úbytek sněhu v Česku a změna letního průtoku ve Švýcarsku podle scénáře",
         "V 59 českých horských povodích se do let 2070–2099 zmenší největší zásoba vody ve sněhu o 29 % při nízkých "
         "a o 68 % při velmi vysokých emisích, mezi klimatickými řetězci o 13 až 76 %. V 93 švýcarských povodích klesne "
         "průměrný průtok v červnu až srpnu o 6 % při nízkých emisích (v jednotlivých povodích od −26 do +4 %) "
         "a o 35 % při velmi vysokých emisích (od −59 do −16 %).")


def box(d, x, y, w, h, title, lines, color):
    d.add(Rect(x, y, w, h, fillColor=WHITE, strokeColor=color, strokeWidth=1.6, rx=6, ry=6))
    text(d, x + 10, y + h - 18, title, 13, color, True)
    for i, value in enumerate(lines):
        text(d, x + 10, y + h - 35 - 15 * i, value, 12, INK)


def arrow(d, x, top, bottom):
    line(d, x, top, x, bottom + 6, MUTED, 1.6)
    d.add(Polygon([x, bottom, x - 5, bottom + 8, x + 5, bottom + 8], fillColor=MUTED, strokeColor=None))


def calculation():
    s = DATA["jenicek2021"]["setup"]
    teal = SCENARIO["RCP2.6"]
    d = canvas(640, "Cesta od emisí k průtoku v jednom povodí")
    box(d, 14, 538, 412, 64, "1. Zadání: emisní scénář",
        ["Nízké, střední a velmi vysoké emise (RCP2.6,", "RCP4.5, RCP8.5) do roku 2100."], teal)
    arrow(d, 220, 538, 518)
    box(d, 14, 424, 412, 94, "2. Klimatické modely",
        ["4 globální modely předají okrajové podmínky", "6 regionálním modelům EURO-CORDEX.",
         f"Vznikne {s['climateChains']} řetězců: "
         f"{s['chainsByScenario']['RCP2.6']} + {s['chainsByScenario']['RCP4.5']} + {s['chainsByScenario']['RCP8.5']} podle scénáře.",
         "Výstup: denní srážky a teplota."], teal)
    arrow(d, 220, 424, 404)
    box(d, 14, 324, 412, 80, "3. Oprava podle měření",
        ["Denní srážky a teploty modelů se statisticky", "opraví podle měření stanic ČHMÚ,",
         "zvlášť pro teplou a chladnou část roku."], teal)
    arrow(d, 220, 324, 304)
    box(d, 14, 194, 412, 110, "4. Hydrologický model HBV-light",
        ["Každý den: srážky → sníh nebo déšť,", "tání podle teploty, voda v půdě,",
         "zásobník podzemní vody → průtok.", f"Nastaven na měření {s['calibration']},",
         f"ověřen na letech {s['validation']}, 100 nastavení."], teal)
    arrow(d, 220, 194, 174)
    box(d, 14, 40, 412, 134, "5. Ukazatele a rozdíl období",
        ["největší zásoba vody ve sněhu, den odtání,", "průtok v červnu až srpnu,",
         "základní odtok z podzemní vody,", "nedostatek vody pod letní hranicí.",
         "Průměr 2070–2099 minus průměr 1980–2005,", "vyjádřený v procentech výchozího stavu."], teal)
    text(d, 14, 14, "Postup podle oddílu 2 studie Jeníček a kol. (2021).", 11, MUTED)
    save(d, "vypocet.svg", "Schéma výpočtu projekce sněhu a průtoku",
         "Emisní scénář řídí globální a regionální klimatický model. Jejich denní srážky a teploty se opraví podle "
         "měření stanic v letech 1980–2005 a vstoupí do hydrologického modelu HBV-light, který počítá sníh, vodu "
         "v půdě a průtok. Výsledkem je rozdíl ukazatelů mezi lety 2070–2099 a 1980–2005.")


def snow_and_rain():
    rows = DATA["jenicekLedvinka2020"]["catchmentCounts"]["rows"]
    total = DATA["jenicekLedvinka2020"]["catchmentCounts"]["total"]
    d = canvas(420, "Letní voda víc závisí na dešti než na sněhu")
    text(d, 14, 378, f"Počet z {total} českých povodí, výpočet pro roky 1980–2014", 12, MUTED)
    x = lambda n: 30 + 6.2 * n
    for tick in range(0, 61, 10):
        line(d, x(tick), 64, x(tick), 356)
        text(d, x(tick), 48, str(tick), 11, MUTED, anchor="middle")
    text(d, x(30), 32, "počet povodí", 12, MUTED, anchor="middle")
    line(d, x(total), 64, x(total), 356, MUTED, 1.2, [3, 3])
    colors = [SNOW, SNOW, SNOW, RAIN, SNOW]
    for i, row in enumerate(rows):
        y = 336 - 58 * i
        text(d, 30, y + 6, row["label"], 12)
        bar(d, x(0), x(row["count"]), y - 10, 14, colors[i], hollow=i == 4)
        text(d, x(row["count"]) + 6, y - 14, str(row["count"]), 12, INK, True)
    text(d, 14, 12, "Modrá: vliv sněhu, hnědá: vliv letních srážek, obrys: pokus s deštěm místo sněhu.", 10, MUTED)
    save(d, "snih-a-dest.svg", "Jak zásoba sněhu a letní srážky ovlivnily letní odtok v 59 českých povodích",
         "Po zimách chudých na sníh měl nižší letní základní odtok 42 z 59 povodí a větší letní nedostatek vody 47 povodí. "
         "Podprůměrná zásoba sněhu šla s podprůměrným základním odtokem ve 40 povodích, podprůměrné letní srážky v 58. "
         "Když v modelu místo sněhu pršelo, letní nedostatek vody vzrostl jen ve 34 povodích.")


def elevation():
    e = DATA["muelchi2021regime"]["byElevation"]
    d = canvas(500, "Výše v horách: méně vody v létě, víc v zimě")
    text(d, 14, 458, "Švýcarsko, změna 2070–2099 oproti 1981–2010, průměr povodí", 12, MUTED)
    for season, label, top, lo, hi in (("summer", "A. Léto (červen až srpen)", 428, -60, 40),
                                       ("winter", "B. Zima (prosinec až únor)", 220, -20, 100)):
        x = scale(lo, hi)
        text(d, 14, top, label, 13, INK, True)
        ticks = range(-60, 1, 20) if season == "summer" else range(0, 81, 20)
        axis(d, x, ticks, top - 168, top - 12, top - 182)
        for i, scenario in enumerate(("RCP2.6", "RCP8.5")):
            for k, (band, word) in enumerate((("below1500", "pod 1 500 m"), ("above1500", "nad 1 500 m"))):
                y = top - 34 - 32 * (2 * i + k) - 10 * i
                value = e[season][scenario][band]
                text(d, 14, y + 2, name(scenario), 11)
                text(d, 14, y - 10, word, 11, MUTED)
                bar(d, x(0), x(value), y, 12, SCENARIO[scenario], hollow=k == 0)
                value_label(d, x, value, y)
    text(d, 14, 14, "Obrys: povodí pod 1 500 m, plný sloupec: nad 1 500 m. Muelchi a kol. (2021a).", 10, MUTED)
    save(d, "vyska.svg", "Změna letního a zimního průtoku podle nadmořské výšky povodí",
         "Při velmi vysokých emisích klesne letní průtok o 31 % v povodích pod 1 500 m a o 41 % nad 1 500 m, "
         "zimní průtok vzroste o 27 a 77 %. Při nízkých emisích klesne letní průtok o 4 a 9 % a zimní vzroste o 5 a 24 %.")


def comparison():
    obs = DATA["weingartnerSchwanbeck2020"]["summerRatio2018to1961"]["rows"]
    proj = DATA["muelchi2021lowflow"]["summerHalfYearChange_percent"]
    d = canvas(440, "Měřené a vypočtené letní minimum průtoku")
    text(d, 14, 398, "Nejmenší sedmidenní průměr průtoku v létě, změna v procentech", 12, MUTED)
    x = scale(-60, 80)
    axis(d, x, range(-60, 61, 30), 92, 380, 76)
    text(d, 14, 364, "A. Změřeno, 1961–2018 (červen až srpen)", 13, INK, True)
    labels = {"ledovcový": ("Ledovcová", "povodí"), "sněhový": ("Sněhová", "povodí"),
              "sněhový v předhůří Alp": ("Sněhová", "v předhůří Alp"),
              "dešťový ve švýcarské plošině": ("Dešťová", "na plošině"), "Jura": ("Pohoří", "Jura")}
    for i, row in enumerate(obs):
        y = 336 - 32 * i
        value = round((row["ratio"] - 1) * 100)
        first, second = labels[row["regime"]]
        text(d, 14, y + 2, first, 11)
        text(d, 14, y - 10, second, 11, MUTED)
        bar(d, x(0), x(value), y, 12, OBS)
        value_label(d, x, value, y)
    text(d, 14, 158, "B. Vypočteno, 2070–2099, velmi vysoké emise", 13, INK, True)
    y = 124
    text(d, 14, y + 2, "Švýcarská povodí", 11)
    text(d, 14, y - 10, "květen až říjen", 11, MUTED)
    bar(d, x(0), x(proj["mean"]), y, 12, SCENARIO["RCP8.5"], hollow=True)
    value_label(d, x, proj["mean"], y)
    text(d, 14, 46, "A: hodnota kolem roku 2018 proti hodnotě kolem roku 1961, medián, u ledovcových", 10, MUTED)
    text(d, 14, 32, "způsob neuveden (Weingartner a Schwanbeck 2020). B: průměr povodí proti", 10, MUTED)
    text(d, 14, 18, "1981–2010, nejhlubší pokles v jednom povodí −74 % (Muelchi a kol. 2021b).", 10, MUTED)
    save(d, "srovnani-s-merenim.svg", "Měřená a vypočtená změna letního minima průtoku ve Švýcarsku",
         "Podle měření klesl nejmenší sedmidenní průtok v létě mezi roky 1961 a 2018 o 28 % ve sněhových povodích, "
         "o 32 % ve sněhových povodích předhůří, o 29 % v dešťových povodích a o 28 % v Juře. V ledovcových povodích "
         "vzrostl o 65 %. Projekce pro velmi vysoké emise počítá ve švýcarských povodích do let 2070–2099 "
         "s poklesem letního minima v průměru o 40 %.")


def warming_levels():
    m = DATA["muelchi2021regime"]["warmingLevels"]["summerMean_percent"]
    marx = DATA["marx2018"]["rows"]
    d = canvas(450, "Čím větší oteplení, tím větší změna")
    text(d, 14, 408, "Změna podle úrovně globálního oteplení", 12, MUTED)
    levels = ["1.5", "2", "3"]
    x = scale(-40, 60)
    label = lambda level: f"Oteplení o {cz(float(level), 1 if level == '1.5' else 0)} °C"
    text(d, 14, 378, "A. Švýcarsko: průměrný průtok v červnu až srpnu", 13, INK, True)
    text(d, 14, 362, "Muelchi a kol. (2021a), 93 povodí, proti 1981–2010", 11, MUTED)
    axis(d, x, range(-40, 41, 20), 252, 350, 238)
    for i, level in enumerate(levels):
        y = 334 - 30 * i
        text(d, 14, y - 4, label(level), 11)
        bar(d, x(0), x(m[level]), y, 12, SNOW)
        value_label(d, x, m[level], y)
    text(d, 14, 206, "B. Evropa: průtok překročený v 90 % dní (Q90)", 13, INK, True)
    text(d, 14, 190, "Marx a kol. (2018), 45 výpočtů, proti 1971–2000", 11, MUTED)
    axis(d, x, range(-40, 41, 20), 44, 178, 30)
    for i, level in enumerate(levels):
        for k, region in enumerate(("Alpine", "Continental")):
            y = 166 - 44 * i - 16 * k
            value = marx[region][level]
            if k == 0:
                text(d, 14, y - 10, label(level), 11)
            bar(d, x(0), x(value), y, 10, SNOW if region == "Alpine" else RAIN)
            value_label(d, x, value, y, 1, 10)
    text(d, 14, 10, "B: modrá = alpská oblast, hnědá = kontinentální oblast (rozdělení IPCC AR5).", 10, MUTED)
    save(d, "urovne-otepleni.svg", "Změna letního průtoku a nízkých průtoků podle úrovně globálního oteplení",
         "Ve Švýcarsku klesne průměrný letní průtok o 7 % při oteplení o 1,5 °C, o 13 % při 2 °C a o 23 % při 3 °C. "
         "V evropském srovnání vzroste celoroční nízký průtok Q90 v alpské oblasti o 22,2, 29,6 a 44,8 %, "
         "v kontinentální oblasti klesne o 4,1, 4,5 a 19,1 %.")


def boundary_chains():
    t = DATA["jenicek2021"]["boundaryChainsTable4"]
    d = canvas(430, "Dvě suché varianty: méně sněhu, nebo méně deště")
    text(d, 14, 388, "Česká horská povodí, 1980–2005 a 2070–2099", 12, MUTED)
    for panel, (key, label, top, hi, unit) in enumerate((("SWEmax_mm", "A. Největší zásoba vody ve sněhu", 358, 200, "mm"),
                                                        ("warmSeasonPrecip_mm", "B. Srážky v květnu až říjnu", 178, 700, "mm"))):
        x = scale(0, hi)
        text(d, 14, top, label, 13, INK, True)
        step = 50 if hi == 200 else 100
        axis(d, x, range(0, hi + 1, step), top - 128, top - 12, top - 142, fmt=lambda t: str(t))
        for i, (chain, word) in enumerate((("snowPoorDry", "chudá na sníh"), ("snowRichDry", "bohatá na sníh"))):
            ref, fut = t[chain][key]
            y = top - 36 - 50 * i
            text(d, 14, y + 2, "Varianta", 11)
            text(d, 14, y - 10, word, 11, MUTED)
            bar(d, x(0), x(ref), y + 7, 10, GRID)
            bar(d, x(0), x(fut), y - 7, 10, SNOW if key.startswith("SWE") else RAIN)
            text(d, x(ref) + 6, y + 3, f"{ref} {unit}", 10, MUTED)
            text(d, x(fut) + 6, y - 11, f"{fut} {unit}", 10, INK, True)
    text(d, 14, 14, "Šedě 1980–2005, barevně 2070–2099. Jeníček a kol. (2021), tabulka 4.", 10, MUTED)
    save(d, "dve-varianty.svg", "Zásoba sněhu a srážky teplé části roku ve dvou suchých variantách budoucího klimatu",
         "Ve variantě chudé na sníh klesne největší zásoba vody ve sněhu ze 147 na 35 mm a srážky v květnu až říjnu "
         "z 612 na 556 mm. Ve variantě bohaté na sníh klesne zásoba ze 176 na 153 mm a srážky z 612 na 574 mm.")


if __name__ == "__main__":
    main_result()
    calculation()
    snow_and_rain()
    elevation()
    comparison()
    warming_levels()
    boundary_chains()
