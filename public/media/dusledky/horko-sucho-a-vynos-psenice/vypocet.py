"""Vlastní výpočty článku Horko, sucho a výnos pšenice.

Stáhne denní teploty a srážky ČHMÚ (opendata.chmi.cz, CC BY 4.0) do zadané složky a spojí je s českými
výnosy pšenice (vynosy-csu.csv, ČSÚ). Uloží vypocty.json, roky.csv a ruzyne-2018.csv.

Postup:
1. Odchylka výnosu. Obvyklý výnos roku odhaduje přímka proložená okolními roky do vzdálenosti 14 let.
   Bližší roky mají větší váhu (trikubická váha) a samotný hodnocený rok se vynechává. Odchylka je rozdíl
   skutečného a obvyklého výnosu v procentech obvyklého. Druhý způsob srovnává rok s průměrem pěti předchozích.
2. Počasí května a června. Průměrná teplota je střed denního maxima a minima. Vláhová bilance je součet srážek
   minus možný výpar podle Hargreavesova vzorce (FAO 56, rovnice 21 a 52). Rok stanice platí, když má alespoň
   95 % dní. Stanice se spojují jako odchylky od vlastních průměrů, takže výpadek jedné z nich průměr neposune.
3. Skupiny let. Od teploty i bilance se odečte dlouhodobý vývoj stejně jako u výnosu. Teplý rok patří do
   nejteplejší třetiny a suchý do třetiny s nejnižší bilancí let 1961–2025. Rok 2026 má jen odhad výnosu,
   proto do vztahů nevstupuje a zařazuje se až podle hotových hranic.
4. Podíl lidského vlivu na teplotě května a června 2001–2020 čte ze souboru modely-vliv-cloveka.csv článku
   Jarní mráz a úroda (skript modely.py tamtéž).

Vyžaduje numpy, pandas a scipy. Spuštění: python3 vypocet.py složka-pro-stažená-data
"""

import json
import sys
import urllib.error
import urllib.request
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

import numpy as np
import pandas as pd
from scipy import stats

ROOT = Path(__file__).resolve().parent
CACHE = Path(sys.argv[1] if len(sys.argv) > 1 else "zdrojova-data")
CHMI = "https://opendata.chmi.cz/meteorology/climate/"
DAILY = CHMI + "historical_csv/data/daily/{}/dly-{}-{}.csv"
RECENT = CHMI + "recent/data/daily/{:02d}/dly-{}-2026{:02d}.json"
ELEMENTS = {"TMA": ("temperature", "20:00"), "TMI": ("temperature", "20:00"), "SRA": ("precipitation", "06:00")}
MODELS = ROOT.parent / "jarni-mraz-v-sadech" / "modely-vliv-cloveka.csv"
RUZYNE = "0-20000-0-11518"
YEARS = range(1961, 2026)
SPAN = 15
RNG = np.random.default_rng(2026)


def download(url, path):
    if not path.exists():
        for attempt in range(4):
            try:
                with urllib.request.urlopen(url, timeout=120) as response:
                    path.write_bytes(response.read())
                break
            except urllib.error.HTTPError as error:
                if error.code != 404:
                    raise
                path.write_bytes(b"")  # Stanice v daném měsíci neměřila.
                break
            except OSError:
                if attempt == 3:
                    raise
    return path


def station(wsi):
    parts = {}
    for element, (folder, function) in ELEMENTS.items():
        d = pd.read_csv(download(DAILY.format(folder, wsi, element), CACHE / f"{wsi}-{element}.csv"),
                        usecols=["TIMEFUNC", "DT", "VALUE"], dtype={"DT": str}, low_memory=False)
        d = d[(d.TIMEFUNC == function) & (d.DT >= "1961") & (d.DT < "2026") & d.DT.str[5:7].between("03", "07")]
        parts[element] = pd.Series(pd.to_numeric(d.VALUE, errors="coerce").values, d.DT.str[:10])
    for month in range(3, 8):
        path = download(RECENT.format(month, wsi, month), CACHE / f"{wsi}-2026{month:02d}.json")
        values = json.loads(path.read_bytes())["data"]["data"]["values"] if path.stat().st_size else []
        for element, (_, function) in ELEMENTS.items():
            rows = [(r[3][:10], float(r[4])) for r in values if r[1] == element and r[2] == function and r[4] not in ("", None)]
            if rows:
                days, numbers = zip(*rows)
                parts[element] = pd.concat([parts[element], pd.Series(numbers, days)])
    d = pd.DataFrame({k: v[~v.index.duplicated()] for k, v in parts.items()})
    d["wsi"], d["datum"] = wsi, pd.to_datetime(d.index)
    return d.reset_index(drop=True)


