"""Vykreslí grafy a mapy článku Kde ve světě bude s oteplováním přibývat srážek a kde ubývat?

Čte soubory oblasti-modely.csv, mapy.csv.gz, cesko-modely.csv a trendy.csv, které vznikly skripty oblasti.py,
mapy.py a trendy.py, a pobřeží z Natural Earth (pobrezi.json, volné dílo). Spuštění: python3 graf.py
Volba --cisla místo kreslení vypíše hodnoty použité v textu článku. Vyžaduje numpy, pandas a matplotlib.
"""
import json
import re
import sys
from pathlib import Path

import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import numpy as np
import pandas as pd
from matplotlib.colors import BoundaryNorm, ListedColormap
from matplotlib.patches import FancyBboxPatch, Polygon, Rectangle

ROOT = Path(__file__).resolve().parent
plt.rcParams.update({"font.family": ["Liberation Sans"], "svg.fonttype": "none",
                     "svg.hashsalt": "klimatologie", "path.simplify": True})
INK, MUTED, GRID, PALE = "#16383b", "#455c62", "#dce5e2", "#b9cfd0"
MORE, LESS, UNSURE = "#1d7f78", "#a5651c", "#d9dcdb"
MODEL, OLD, OBS = "#2f6f9f", "#8d7bb5", "#8a5a2b"
SCENARIOS = [("ssp126", "nízké emise", "#096e73"), ("ssp245", "střední emise", "#a56a12"),
             ("ssp370", "vysoké emise", "#c2571a"), ("ssp585", "velmi vysoké emise", "#8f2d1a")]
NAMES = {"ARO": "Arktický oceán", "NEN": "Severovýchod Sev. Ameriky", "ESB": "Východní Sibiř", "EPO": "Rovníkový Pacifik",
         "NEAF": "Severových. Afrika", "NEU": "Severní Evropa", "SAS": "Jižní Asie", "WCE": "Západní a stř. Evropa",
         "world": "Celá Země", "EAS": "Východní Asie", "EAU": "Východní Austrálie", "WSAF": "Západ jižní Afriky",
         "NSA": "Sever Jižní Ameriky", "CAR": "Karibik", "SWS": "Jihozápad Jižní Ameriky", "MED": "Středomoří",
         "SAH": "Sahara", "EEU": "Východní Evropa", "RAR": "Ruská Arktida", "NWN": "Severozáp. Sev. Ameriky",
         "SEA": "Jihovýchodní Asie", "RFE": "Ruský Dálný východ", "WSB": "Západní Sibiř", "CAF": "Střední Afrika",
         "SAM": "Jihoamerický monzun", "WAF": "Západní Afrika", "CNA": "Střed Severní Ameriky"}
LEVELS = ("1.5", "2.0", "3.0", "4.0")
WIDTH = 440

REG = pd.read_csv(ROOT / "oblasti-modely.csv", comment="#", dtype={"what": str})
CZ = pd.read_csv(ROOT / "cesko-modely.csv", comment="#", dtype={"level": str})
TREND = pd.read_csv(ROOT / "trendy.csv", comment="#", keep_default_na=False)
MAP = pd.read_csv(ROOT / "mapy.csv.gz", comment="#")
LAT, LON = np.unique(MAP.lat), np.unique(MAP.lon)
AREA = np.cos(np.radians(LAT))[:, None] * np.ones(len(LON))
AREA /= AREA.sum()


def cz(value, digits=0, sign=False):
    text = f"{value:+.{digits}f}" if sign else f"{value:.{digits}f}"
    if float(text) == 0:
        text = text.lstrip("+-")
    return text.replace(".", ",").replace("-", "−")


def level_name(level):
    return f"{cz(float(level), 1 if level == '1.5' else 0)} °C"


def runs(region, what, gen="CMIP6", season="rok", exp=None):
    d = REG[(REG.gen == gen) & (REG.season == season) & (REG.what == what)]
    return (d if exp is None else d[d.exp == exp])[region].dropna()


def stats(values):
    q = np.percentile(values, [5, 17, 50, 83, 95])
    return dict(zip(("p5", "p17", "median", "p83", "p95"), q)) | {"n": len(values), "more": 100 * np.mean(np.asarray(values) > 0)}


