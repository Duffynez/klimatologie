"""Vykreslí grafy článku o četnosti mimořádně horkých dnů.

Hlavní výsledek čte z původních souborů CSV archivu CEDA (obrázek SPM.6 zprávy IPCC),
ostatní hodnoty ze souboru data.json. Zapíše také cetnost.json s čísly hlavního grafu.
Vyžaduje ReportLab. Spuštění: python3 graf.py
"""

import csv
import json
from pathlib import Path

from reportlab.graphics import renderSVG
from reportlab.graphics.shapes import Circle, Drawing, Line, Polygon, Rect, String
from reportlab.lib.colors import HexColor

ROOT = Path(__file__).resolve().parent
DATA = json.loads((ROOT / "data.json").read_text(encoding="utf-8"))
IPCC = DATA["ipcc"]
WHITE = HexColor("#ffffff")
INK, MUTED, GRID = [HexColor(v) for v in ("#16383b", "#455c62", "#dce5e2")]
TEAL, RUST, SLATE, PALE = [HexColor(v) for v in ("#096e73", "#8f2d1a", "#3e5b7a", "#9cc4c4")]
WIDTH = 440


def read(key):
    """Vrátí řádky jednoho souboru CEDA jako slovníky s mediánem a oběma rozpětími."""
    with (ROOT / IPCC["files"][key]).open(encoding="utf-8-sig", newline="") as source:
        return [{"warming": float(r["warming_level"]), "median": float(r["50th"]),
                 "p17": float(r["17th"]), "p83": float(r["83th"]),
                 "low": float(r["5th"]), "high": float(r["95th"])} for r in csv.DictReader(source)]


def cz(value, digits=1):
    return f"{value:.{digits}f}".replace(".", ",").replace("-", "−")


def level(value):
    return f"+{value:g} °C".replace(".", ",")


def text(d, x, y, value, size=13, color=INK, bold=False, anchor="start"):
    d.add(String(x, y, value, fontName="Helvetica-Bold" if bold else "Helvetica",
                 fontSize=size, fillColor=color, textAnchor=anchor))


def line(d, x1, y1, x2, y2, color=GRID, width=1, dash=None):
    d.add(Line(x1, y1, x2, y2, strokeColor=color, strokeWidth=width, strokeDashArray=dash))


def dot(d, x, y, color, r=4.8):
    d.add(Circle(x, y, r, fillColor=color, strokeColor=None))


def diamond(d, x, y, color, r=5, filled=True):
    d.add(Polygon([x, y + r, x + r, y, x, y - r, x - r, y], fillColor=color if filled else WHITE,
                  strokeColor=color, strokeWidth=1.6))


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


def spread(d, x, y, row, color, label, digits=1):
    """Tenká úsečka 5.–95. percentil, silná 17.–83. percentil, bod medián s popiskem."""
    line(d, x(row["low"]), y, x(row["high"]), y, color, 2)
    for tip in (row["low"], row["high"]):
        line(d, x(tip), y - 5, x(tip), y + 5, color, 2)
    line(d, x(row["p17"]), y, x(row["p83"]), y, color, 7)
    dot(d, x(row["median"]), y, INK, 4.4)
    text(d, x(row["median"]), y + 10, label if label else cz(row["median"], digits), 12, INK, True, "middle")


def spread_legend(d, y, color):
    line(d, 16, y, 46, y, color, 2)
    line(d, 24, y, 38, y, color, 7)
    d.add(Rect(29, y - 3, 4, 6, fillColor=INK, strokeColor=None))
    text(d, 54, y - 4, "medián modelů, silná úsečka 17.–83. percentil, tenká 5.–95. percentil", 11, MUTED)


