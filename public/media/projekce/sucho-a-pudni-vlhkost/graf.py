"""Vykreslí grafy článku Kde bude s oteplováním častěji vysychat půda?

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
BROWN, BLUE, PALE = [HexColor(v) for v in ("#8a5a2b", "#2f6f9f", "#9cc4c4")]
# Stejný scénář má ve všech grafech stejnou barvu a stejný název jako v textu.
SCENARIO = {
    "nízké": HexColor("#096e73"),
    "střední": HexColor("#a56a12"),
    "vysoké": HexColor("#c2571a"),
    "velmi vysoké": HexColor("#8f2d1a"),
}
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


def diamond(d, x, y, color, r=6):
    d.add(Polygon([x, y + r, x + r, y, x, y - r, x - r, y], fillColor=WHITE, strokeColor=color, strokeWidth=2))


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
    # Uzavření úsečky by čáru vedlo i zpět a zaplnilo mezery v čárkování.
    for node in svg.doc.getElementsByTagName("path"):
        if node.getAttribute("d").count("L") == 1:
            node.setAttribute("d", node.getAttribute("d").removesuffix(" Z"))
    svg.save(str(ROOT / name))


def bar(d, x0, y, width, height, color):
    d.add(Rect(x0, y - height / 2, width, height, fillColor=color, strokeColor=None))


def main_result():
    """Hlavní graf: podíl souše s průkazným vysycháním podle veličiny a podle scénáře."""
    cook = DATA["cook"]
    rows = cook["areaByVariable"]["rows"]
    by_scenario = cook["surfaceSoilMoistureByScenario"]["values"]
    names = DATA["scenarios"]
    d = canvas(470, "Kde modely shodně počítají úbytek vody")
    text(d, 14, 428, "Podíl souše, duben až září, 2071–2100 oproti 1851–1880", 12, MUTED)
    x = lambda pct: 190 + 2.9 * pct
    for tick in range(0, 81, 20):
        line(d, x(tick), 34, x(tick), 408)
        text(d, x(tick), 18, f"{tick} %", 12, MUTED, anchor="middle")
    text(d, 14, 392, "A. Vysoké emise (SSP3-7.0), podle veličiny", 13, INK, True)
    colors = [BROWN, BLUE, BLUE, PALE, PALE]
    for index, (label, _, value) in enumerate(rows):
        y = 362 - 30 * index
        text(d, 14, y - 4, label, 12)
        bar(d, x(0), y, x(value) - x(0), 16, colors[index])
        text(d, x(value) + 6, y - 4, cz(value), 12, INK, True)
    text(d, 14, 196, "B. Vlhkost půdy 0–10 cm, podle scénáře", 13, INK, True)
    for index, (scenario, value) in enumerate(by_scenario.items()):
        y = 166 - 30 * index
        name = names[scenario]
        text(d, 14, y - 4, f"{name[0].upper()}{name[1:]}", 12)
        bar(d, x(0), y, x(value) - x(0), 16, SCENARIO[name.removesuffix(" emise")])
        text(d, x(value) + 6, y - 4, cz(value), 12, INK, True)
    text(d, 14, 64, "Střední emise: číslo studie uvádí jen v obrázku.", 11, MUTED)
    text(d, 14, 48, "Vysychání = shoda 13 modelů na úbytku (R ≥ 0,90).", 11, MUTED)
    save(d, "plocha-vysychani.svg", "Podíl souše s průkazným vysycháním podle veličiny a scénáře",
         "Při vysokých emisích ubývá v teplé části roku srážek průkazně na 25,1 % souše, vlhkosti svrchních 10 cm "
         "půdy na 58,1 %, vlhkosti celé půdy na 43,4 %, povrchového odtoku na 35,5 % a celkového odtoku na 32,3 %. "
         "Svrchní vrstva půdy vysychá na 47,7 % souše při nízkých, 58,1 % při vysokých a 62,1 % při velmi vysokých emisích.")


def box(d, x, y, w, h, title, lines, color):
    d.add(Rect(x, y, w, h, fillColor=WHITE, strokeColor=color, strokeWidth=1.6, rx=6, ry=6))
    text(d, x + 10, y + h - 18, title, 13, color, True)
    for i, value in enumerate(lines):
        text(d, x + 10, y + h - 35 - 15 * i, value, 12, INK)


def arrow(d, x, top, bottom):
    line(d, x, top, x, bottom + 6, MUTED, 1.6)
    d.add(Polygon([x, bottom, x - 5, bottom + 8, x + 5, bottom + 8], fillColor=MUTED, strokeColor=None))


def calculation():
    teal = SCENARIO["nízké"]
    d = canvas(600, "Cesta od modelu k mapě vysychání")
    box(d, 14, 494, 412, 68, "1. Zadání: emisní scénář",
        ["Čtyři scénáře SSP pro roky 2015–2100,", "před nimi historický výpočet 1850–2014."], teal)
    arrow(d, 220, 494, 474)
    box(d, 14, 374, 412, 100, "2. Účet vody v každém poli modelu",
        ["+ srážky a tání sněhu", "− výpar z půdy a z listů rostlin", "− odtok do řek a do hloubky",
         "= vlhkost svrchních 10 cm a celé půdy"], teal)
    arrow(d, 220, 374, 354)
    box(d, 14, 254, 412, 100, "3. Změna v jednotkách kolísání",
        ["Průměr 2071–2100 minus průměr 1851–1880,", "vydělený směrodatnou odchylkou let",
         "1851–1880 v témže modelu a poli.", "Model má váhu 1, i když má více výpočtů."], teal)
    arrow(d, 220, 254, 234)
    box(d, 14, 134, 412, 100, "4. Shoda modelů",
        ["Změna platí za průkaznou, když je posun", "velký vůči rozdílům mezi modely",
         "i vůči kolísání z roku na rok", "(míra R podle Knuttiho a Sedláčka ≥ 0,90)."], teal)
    arrow(d, 220, 134, 114)
    box(d, 14, 30, 412, 84, "5. Výsledky článku",
        ["mapa průkazného vysychání a podíl souše,", "posun průměru v násobcích odchylky,",
         "četnost roku suššího než nejsušší desetina 1851–1880"], teal)
    text(d, 14, 10, "Postup podle oddílu 2 studie Cook a kol. (2020).", 11, MUTED)
    save(d, "vypocet.svg", "Schéma výpočtu projekce vlhkosti půdy",
         "Emisní scénář vstupuje do klimatického modelu, který v každém poli vede účet vody v půdě. "
         "Změna vlhkosti se vyjádří v násobcích směrodatné odchylky výchozího období a za průkaznou "
         "se považuje jen tam, kde se modely shodují.")


def ranges(d, x, y, low, high, color, label):
    line(d, x(low), y, x(high), y, color, 9)
    text(d, x(high) + 8, y - 4, label, 12, INK, True)


def intensity():
    cook = DATA["cook"]
    d = canvas(430, "S emisemi roste hlavně síla vysychání")
    text(d, 14, 388, "A. Úbytek povrchového odtoku ve Středomoří, duben až září", 13, INK, True)
    text(d, 14, 372, "2071–2100 oproti 1851–1880, rozpětí uvnitř oblasti", 12, MUTED)
    x = lambda pct: 150 + 3.0 * pct
    for tick in range(0, 71, 20):
        line(d, x(tick), 270, x(tick), 356)
        text(d, x(tick), 256, f"−{tick} %" if tick else "0", 11, MUTED, anchor="middle")
    runoff = cook["mediterraneanRunoff"]["rows"]
    ranges(d, x, 334, runoff[0]["low"], runoff[0]["high"], SCENARIO["nízké"], "10–20 %")
    text(d, 14, 330, "Nízké emise", 12)
    ranges(d, x, 298, runoff[1]["low"], runoff[1]["high"], SCENARIO["velmi vysoké"], "30–60 % i víc")
    text(d, 14, 300, "Vysoké a velmi", 12)
    text(d, 14, 286, "vysoké emise", 12)
    text(d, 14, 214, "B. Násobek četnosti mimořádně suchého roku", 13, INK, True)
    text(d, 14, 198, "Rok suchší než nejsušší desetina let 1851–1880", 12, MUTED)
    fx = lambda f: 150 + 60 * (f - 1)
    for tick in range(1, 6):
        line(d, fx(tick), 70, fx(tick), 182)
        text(d, fx(tick), 56, f"{tick}×", 11, MUTED, anchor="middle")
    risk = cook["extremeRisk"]["rows"]
    line(d, fx(1), 70, fx(1), 182, MUTED, 1.4, [3, 3])
    text(d, fx(1) + 4, 172, "dřívější četnost", 11, MUTED)
    ranges(d, fx, 146, risk[0]["factorLow"], risk[0]["factorLow"] + 0.35, SCENARIO["nízké"], "přes 2×")
    text(d, 14, 142, "Nízké emise", 12)
    ranges(d, fx, 104, risk[1]["factorLow"], risk[1]["factorHigh"], SCENARIO["velmi vysoké"], "až 3–4×")
    text(d, 14, 108, "Nejvyšší hodnoty,", 12)
    text(d, 14, 94, "vyšší emise", 12)
    text(d, 14, 30, "B platí pro části západní Severní Ameriky, Amazonie,", 11, MUTED)
    text(d, 14, 16, "jižní Afriky a Evropy. Cook a kol. (2020), oddíly 3.6 a 3.7.", 11, MUTED)
    save(d, "intenzita.svg", "Síla vysychání podle emisí",
         "Ve Středomoří ubývá povrchového odtoku v teplé části roku o 10 až 20 % při nízkých emisích a o více "
         "než 30 až 60 % při vysokých a velmi vysokých emisích. Mimořádně suchý rok je při nízkých emisích "
         "v Evropě a dalších oblastech více než dvakrát častější, při vyšších emisích místy třikrát až čtyřikrát.")


def europe():
    r = DATA["rakovec"]
    obs = r["observed2018to2020"]
    rows = r["projected2021to2099"]["eventsLongerThan2018to2020"]
    d = canvas(330, "Vícelá sucha v Evropě se prodlužují")
    text(d, 14, 288, "Průměrné trvání sucha v kořenové zóně, měsíce", 12, MUTED)
    x = lambda months: 150 + 1.45 * months
    for tick in range(0, 181, 30):
        line(d, x(tick), 70, x(tick), 268)
        text(d, x(tick), 54, str(tick), 11, MUTED, anchor="middle")
    text(d, x(90), 38, "měsíce", 12, MUTED, anchor="middle")
    diamond(d, x(obs["meanDurationMonths"]), 238, INK)
    text(d, 14, 234, "Sucho 2018–2020", 12, INK, True)
    text(d, x(obs["meanDurationMonths"]) + 10, 234, "12,2 (z měření)", 12, INK)
    y = 186
    line(d, x(rows[0]["low"]), y, x(rows[0]["high"]), y, SCENARIO["střední"], 3, [5, 3])
    dot(d, x(rows[0]["meanMonths"]), y, SCENARIO["střední"], 5.5)
    text(d, 14, y + 2, "Střední emise", 12)
    text(d, 14, y - 12, "(RCP4.5)", 11, MUTED)
    text(d, x(rows[0]["high"]) + 8, y - 4, "asi 40 (25–60)", 12, INK, True)
    y = 124
    line(d, x(rows[1]["low"]), y, x(rows[1]["high"]), y, SCENARIO["velmi vysoké"], 3, [5, 3])
    text(d, 14, y + 2, "Velmi vysoké emise", 12)
    text(d, 14, y - 12, "(RCP8.5)", 11, MUTED)
    text(d, x(90), y + 10, "25–180, průměr téměř dvojnásobný", 12, INK, True, "middle")
    text(d, 14, 18, "Čárkovaně výpočty 5 modelů pro 2021–2099, jen sucha delší než 2018–2020.", 11, MUTED)
    save(d, "evropa-trvani.svg", "Trvání vícelých such v Evropě",
         "Sucho 2018–2020 trvalo v jednotlivých místech v průměru 12,2 měsíce. Budoucí sucha delší než ono trvají "
         "v projekci při středních emisích v průměru asi 40 měsíců s rozpětím 25 až 60 měsíců, při velmi vysokých "
         "emisích téměř dvakrát déle s rozpětím 25 až 180 měsíců.")


def evaluation():
    rows = DATA["lindenlaub"]["evaluation"]["rows"]
    d = canvas(300, "Jak modely vystihly dnešní rozložení")
    text(d, 14, 258, "Korelace vzoru mezi 18 modely a reanalýzou ERA5, 1980–2014", 12, MUTED)
    x = lambda r: 190 + 220 * r
    for tick in (0, 0.2, 0.4, 0.6, 0.8, 1.0):
        line(d, x(tick), 56, x(tick), 240)
        text(d, x(tick), 40, cz(tick, 1), 11, MUTED, anchor="middle")
    text(d, x(0.5), 24, "korelace (1 = stejný vzor)", 12, MUTED, anchor="middle")
    labels = [["Teplota, záření, tlak,", "výpar referenční plochy"], ["Srážky"], ["Vlhkost půdy", "0–10 cm a vítr"]]
    colors = [MUTED, BROWN, BLUE]
    for index, row in enumerate(rows):
        y = 212 - 62 * index
        for k, part in enumerate(labels[index]):
            text(d, 14, y + 2 - 14 * k, part, 12)
        d.add(Rect(x(row["low"]), y - 9, x(row["high"]) - x(row["low"]), 18, fillColor=colors[index],
                   strokeColor=None, fillOpacity=0.85))
    text(d, 14, 6, "Pásma platí pro většinu modelů. Lindenlaub a kol. (2026), oddíl 4.1.", 11, MUTED)
    save(d, "srovnani-s-merenim.svg", "Shoda modelů s reanalýzou ERA5",
         "U teploty, slunečního záření, tlaku a výparu referenční plochy dosahuje korelace vzoru u většiny modelů "
         "více než 0,8, u srážek 0,6 až 0,8 a u vlhkosti svrchní vrstvy půdy a větru méně než 0,6.")


def second_study():
    lind = DATA["lindenlaub"]["extremeArea"]
    rows = lind["rows"]
    d = canvas(300, "Druhá studie: plocha extrémního sucha")
    text(d, 14, 258, "18 modelů, ukazatel SPEI, zemědělské oblasti, 2080–2100", 12, MUTED)
    x = lambda pct: 170 + 5.0 * pct
    for tick in range(0, 46, 10):
        line(d, x(tick), 56, x(tick), 240)
        text(d, x(tick), 40, f"{tick} %", 11, MUTED, anchor="middle")
    text(d, x(22), 24, "největší podíl plochy během roku", 12, MUTED, anchor="middle")
    line(d, x(lind["baseline"]), 56, x(lind["baseline"]), 240, MUTED, 1.4, [3, 3])
    text(d, x(lind["baseline"]) + 4, 228, "2,3 % podle definice", 11, MUTED)
    names = {"SSP1-2.6": "nízké", "SSP2-4.5": "střední", "SSP5-8.5": "velmi vysoké"}
    for index, row in enumerate(rows):
        y = 196 - 58 * index
        name = names[row["scenario"]]
        color = SCENARIO[name]
        text(d, 14, y + 2, f"{name[0].upper()}{name[1:]} emise", 12)
        text(d, 14, y - 12, f"oteplení {cz(row['warming'])} °C", 11, MUTED)
        low = row["low"] if row["low"] is not None else lind["baseline"]
        line(d, x(low), y, x(row["high"]), y, color, 9)
        label = f"{row['low']}–{row['high']} %" if row["low"] is not None else f"nejvýš {row['high']} %"
        text(d, x(row["high"]) + 8, y - 4, label, 12, INK, True)
    text(d, 14, 6, "Lindenlaub a kol. (2026), abstrakt, oddíl 4.2 a závěry.", 11, MUTED)
    save(d, "druha-studie.svg", "Plocha extrémního sucha podle druhé studie",
         "Na konci století zasahuje extrémní sucho podle ukazatele SPEI v zemědělsky významných oblastech nejvýše "
         "10 % plochy při nízkých emisích, nejvýše 20 % při středních a 20 až 40 % při velmi vysokých emisích. "
         "V referenčním období je to podle definice 2,3 %.")


def europe_levels():
    sam = DATA["samaniego"]["monthsPerYear"]
    d = canvas(330, "Měsíce sucha za rok v Evropě")
    text(d, 14, 288, "Medián 60 výpočtů, půda do 2 m, práh z let 1971–2000", 12, MUTED)
    levels = sam["levels"]
    x = lambda i: 70 + 80 * i
    y = lambda m: 60 + 36 * m
    for tick in range(0, 7):
        line(d, 60, y(tick), 320, y(tick))
        text(d, 50, y(tick) - 4, str(tick), 11, MUTED, anchor="end")
    for i, label in enumerate(levels):
        text(d, x(i), 40, label, 11, MUTED, anchor="middle")
    text(d, 190, 22, "globální oteplení vůči 1881–1910", 12, MUTED, anchor="middle")
    names = {"Mediterranean": ("Středomoří", BROWN), "Continental": ("Kontinentální", INK),
             "Atlantic": ("Atlantská", BLUE)}
    for key, values in sam["rows"].items():
        name, color = names[key]
        for i in range(len(values) - 1):
            line(d, x(i), y(values[i]), x(i + 1), y(values[i + 1]), color, 2.4)
        for i, value in enumerate(values):
            dot(d, x(i), y(value), color, 4.2)
        offset = {"Mediterranean": 4, "Continental": 4, "Atlantic": -14}[key]
        text(d, x(3) + 8, y(values[-1]) + offset - 4, f"{name} {cz(values[-1])}", 12, color, True)
    text(d, 14, 6, "Samaniego a kol. (2018), tabulka 1. Rozptyl pro oblasti studie neuvádí.", 11, MUTED)
    save(d, "evropa-urovne.svg", "Počet měsíců sucha za rok v evropských oblastech",
         "V kontinentální oblasti připadají v letech 1971–2000 na rok 2,0 měsíce sucha, při oteplení o 1,5 K 2,6, "
         "o 2 K 2,8 a o 3 K 3,9 měsíce. Ve Středomoří je to 2,1, 3,2, 3,7 a 5,6 měsíce, v atlantské oblasti "
         "2,0, 2,7, 3,0 a 3,8 měsíce.")


def czechia():
    t = DATA["trnka"]["observedAndProjected1956to2080"]["rows"]
    d = canvas(330, "Česko: o kolik roste plocha suché půdy")
    text(d, 14, 288, "Trend 1956–2080, procentní body území za deset let", 12, MUTED)
    x = lambda v: 150 + 250 * v
    for tick in (-0.2, 0.0, 0.2, 0.4, 0.6, 0.8, 1.0):
        line(d, x(tick), 60, x(tick), 262, MUTED if tick == 0 else GRID, 1.2 if tick == 0 else 1)
        text(d, x(tick), 44, cz(tick), 11, MUTED, anchor="middle")
    text(d, x(0.4), 26, "procentní body za 10 let", 12, MUTED, anchor="middle")
    for k, (season, label) in enumerate((("Jul–Sep", "Červenec až září"), ("Apr–Jun", "Duben až červen"))):
        base = 232 - 104 * k
        text(d, 14, base + 12, label, 13, INK, True)
        values = [row[season][0] for row in t]
        line(d, x(min(values)), base - 30, x(max(values)), base - 30, PALE, 12)
        dot(d, x(t[0][season][0]), base - 30, SCENARIO["střední"], 5.5)
        significant = "průkazný" if t[0][season][1] < 0.05 else "neprůkazný"
        text(d, 14, base - 34, f"{cz(t[0][season][0], 2)} ({significant})", 12)
    text(d, 14, 6, "Bod: dnešní půda. Pás: zásoba vody o 40 % nižší až vyšší. Trnka a kol. (2022), obr. 8.", 11, MUTED)
    save(d, "cesko.svg", "Trend plochy suché půdy v Česku do roku 2080",
         "Podíl území Česka, kde zásoba využitelné vody v půdě klesla na polovinu nebo níž, roste v letech 1956–2080 "
         "v červenci až září o 0,89 procentního bodu za deset let, při jiné zásobě vody v půdě o 0,72 až 0,83. "
         "V dubnu až červnu je trend 0,07 a neprůkazný.")


if __name__ == "__main__":
    main_result()
    calculation()
    intensity()
    europe()
    evaluation()
    second_study()
    europe_levels()
    czechia()