def millimetres(region, what="2.0"):
    d = REG[(REG.gen == "CMIP6") & (REG.season == "rok")]
    base = d[d.what == "základ"].set_index("model")[region]
    d = d[d.what == what]
    return d[region] / 100 * d.model.map(base)


def grid(column):
    return MAP.pivot(index="lat", columns="lon", values=column).to_numpy()


def shares(level, season="rok"):
    """Podíl povrchu Země, kde aspoň 80 % výpočtů ukazuje růst, pokles, a zbytek."""
    p = grid(f"{season}_{level}_rust_podil_pct")
    more, less = 100 * AREA[p >= 80].sum(), 100 * AREA[p <= 20].sum()
    return more, 100 - more - less, less


# ---- kreslení ----
def canvas(height, title):
    fig = plt.figure(figsize=(WIDTH / 72, height / 72), facecolor="white")
    ax = fig.add_axes((0, 0, 1, 1))
    ax.set(xlim=(0, WIDTH), ylim=(0, height))
    ax.axis("off")
    text(ax, 14, height - 24, title, 15.5, bold=True)
    return ax


def text(ax, x, y, value, size=12, color=INK, bold=False, anchor="start", rotation=0):
    ax.text(x, y, value, fontsize=size, color=color, fontweight="bold" if bold else "normal", rotation=rotation,
            ha={"start": "left", "middle": "center", "end": "right"}[anchor], va="baseline")


def line(ax, x1, y1, x2, y2, color=GRID, width=1, order=2):
    ax.plot([x1, x2], [y1, y2], color=color, lw=width, solid_capstyle="butt", zorder=order)


def rect(ax, x, y, w, h, color):
    ax.add_patch(Rectangle((x, y), w, h, facecolor=color, edgecolor="none"))


def scale(lo, hi, left=176, right=418):
    return lambda v: left + (v - lo) * (right - left) / (hi - lo)


def axis(ax, x, ticks, bottom, top, unit=" %"):
    for t in ticks:
        line(ax, x(t), bottom, x(t), top, MUTED if t == 0 else GRID, 1.4 if t == 0 else 1, 0.5)
        text(ax, x(t), bottom - 14, f"{cz(t, sign=True)}{unit}", 10.5, MUTED, anchor="middle")


def spread(ax, x, y, s, color, height=10):
    line(ax, x(s["p5"]), y, x(s["p95"]), y, color, 1.8)
    rect(ax, x(s["p17"]), y - height / 2, x(s["p83"]) - x(s["p17"]), height, color)
    line(ax, x(s["median"]), y - height / 2 - 1.5, x(s["median"]), y + height / 2 + 1.5, "white", 2.6)
    line(ax, x(s["median"]), y - height / 2 - 1.5, x(s["median"]), y + height / 2 + 1.5, INK, 1)


def legend(ax, y, color=MODEL):
    line(ax, 14, y, 74, y, color, 1.8)
    rect(ax, 29, y - 5, 30, 10, color)
    line(ax, 44, y - 6, 44, y + 6, INK, 1)
    text(ax, 84, y - 4, "medián, prostřední dvě třetiny (sloupec) a 90 % výpočtů (čára)", 10, MUTED)


def save(ax, name, title, desc):
    path = ROOT / f"{name}.svg"
    ax.figure.savefig(path, format="svg", metadata={"Date": None, "Creator": None})
    plt.close(ax.figure)
    svg = path.read_text(encoding="utf-8")
    svg = re.sub(r"<metadata>.*?</metadata>\s*", "", svg, flags=re.S)
    svg = re.sub(r"(-?\d+\.\d)\d+", r"\1", svg)
    svg = svg.replace("'Liberation Sans'", "Arial, Helvetica, sans-serif")
    svg = re.sub(r"(<svg[^>]*>)", rf"\1\n<title>{title}</title>\n<desc>{desc}</desc>", svg, count=1)
    path.write_text(svg, encoding="utf-8")


def colour(value):
    return MORE if value > 0 else LESS


