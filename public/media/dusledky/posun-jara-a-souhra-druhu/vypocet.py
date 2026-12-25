"""Vlastní výpočty článku Posun jara a souhra druhů.

Stáhne veřejná zdrojová data do zadané složky a uloží vypocty.json, ceska-fenologie.csv,
ceske-teploty.csv, cesti-ptaci.csv a hoge-veluwe.csv.

Zdroje: fenologická pozorování a denní teploty ČHMÚ (opendata.chmi.cz, CC BY 4.0), hnízda a housenky
z parku Hoge Veluwe (Visser et al. 2021, Zenodo 5730499, CC0), denní teploty stanice De Bilt
(NOAA GHCN-Daily, NLM00006260) a početnost českých ptáků (Vermouzek et al. 2026, Zenodo 20055371, CC BY 4.0). Rozdíl teplot s lidským vlivem a bez něj čte z modely-vliv-cloveka.csv,
který vytváří modely.py.

Vyžaduje numpy, pandas a openpyxl. Spuštění: python3 vypocet.py složka-pro-stažená-data
"""

import json
import re
import sys
import urllib.request
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

import numpy as np
import pandas as pd

ROOT = Path(__file__).resolve().parent
CACHE = Path(sys.argv[1] if len(sys.argv) > 1 else "zdrojova-data")
CHMI = "https://opendata.chmi.cz/meteorology/"
DAILY = CHMI + "climate/historical_csv/data/daily/temperature/"
PHENOLOGY = {"sasanka": "herbs/data/Sasanka_hajni.csv", "buk": "wood_species/data/Buk_lesni.csv",
             "dub": "wood_species/data/Dub_letni.csv", "habr": "wood_species/data/Habr_obecny.csv"}
ZENODO = "https://zenodo.org/api/records/5730499/files/{}/content"
NESTS = "Tbl_Fitness_GT_HV_FirstClutches_CSNot0_YrLargerThan1973_IncludeIs1.xlsx"
PEAKS = "Tbl_PeakDate_Biomass_HVLim.xlsx"
BIRDS = "All_Indices_All_Trends_Czechia_Combination_2025.xlsx"
GHCN = "https://noaa-ghcn-pds.s3.amazonaws.com/csv/by_station/NLM00006260.csv"
YEARS = range(2014, 2026)
HATCH = 33  # Dny od prvního vejce do vrcholné potřeby mláďat podle Visser et al. 2021.
LAY_SLOPE, PEAK_SLOPE = -3.31, -6.03  # Dny na 1 °C podle Visser et al. 2021.
RNG = np.random.default_rng(2026)


def fetch(url, name):
    path = CACHE / name
    if not path.exists():
        with urllib.request.urlopen(url, timeout=120) as response:
            path.write_bytes(response.read())
    return path


def ols(y, *columns):
    x = np.column_stack([np.ones(len(y)), *columns])
    beta = np.linalg.lstsq(x, y, rcond=None)[0]
    rest = y - x @ beta
    error = np.sqrt(np.diag(rest @ rest / (len(y) - x.shape[1]) * np.linalg.inv(x.T @ x)))
    r2 = 1 - rest @ rest / ((y - y.mean()) ** 2).sum()
    return {"smernice": [round(float(b), 3) for b in beta[1:]], "chyba": [round(float(e), 3) for e in error[1:]],
            "r2": round(float(r2), 3)}


def rounded(series, digits=1):
    return {str(k): round(float(v), digits) for k, v in series.items()}


def czech_temperature():
    with urllib.request.urlopen(DAILY, timeout=120) as response:
        names = sorted(set(re.findall(r"dly-0-20000-0-\d+-T\.csv", response.read().decode())))

    def read(name):
        d = pd.read_csv(fetch(DAILY + name, name), usecols=["STATION", "TIMEFUNC", "DT", "VALUE"])
        d = d[(d.TIMEFUNC == "AVG") & (d.DT >= "1961") & (d.DT < "2026")]
        d = d.assign(rok=d.DT.str[:4].astype(int), mesic=d.DT.str[5:7].astype(int), den=d.DT.str[5:10])
        return d[d.mesic.between(3, 5)]

    with ThreadPoolExecutor(4) as pool:
        data = pd.concat(pool.map(read, names))
    days = data.groupby(["STATION", "rok"]).VALUE.count().unstack()
    recent = days[list(YEARS)].eq(92).all(axis=1)
    old = days.reindex(columns=range(1961, 2026)).ge(90).all(axis=1)
    return data[data.STATION.isin(recent[recent].index)], data[data.STATION.isin(old[old].index)]


