"""Vlastní výpočty článku Vytápění a chlazení domů. Výsledky ukládá do vypocty.json.

1. Vztah měsíční spotřeby plynu v domácnostech a službách a denostupňů (Eurostat, od května 2023).
2. Energie domácností na vytápění a chlazení v Česku a dalších zemích (Eurostat, 2015–2024).
3. Denostupně z denních průměrných teplot 13 stanic ČHMÚ, 1961–2025.
4. Denostupně v klimatu bez vlivu člověka (modely-vliv-cloveka.csv, připravuje modely.py).
5. Denostupně do konce století podle modelů CMIP6 (tabulka článku Oteplení Evropy na tomto webu).

Denostupně počítáme podle Eurostatu. Vytápěcí: 18 − T pro dny s průměrem T nejvýš 15 °C.
Chladicí: T − 21 pro dny s průměrem T aspoň 24 °C. Ostatní dny přispívají nulou.

Vyžaduje numpy a pandas. Spuštění: python3 vypocet.py <pracovní složka pro stažená data>
"""

import itertools
import json
import sys
import urllib.parse
import urllib.request
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

import numpy as np
import pandas as pd

ROOT = Path(__file__).resolve().parent
WORK = Path(sys.argv[1])
EUROSTAT = "https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/"
CHMI = "https://opendata.chmi.cz/meteorology/climate/historical_csv/data/daily/temperature/dly-{}-T.csv"
TWH = 1 / 3600  # Terajoule na miliardy kilowatthodin (TWh).
STATIONS = {
    "0-203-0-11785": "Frenštát pod Radhoštěm", "0-203-0-11468": "Žatec", "0-203-0-11563": "Brandýs nad Labem",
    "0-20000-0-11406": "Cheb", "0-20000-0-11519": "Praha-Karlov", "0-203-0-11561": "Semčice",
    "0-203-0-11769": "Valašské Meziříčí", "0-203-0-11742": "Olomouc-Holice", "0-20000-0-11567": "Praha-Kbely",
    "0-203-0-11788": "Vsetín", "0-20000-0-11603": "Liberec", "0-203-0-11455": "Klatovy", "0-20000-0-11659": "Přibyslav",
}
COUNTRIES = {"EL": "Řecko", "IT": "Itálie", "ES": "Španělsko", "HR": "Chorvatsko", "FR": "Francie", "HU": "Maďarsko",
             "CZ": "Česko", "DE": "Německo", "AT": "Rakousko", "FI": "Finsko", "EU27_2020": "EU"}
SEASON = {12: "zima", 1: "zima", 2: "zima", 3: "jaro", 4: "jaro", 5: "jaro", 6: "léto", 7: "léto", 8: "léto", 9: "podzim", 10: "podzim", 11: "podzim"}


def eurostat(dataset, **query):
    url = EUROSTAT + dataset + "?" + urllib.parse.urlencode({"format": "JSON", **query}, doseq=True)
    with urllib.request.urlopen(url, timeout=60) as response:
        data = json.load(response)
    axes = [sorted(data["dimension"][name]["category"]["index"], key=data["dimension"][name]["category"]["index"].get) for name in data["id"]]
    rows = [(*key, data["value"][str(n)]) for n, key in enumerate(itertools.product(*axes)) if str(n) in data["value"]]
    return pd.DataFrame(rows, columns=[*data["id"], "value"])


def station(wsi):
    cache = WORK / f"{wsi}.csv"
    if not cache.exists():
        with urllib.request.urlopen(CHMI.format(wsi), timeout=300) as response:
            lines = [line.decode() for line in response if b",AVG," in line]
        cache.write_text("".join(",".join(line.split(",")[3:5]) + "\n" for line in lines), encoding="utf-8")
    data = pd.read_csv(cache, header=None, names=["day", "t"])
    series = pd.Series(data.t.values, index=pd.to_datetime(data.day.str[:10]))
    days = pd.date_range("1961-01-01", "2025-12-31")
    return series[~series.index.duplicated()].reindex(days).interpolate(limit=31)