# ---- mapy ----
def equal_earth(lon, lat):
    """Zobrazení Equal Earth (Šavrič a kol. 2018) zachovává poměry ploch."""
    a = (1.340264, -0.081106, 0.000893, 0.003796)
    t = np.arcsin(np.sqrt(3) / 2 * np.sin(np.radians(lat)))
    x = 2 * np.sqrt(3) * np.radians(lon) * np.cos(t) / (3 * (9 * a[3] * t**8 + 7 * a[2] * t**6 + 3 * a[1] * t**2 + a[0]))
    return x, a[3] * t**9 + a[2] * t**7 + a[1] * t**3 + a[0] * t


BINS = [-1000, -20, -10, -5, 0, 5, 10, 20, 30, 10000]
SHADES = ["#7a4410", "#a9682a", "#cf9c63", "#ecd4b2", "#cfe7e2", "#94cbc3", "#4ba39b", "#1d7f78", "#0b4f4c"]
COAST = json.loads((ROOT / "pobrezi.json").read_text())


def world_map(ax, bottom, median, agree, width=424):
    k = width / (2 * equal_earth(180, 0)[0])
    place = lambda lon, lat: (WIDTH / 2 + k * equal_earth(lon, lat)[0], bottom + k * (equal_earth(0, 90)[1] + equal_earth(lon, lat)[1]))
    lon = np.r_[-180, LON, 180]
    lat = np.r_[-90, LAT, 90]
    wrap = lambda f: np.pad(np.c_[(f[:, 0] + f[:, -1]) / 2, f, (f[:, 0] + f[:, -1]) / 2], ((1, 1), (0, 0)), mode="edge")
    gx, gy = place(*np.meshgrid(lon, lat))
    ax.contourf(gx, gy, wrap(median), levels=BINS, colors=SHADES, antialiased=True)
    ax.contourf(gx, gy, wrap(agree), levels=[20, 80], colors=[UNSURE], antialiased=True)
    for part in COAST:
        p = np.array(part)
        ax.plot(*place(p[:, 0], p[:, 1]), color="#3b4a4b", lw=0.5)
    edge = np.linspace(-90, 90, 91)
    ax.plot(*place(np.r_[np.full(91, 180), np.full(91, -180)], np.r_[edge, edge[::-1]]), color=MUTED, lw=0.8)
    return bottom + 2 * k * equal_earth(0, 90)[1]


def map_legend(ax, y):
    labels = ["−20", "−10", "−5", "0", "+5", "+10", "+20", "+30 %"]
    w = 30
    for i, c in enumerate(SHADES):
        rect(ax, 14 + i * w, y, w, 11, c)
        if i < 8:
            text(ax, 14 + (i + 1) * w, y - 13, labels[i], 10, MUTED, anchor="middle")
    rect(ax, 306, y, 24, 11, UNSURE)
    text(ax, 336, y + 1, "modely se neshodnou", 10, MUTED)
    text(ax, 336, y - 11, "na směru změny", 10, MUTED)


def map_figure(name, title, sub, panels, desc):
    height = 62 + 58 + sum(207 + (18 if p[0] else 0) for p in panels)
    ax = canvas(height, title)
    text(ax, 14, height - 43, sub, 11, MUTED)
    y = height - 54
    for label, key in panels:
        if label:
            text(ax, 14, y - 12, label, 12.5, INK, True)
            y -= 18
        world_map(ax, y - 207, grid(f"{key}_median_pct"), grid(f"{key}_rust_podil_pct"))
        y -= 207
    map_legend(ax, 34)
    save(ax, name, title, desc)


def maps():
    m, n, l = shares("2.0")
    map_figure("mapa-2c", "Kde při oteplení o 2 °C srážek přibude a ubude",
               "Změna ročních srážek oproti 1850–1900, medián modelů CMIP6", [("", "rok_2.0")],
               f"Mapa světa. Aspoň 80 % výpočtů ukazuje růst na {cz(m)} % povrchu Země, hlavně v Arktidě, na severu Eurasie a Ameriky, "
               f"u rovníku v Pacifiku a v okolí Antarktidy. Pokles na {cz(l)} % povrchu, hlavně ve Středomoří, v Chile, v Karibiku, "
               f"na jihu Afriky a nad subtropickými oceány. Na {cz(n)} % povrchu se modely na směru neshodnou.")
    map_figure("mapa-4c", "Při oteplení o 4 °C se rozdíly prohloubí", "Změna ročních srážek oproti 1850–1900, medián modelů CMIP6",
               [("Oteplení o 1,5 °C", "rok_1.5"), ("Oteplení o 4 °C", "rok_4.0")],
               "Dvě mapy světa. Při oteplení o 1,5 °C i o 4 °C leží oblasti růstu a poklesu na stejných místech, při 4 °C jsou změny "
               "několikanásobně větší a oblastí bez shody modelů je méně.")
    map_figure("mapa-sezony", "Změna se liší podle ročního období", "Změna při oteplení o 2 °C oproti 1850–1900, medián modelů CMIP6",
               [("Prosinec až únor", "zima_2.0"), ("Červen až srpen", "leto_2.0")],
               "Dvě mapy světa. V prosinci až únoru srážek přibývá téměř v celé Evropě kromě Středomoří. V červnu až srpnu ubývá "
               "srážek ve Středomoří a v západní Evropě, přibývá v jižní Asii a na severu Eurasie.")


