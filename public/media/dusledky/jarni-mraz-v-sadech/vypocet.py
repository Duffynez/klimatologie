"""Vlastní výpočty článku Jarní mráz a úroda.

Stáhne denní teploty a fenologická pozorování ČHMÚ (opendata.chmi.cz, CC BY 4.0) do zadané složky
a uloží vypocty.json, mrazy-po-letech.csv, duben-2024.csv a tresen-a-mraz.csv.

Postup:
1. Denní průměr (prvek T, AVG) a denní minimum (prvek TMI, 20:00) za březen až červen. Rok stanice
   platí, když má obě hodnoty alespoň ve 118 ze 122 dní. Do dlouhé řady patří 75 stanic do 600 m n. m.,
   které mají v letech 1961–2025 nejméně 62 platných let. Seznam je v souboru stanice.csv.
2. Den plného květu třešně odhaduje součet denních průměrů nad 0 °C od 1. března. Práh se vybírá podle
   pozorovaných dat, kdy kvetla polovina květů (PK50), u 324 pozorování z let 2014–2025. Jabloně kvetou
   v Lednici o 13 dní později, proto se u nich práh zvyšuje o teplo, které se za tu dobu obvykle nasčítá.
3. Poškozující mráz znamená denní minimum −2,2 °C nebo nižší ode dne plného květu do 30. června.
4. Rozdíl teplot s lidským vlivem a bez něj (modely-vliv-cloveka.csv z modely.py) se odečte od denních
   teplot let 2001–2020 a celý výpočet se zopakuje.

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
CHMI = "https://opendata.chmi.cz/meteorology/"
DAILY = CHMI + "climate/historical_csv/data/daily/temperature/dly-{}-{}.csv"
RECENT = CHMI + "climate/recent/data/daily/{:02d}/dly-{}-2026{:02d}.json"
CHERRY = CHMI + "phenology/wood_species/data/Tresen_ptaci.csv"
DAYS = [f"{d:%m-%d}" for d in pd.date_range("2025-03-01", "2025-06-30")]
MONTH = np.array([int(d[:2]) for d in DAYS])
FROST, HARD_FROST = -2.2, -3.9  # Teploty pro 10 a 90 % zničených pupenů jabloně v plném květu, Ballard et al. 1981.
RNG = np.random.default_rng(2026)
LAPSE = 0.0065  # Pokles teploty ve °C na metr výšky při přepočtu ze stanice na fenologickou lokalitu.


def download(url):
    for attempt in range(4):
        try:
            with urllib.request.urlopen(url, timeout=120) as response:
                return response.read()
        except urllib.error.HTTPError as error:
            if error.code == 404:
                return None  # Stanice v daném měsíci roku 2026 neměřila.
            raise
        except OSError:
            if attempt == 3:
                raise


def station(wsi):
    """Denní průměr a minimum jedné stanice za březen až červen, historické soubory a rok 2026."""
    path = CACHE / f"{wsi}.csv"
    if not path.exists():
        parts = {}
        for element, function in (("T", "AVG"), ("TMI", "20:00")):
            raw = CACHE / f"{wsi}-{element}.tmp"
            raw.write_bytes(download(DAILY.format(wsi, element)))
            d = pd.read_csv(raw, usecols=["TIMEFUNC", "DT", "VALUE"], dtype={"DT": str}, low_memory=False)
            raw.unlink()
            d = d[(d.TIMEFUNC == function) & (d.DT >= "1961") & (d.DT < "2026") & d.DT.str[5:7].between("03", "06")]
            parts[element] = d.drop_duplicates("DT").set_index(d.drop_duplicates("DT").DT.str[:10]).VALUE
        rows = []
        for month in range(3, 7):
            content = download(RECENT.format(month, wsi, month))
            values = json.loads(content)["data"]["data"]["values"] if content else []
            rows += [r[1:5] for r in values if (r[1], r[2]) in (("T", "AVG"), ("TMI", "20:00"))]
        new = pd.DataFrame(rows, columns=["prvek", "funkce", "den", "hodnota"])
        for element in parts:
            part = new[new.prvek == element]
            parts[element] = pd.concat([parts[element], pd.Series(part.hodnota.values.astype(float), part.den.str[:10].values)])
        pd.concat(parts, axis=1).rename_axis("datum").to_csv(path)
    d = pd.read_csv(path)
    d["wsi"], d["rok"], d["den"] = wsi, d.datum.str[:4].astype(int), d.datum.str[5:]
    return d


def tables(names):
    with ThreadPoolExecutor(6) as pool:
        data = pd.concat(pool.map(station, names))
    mean, low = (data.pivot_table(index=["wsi", "rok"], columns="den", values=c).reindex(columns=DAYS) for c in ("T", "TMI"))
    low = low.reindex(mean.index)
    valid = (mean.notna() & low.notna()).sum(axis=1) >= 118
    return mean[valid].interpolate(axis=1, limit_direction="both"), low[valid]


def bloom(mean, base, start, threshold):
    """Pořadí dne plného květu (0 = 1. března). Když se práh nenaplní, platí poslední den června."""
    total = np.where(np.array(DAYS) >= start, np.clip(mean - base, 0, None), 0).cumsum(axis=1)
    return np.where(total[:, -1] >= threshold, (total >= threshold).argmax(axis=1), len(DAYS) - 1)


def after_bloom(low, day):
    return np.where(np.arange(len(DAYS)) >= day[:, None], low, np.nan)


def date(position):
    d = pd.Timestamp("2025-03-01") + pd.Timedelta(days=round(float(position)))
    return f"{d.day}. {d.month}."


def cherry(result):
    path = CACHE / "Tresen_ptaci.csv"
    if not path.exists():
        path.write_bytes(download(CHERRY))
    table = pd.read_csv(path)
    table.columns = ["lokalita", "rok", "plodina", "faze", "den"]
    table["den"] = pd.to_numeric(table.den, errors="coerce")
    table = table[table.den < 400].pivot_table(index=["lokalita", "rok"], columns="faze", values="den")
    # Den v roce převádíme na počet dní od 1. března.
    march = pd.Series([60 + (y % 4 == 0) for y in table.index.get_level_values("rok")], table.index)
    table = table.sub(march, axis=0)
    links = pd.read_csv(ROOT / "tresen-a-stanice.csv")
    mean, low = tables(sorted(links.wsi.unique()))
    rows = [(r.lokalita, r.rok, r.wsi, r.vyskovy_rozdil_m) for r in links.itertuples() if (r.wsi, r.rok) in mean.index]
    sites = pd.DataFrame(rows, columns=["lokalita", "rok", "wsi", "rozdil"]).set_index(["lokalita", "rok"]).join(table)
    index = list(zip(sites.wsi, sites.index.get_level_values("rok")))
    warm, cold = mean.loc[index].values + LAPSE * sites.rozdil.values[:, None], low.loc[index].values
    observed, years = sites.PK50.values, sites.index.get_level_values("rok").values

    def error(chosen, base, start, threshold):
        return np.sqrt(np.nanmean((bloom(warm[chosen], base, start, threshold) - observed[chosen]) ** 2))

    steps, everything = range(100, 500, 5), np.ones(len(sites), bool)
    threshold = min(steps, key=lambda t: error(everything, 0, "03-01", t))
    left_out = []
    for year in np.unique(years):
        other = years != year
        best = min(steps, key=lambda t: error(other, 0, "03-01", t))
        left_out.append(bloom(warm[~other], 0, "03-01", best) - observed[~other])
    model = bloom(warm, 0, "03-01", threshold)
    known = ~np.isnan(observed)
    # Jiné počítání jarního tepla slouží jako kontrola, zda výsledek nezávisí na volbě modelu.
    others = {base: min(range(40, 300, 5), key=lambda t: error(everything, base, "03-01", t)) for base in (4, 5)}
    result["modelKvetu"] = {
        "jinePrahy": {f"nad {b} °C": {"prah": t, "odchylkaDnu": round(float(error(everything, b, "03-01", t)), 1)} for b, t in others.items()},
        "prahSoucetStupnuDni": threshold, "pozorovani": len(sites), "lokalit": sites.index.get_level_values(0).nunique(),
        "odchylkaDnu": round(float(error(everything, 0, "03-01", threshold)), 1),
        "odchylkaVynechanyRok": round(float(np.sqrt(np.nanmean(np.concatenate(left_out) ** 2))), 1),
        "korelace": round(float(np.corrcoef(model[known], observed[known])[0, 1]), 2)}
    begin = sites.PK10.values
    frost = np.where(np.arange(len(DAYS)) >= np.nan_to_num(begin, nan=999)[:, None], cold, np.nan)
    sites["minimum_po_rozkvetu_c"] = [np.nanmin(r) if np.isfinite(r).any() else np.nan for r in frost]
    sites["noci_s_mrazem"] = np.where(np.isnan(begin), np.nan, (frost <= FROST).sum(axis=1))
    known_sites = sites.dropna(subset=["minimum_po_rozkvetu_c"])
    year = known_sites.groupby("rok").agg(lokalit=("noci_s_mrazem", "size"), podil=("noci_s_mrazem", lambda v: (v > 0).mean()),
                                          noci=("noci_s_mrazem", "mean"), prumerneMinimum=("minimum_po_rozkvetu_c", "mean"),
                                          nejnizsi=("minimum_po_rozkvetu_c", "min"), zacatek=("PK10", "mean"), plny=("PK50", "mean"), konec=("KK", "mean"))
    result["tresen"] = {str(y): {"lokalit": int(r.lokalit), "podilSMrazem": round(r.podil, 2), "nociSMrazem": round(r.noci, 1), "prumerneMinimum": round(r.prumerneMinimum, 1),
                                 "nejnizsi": round(r.nejnizsi, 1), "zacatekKvetu": date(r.zacatek), "plnyKvet": date(r.plny), "konecKvetu": date(r.konec)} for y, r in year.iterrows()}
    result["tresenPrumer"] = {c: date(year[k].drop(2024).mean()) for c, k in (("zacatekKvetu", "zacatek"), ("plnyKvet", "plny"), ("konecKvetu", "konec"))}
    result["tresenPrumer"]["podilSMrazemBez2024"] = round(float(year.podil.drop(2024).mean()), 2)
    sites.reset_index()[["lokalita", "rok", "wsi", "PK10", "PK50", "KK", "minimum_po_rozkvetu_c", "noci_s_mrazem"]].rename(
        columns={"PK10": "zacatek_kvetu_dnu_od_1_brezna", "PK50": "plny_kvet_dnu_od_1_brezna", "KK": "konec_kvetu_dnu_od_1_brezna"}).to_csv(ROOT / "tresen-a-mraz.csv", index=False)
    return {0: threshold, **others}


def yearly(mean, low, threshold, base=0, start="03-01", limit=FROST):
    day = bloom(mean.values, base, start, threshold)
    after = after_bloom(low.values, day)
    d = pd.DataFrame({"kvet": day, "minimum": np.nanmin(after, axis=1), "mraz": (after <= limit).any(axis=1), "noci": (after <= limit).sum(axis=1)}, index=mean.index)
    return d.groupby("rok").agg(stanic=("kvet", "size"), kvet=("kvet", "mean"), minimum=("minimum", "mean"), podil=("mraz", "mean"), noci=("noci", "mean"))


def trend(series):
    slope, _, bottom, top = stats.theilslopes(series, series.index)
    return {"zaDesetileti": round(10 * slope, 3), "dolni": round(10 * bottom, 3), "horni": round(10 * top, 3),
            "p": round(float(stats.kendalltau(series.index, series).pvalue), 2)}


def difference(share):
    """Rozdíl průměrů let 1996–2025 a 1961–1990 v procentních bodech, 95% rozpětí náhodným výběrem let."""
    old, new = share.loc[1961:1990].values, share.loc[1996:2025].values
    pick = lambda v: v[RNG.integers(0, len(v), (10000, len(v)))].mean(axis=1)
    bottom, top = np.percentile(pick(new) - pick(old), [2.5, 97.5])
    return {"bodu": round(100 * float(new.mean() - old.mean()), 1), "dolni": round(100 * float(bottom), 1), "horni": round(100 * float(top), 1)}


def long_series(result, mean, low, limits):
    threshold = limits[0]
    year = yearly(mean, low, threshold)
    # V Lednici kvetou jabloně o 13 dní později než třešně (Zahradníček a kol. 2024). Při průměrné teplotě
    # 17.–30. dubna to odpovídá dalším stupnům a dnům, o které posuneme práh pro jabloně.
    gap = float(mean.loc[:, "04-18":"04-30"].mean(axis=1).groupby("rok").mean().loc[:2025].mean()) * 13
    apple = yearly(mean, low, threshold + round(gap))
    out = year.assign(plny_kvet=[date(v) for v in year.kvet], podil_jablone=apple.podil)
    out.round({"kvet": 1, "minimum": 2, "podil": 3, "podil_jablone": 3, "noci": 2}).to_csv(ROOT / "mrazy-po-letech.csv")
    past = year.loc[:2025]
    complete = [w for w in mean.index.get_level_values(0).unique() if {*range(1961, 2026)} <= set(mean.loc[w].index)]
    variants = {"jen úplné stanice": yearly(mean.loc[complete], low.loc[complete], threshold),
                "mráz −3,9 °C a nižší": yearly(mean, low, threshold, limit=HARD_FROST),
                "odhadovaný květ jabloní": apple,
                "jabloně, květ o 3 dny dřív": yearly(mean, low, threshold + round(gap * 10 / 13)), "jabloně, květ o 3 dny později": yearly(mean, low, threshold + round(gap * 16 / 13)),
                "jarní teplo nad 4 °C": yearly(mean, low, limits[4], 4), "jarní teplo nad 5 °C": yearly(mean, low, limits[5], 5)}
    result["dlouhaRada"] = {
        "stanic": mean.index.get_level_values(0).nunique(), "stanic2026": int(year.stanic[2026]), "podilPrumer": round(float(past.podil.mean()), 3),
        "podil1961_1990": round(float(past.podil.loc[:1990].mean()), 3), "podil1996_2025": round(float(past.podil.loc[1996:].mean()), 3),
        "kvet1961_1990": date(past.kvet.loc[:1990].mean()), "kvet1996_2025": date(past.kvet.loc[1996:].mean()), "rozdilPodilu": difference(past.podil), "trendPodilu": trend(past.podil), "trendKvetu": trend(past.kvet), "trendMinima": trend(past.minimum),
        "nejhorsi": {str(k): round(float(v), 2) for k, v in year.podil.sort_values(ascending=False).head(10).items()},
        "rok2026": {"podil": round(float(year.podil[2026]), 2), "plnyKvet": date(year.kvet[2026]), "prumerneMinimum": round(float(year.minimum[2026]), 1)},
        "varianty": {k: {"stanic": int(v.stanic.max()), "podilPrumer": round(float(v.podil.loc[:2025].mean()), 3), "podil1961_1990": round(float(v.podil.loc[:1990].mean()), 3),
                         "podil1996_2025": round(float(v.podil.loc[1996:2025].mean()), 3), "rozdil": difference(v.podil), "trend": trend(v.podil.loc[:2025])} for k, v in variants.items()}}

    harvest = pd.read_csv(ROOT / "urody-csu.csv").set_index("rok")
    result["urodaAMraz"] = {"let": len(harvest)}
    values = harvest.jablka_kg_na_strom
    r, p = stats.pearsonr(apple.podil.loc[values.index], values)
    result["jablone"] = {"posunPrahu": round(gap), "podil": {str(y): round(float(apple.podil[y]), 2) for y in (1981, 2011, 2016, 2017, 2019, 2020, 2024, 2026)},
                         "nejhorsi": {str(k): round(float(v), 2) for k, v in apple.podil.nlargest(8).items()},
                         "letNadDesetinou": {"1961–1990": int((apple.podil.loc[1961:1990] > 0.1).sum()), "1996–2025": int((apple.podil.loc[1996:2025] > 0.1).sum())},
                         "plnyKvet2017": date(apple.kvet[2017]), "plnyKvet2024": date(apple.kvet[2024]), "korelaceSUrodou": round(float(r), 2), "p": round(float(p), 3)}
    for fruit in ("jablka", "hrusky", "tresne", "visne", "merunky", "broskve"):
        values = harvest[f"{fruit}_kg_na_strom"]
        r, p = stats.pearsonr(past.podil.loc[values.index], values)
        result["urodaAMraz"][fruit] = {"korelace": round(float(r), 2), "p": round(float(p), 3),
                                       "bez2024": round(float(stats.pearsonr(past.podil.loc[values.index].drop(2024), values.drop(2024))[0]), 2)}


def april(result, low):
    normal = low[low.index.get_level_values("rok").isin(range(1991, 2021))].mean()
    now = low.xs(2024, level="rok")
    table = pd.DataFrame({"prumerne_minimum_2024_c": now.mean(), "prumer_1991_2020_c": normal, "podil_stanic_s_mrazem": (now <= FROST).mean()}).loc["03-25":"05-05"]
    table.round(3).rename_axis("den").to_csv(ROOT / "duben-2024.csv")
    result["duben2024"] = {"stanic": len(now), "nejnizsiPrumer": {d: round(float(v), 1) for d, v in table.prumerne_minimum_2024_c.nsmallest(5).items()},
                           "podil": {d: round(float(v), 2) for d, v in table.podil_stanic_s_mrazem.nlargest(6).items()},
                           "nejnizsiStanice": {d: round(float(now[d].min()), 1) for d in table.podil_stanic_s_mrazem.nlargest(6).index}}


def human_share(result, mean, low, limits):
    models = pd.read_csv(ROOT / "modely-vliv-cloveka.csv").pivot_table(index=["velicina", "model", "mesic"], columns="klima", values="teplota_c")
    change = (models["s vlivem člověka"] - models["bez vlivu člověka"]).unstack()
    recent = mean.index.get_level_values("rok").isin(range(2001, 2021))
    warm, cold = mean[recent].values, low[recent].values

    def season(shift_mean, shift_low, base, limit):
        day = bloom(warm - shift_mean, base, "03-01", limit)
        after = after_bloom(cold - shift_low, day)
        return day.mean(), float((after <= FROST).any(axis=1).mean()), float(np.nanmin(after, axis=1).mean())

    summary = {}
    apple = limits[0] + result["jablone"]["posunPrahu"]
    for name, (base, limit) in {"hlavni": (0, limits[0]), "jablone": (0, apple), "teplo nad 4 °C": (4, limits[4]), "teplo nad 5 °C": (5, limits[5])}.items():
        now, rows = season(0, 0, base, limit), {}
        for model, shift in change.loc["tas"].iterrows():
            daily = shift.reindex(MONTH).values
            without = season(daily, daily, base, limit)
            rows[model] = {"kvetDrivDnu": without[0] - now[0], "podilBez": without[1], "pomer": now[1] / without[1], "minimumBez": without[2]}
            if model in change.loc["tasmin"].index:
                nights = change.loc[("tasmin", model)].reindex(MONTH).values
                rows[model]["podilBezVlastniMinima"] = season(daily, nights, base, limit)[1]
        table = pd.DataFrame(rows).T
        summary[name] = {"podilS": round(now[1], 3), "minimumS": round(now[2], 2), "souhrn": {
            c: {"median": round(float(table[c].median()), 3), "nejmene": round(float(table[c].min()), 3), "nejvice": round(float(table[c].max()), 3)} for c in table}}
        if name in ("hlavni", "jablone"):
            summary[name]["modely"] = {m: {k: round(float(v), 3) for k, v in r.dropna().items()} for m, r in table.iterrows()}
    warming = change.loc["tas"]
    result["podilCloveka"] = {"modelu": len(warming), "modeluSMinimy": len(change.loc["tasmin"]), "obdobi": "2001–2020", "stanicoRoku": len(warm),
                              "otepleniMedian": {str(m): round(float(warming[m].median()), 2) for m in warming}, **summary}


if __name__ == "__main__":
    CACHE.mkdir(parents=True, exist_ok=True)
    output = {}
    chosen = pd.read_csv(ROOT / "stanice.csv")
    limits = cherry(output)
    averages, minima = tables(chosen.wsi)
    long_series(output, averages, minima, limits)
    april(output, minima)
    human_share(output, averages, minima, limits)
    (ROOT / "vypocty.json").write_text(json.dumps(output, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