def degree_days(temperature):
    heating = (18 - temperature).where(temperature <= 15, 0.0)
    cooling = (temperature - 21).where(temperature >= 24, 0.0)
    return [part.groupby(part.index.year).sum().mean(axis=1) for part in (heating, cooling)]


def shifted(temperature, by_month):
    return temperature + np.asarray(by_month)[temperature.index.month.values - 1][:, None]


def spread(values, digits=0):
    q = np.quantile(values, [0.05, 0.5, 0.95])
    return {"median": round(float(q[1]), digits), "p5": round(float(q[0]), digits), "p95": round(float(q[2]), digits)}


def trend(series):
    x, y = series.index.values - series.index.values.mean(), series.values
    slope, start = np.polyfit(x, y, 1)
    error = np.sqrt(((y - slope * x - start) ** 2).sum() / (len(y) - 2) / (x**2).sum())
    return {"za_desetileti": round(float(slope * 10), 1), "smerodatna_chyba": round(float(error * 10), 1)}


def gas(stations):
    use = eurostat("nrg_cb_gasm", geo="CZ", nrg_bal="FC_OTH", siec="G3000", unit="TJ_GCV").set_index("time").value * TWH * 1000
    hdd = eurostat("nrg_chdd_m", geo="CZ", indic_nrg="HDD", unit="NR").set_index("time").value
    both = pd.DataFrame({"plyn_gwh": use, "denostupne": hdd}).dropna()

    def fit(data):
        slope, start = np.polyfit(data.denostupne, data.plyn_gwh, 1)
        residual = data.plyn_gwh - start - slope * data.denostupne
        return slope, start, 1 - residual.var() / data.plyn_gwh.var(), np.sqrt((residual**2).sum() / (len(data) - 2))

    slope, start, r2, error = fit(both)
    slope_error = error / np.sqrt(((both.denostupne - both.denostupne.mean()) ** 2).sum())
    usual = hdd[[f"{y}-02" for y in range(1991, 2021)]].mean()
    first = both[both.index < "2025"]
    s1, a1, _, _ = fit(first)
    later = both[both.index >= "2025"]
    february = stations[stations.index.month == 2]
    february = february.groupby(february.index.year).mean().mean(axis=1)
    return {
        "mesice": {k: {"plyn_gwh": round(r.plyn_gwh), "denostupne": round(r.denostupne)} for k, r in both.iterrows()},
        "primka": {"zaklad_gwh": round(start), "gwh_na_denostupen": round(slope, 2), "p_2_5_gwh": round(slope - 2.04 * slope_error, 2), "p_97_5_gwh": round(slope + 2.04 * slope_error, 2), "r2": round(r2, 3), "odchylka_gwh": round(error), "mesicu": len(both)},
        "obvykly_unor_1991_2020": {"denostupne": round(usual), "plyn_gwh": round(start + slope * usual), "p5_gwh": round(start + slope * usual - 1.96 * error), "p95_gwh": round(start + slope * usual + 1.96 * error)},
        "rok": {y: round(both.plyn_gwh[both.index.str.startswith(y)].sum()) for y in ("2024", "2025")},
        "zkouska_2025": {"skutecnost_gwh": round(later.plyn_gwh.sum()), "odhad_z_let_2023_2024_gwh": round(float((a1 + s1 * later.denostupne).sum()))},
        "teplota_unora_c": {"2024": round(float(february[2024]), 1), "2025": round(float(february[2025]), 1), "1991-2020": round(float(february.loc[1991:2020].mean()), 1), "nejteplejsi": {str(k): round(float(v), 1) for k, v in february.nlargest(3).items()}},
    }