def shares_figure():
    ax = canvas(300, "Čím větší oteplení, tím víc shody")
    text(ax, 14, 257, "Podíl povrchu Země podle toho, na čem se shodne aspoň 80 % výpočtů", 11, MUTED)
    x = scale(0, 100, 84, 426)
    for i, level in enumerate(LEVELS):
        y = 208 - 42 * i
        more, none, less = shares(level)
        text(ax, 14, y + 9, level_name(level), 13, INK, True)
        start = 0
        for value, c, ink in ((more, MORE, "white"), (none, UNSURE, INK), (less, LESS, "white")):
            rect(ax, x(start), y, x(start + value) - x(start), 27, c)
            text(ax, x(start + value / 2), y + 9, f"{cz(value)} %", 12, ink, True, "middle")
            start += value
    for i, (c, label) in enumerate(((MORE, "srážek přibude"), (UNSURE, "modely se neshodnou"), (LESS, "srážek ubude"))):
        rect(ax, 14 + (0, 124, 278)[i], 44, 14, 10, c)
        text(ax, 34 + (0, 124, 278)[i], 44, label, 11, INK)
    text(ax, 14, 20, "Při 4 °C jen 20 modelů, při nižším oteplení 33.", 10, MUTED)
    s = {level: shares(level) for level in LEVELS}
    save(ax, "podil-plochy", "Podíl povrchu Země s růstem a poklesem srážek podle oteplení",
         " ".join(f"Při {level_name(l)}: růst {cz(v[0])} %, neshoda {cz(v[1])} %, pokles {cz(v[2])} %." for l, v in s.items()))


MAIN = ["ARO", "NEN", "NEAF", "EPO", "ESB", "NEU", "SAS", "WCE", "world", "EAS", "EAU", "WSAF", "NSA", "CAR", "SWS", "MED"]


def regions_figure():
    order = sorted(MAIN, key=lambda r: -runs(r, "2.0").median())
    height = 112 + 25 * len(order) + 34
    ax = canvas(height, "Oblasti světa při oteplení o 2 °C")
    text(ax, 14, height - 43, "Změna ročních srážek oproti 1850–1900, 108 výpočtů 34 modelů CMIP6", 11, MUTED)
    x = scale(-20, 45, 172, 398)
    axis(ax, x, range(-20, 41, 10), 72, height - 56)
    for i, r in enumerate(order):
        y = height - 72 - 25 * i
        s = stats(runs(r, "2.0"))
        text(ax, 14, y - 4, NAMES[r], 11.5, INK, r in ("world", "WCE"))
        spread(ax, x, y, s, UNSURE if 20 < s["more"] < 80 else colour(s["median"]), 10)
        text(ax, 434, y - 4, f"{cz(s['median'], 1, True)}", 11, INK, True, "end")
    legend(ax, 36, MODEL)
    text(ax, 14, 12, "Zeleně růst, hnědě pokles, šedě méně než 80 % shody na směru. Vpravo medián v %.", 10, MUTED)
    save(ax, "oblasti", "Změna ročních srážek v šestnácti oblastech při oteplení o 2 °C",
         ", ".join(f"{NAMES[r]} {cz(runs(r, '2.0').median(), 1, True)} %" for r in order) + ".")


WATER = ["SAH", "ARO", "NEU", "WCE", "SAS", "EPO", "MED", "CAR", "NSA"]