def czech_window(result):
    recent, old = czech_temperature()
    recent = recent[recent.rok.isin(YEARS)]
    monthly = recent.groupby(["rok", "mesic"]).VALUE.mean().unstack()
    daily = recent.pivot_table(index="den", columns="rok", values="VALUE")
    pd.DataFrame({"rok2018_c": daily[2018], "prumer2014_2025_c": daily.mean(axis=1)}).round(2).to_csv(ROOT / "ceske-teploty.csv")
    spring = old[old.mesic.isin([3, 4])].groupby("rok").VALUE.mean()
    result["ceskeTeploty"] = {
        "stanice2014_2025": int(recent.STATION.nunique()), "brezen": rounded(monthly[3], 2), "duben": rounded(monthly[4], 2),
        "prumerBrezen": round(float(monthly[3].mean()), 2), "prumerDuben": round(float(monthly[4].mean()), 2),
        "stanice1961_2025": int(old.STATION.nunique()), "brezenDuben1961_1990": round(float(spring.loc[:1990].mean()), 2),
        "brezenDuben1996_2025": round(float(spring.loc[1996:].mean()), 2)}

    tables = {}
    for name, path in PHENOLOGY.items():
        d = pd.read_csv(fetch(CHMI + "phenology/" + path, Path(path).name))
        d.columns = ["stanice", "rok", "plodina", "faze", "den"]
        d["den"] = pd.to_numeric(d.den, errors="coerce")
        phase = "PK50" if name == "sasanka" else "PL50"
        tables[name] = d[(d.faze == phase) & (d.den < 400)].set_index(["stanice", "rok"]).den
    result["okno"], rows = {}, []
    for tree in ("buk", "dub", "habr"):
        pair = pd.concat({"sasanka": tables["sasanka"], "strom": tables[tree]}, axis=1).dropna()
        pair = pair[pair.index.get_level_values("rok").isin(YEARS)]
        pair["okno"] = pair.strom - pair.sasanka
        rows.append(pair.reset_index().assign(drevina=tree))
        year = pair.groupby("rok").mean()
        sites = pair.okno.unstack()
        # Rozdíly mezi lokalitami odečte společný výpočet s vlivem místa a roku.
        place, when = pd.get_dummies(pair.index.get_level_values(0), dtype=float), pd.get_dummies(pair.index.get_level_values(1), dtype=float)
        effect = np.linalg.lstsq(np.hstack([place, when]), pair.okno, rcond=None)[0][place.shape[1]:]
        result["okno"][tree] = {
            "dvojic": len(pair), "lokalit": len(sites), "rocne": rounded(year.okno), "prumerLet": round(float(year.okno.mean()), 1),
            "prumerBez2018": round(float(year.okno.drop(2018).mean()), 1),
            "sasanka2018": round(float(year.sasanka[2018]), 1), "strom2018": round(float(year.strom[2018]), 1),
            "sasankaPrumer": round(float(year.sasanka.mean()), 1), "stromPrumer": round(float(year.strom.mean()), 1),
            "lokalit2018": int(sites[2018].notna().sum()), "nejmene2018": int(sites[2018].min()), "nejvice2018": int(sites[2018].max()),
            "nejkratsi2018": int((sites[2018] == sites.min(axis=1)).sum()),
            "zavislostBrezenDuben": ols(effect, monthly[3].values, monthly[4].values),
            "zavislostPrumer": ols(effect, monthly[[3, 4]].mean(axis=1).values)}
    out = pd.concat(rows)[["drevina", "stanice", "rok", "sasanka", "strom", "okno"]].astype({"sasanka": int, "strom": int, "okno": int})
    out.to_csv(ROOT / "ceska-fenologie.csv", index=False)