def evaporation(d, latitude):
    """Možný výpar v mm za den (Hargreaves a Samani 1985, FAO 56)."""
    day, phi = d.datum.dt.dayofyear.values, np.radians(latitude)
    distance = 1 + 0.033 * np.cos(2 * np.pi * day / 365)
    tilt = 0.409 * np.sin(2 * np.pi * day / 365 - 1.39)
    sunset = np.arccos(-np.tan(phi) * np.tan(tilt))
    radiation = 24 * 60 / np.pi * 0.082 * distance * (
        sunset * np.sin(phi) * np.sin(tilt) + np.cos(phi) * np.cos(tilt) * np.sin(sunset))
    return 0.0023 * 0.408 * radiation * (d.teplota + 17.8) * np.sqrt((d.TMA - d.TMI).clip(lower=0))


def usual(series):
    """Obvyklá hodnota roku podle okolních let bez hodnoceného roku."""
    out = {}
    for year in series.index:
        weight = np.clip(1 - (np.abs(series.index - year) / SPAN) ** 3, 0, None) ** 3
        weight = np.where(series.index == year, 0, weight)
        out[year] = np.polyfit(series.index - year, series.values, 1, w=np.sqrt(weight))[1]
    return pd.Series(out)


def season(data, column, start, end, total):
    """Průměr stanic za část roku jako odchylka od jejich vlastních průměrů, vrácená na společnou úroveň."""
    day = data.datum.dt.strftime("%m-%d")
    part = data[(day >= start) & (day <= end)]
    group = part.groupby(["wsi", part.datum.dt.year])[column]
    length = (pd.Timestamp("2025-" + end) - pd.Timestamp("2025-" + start)).days + 1
    value = (group.mean() * (length if total else 1))[group.count() >= 0.95 * length]
    base = value[value.index.get_level_values(1) < 2026].groupby("wsi").mean()
    return (value - base).groupby("datum").mean() + base.mean()


def groups(temperature, balance):
    """Zařazení let: teplý a suchý, jen teplý, jen suchý, ostatní."""
    years = list(YEARS)
    warm, dry = temperature - usual(temperature), balance - usual(balance)
    hot, lack = warm > warm.loc[years].quantile(2 / 3), dry < dry.loc[years].quantile(1 / 3)
    names = np.select([hot & lack, hot, lack], ["teplo i sucho", "jen teplo", "jen sucho"], "ostatní")
    return pd.Series(names, temperature.index), warm, dry


def summary(anomaly, names):
    out = {}
    for name in ("teplo i sucho", "jen teplo", "jen sucho", "ostatní"):
        values = anomaly[names.loc[anomaly.index] == name]
        means = RNG.choice(values.values, (10000, len(values))).mean(axis=1)
        out[name] = {"let": len(values), "prumer": round(values.mean(), 1),
                     "rozpeti95": [round(v, 1) for v in np.percentile(means, [2.5, 97.5])],
                     "letSPropademPod5": int((values < -5).sum()), "roky": [int(y) for y in values.index]}
    return out


def shuffled(anomaly, names, repeats=20000):
    """Jak často by náhodné přeházení výnosů mezi roky dalo skupině teplých a suchých let stejně nízký průměr."""
    mask = (names.loc[anomaly.index] == "teplo i sucho").values
    order = np.argsort(RNG.random((repeats, len(anomaly))), axis=1)
    return float((anomaly.values[order][:, mask].mean(axis=1) <= anomaly.values[mask].mean()).mean())