def households():
    geo = list(COUNTRIES)
    use = eurostat("nrg_d_hhq", geo=geo, nrg_bal=["FC_OTH_HH_E", "FC_OTH_HH_E_SH", "FC_OTH_HH_E_SC"], siec="TOTAL", unit="TJ")
    use = use.pivot_table(index=["geo", "time"], columns="nrg_bal", values="value")
    degree = eurostat("nrg_chdd_a", geo=geo, unit="NR").pivot_table(index=["geo", "time"], columns="indic_nrg", values="value")
    people = eurostat("demo_pjan", geo=geo, sex="T", age="TOTAL").set_index(["geo", "time"]).value
    czech, countries = {}, {}
    for year in range(2015, 2025):
        row, dd = use.loc[("CZ", str(year))], degree.loc[("CZ", str(year))]
        czech[year] = {"vytapeni_twh": round(row.FC_OTH_HH_E_SH * TWH, 1), "chlazeni_twh": round(row.FC_OTH_HH_E_SC * TWH, 3),
                       "vse_twh": round(row.FC_OTH_HH_E * TWH, 1), "denostupne": round(dd.HDD), "chladici": round(dd.CDD, 1),
                       "vytapeni_na_1000_denostupnu_twh": round(row.FC_OTH_HH_E_SH * TWH / dd.HDD * 1000, 1)}
    for code, name in COUNTRIES.items():
        row, dd, n = use.loc[(code, "2024")], degree.loc[(code, "2024")], people[(code, "2024")]
        countries[name] = {"vytapeni_kwh_na_osobu": round(row.FC_OTH_HH_E_SH * TWH * 1e9 / n), "chlazeni_kwh_na_osobu": round(row.FC_OTH_HH_E_SC * TWH * 1e9 / n),
                           "pomer": round(row.FC_OTH_HH_E_SH / row.FC_OTH_HH_E_SC), "denostupne": round(dd.HDD), "chladici": round(dd.CDD)}
    eu = use.loc["EU27_2020"].FC_OTH_HH_E_SC * TWH
    return {"cesko": czech, "zeme_2024": countries, "eu_chlazeni_twh": {y: round(eu[y], 1) for y in ("2015", "2024")},
            "eu_chladici_denostupne": {y: round(degree.CDD[("EU27_2020", y)]) for y in ("1980", "2024")}}


def cold_homes():
    data = eurostat("ilc_mdes01", geo="CZ", unit="PC", sinceTimePeriod="2019")
    pick = lambda h, r: {k: v for k, v in data[(data.hhcomp == h) & (data.rskpovth == r)].set_index("time").value.items()}
    return {"vsichni": pick("TOTAL", "TOTAL"), "prijem_pod_hranici_chudoby": pick("TOTAL", "B_60"), "prijem_nad_hranici_chudoby": pick("TOTAL", "A_60"), "samotni_65_a_starsi": pick("A1_GE65", "TOTAL")}


def record(stations):
    heating, cooling = degree_days(stations)
    czech = eurostat("nrg_chdd_a", geo="CZ", unit="NR").pivot_table(index="time", columns="indic_nrg", values="value")
    czech.index = czech.index.astype(int)
    out = {"stanice": STATIONS, "roky": {int(y): {"vytapeci": round(float(heating[y])), "chladici": round(float(cooling[y]), 1)} for y in heating.index}}
    for name, series in (("vytapeci", heating), ("chladici", cooling)):
        out[name] = {"prumery": {f"{a}-{b}": round(float(series.loc[a:b].mean()), 1) for a, b in ((1961, 1990), (1991, 2020), (2016, 2025))}, "trend_1961_2025": trend(series),
                     "nejnizsi": {int(k): round(float(v)) for k, v in series.nsmallest(3).items()}, "nejvyssi": {int(k): round(float(v)) for k, v in series.nlargest(3).items()}}
    out["shoda_s_eurostatem_1980_2025"] = {"vytapeci": round(float(heating.loc[1980:].corr(czech.HDD)), 3), "chladici": round(float(cooling.loc[1980:].corr(czech.CDD)), 3)}
    return out