def hoge_veluwe(result):
    nests = pd.read_excel(fetch(ZENODO.format(NESTS), NESTS))
    nests.columns = ["rok", "snaska", "potomci"]
    peak = pd.read_excel(fetch(ZENODO.format(PEAKS), PEAKS)).set_index("Year").MidDate
    weather = pd.read_csv(fetch(GHCN, "NLM00006260.csv"), header=None, usecols=[0, 1, 2, 3, 5], low_memory=False)
    weather.columns = ["id", "den", "prvek", "hodnota", "kontrola"]
    weather = weather[weather.kontrola.isna() & weather.prvek.isin(["TMAX", "TMIN"])]
    weather = weather.assign(hodnota=weather.hodnota.astype(float) / 10, den=pd.to_datetime(weather.den.astype(str)))
    weather = weather.pivot_table(index="den", columns="prvek", values="hodnota").mean(axis=1)
    year = nests.groupby("rok").snaska.agg(["mean", "count"]).rename(columns={"mean": "snaska", "count": "hnizd"})
    year["potreba"], year["housenky"] = year.snaska + HATCH, peak
    year["nesoulad"] = year.potreba - year.housenky
    year["teplota11_3az20_4"] = [weather[f"{y}-03-11":f"{y}-04-20"].mean() for y in year.index]
    year["teplota6_3az14_5"] = [weather[f"{y}-03-06":f"{y}-05-14"].mean() for y in year.index]
    year.round(2).to_csv(ROOT / "hoge-veluwe.csv")
    known = year.dropna()
    result["hogeVeluwe"] = {
        "hnizd": len(nests), "potomkuNaHnizdo": round(float(nests.potomci.mean()), 2), "asponJeden": round(float((nests.potomci > 0).mean()), 2),
        "snaskaNaStupen": ols(year.snaska.values, year.teplota11_3az20_4.values, year.index.values),
        "housenkyNaStupen": ols(known.housenky.values, known.teplota6_3az14_5.values, known.index.values),
        "nesoulad": rounded(known.nesoulad), "prumer": round(float(known.nesoulad.mean()), 1),
        "prumer2001_2020": round(float(known.nesoulad.loc[2001:2020].mean()), 1), "let": len(known),
        "letPotrebaPozdeji": int((known.nesoulad > 0).sum()),
        "desetileti": {f"{a}–{b}": round(float(known.nesoulad.loc[a:b].mean()), 1) for a, b in ((1985, 1994), (1995, 2004), (2005, 2014), (2011, 2020))},
        "posunZaDesetileti1985_2020": {c: ols(known[c].values, known.index.values / 10) for c in ("potreba", "housenky")},
        "rok2007": {k: round(float(v), 1) for k, v in known.loc[2007].items()}}

    # Úspěch jednotlivých hnízd se dělí průměrem téhož roku, aby se neslily dobré a špatné roky.
    nests["rozdil"] = nests.snaska + HATCH - nests.rok.map(peak)
    nests = nests.dropna(subset=["rozdil"])
    nests["pomer"] = nests.potomci / nests.groupby("rok").potomci.transform("mean")
    edges = [-99, -10, -5, 0, 5, 10, 15, 20, 25, 99]
    nests["trida"] = pd.cut(nests.rozdil, edges, right=False, labels=False)
    sums = nests.groupby(["rok", "trida"]).pomer.agg(["sum", "count"]).unstack(fill_value=0)
    picks = RNG.integers(0, len(sums), (4000, len(sums)))
    boot = sums["sum"].values[picks].sum(axis=1) / sums["count"].values[picks].sum(axis=1)
    low, high = np.percentile(boot, [2.5, 97.5], axis=0)
    mean, count = sums["sum"].sum() / sums["count"].sum(), sums["count"].sum()
    result["potomci"] = {"hnizd": len(nests), "let": len(sums), "tridy": [
        {"od": edges[i], "do": edges[i + 1], "hnizd": int(count[i]), "pomer": round(float(mean[i]), 2),
         "dolni": round(float(low[i]), 2), "horni": round(float(high[i]), 2)} for i in range(9)]}
    rank = nests.groupby("rok").snaska.rank(pct=True)
    third = pd.DataFrame({"casna": nests[rank <= 1 / 3].groupby("rok").potomci.mean(), "pozdni": nests[rank > 2 / 3].groupby("rok").potomci.mean(),
                          "nesoulad": nests.groupby("rok").rozdil.mean()})
    result["casneApozdni"] = {}
    for label, group in (("nesouladAspon8", third[third.nesoulad >= 8]), ("nesouladPod4", third[third.nesoulad < 4])):
        pick = group.values[RNG.integers(0, len(group), (4000, len(group)))].mean(axis=1)
        span = np.percentile(pick[:, 0] / pick[:, 1], [2.5, 97.5])
        result["casneApozdni"][label] = {"let": len(group), "pomer": round(float(group.casna.mean() / group.pozdni.mean()), 2),
                                         "dolni": round(float(span[0]), 2), "horni": round(float(span[1]), 2)}