def main():
    CACHE.mkdir(parents=True, exist_ok=True)
    stations = pd.read_csv(ROOT / "stanice.csv").set_index("wsi")
    with ThreadPoolExecutor(8) as pool:
        data = pd.concat(pool.map(station, stations.index), ignore_index=True)
    data["teplota"] = (data.TMA + data.TMI) / 2
    data["vypar"] = evaporation(data, stations.sirka.reindex(data.wsi).values)
    data["bilance"] = data.SRA - data.vypar
    data["den27"] = np.where(data.TMA.notna(), data.TMA >= 27, np.nan)

    table = pd.read_csv(ROOT / "vynosy-csu.csv").set_index("rok")
    crop = table.vynos_t_ha
    level = usual(crop)
    anomaly = 100 * (crop / level - 1)
    five = pd.Series({y: 100 * (crop[y] / crop.loc[y - 5:y - 1].mean() - 1) for y in crop.index if y >= 1966})

    weather = pd.DataFrame({
        "teplota_kveten_cerven": season(data, "teplota", "05-01", "06-30", False),
        "srazky_kveten_cerven": season(data, "SRA", "05-01", "06-30", True),
        "bilance_kveten_cerven": season(data, "bilance", "05-01", "06-30", True),
        "dny_27_cerven": season(data, "den27", "06-01", "06-30", True),
    })
    names, warm, dry = groups(weather.teplota_kveten_cerven, weather.bilance_kveten_cerven)
    years = list(YEARS)
    known = anomaly.loc[years]
    fit = stats.linregress(warm.loc[years], known)
    slope = [stats.linregress(warm.loc[years].values[i], known.values[i]).slope for i in RNG.integers(0, len(years), (5000, len(years)))]
    r = lambda a, b=known: round(float(stats.pearsonr(a.loc[b.index], b)[0]), 2)

    # Kontroly: jiná míra sucha, jiné okno, jiné srovnání výnosu a počasí bez odečtení vývoje.
    rain = groups(weather.teplota_kveten_cerven, weather.srazky_kveten_cerven)[0]
    longer = groups(season(data, "teplota", "04-15", "06-30", False), season(data, "bilance", "04-15", "06-30", True))[0]
    raw_t, raw_b = weather.teplota_kveten_cerven, weather.bilance_kveten_cerven
    raw = pd.Series(np.where((raw_t > raw_t.loc[years].quantile(2 / 3)) & (raw_b < raw_b.loc[years].quantile(1 / 3)), "teplo i sucho", "ostatní"), raw_t.index)
    checks = {
        "sucho podle srážek": summary(known, rain)["teplo i sucho"],
        "okno 15. dubna až 30. června": summary(known, longer)["teplo i sucho"],
        "výnos proti pěti předchozím rokům": summary(five.loc[1966:2025], names)["teplo i sucho"],
        "počasí bez odečtení dlouhodobého vývoje": {"let": int((raw.loc[years] == "teplo i sucho").sum()), "prumer": round(known[raw.loc[years] == "teplo i sucho"].mean(), 1)},
        "roky 1961–1992": summary(known.loc[:1992], names)["teplo i sucho"],
        "roky 1993–2025": summary(known.loc[1993:], names)["teplo i sucho"],
    }

    models = pd.read_csv(MODELS)
    models = models[(models.velicina == "tas") & models.mesic.isin([5, 6])].pivot_table(index="model", columns="klima", values="teplota_c")
    shift = models["s vlivem člověka"] - models["bez vlivu člověka"]

    # Sezona 2018 na stanici Praha-Ruzyně a obvyklý průběh let 1991–2020.
    ruz = data[data.wsi == RUZYNE].set_index("datum")[["teplota", "SRA", "vypar", "bilance"]].sort_index()
    ruz["den"] = ruz.index.strftime("%m-%d")
    ruz["soucet"] = ruz.groupby(ruz.index.year).bilance.cumsum()
    ruz["klouzava"] = ruz.groupby(ruz.index.year).teplota.transform(lambda s: s.rolling(7, center=True, min_periods=4).mean())
    normal = ruz[(ruz.index.year >= 1991) & (ruz.index.year <= 2020)]
    course = ruz[ruz.index.year == 2018].set_index("den")[["klouzava", "soucet"]].join(
        normal.groupby("den")[["klouzava", "soucet"]].mean(), rsuffix="_1991_2020").round(2)
    course.columns = ["teplota_7dni_2018_c", "bilance_od_1_brezna_2018_mm", "teplota_7dni_1991_2020_c", "bilance_od_1_brezna_1991_2020_mm"]
    course.to_csv(ROOT / "ruzyne-2018.csv")
    months = lambda frame: frame.groupby([frame.index.year, frame.index.month]).agg({"teplota": "mean", "SRA": "sum", "bilance": "sum"})
    m2018, usual_months = months(ruz[ruz.index.year == 2018]).loc[2018], months(normal).groupby(level=1).mean()

    period = lambda s, a, b: round(float(s.loc[a:b].mean()), 1)
    result = {
        "vynos": {"nejhlubsiPropady": {int(y): round(v, 1) for y, v in anomaly.nsmallest(12).items()},
                  "protiPetiLetum": {int(y): round(v, 1) for y, v in five.nsmallest(8).items()},
                  "odchylka2018": round(anomaly[2018], 1), "odchylka2026": round(anomaly[2026], 1),
                  "smerodatnaOdchylka": {"1961–1990": round(anomaly.loc[1961:1990].std(), 1), "1996–2025": round(anomaly.loc[1996:2025].std(), 1)}},
        "vztah": {"let": len(years), "korelaceTeplota": r(warm), "pTeplota": float(f"{stats.pearsonr(warm.loc[years], known)[1]:.1g}"),
                  "sklonProcentNaStupen": round(fit.slope, 1), "sklonRozpeti95": [round(v, 1) for v in np.percentile(slope, [2.5, 97.5])],
                  "usek": round(fit.intercept, 2), "vysvetlenyPodil": round(fit.rvalue ** 2, 2),
                  "korelaceSrazky": r(weather.srazky_kveten_cerven), "korelaceBilance": r(weather.bilance_kveten_cerven),
                  "korelaceDny27Cerven": r(weather.dny_27_cerven)},
        "skupiny": summary(known, names),
        "nahodneRozdeleni": shuffled(known, names),
        "kontroly": checks,
        "pocasi": {name: {"1961–1990": period(weather[name], 1961, 1990), "1996–2025": period(weather[name], 1996, 2025), "2018": round(weather[name][2018], 1), "2026": round(weather[name][2026], 1)} for name in weather},
        "skupina2026": names[2026],
        "ruzyne2018": {"teplota": m2018.teplota.round(1).to_dict(), "teplota1991_2020": usual_months.teplota.round(1).to_dict(),
                       "srazky": m2018.SRA.round(0).to_dict(), "srazky1991_2020": usual_months.SRA.round(0).to_dict(),
                       "bilanceDo31Cervence": round(course.iloc[-1, 1]), "bilanceDo31Cervence1991_2020": round(course.iloc[-1, 3]),
                       "bilanceDo31Kvetna": round(course.loc["05-31"].iloc[1]), "bilanceDo31Kvetna1991_2020": round(course.loc["05-31"].iloc[3])},
        "lidskyVlivKvetenCerven": {"modelu": len(shift), "prumer": round(shift.mean(), 1), "nejmene": round(shift.min(), 1), "nejvice": round(shift.max(), 1),
                                   "kvartily": [round(v, 1) for v in shift.quantile([0.25, 0.75])], "modely": shift.round(2).to_dict()},
    }
    (ROOT / "vypocty.json").write_text(json.dumps(result, ensure_ascii=False, indent=1, default=float) + "\n", encoding="utf-8")
    out = pd.DataFrame({"vynos_t_ha": crop, "obvykly_vynos_t_ha": level.round(2), "odchylka_procent": anomaly.round(1), "proti_peti_letum_procent": five.round(1)}).join(weather.round(1))
    out["teplota_odchylka_c"], out["bilance_odchylka_mm"], out["skupina"] = warm.round(2), dry.round(1), names
    out.rename_axis("rok").to_csv(ROOT / "roky.csv")


if __name__ == "__main__":
    main()