def millimetres_figure():
    order = sorted(WATER, key=lambda r: -runs(r, "2.0").median())
    height = 92 + 34 * len(order) + 24
    ax = canvas(height, "Velké procento nemusí být hodně vody")
    text(ax, 14, height - 43, "Oteplení o 2 °C, medián a 90 % výpočtů modelů CMIP6", 11, MUTED)
    a, b = scale(-20, 75, 150, 274), scale(-300, 330, 306, 428)
    for f, ticks, unit in ((a, (0, 25, 50), " %"), (b, (-200, 0, 200), " mm")):
        axis(ax, f, ticks, 54, height - 76, unit)
    text(ax, 150, height - 66, "v procentech", 11, INK, True)
    text(ax, 316, height - 66, "v mm za rok", 11, INK, True)
    for i, r in enumerate(order):
        y = height - 92 - 33 * i
        text(ax, 14, y - 4, NAMES[r], 11.5, INK)
        for f, values, digits in ((a, runs(r, "2.0"), 0), (b, millimetres(r), 0)):
            s = stats(values)
            c = UNSURE if 20 < s["more"] < 80 else colour(s["median"])
            line(ax, f(s["p5"]), y, f(s["p95"]), y, c, 2)
            ax.plot([f(s["median"])], [y], "o", color=c, ms=7.5)
            label = cz(s["median"], digits, True)
            rect(ax, f(s["median"]) - 3 * len(label), y + 7, 6 * len(label), 10, "white")
            text(ax, f(s["median"]), y + 8, label, 10, INK, True, "middle")
    text(ax, 14, 14, "Sahara: velké procento z několika desítek mm. Rovníkový Pacifik: naopak.", 10, MUTED)
    save(ax, "procenta-a-milimetry", "Změna ročních srážek v procentech a v milimetrech při oteplení o 2 °C",
         ", ".join(f"{NAMES[r]} {cz(runs(r, '2.0').median(), 0, True)} % a {cz(millimetres(r).median(), 0, True)} mm" for r in order) + ".")


def scenarios_figure():
    panel = ["ARO", "EPO", "NEU", "MED"]
    height = 92 + 98 * len(panel) + 34
    ax = canvas(height, "Konec století podle emisí")
    text(ax, 14, height - 43, "Změna ročních srážek v letech 2081–2100 oproti 1850–1900", 11, MUTED)
    x = scale(-50, 105, 150, 398)
    axis(ax, x, range(-50, 101, 25), 62, height - 56)
    for i, r in enumerate(panel):
        top = height - 74 - 98 * i
        text(ax, 14, top - 2, NAMES[r], 12.5, INK, True)
        for j, (exp, label, c) in enumerate(SCENARIOS):
            y = top - 19 - 18 * j
            s = stats(runs(r, "2081-2100", exp=exp))
            text(ax, 22, y - 4, label, 11, MUTED)
            spread(ax, x, y, s, c, 9)
            text(ax, 434, y - 4, cz(s["median"], 0, True), 11, INK, True, "end")
    legend(ax, 30)
    text(ax, 14, 9, "Na scénář připadá 26 až 31 modelů. Vpravo medián v %.", 10, MUTED)
    save(ax, "scenare", "Změna ročních srážek na konci století podle scénáře",
         " ".join(f"{NAMES[r]}: " + ", ".join(f"{label} {cz(runs(r, '2081-2100', exp=e).median(), 0, True)} %" for e, label, _ in SCENARIOS) + "." for r in panel))


