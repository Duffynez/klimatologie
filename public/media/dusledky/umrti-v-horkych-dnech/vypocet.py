"""Vlastní výpočty článku Úmrtí v horkých dnech.

Vstupy jsou uložené vedle skriptu:
  umrti-tydny.csv   týdenní počty zemřelých v Česku podle pohlaví a věku (Eurostat, demo_r_mwk_05)
  teploty-denni.csv průměrná denní teplota čtrnácti stanic ČHMÚ od roku 1994
  obyvatele.csv     počet obyvatel k 1. lednu (Eurostat, demo_pjan)
  vlny.csv          49 českých vln veder let 1994–2015 (Urban a kol. 2017, doplňková tabulka S2, CC BY 4.0)

Výstupy: odhad-po-letech.csv a vypocty.json.
Nové stažení vstupů: python3 vypocet.py --stahnout
Vyžaduje numpy, pandas a statsmodels.
"""

import csv
import io
import json
import sys
import urllib.error
import urllib.request
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

import numpy as np
import pandas as pd
import statsmodels.api as sm

ROOT = Path(__file__).resolve().parent
EUROSTAT = "https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/{}?format=JSON&geo=CZ"
CHMU = "https://opendata.chmi.cz/meteorology/climate/"
# Stejných čtrnáct stanic používají Vésier a Urban 2023.
STATIONS = {
    "0-20000-0-11406": "Cheb", "0-203-0-11455": "Klatovy", "0-20000-0-11509": "Doksany",
    "0-20000-0-11518": "Praha-Ruzyně", "0-20000-0-11603": "Liberec", "0-203-0-11649": "Hradec Králové",
    "0-203-0-11589": "Třeboň", "0-20000-0-11636": "Kostelní Myslová", "0-20000-0-11659": "Přibyslav",
    "0-20000-0-11679": "Ústí nad Orlicí", "0-20000-0-11698": "Kuchařovice", "0-20000-0-11723": "Brno-Tuřany",
    "0-20000-0-11774": "Holešov", "0-20000-0-11782": "Mošnov",
}
GROUPS = {
    "0-64": ["Y_LT5"] + [f"Y{a}-{a + 4}" for a in range(5, 65, 5)],
    "65-74": ["Y65-69", "Y70-74"], "75-84": ["Y75-79", "Y80-84"], "85+": ["Y85-89", "Y_GE90"],
}
# Teplota nejnižší úmrtnosti v českých krajích podle Janoše a kol. 2023.
THRESHOLD = 18.1
# Hranice vlny veder podle Urbana a kol. 2017.
WAVE = 21.2
WEEKS = (22, 36)
LAGS = 3
DRAWS = 4000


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


def eurostat(name, query=""):
    data = json.loads(download(EUROSTAT.format(name) + query))
    codes = [list(data["dimension"][d]["category"]["index"]) for d in data["id"]]
    rows = []
    for position, value in data["value"].items():
        index = np.unravel_index(int(position), data["size"])
        rows.append([codes[d][i] for d, i in enumerate(index)] + [value])
    return pd.DataFrame(rows, columns=data["id"] + ["pocet"])


def station(wsi):
    d = pd.read_csv(io.BytesIO(download(f"{CHMU}historical_csv/data/daily/temperature/dly-{wsi}-T.csv")), low_memory=False)
    d = d[(d.TIMEFUNC == "AVG") & (d.DT >= "1994") & (d.DT < "2026")]
    old = pd.Series(d.VALUE.values.astype(float), d.DT.str[:10])
    new = {}
    for month in range(1, 13):
        content = download(f"{CHMU}recent/data/daily/{month:02d}/dly-{wsi}-2026{month:02d}.json")
        for row in json.loads(content)["data"]["data"]["values"] if content else []:
            if row[1:3] == ["T", "AVG"] and row[4] not in (None, ""):
                new[row[3][:10]] = float(row[4])
    joined = pd.concat([old, pd.Series(new, dtype=float)])
    return joined[~joined.index.duplicated()].rename(STATIONS[wsi])