def human_share(stations, slope):
    table, out = pd.read_csv(ROOT / "modely-vliv-cloveka.csv"), {}
    for period in ("2011-2020", "2001-2020"):
        part = stations.loc[period[:4]:period[5:]]
        heating, cooling = [float(v.mean()) for v in degree_days(part)]
        wide = table[table.obdobi == period].pivot_table(index=["model", "mesic"], columns="klima", values="teplota_c")
        rise = (wide["s vlivem člověka"] - wide["bez vlivu člověka"]).unstack("mesic")
        models = {}
        for model, row in rise.iterrows():
            h, c = [float(v.mean()) for v in degree_days(shifted(part, -row.values))]
            models[model] = {"otepleni_c": round(float(row.mean()), 2), "vytapeci": round(h), "chladici": round(c, 1), "zmena_vytapeci_procent": round(100 * (heating / h - 1), 1)}
        less = np.array([m["vytapeci"] for m in models.values()]) - heating
        out[period] = {"skutecnost": {"vytapeci": round(heating), "chladici": round(cooling, 1)}, "modely": models,
                       "bez_vlivu_cloveka": {"vytapeci": spread([m["vytapeci"] for m in models.values()]), "chladici": spread([m["chladici"] for m in models.values()], 1)},
                       "zmena_vytapeci_procent": spread([m["zmena_vytapeci_procent"] for m in models.values()], 1),
                       "otepleni_c": spread([m["otepleni_c"] for m in models.values()], 1),
                       "prepocet_na_plyn_twh": spread(less * slope / 1000, 1)}
    return out


def outlook(stations):
    table = pd.read_csv(ROOT / "../../projekce/otepleni-evropy/modely-obdobi.csv")
    base = stations.loc["1995":"2014"]
    usual = [float(v.loc[1991:2020].mean()) for v in degree_days(stations)]
    out = {"vychozi_1991_2020": {"vytapeci": round(usual[0]), "chladici": round(usual[1], 1)}}
    for (scenario, model), group in table[table.area == "cesko"].groupby(["scenario", "model"]):
        if scenario == "SSP1-1.9":
            continue
        for column, period in (("d2041_2060", "2041-2060"), ("d2081_2100", "2081-2100")):
            by_season = group.groupby("season")[column].mean()
            h, c = [float(v.mean()) for v in degree_days(shifted(base, [by_season[SEASON[m]] for m in range(1, 13)]))]
            out.setdefault(scenario, {}).setdefault(period, []).append((h, c, h / usual[0] * 100 - 100))
    for scenario, periods in out.items():
        if scenario.startswith("SSP"):
            for period, rows in periods.items():
                h, c, p = zip(*rows)
                periods[period] = {"modelu": len(rows), "vytapeci": spread(h), "chladici": spread(c), "zmena_vytapeci_procent": spread(p)}
    return out


def main():
    WORK.mkdir(parents=True, exist_ok=True)
    with ThreadPoolExecutor(6) as pool:
        stations = pd.DataFrame(dict(zip(STATIONS, pool.map(station, STATIONS))))
    fuel = gas(stations)
    result = {
        "note": "Výsledky skriptu vypocet.py. TWh je miliarda kilowatthodin, plyn je ve spalném teple. Denostupně jsou ve °C krát den. Rozpětí p5 až p95 zahrnuje devět z deseti modelů.",
        "plyn": fuel, "domacnosti": households(), "chladne_byty_procent": cold_homes(), "denostupne": record(stations),
        "podil_cloveka": human_share(stations, fuel["primka"]["gwh_na_denostupen"]), "vyhled": outlook(stations),
    }
    (ROOT / "vypocty.json").write_text(json.dumps(result, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")


if __name__ == "__main__":
    main()