def czech_figure():
    rows = [("rok", "Celý rok"), ("zima", "Zima"), ("jaro", "Jaro"), ("leto", "Léto"), ("podzim", "Podzim")]
    ax = canvas(370, "Česko: vlhčí zima a jaro, nejisté léto")
    text(ax, 14, 327, "Změna srážek oproti 1850–1900 v modelech CMIP6, buňky kolem Česka", 11, MUTED)
    x = scale(-35, 35, 122, 392)
    axis(ax, x, range(-30, 31, 10), 74, 312)
    for i, (key, label) in enumerate(rows):
        y = 290 - 45 * i
        text(ax, 14, y - 4, label, 12.5, INK, True)
        for level, dy, c in (("2.0", 8, "#6d9fc4"), ("3.0", -8, "#1f4f7a")):
            s = stats(CZ[CZ.level == level][key])
            spread(ax, x, y + dy, s, c, 9)
            text(ax, 434, y + dy - 4, cz(s["median"], 1, True), 11, INK, True, "end")
    for k, (c, label) in enumerate((("#6d9fc4", "oteplení o 2 °C"), ("#1f4f7a", "oteplení o 3 °C"))):
        rect(ax, 14 + 130 * k, 36, 14, 9, c)
        text(ax, 34 + 130 * k, 36, label, 11, INK)
    text(ax, 14, 12, "Čára 90 % výpočtů, sloupec prostřední dvě třetiny, svislá čárka medián. Vpravo medián v %.", 9.8, MUTED)
    d = CZ[CZ.level == "2.0"]
    save(ax, "cesko", "Změna srážek kolem Česka podle ročního období",
         "Při oteplení o 2 °C: " + ", ".join(f"{label.lower()} {cz(d[k].median(), 1, True)} %" for k, label in rows) + ".")


OBSERVED = ["ESB", "RAR", "NEU", "NEN", "CAF", "WCE", "SAS", "EAS", "SEA", "CNA", "NSA", "MED", "SWS", "WSAF"]


def trend_stats(region, gen="CMIP6"):
    return stats(TREND[TREND.source == gen][region].astype(float))


def observed(region, version="V3.3"):
    return float(TREND[(TREND.source == "GPCP") & (TREND.name == version)][region].iloc[0])


def observed_figure():
    order = sorted(OBSERVED, key=lambda r: -trend_stats(r)["median"])
    height = 100 + 26 * len(order) + 48
    ax = canvas(height, "Měření a modely v letech 1983–2025")
    text(ax, 14, height - 43, "Trend ročních srážek v % za deset let", 11, MUTED)
    x = scale(-7.5, 6.5, 182, 426)
    axis(ax, x, range(-6, 7, 3), 84, height - 56)
    for i, r in enumerate(order):
        y = height - 72 - 26 * i
        s = trend_stats(r)
        text(ax, 14, y - 4, NAMES[r], 11.5, INK)
        line(ax, x(s["p5"]), y, x(s["p95"]), y, PALE, 9)
        line(ax, x(s["median"]), y - 6, x(s["median"]), y + 6, MODEL, 2.4)
        new, old = observed(r), observed(r, "V2.3")
        ax.plot([x(old)], [y], "D", mfc="white", mec=OBS, ms=5.5, mew=1.4)
        ax.plot([x(new)], [y], "D", color=OBS, ms=6.5)
    line(ax, 14, 50, 44, 50, PALE, 9)
    line(ax, 29, 44, 29, 56, MODEL, 2.4)
    text(ax, 52, 46, "modely CMIP6: medián a 90 % výpočtů", 10.5, MUTED)
    ax.plot([29], [30], "D", color=OBS, ms=6.5)
    text(ax, 52, 26, "měření GPCP V3.3", 10.5, MUTED)
    ax.plot([190], [30], "D", mfc="white", mec=OBS, ms=5.5, mew=1.4)
    text(ax, 202, 26, "starší zpracování GPCP V2.3", 10.5, MUTED)
    save(ax, "srovnani-s-merenim", "Trend ročních srážek 1983–2025 v měření a v modelech",
         " ".join(f"{NAMES[r]}: měření {cz(observed(r), 1, True)}, modely {cz(trend_stats(r)['p5'], 1, True)} až {cz(trend_stats(r)['p95'], 1, True)} % za deset let." for r in order))


GENERATIONS = ["ARO", "NEN", "ESB", "EPO", "NEU", "SAS", "WCE", "WAF", "WSAF", "CAR", "SWS", "MED"]