def fetch():
    with ThreadPoolExecutor(7) as pool:
        t = pd.concat(pool.map(station, STATIONS), axis=1).sort_index()
    pd.DataFrame({"prumer_c": t.mean(axis=1).round(2), "pocet_stanic": t.notna().sum(axis=1)}).rename_axis("datum").to_csv(
        ROOT / "teploty-denni.csv", lineterminator="\n")
    d = eurostat("demo_r_mwk_05", "&sinceTimePeriod=2005-W01")
    wide = d.pivot_table(index="time", columns=["sex", "age"], values="pocet")
    out = pd.DataFrame({"celkem": wide["T"]["TOTAL"]})
    for sex, name in (("F", "zeny"), ("M", "muzi")):
        for group, ages in GROUPS.items():
            out[f"{name}_{group}"] = wide[sex][ages].sum(axis=1)
    out.astype(int).rename_axis("tyden").to_csv(ROOT / "umrti-tydny.csv", lineterminator="\n")
    people = eurostat("demo_pjan", "&sex=T&sinceTimePeriod=2005").pivot_table(index="time", columns="age", values="pocet")
    ages = [f"Y{a}" for a in range(85, 100)] + ["Y_OPEN"]
    pd.DataFrame({"celkem": people["TOTAL"], "od_85_let": people[ages].sum(axis=1)}).astype(int).rename_axis("rok").to_csv(
        ROOT / "obyvatele.csv", lineterminator="\n")


def load():
    t = pd.read_csv(ROOT / "teploty-denni.csv", index_col=0, parse_dates=True).prumer_c
    iso = t.index.isocalendar()
    week = (iso.year.astype(str) + "-W" + iso.week.astype(int).map("{:02d}".format)).values
    deaths = pd.read_csv(ROOT / "umrti-tydny.csv", index_col=0)
    people = pd.read_csv(ROOT / "obyvatele.csv", index_col=0)
    return t, week, deaths, people


def design(t, week, threshold=THRESHOLD, lags=LAGS, weeks=WEEKS, years=None, power=1):
    """Tabulka týdnů: počet úmrtí vysvětlují roky, roční doba a teplo nad prahem v témže a v předchozích týdnech."""
    heat = (np.clip(t - threshold, 0, None) ** power).groupby(week).mean().sort_index()
    index = [w for w in heat.index if w >= "2005" and weeks[0] <= int(w[6:]) <= weeks[1]]
    if years:
        index = [w for w in index if years[0] <= int(w[:4]) <= years[1]]
    year, z = np.array([int(w[:4]) for w in index]), (np.array([int(w[6:]) for w in index]) - 29) / 7
    x = pd.DataFrame({f"rok{y}": (year == y) * 1.0 for y in np.unique(year)}, index)
    x["obdobi"], x["obdobi2"] = z, z ** 2
    for y in np.unique(year)[1:]:
        x[f"sklon{y}"] = z * (year == y)
    for lag in range(lags):
        x[f"teplo{lag}"] = heat.shift(lag).reindex(index)
    return x, year


def fit(count, x):
    return sm.GLM(count.reindex(x.index), x, family=sm.families.Poisson()).fit(scale="X2")


def heat_deaths(count, x, year, result):
    """Úmrtí připsaná teplu po letech a jejich 95% rozmezí z náhodných výběrů koeficientů."""
    names = [c for c in x if c.startswith("teplo")]
    b, v = result.params[names].values, result.cov_params().loc[names, names].values
    n, h = count.reindex(x.index).values, x[names].values
    draws = np.random.default_rng(1).multivariate_normal(b, v, DRAWS)
    years = np.unique(year)
    total = lambda values: np.array([values[year == y].sum(axis=0) for y in years])
    best = total(n * (1 - np.exp(-h @ b)))
    sims = total(n[:, None] * (1 - np.exp(-h @ draws.T)))
    return pd.DataFrame({"odhad": best, "dolni": np.percentile(sims, 2.5, axis=1), "horni": np.percentile(sims, 97.5, axis=1)}, years), sims


def interval(value, digits=0):
    return [round(float(v), digits) if digits else round(float(v)) for v in value]