def frequency():
    rows = read("frequency10")
    summary = {
        "authors": IPCC["authors"], "doi": IPCC["doi"], "source": IPCC["source"] + "panel_a/" + IPCC["files"]["frequency10"],
        "license": IPCC["license"], "reference": IPCC["reference"], "baselineYearsPerDecade": 1,
        "levels": [{"warming": r["warming"], "median": r["median"], "low": r["low"], "high": r["high"]} for r in rows],
    }
    (ROOT / "cetnost.json").write_text(json.dumps(summary, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    table = {"source": IPCC["source"], "doi": IPCC["doi"], "license": IPCC["license"], "reference": IPCC["reference"],
             "note": "Opis čtyř souborů CSV. frequency je násobek původní četnosti, intensity změna teploty ve °C. "
                     "low a high jsou 5. a 95. percentil, p17 a p83 jsou 17. a 83. percentil modelových odhadů."}
    for key in IPCC["files"]:
        table[key] = read(key)
    (ROOT / "hodnoty.json").write_text(json.dumps(table, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    d = canvas(346, "Kolikrát za deset let se vrátí desetileté vedro")
    text(d, 14, 304, "Hranice z let 1850–1900, světová pevnina, výpočty modelů", 12, MUTED)
    x = lambda years: 112 + 30.4 * years
    for tick in range(0, 11, 2):
        line(d, x(tick), 62, x(tick), 290)
        text(d, x(tick), 46, str(tick), 12, MUTED, anchor="middle")
    text(d, x(5), 30, "Počet let z deseti s překročením hranice", 12, MUTED, anchor="middle")
    text(d, 14, 266, IPCC["reference"], 13, MUTED, True)
    dot(d, x(1), 270, MUTED, 4.5)
    text(d, x(1), 280, "1", 12, MUTED, True, "middle")
    text(d, x(1) + 12, 266, "podle definice", 11, MUTED)
    for index, row in enumerate(rows):
        y = 232 - 38 * index
        text(d, 14, y - 4, level(row["warming"]), 13, bold=True)
        spread(d, x, y, row, TEAL, None)
    spread_legend(d, 10, TEAL)
    save(d, "cetnost-vedra.svg", "Jak často se vrátí desetileté vedro při různém globálním oteplení",
         "Vedro, které se v letech 1850–1900 vracelo jednou za deset let, vychází při oteplení o 1 °C na 2,8 roku z deseti, "
         "při 1,5 °C na 4,1, při 2 °C na 5,6, při 3 °C na 8,1 a při 4 °C na 9,4 roku z deseti. "
         "Úsečky ukazují rozpětí modelových odhadů.")


def intensity():
    rows = read("intensity10")
    d = canvas(324, "O kolik je desetileté vedro teplejší")
    text(d, 14, 282, "Oproti letům 1850–1900, světová pevnina, výpočty modelů", 12, MUTED)
    x = lambda value: 112 + 50 * value
    for tick in range(0, 7):
        line(d, x(tick), 76, x(tick), 268)
        text(d, x(tick), 60, str(tick), 12, MUTED, anchor="middle")
    text(d, x(3), 44, "Zvýšení teploty desetiletého vedra (°C)", 12, MUTED, anchor="middle")
    for index, row in enumerate(rows):
        y = 244 - 38 * index
        text(d, 14, y - 4, level(row["warming"]), 13, bold=True)
        diamond(d, x(row["warming"]), y, SLATE, 5, False)
        spread(d, x, y, row, RUST, None)
    spread_legend(d, 24, RUST)
    diamond(d, 31, 8, SLATE, 5, False)
    text(d, 54, 4, "samotné globální oteplení pro srovnání", 11, MUTED)
    save(d, "intenzita.svg", "O kolik stupňů je desetileté vedro teplejší při různém globálním oteplení",
         "Teplota desetiletého vedra na pevnině stoupá o 1,2 °C při globálním oteplení o 1 °C, o 1,9 °C při 1,5 °C, "
         "o 2,6 °C při 2 °C, o 3,9 °C při 3 °C a o 5,1 °C při 4 °C. Prázdný kosočtverec ukazuje samotné globální oteplení.")


def rarity_probability():
    ten, fifty = read("frequency10"), read("frequency50")
    base = IPCC["baselineAnnualProbability"]
    d = canvas(440, "Pravděpodobnost překročení za jeden rok")
    text(d, 14, 398, "Desetileté a padesátileté vedro podle hranic z let 1850–1900", 12, MUTED)
    x = lambda pct: 104 + 2.96 * pct
    for tick in range(0, 101, 20):
        line(d, x(tick), 76, x(tick), 384)
        text(d, x(tick), 60, str(tick), 12, MUTED, anchor="middle")
    text(d, x(50), 44, "Roční pravděpodobnost (%)", 12, MUTED, anchor="middle")
    text(d, 14, 360, IPCC["reference"], 13, MUTED, True)
    dot(d, x(10), 368, TEAL, 4)
    text(d, x(10) + 8, 364, "10 %", 11, TEAL, True)
    d.add(Rect(x(2) - 3.5, 348.5, 7, 7, fillColor=RUST, strokeColor=None))
    text(d, x(2) + 8, 348, "2 %", 11, RUST, True)
    for index, (a, b) in enumerate(zip(ten, fifty)):
        y = 320 - 52 * index
        text(d, 14, y - 14, level(a["warming"]), 13, bold=True)
        for row, factor, color, offset, square in ((a, base["10"], TEAL, 0, False), (b, base["50"], RUST, -20, True)):
            pct = {k: v * factor * 100 for k, v in row.items() if k != "warming"}
            yy = y + offset
            line(d, x(pct["low"]), yy, x(pct["high"]), yy, color, 2)
            for tip in (pct["low"], pct["high"]):
                line(d, x(tip), yy - 4, x(tip), yy + 4, color, 2)
            if square:
                d.add(Rect(x(pct["median"]) - 4, yy - 4, 8, 8, fillColor=color, strokeColor=None))
            else:
                dot(d, x(pct["median"]), yy, color, 4.6)
            text(d, x(pct["high"]) + 6, yy - 4, f"{pct['median']:.0f} %", 11, color, True)
    dot(d, 20, 22, TEAL, 4.6)
    text(d, 30, 18, "desetileté vedro (výchozí pravděpodobnost 10 %)", 11, MUTED)
    d.add(Rect(16, 3, 8, 8, fillColor=RUST, strokeColor=None))
    text(d, 30, 3, "padesátileté vedro (výchozí 2 %), úsečky 5.–95. percentil modelů", 11, MUTED)
    save(d, "vzacnost.svg", "Roční pravděpodobnost desetiletého a padesátiletého vedra při různém oteplení",
         "Desetileté vedro má při oteplení o 2 °C roční pravděpodobnost 56 % místo 10 %, padesátileté 28 % místo 2 %. "
         "Při 4 °C vychází 94 % a 78 %. Vzácnější vedro přibývá poměrně rychleji.")


def box(d, x, y, w, h, title, lines, color):
    d.add(Rect(x, y, w, h, fillColor=WHITE, strokeColor=color, strokeWidth=1.6, rx=6, ry=6))
    text(d, x + 10, y + h - 18, title, 13, color, True)
    for i, value in enumerate(lines):
        text(d, x + 10, y + h - 35 - 15 * i, value, 12, INK)


def arrow(d, x, top, bottom):
    line(d, x, top, x, bottom + 6, MUTED, 1.6)
    d.add(Polygon([x, bottom, x - 5, bottom + 8, x + 5, bottom + 8], fillColor=MUTED, strokeColor=None))


def calculation():
    d = canvas(650, "Cesta od výpočtu modelu k četnosti vedra")
    box(d, 14, 544, 412, 68, "1. Zadání: čtyři emisní scénáře",
        ["Použilo se 20 klimatických modelů, všechny čtyři scénáře", "jich mělo osm. Výpočty pokrývají roky 1851–2100."], TEAL)
    arrow(d, 220, 544, 524)
    box(d, 14, 440, 412, 84, "2. Nástroj: klimatický model",
        ["Pro každé pole sítě vyjde denní maximum teploty.", "Z každého roku se vezme nejvyšší hodnota,",
         "tedy teplota nejteplejšího dne roku."], TEAL)
    arrow(d, 220, 440, 420)
    box(d, 14, 336, 412, 84, "3. Úroveň oteplení místo letopočtu",
        ["V každém výpočtu se najde první období 31 let,", "ve kterém globální teplota překročí danou úroveň",
         "nad průměr let 1851–1900."], TEAL)
    arrow(d, 220, 336, 316)
    d.add(Rect(14, 96, 412, 220, fillColor=WHITE, strokeColor=TEAL, strokeWidth=1.6, rx=6, ry=6))
    text(d, 24, 298, "4. Rozdělení ročních maxim v jednom poli", 13, TEAL, True)
    # Ilustrační křivky. Nejde o data, ukazují posun rozdělení a plochu nad pevnou hranicí.
    import math
    px = lambda v: 60 + 34 * (v - 26)
    py = lambda p: 126 + 560 * p
    def curve(mean, color, dash=None):
        pts = [(26 + 0.1 * i) for i in range(101)]
        dens = [math.exp(-0.5 * ((v - mean) / 1.6) ** 2) / (1.6 * math.sqrt(2 * math.pi)) for v in pts]
        for i in range(len(pts) - 1):
            line(d, px(pts[i]), py(dens[i]), px(pts[i + 1]), py(dens[i + 1]), color, 2, dash)
        return pts, dens
    line(d, 60, 126, 400, 126, MUTED, 1.2)
    threshold = 30 + 1.2816 * 1.6
    for mean, color in ((30, PALE), (32.4, HexColor("#e3b9ad"))):
        v = threshold
        while v < 36:
            dens = math.exp(-0.5 * ((v - mean) / 1.6) ** 2) / (1.6 * math.sqrt(2 * math.pi))
            line(d, px(v), 127, px(v), py(dens), color, 2.2)
            v += 0.07
    curve(30, TEAL)
    curve(32.4, RUST, [5, 3])
    line(d, px(threshold), 122, px(threshold), 282, INK, 1.4, [3, 3])
    text(d, px(threshold) - 4, 274, "místní hranice", 11, INK, True, "end")
    text(d, px(27.7), 236, "1850–1900", 11, TEAL, True, "middle")
    text(d, px(34.6), 250, "teplejší klima", 11, RUST, True, "middle")
    text(d, 400, 108, "teplota nejteplejšího dne roku", 11, MUTED, anchor="end")
    arrow(d, 220, 96, 76)
    box(d, 14, 24, 412, 52, "5. Výsledek: podíl let nad hranicí",
        ["Střední hodnota pro pevninu a rozpětí modelů"], TEAL)
    text(d, 14, 6, "Křivky v kroku 4 jsou ilustrační. Vybarvená plocha je podíl let nad hranicí.", 11, MUTED)
    save(d, "vypocet.svg", "Schéma výpočtu četnosti desetiletého vedra",
         "Emisní scénáře vstupují do klimatických modelů, z denních maxim se vybere nejteplejší den roku, "
         "pro danou úroveň globálního oteplení se odhadne rozdělení ročních maxim a spočítá se podíl let nad místní hranicí.")


def studies():
    rows = DATA["rarity"]["rows"]
    d = canvas(318, "Čím vzácnější vedro, tím větší násobek")
    text(d, 14, 276, "Četnost při oteplení o 2 °C vůči klimatu teplejšímu o 1 °C", 12, MUTED)
    x = lambda ratio: 150 + 34 * ratio
    for tick in range(1, 9):
        line(d, x(tick), 70, x(tick), 262)
        text(d, x(tick), 54, f"{tick}×", 12, MUTED, anchor="middle")
    text(d, x(4.5), 38, "Násobek četnosti, světová pevnina", 12, MUTED, anchor="middle")
    for index, row in enumerate(rows):
        y = 238 - 46 * index
        cmip6 = "CMIP6" in row["models"]
        color = TEAL if cmip6 else SLATE
        text(d, 14, y + 2, f"jednou za {row['returnPeriod']} let", 13, bold=True)
        text(d, 14, y - 13, row["study"], 11, MUTED)
        if row["low"] is not None:
            line(d, x(row["low"]), y, x(row["high"]), y, color, 2.4)
            for tip in (row["low"], row["high"]):
                line(d, x(tip), y - 5, x(tip), y + 5, color, 2)
        if cmip6:
            dot(d, x(row["ratio"]), y, color)
        else:
            diamond(d, x(row["ratio"]), y, color, 5.5)
        text(d, x(row["ratio"]), y + 10, cz(row["ratio"]), 12, color, True, "middle")
    dot(d, 20, 20, TEAL)
    text(d, 30, 16, "20 modelů CMIP6, úsečka prostředních 90 % odhadů", 11, MUTED)
    diamond(d, 20, 6, SLATE, 5)
    text(d, 30, 2, "26 modelů starší generace CMIP5, medián bez rozpětí", 11, MUTED)
    save(d, "srovnani-studii.svg", "Násobek četnosti vedra při oteplení o 2 °C podle vzácnosti a studie",
         "Vůči klimatu teplejšímu o 1 °C vychází při oteplení o 2 °C desetileté vedro 3,0krát častější, "
         "dvacetileté 4,4krát a padesátileté 5,4krát až 6,2krát. Dvě studie použily různé generace modelů a různý statistický postup.")


def western_europe():
    study = DATA["westernEurope"]
    d = canvas(330, "Západní Evropa: měření proti 273 výpočtům")
    text(d, 14, 288, "Růst teploty nejteplejšího letního dne v letech 1950–2022", 12, MUTED)
    x = lambda value: 60 + 70 * value
    for tick in range(0, 6):
        line(d, x(tick), 218, x(tick), 262)
        text(d, x(tick), 204, str(tick), 12, MUTED, anchor="middle")
    text(d, x(2.5), 188, "°C na každý stupeň globálního oteplení", 12, MUTED, anchor="middle")
    obs = study["observed"]
    line(d, x(obs["low"]), 240, x(obs["high"]), 240, RUST, 2.4)
    for tip in (obs["low"], obs["high"]):
        line(d, x(tip), 234, x(tip), 246, RUST, 2)
    diamond(d, x(obs["trend"]), 240, RUST, 6)
    text(d, x(obs["trend"]), 252, "měření " + cz(obs["trend"]), 12, RUST, True, "middle")
    total = study["total"]
    text(d, 14, 160, f"Každý čtvereček je jeden z {total['simulations']} výpočtů modelů CMIP6", 12, INK, True)
    cols = 39
    for i in range(total["simulations"]):
        col, rowi = i % cols, i // cols
        above = i >= total["simulations"] - total["aboveObserved"]
        d.add(Rect(16 + 10.5 * col, 138 - 13 * rowi, 8, 8, fillColor=RUST if above else PALE, strokeColor=None))
    d.add(Rect(16, 30, 8, 8, fillColor=PALE, strokeColor=None))
    text(d, 30, 30, f"růst pomalejší než v měření: {total['simulations'] - total['aboveObserved']} výpočtů", 12, MUTED)
    d.add(Rect(16, 12, 8, 8, fillColor=RUST, strokeColor=None))
    text(d, 30, 12, f"růst rychlejší než v měření: {total['aboveObserved']} výpočty", 12, MUTED)
    save(d, "zapadni-evropa.svg", "Růst teploty nejteplejšího dne v západní Evropě v měření a ve výpočtech modelů",
         "Měření dávají 3,4 °C na stupeň globálního oteplení s rozpětím 2,4 až 4,3. "
         "Z 273 výpočtů modelů CMIP6 mají rychlejší růst než měření jen čtyři.")


if __name__ == "__main__":
    frequency()
    intensity()
    rarity_probability()
    calculation()
    studies()
    western_europe()