def generations_figure():
    order = sorted(GENERATIONS, key=lambda r: -runs(r, "2.0").median())
    height = 100 + 35 * len(order) + 30
    ax = canvas(height, "Dvě generace modelů při oteplení o 2 °C")
    text(ax, 14, height - 43, "Změna ročních srážek oproti předindustriálnímu období", 11, MUTED)
    x = scale(-25, 45, 170, 398)
    axis(ax, x, range(-20, 41, 10), 66, height - 56)
    for i, r in enumerate(order):
        y = height - 76 - 35 * i
        text(ax, 14, y - 4, NAMES[r], 11.5, INK)
        for gen, dy, c in (("CMIP6", 7, MODEL), ("CMIP5", -7, OLD)):
            s = stats(runs(r, "2.0", gen))
            spread(ax, x, y + dy, s, c, 8)
            text(ax, 434, y + dy - 4, cz(s["median"], 1, True), 10.5, c, True, "end")
    for k, (c, label) in enumerate(((MODEL, "CMIP6, 34 modelů"), (OLD, "CMIP5, 27 modelů"))):
        rect(ax, 14 + 140 * k, 30, 14, 9, c)
        text(ax, 34 + 140 * k, 30, label, 11, INK)
    text(ax, 14, 10, "Čára 90 % výpočtů, sloupec prostřední dvě třetiny. Vpravo medián v %.", 10, MUTED)
    save(ax, "generace-modelu", "Změna ročních srážek při oteplení o 2 °C v modelech CMIP6 a CMIP5",
         " ".join(f"{NAMES[r]}: CMIP6 {cz(runs(r, '2.0').median(), 1, True)} %, CMIP5 {cz(runs(r, '2.0', 'CMIP5').median(), 1, True)} %." for r in order))


def example():
    d = REG[(REG.gen == "CMIP6") & (REG.model == "CNRM-CM6-1") & (REG.season == "rok")]
    base = d[d.what == "základ"].iloc[0]
    run = d[(d.exp == "ssp245") & (d.what == "2.0")].iloc[0]
    return base.MED, run.MED, int(run.start_year), int(run.end_year)


def calculation():
    base, change, first, last = example()
    n = len(runs("MED", "2.0"))
    steps = [("1. Zadání: emisní scénář", ["Například střední emise (SSP2-4.5).", "Předepisuje vývoj plynů a aerosolů do roku 2100."]),
             ("2. Globální klimatický model", ["Počítá výpar, proudění, oblačnost a srážky", "v síti buněk po celé Zemi. Příklad: CNRM-CM6-1."]),
             ("3. Kdy se Země oteplí o 2 °C", ["Prvních 20 let, jejichž průměr je o 2 °C teplejší", f"než 1850–1900. V příkladu {first}–{last}."]),
             ("4. Kolik vody spadne za rok", [f"Středomoří 1850–1900: {cz(base)} mm za rok.", f"Středomoří {first}–{last}: {cz(base * (1 + change / 100))} mm za rok."]),
             ("5. Změna v procentech", [f"({cz(base * (1 + change / 100))} − {cz(base)}) / {cz(base)} = {cz(change, 1, True)} %.", "Totéž pro každou oblast i každou buňku mapy."]),
             ("6. Souhrn přes modely", [f"Při 2 °C {n} výpočtů z 34 modelů. Medián, rozpětí", "a podíl výpočtů, které se shodnou na směru."])]
    height = 48 + 82 * len(steps)
    ax = canvas(height, "Jak vznikne jedno číslo projekce")
    for i, (title, lines) in enumerate(steps):
        y = height - 44 - 62 - 82 * i
        ax.add_patch(FancyBboxPatch((18, y), 404, 62, boxstyle="round,pad=0,rounding_size=6", fc="white", ec=MODEL, lw=1.5))
        text(ax, 28, y + 44, title, 13, MODEL, True)
        for k, value in enumerate(lines):
            text(ax, 28, y + 27 - 15 * k, value, 11.5)
        if i:
            line(ax, 220, y + 81, 220, y + 69, MUTED, 1.6)
            ax.add_patch(Polygon([(220, y + 63), (215, y + 71), (225, y + 71)], color=MUTED))
    save(ax, "vypocet", "Schéma výpočtu změny srážek",
         f"Scénář řídí klimatický model. Najde se první dvacetiletí s oteplením o 2 °C, v příkladu {first} až {last}. Srážky ve Středomoří se "
         f"v modelu CNRM-CM6-1 změní z {cz(base)} na {cz(base * (1 + change / 100))} mm za rok, tedy o {cz(change, 1, True)} %. Nakonec se shrne {n} výpočtů.")