def main():
    t, week, deaths, people = load()
    count = deaths.celkem
    out = {"nastaveni": {"prah_c": THRESHOLD, "tydny": list(WEEKS), "zpozdeni_tydnu": LAGS - 1, "stanice": list(STATIONS.values())}}

    # Kontrola měření proti publikovaným hodnotám Urbana a kol. 2017.
    era = t["1994":"2015"]
    out["kontrola_teplot"] = {
        "percentil_95": round(era.quantile(.95), 1), "percentil_98": round(era.quantile(.98), 1),
        "3_az_15_srpna_2015": round(t["2015-08-03":"2015-08-15"].mean(), 1),
        "22_cervence_az_8_srpna_1994": round(t["1994-07-22":"1994-08-08"].mean(), 1),
    }
    # Dva srpnové týdny proti stejným týdnům okolních let, bez modelu.
    pair = lambda y: deaths.loc[[f"{y}-W32", f"{y}-W33"]].sum()
    around = pd.concat([pair(y) for y in (2012, 2013, 2014, 2016, 2017, 2018)], axis=1)
    out["tydny_32_a_33"] = {
        "2015": int(pair(2015).celkem), "okolni_roky": {str(y): int(pair(y).celkem) for y in (2012, 2013, 2014, 2016, 2017, 2018)},
        "prumer_okolnich": round(around.loc["celkem"].mean()),
        "skupiny_2015_a_prumer": {c: [int(pair(2015)[c]), round(around.loc[c].mean())] for c in deaths.columns[1:]},
    }

    x, year = design(t, week)
    result = fit(count, x)
    table, sims = heat_deaths(count, x, year, result)
    names = [c for c in x if c.startswith("teplo")]
    calm = x.assign(**{c: 0.0 for c in names})
    expected = result.get_prediction(calm).summary_frame()
    out["zakladni_model"] = {
        "koeficienty": interval(result.params[names], 4), "chyby": interval(result.bse[names], 4), "rozptyl": round(result.scale, 2),
        "prumer_za_rok": interval([table.odhad.mean(), *np.percentile(sims.mean(axis=0), [2.5, 97.5])]),
    }
    summer = expected.loc["2015-W23":"2015-W36"]
    out["leto_2015"] = [{"tyden": w, "umrti": int(count[w]), "ocekavane": round(r["mean"]), "dolni": round(r.mean_ci_lower), "horni": round(r.mean_ci_upper),
                         "teplota": round(t[week == w].mean(), 1)} for w, r in summer.iterrows()]
    hottest = x.teplo0.sort_values(ascending=False).index[:8]
    out["nejteplejsi_tydny"] = [{"tyden": w, "teplota": round(t[week == w].mean(), 1), "umrti": int(count[w]), "ocekavane": round(expected["mean"][w]),
                                 "navic_pct": round(100 * (count[w] / expected["mean"][w] - 1), 1)} for w in hottest]

    # Tepelná zátěž: součet stupňů nad prahem za týdny modelu.
    table["zatez_c_dny"] = pd.Series(x.teplo0.values * 7).groupby(year).sum()
    table["umrti_v_tydnech"] = pd.Series(count.reindex(x.index).values).groupby(year).sum()
    table["obyvatele"] = people.celkem.reindex(table.index).ffill()
    for c in ("odhad", "dolni", "horni"):
        table[c + "_na_10_mil"] = table[c] / table.obyvatele * 1e7
    table.round(1).assign(**{c: table[c].astype(int) for c in ("umrti_v_tydnech", "obyvatele")}).rename_axis("rok").to_csv(
        ROOT / "odhad-po-letech.csv", lineterminator="\n")
    rank = table.odhad.rank(ascending=False)
    out["poradi"] = [int(y) for y in rank.sort_values().index[:6]]

    # Souhlas se součty Urbana a kol. 2017 za vlny veder v letech 2005–2015.
    with (ROOT / "vlny.csv").open(encoding="utf-8") as file:
        waves = pd.DataFrame(csv.DictReader(file))
    waves["rok"] = waves.od.str[:4].astype(int)
    published = waves.groupby("rok").navic.apply(lambda v: v.astype(float).sum()).reindex(range(1994, 2016), fill_value=0)
    out["vlny_urban"] = {
        "po_letech_na_10_mil": {str(y): int(v) for y, v in published.items()},
        "prumer_1994_2004": round(published.loc[:2004].mean()), "prumer_2005_2015": round(published.loc[2005:].mean()),
        "vlastni_prumer_2005_2015": round(table.odhad_na_10_mil.loc[:2015].mean()),
        "korelace_s_vlastnim_odhadem": round(float(np.corrcoef(published.loc[2005:], table.odhad_na_10_mil.loc[:2015])[0, 1]), 2),
    }
    # Zátěž vlny: o kolik stupňů byl každý její den teplejší než hranice 21,2 °C, sečteno za celou vlnu.
    load_ = pd.Series([np.clip(t[a:b] - WAVE, 0, None).sum() for a, b in zip(waves.od, waves.do)], waves.vlna)
    extra, days, daily = (waves.set_index("vlna")[c].astype(float) for c in ("navic", "dni", "prumer_pct"))
    slope, shift = np.polyfit(load_, extra, 1)
    first = ~waves.set_index("vlna").rok.duplicated()
    r2 = lambda values: round(float(np.corrcoef(values, extra)[0, 1] ** 2), 2)
    out["vlny_urban"]["zatez"] = {
        "stupne_nad_21_2": {w: round(float(v), 1) for w, v in load_.items()}, "sklon": round(float(slope), 1), "posun": round(float(shift), 1),
        "r2_zatez": r2(load_), "r2_delka": r2(days), "vln_s_prirustkem_mimo_nahodu": int((waves.dolni.astype(float) > 0).sum()),
        "denni_prirustek_pct": {"všechny": round(daily.mean(), 1), "první v roce": round(daily[first].mean(), 1), "další v roce": round(daily[~first].mean(), 1)},
    }

    # Vývoj: co přidalo teplo, co počet očekávaných úmrtí a co síla odezvy.
    late = x.assign(**{f"pozdeji{i}": x[f"teplo{i}"] * (year >= 2016) for i in range(LAGS)})
    change = fit(count, late)
    halves = {"2005-2015": year <= 2015, "2016-2026": year >= 2016}
    base = expected["mean"].values
    trend = {}
    for name, mask in halves.items():
        trend[name] = {"odhad_za_rok": round(table.odhad[(table.index <= 2015) == (name == "2005-2015")].mean()),
                       "zatez_c_dny": round(float(x.teplo0.values[mask].sum() * 7 / 11), 1), "ocekavana_umrti_v_tydnech": round(base[mask].sum() / 11)}
    trend["zmena_odezvy_v_temze_tydnu"] = {"rozdil": round(change.params["pozdeji0"], 4), "chyba": round(change.bse["pozdeji0"], 4),
                                           "drive": round(change.params["teplo0"], 4), "p": round(float(change.pvalues["pozdeji0"]), 3)}
    late_names = [f"pozdeji{i}" for i in range(LAGS)]
    s = change.params[late_names].sum()
    se = float(np.sqrt(change.cov_params().loc[late_names, late_names].values.sum()))
    before = change.params[names].sum()
    trend["zmena_souctu_tri_tydnu"] = {"drive": round(float(before), 4), "rozdil": round(float(s), 4), "rozmezi": interval([s - 1.96 * se, s + 1.96 * se], 4)}
    trend["obyvatele_od_85_let"] = {str(y): int(people.od_85_let[y]) for y in (2005, 2015, people.index[-1])}
    trend["obyvatele"] = {str(y): int(people.celkem[y]) for y in (2005, 2015, people.index[-1])}
    slope = sm.OLS(table.odhad_na_10_mil, sm.add_constant((table.index - 2005) / 10)).fit()
    trend["sklon_na_10_mil_za_desetileti"] = interval([slope.params.iloc[1], *slope.conf_int().iloc[1]])
    out["vyvoj"] = trend

    # Citlivost výsledku na nastavení.
    variants = {"základní": {}, "práh 17 °C": {"threshold": 17}, "práh 20 °C": {"threshold": 20}, "účinek i ve třetím dalším týdnu": {"lags": 4},
                "květen až září": {"weeks": (18, 39)}, "červen až srpen": {"weeks": (23, 35)}, "strmější růst s teplotou": {"power": 1.5}}
    out["citlivost"] = {}
    for name, settings in variants.items():
        xx, yy = design(t, week, **settings)
        tt, _ = heat_deaths(count, xx, yy, fit(count, xx))
        out["citlivost"][name] = {"prumer": round(tt.odhad.mean()), "2015": round(tt.odhad[2015]), "2024": round(tt.odhad[2024]), "2026": round(tt.odhad[2026]),
                                  "nejvyssi_tri": [int(y) for y in tt.odhad.sort_values(ascending=False).index[:3]]}
    out["skupiny"] = {}
    for c in deaths.columns[1:]:
        r = fit(deaths[c], x)
        b, e = r.params.teplo0, r.bse.teplo0
        tt, _ = heat_deaths(deaths[c], x, year, r)
        out["skupiny"][c] = {"riziko_pri_plus_7": interval(np.exp(7 * np.array([b, b - 1.96 * e, b + 1.96 * e])), 2), "odhad_za_rok": round(tt.odhad.mean())}
    (ROOT / "vypocty.json").write_text(json.dumps(out, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    print(json.dumps(out, ensure_ascii=False, indent=1))


if __name__ == "__main__":
    if "--stahnout" in sys.argv:
        fetch()
    main()