def czech_birds(result):
    table = pd.read_excel(fetch(f"https://zenodo.org/api/records/20055371/files/{BIRDS}/content", BIRDS))
    names = {"Parus major": "sýkora koňadra", "Ficedula albicollis": "lejsek bělokrký", "Ficedula hypoleuca": "lejsek černohlavý"}
    measure, columns = table.Estimated_annual_population_measures, {}
    result["cestiPtaci"] = {}
    for latin, name in names.items():
        index, error = (table[(table.Species == latin) & (measure == m)].iloc[0] for m in ("Indices", "SE_indices"))
        years = [c for c in table.columns if isinstance(c, int)]
        columns[name], columns[f"{name}, směrodatná chyba"] = index[years].astype(float), error[years].astype(float)
        result["cestiPtaci"][name] = {"zmenaZaRokProcent": round(100 * (float(index.Trend_long) - 1), 2),
                                      "chybaProcent": round(100 * float(index.SE_trend_long), 2)}
    pd.DataFrame(columns).rename_axis("rok").to_csv(ROOT / "cesti-ptaci.csv")


def human_share(result):
    models = pd.read_csv(ROOT / "modely-vliv-cloveka.csv").pivot_table(index=["oblast", "model", "mesic"], columns="klima", values="teplota_c")
    change = (models["s vlivem člověka"] - models["bez vlivu člověka"]).unstack()
    czech, change = change.loc["Česko"], change.loc["Nizozemsko"]
    # Váhy odpovídají počtu dní z každého měsíce v období 11. 3. – 20. 4. a 6. 3. – 14. 5.
    lay_warming = (21 * change[3] + 20 * change[4]) / 41
    peak_warming = (26 * change[3] + 30 * change[4] + 14 * change[5]) / 70
    table = pd.DataFrame({"oteplení snůška": lay_warming, "oteplení housenky": peak_warming, "snůška dřív": -LAY_SLOPE * lay_warming,
                          "housenky dřív": -PEAK_SLOPE * peak_warming, "oteplení Česko 3–4": czech[[3, 4]].mean(axis=1)})
    table["nesoulad navíc"] = table["housenky dřív"] - table["snůška dřív"]
    result["podilCloveka"] = {"modelu": len(table), "obdobi": "2001–2020", "modely": {m: rounded(row, 2) for m, row in table.iterrows()}, "souhrn": {
        c: {"median": round(float(table[c].median()), 1), "nejmene": round(float(table[c].min()), 1), "nejvice": round(float(table[c].max()), 1)}
        for c in table}}


if __name__ == "__main__":
    CACHE.mkdir(parents=True, exist_ok=True)
    output = {}
    for step in (czech_window, czech_birds, hoge_veluwe, human_share):
        step(output)
    (ROOT / "vypocty.json").write_text(json.dumps(output, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