def numbers():
    for level in LEVELS:
        print(level, "podíl plochy růst/neshoda/pokles", [round(v, 1) for v in shares(level)])
    two, four = grid("rok_2.0_median_pct").clip(-60, 60), grid("rok_4.0_median_pct").clip(-60, 60)
    a, b = two - (AREA * two).sum(), four - (AREA * four).sum()
    print("podobnost map 2 a 4 °C (vážená korelace)", round((AREA * a * b).sum() / np.sqrt((AREA * a**2).sum() * (AREA * b**2).sum()), 2),
          "typický poměr změn", round(float(np.median((four / np.where(two == 0, np.nan, two))[abs(two) > 5])), 2))
    p2, p4 = grid("rok_2.0_rust_podil_pct"), grid("rok_4.0_rust_podil_pct")
    print("shoda při 2 °C trvá i při 4 °C: růst", round(100 * AREA[(p2 >= 80) & (p4 >= 80)].sum() / AREA[p2 >= 80].sum()),
          "%, pokles", round(100 * AREA[(p2 <= 20) & (p4 <= 20)].sum() / AREA[p2 <= 20].sum()),
          "%, obrácený směr", round(100 * AREA[((p2 >= 80) & (p4 <= 20)) | ((p2 <= 20) & (p4 >= 80))].sum(), 1), "%")
    for r, other in (("world", "ssp585"), ("EAS", "ssp370")):
        d = REG[(REG.gen == "CMIP6") & (REG.season == "rok") & (REG.what == "2.0")].pivot(index="model", columns="exp", values=r)[["ssp126", other]].dropna()
        print(r, "tytéž modely při 2 °C: ssp126 proti", other, d.median().round(1).to_dict(), "více při ssp126", int((d.ssp126 > d[other]).sum()), "z", len(d))
    for r in MAIN:
        d = REG[(REG.gen == "CMIP6") & (REG.season == "rok") & (REG.what == "2.0")]
        print(r, "medián s jedním hlasem na model", round(d.groupby("model")[r].mean().median(), 1))
    for r in NAMES:
        print(r, {w: {k: round(float(v), 1) for k, v in stats(runs(r, w)).items()} for w in LEVELS})
        print("   mm", {k: round(float(v)) for k, v in stats(millimetres(r)).items()}, "základ", round(REG[(REG.gen == "CMIP6") & (REG.season == "rok") & (REG.what == "základ")][r].median()))
        print("   CMIP5", {k: round(float(v), 1) for k, v in stats(runs(r, "2.0", "CMIP5")).items()}, "zima", round(runs(r, "2.0", season="zima").median(), 1), "léto", round(runs(r, "2.0", season="leto").median(), 1))
        print("   2 °C podle scénáře", {e: round(runs(r, "2.0", exp=e).median(), 1) for e, _, _ in SCENARIOS}, "2081–2100", {e: (len(runs(r, "2081-2100", exp=e)), *[round(float(v), 1) for v in np.percentile(runs(r, "2081-2100", exp=e), [50, 5, 95])]) for e, _, _ in SCENARIOS})
    for level in LEVELS:
        print("Česko", level, {s: {k: round(float(v), 1) for k, v in stats(CZ[CZ.level == level][s]).items()} for s in ("rok", "zima", "jaro", "leto", "podzim")})
    print("příklad", example())
    land = [c for c in TREND.columns[2:] if c not in ("EAN", "WAN", "world", "ARO", "NPO", "EPO", "SPO", "NAO", "EAO", "SAO", "ARS", "BOB", "EIO", "SIO", "SOO")]
    for gen in ("CMIP6", "CMIP5"):
        for version in ("V3.3", "V2.3"):
            inside = [r for r in land if trend_stats(r, gen)["p5"] <= observed(r, version) <= trend_stats(r, gen)["p95"]]
            print(gen, version, len(land), "uvnitř", len(inside), "vně", [r for r in land if r not in inside],
                  "stejné znaménko", sum(np.sign(observed(r, version)) == np.sign(trend_stats(r, gen)["median"]) for r in land))


if __name__ == "__main__":
    if "--cisla" in sys.argv:
        numbers()
    else:
        for draw in (maps, shares_figure, regions_figure, millimetres_figure, scenarios_figure, czech_figure,
                     observed_figure, generations_figure, calculation):
            draw()
