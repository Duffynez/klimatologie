"""Spojí naměřené oteplení Evropy s projekcemi a zapíše odhad.json, ze kterého kreslí graf.py.

Spuštění: python3 vypocet.py
Pro každou oblast, část roku a scénář platí:
    oteplení = naměřené oteplení oblasti do let 1995-2014 + poměr x další globální oteplení
Poměr říká, kolikrát víc než svět se oblast v jednom modelu CMIP6 oteplí mezi roky 1995-2014 a koncovým
obdobím. Další globální oteplení je hodnocení IPCC (prubeh-ipcc.csv sousedního článku, data k obrázku
SPM.8a) zmenšené o 0,85 °C, tedy o naměřené globální oteplení do let 1995-2014. Rozpětí vzniká náhodným
výběrem: globální oteplení se losuje z rozdělení s mezemi 5 a 95 % podle IPCC, poměr z jednotlivých
modelů a k naměřenému oteplení se přidá chyba měření. Vstupy: mereni.csv, modely-obdobi.csv, oblasti.csv.
Vyžaduje numpy a pandas.
"""

import json
from pathlib import Path

import numpy as np
import pandas as pd

ROOT = Path(__file__).resolve().parent
WORLD_OFFSET = 0.85        # IPCC AR6 WGI, popisek tabulky SPM.1
MEASUREMENT_SIGMA = 0.11   # polovina 95% nejistoty dvacetiletého průměru kolem roku 1875 v souboru Berkeley Earth
                           # Regional/TAVG/europe-TAVG-Trend.txt (0,21 °C)
DRAWS = 200_000
SCENARIOS = {"ssp126": "SSP1-2.6", "ssp245": "SSP2-4.5", "ssp370": "SSP3-7.0", "ssp585": "SSP5-8.5"}
SEASONS = ("rok", "zima", "léto")


def measured(table, area, season, first, last):
    chosen = table[(table.area == area) & (table.season == season) & table.year.between(first, last)]
    return chosen.anomaly_vs_1850_1900_degC.mean()


def global_warming(first, last):
    table = pd.read_csv(ROOT.parent / "globalni-otepleni" / "prubeh-ipcc.csv")
    means = table[table.year.between(first, last)].groupby("scenario")[["p05_degC", "mean_degC", "p95_degC"]].mean()
    return means - WORLD_OFFSET


def spread(best, low, high, random):
    """Losuje z rozdělení, které má medián best a 5. a 95. percentil low a high."""
    normal = random.standard_normal(DRAWS)
    return best + normal * np.where(normal < 0, best - low, high - best) / 1.645


def combine(offset, ratios, world, random, digits=1):
    low, best, high = world
    total = offset + random.normal(0, MEASUREMENT_SIGMA, DRAWS) + spread(best, low, high, random) * random.choice(ratios, DRAWS)
    return [round(float(value), digits) for value in np.percentile(total, (50, 5, 95))]


def summary(values, digits=2):
    return [round(float(value), digits) for value in np.percentile(values, (50, 5, 95))]


def main():
    random = np.random.default_rng(20261225)
    observed = pd.read_csv(ROOT / "mereni.csv")
    models = pd.read_csv(ROOT / "modely-obdobi.csv")
    regions = pd.read_csv(ROOT / "oblasti.csv")
    late, middle = global_warming(2081, 2100), global_warming(2041, 2060)
    result = {"note": "Výsledky skriptu vypocet.py ve °C. Trojice čísel jsou medián, 5. a 95. percentil. Oteplení je vůči letům 1850-1900, "
                      "poměr je bezrozměrný a jeho čtvrté číslo je počet modelů. Klíče: oblast, část roku, scénář, období.",
              "measured": {}, "warming": {}, "ratio": {}, "models_only": {}, "trend": {}}

    for area in observed.area.unique():
        for season in SEASONS:
            line = observed[(observed.area == area) & (observed.season == season)]
            recent = line[line.year.between(1980, 2024)]
            result["measured"][f"{area} {season}"] = {
                "1995-2014": round(measured(observed, area, season, 1995, 2014), 2),
                "2015-2024": round(measured(observed, area, season, 2015, 2024), 2),
                "trend_1980_2024": round(10 * np.polyfit(recent.year, recent.anomaly_vs_1850_1900_degC, 1)[0], 2)}

    def estimate(area, season, scenario, period, ratios):
        offset = measured(observed, area, season, 1995, 2014)
        world = (late if period == "2081-2100" else middle).loc[scenario]
        key = f"{area} {season} {scenario} {period}"
        result["warming"][key] = combine(offset, ratios, world, random)
        result["ratio"][key] = [*summary(ratios), len(ratios)]

    for scenario in SCENARIOS.values():
        chosen = models[models.scenario == scenario]
        world = chosen[(chosen.area == "svet") & (chosen.season == "rok")].set_index("model")
        for area in ("evropa", "cesko"):
            for season in SEASONS:
                local = chosen[(chosen.area == area) & (chosen.season == season)].set_index("model")
                for period, column in (("2041-2060", "d2041_2060"), ("2081-2100", "d2081_2100")):
                    estimate(area, season, scenario, period, (local[column] / world[column]).values)
                offset = measured(observed, area, season, 1995, 2014)
                result["models_only"][f"{area} {season} {scenario}"] = {
                    "count": len(local), "plus_measured": summary(local.d2081_2100 + offset, 1),
                    "own_1850_1900": summary(local.d2081_2100 - local.d1850_1900, 1)}
    for code, scenario in SCENARIOS.items():
        chosen = regions[(regions.ensemble == "CMIP6") & (regions.scenario == code)]
        for (region, season), rows in chosen.groupby(["region", "season"]):
            estimate(region, season, scenario, "2081-2100", (rows.change_1995_2014_to_2081_2100 / rows.world_change).values)

    medium = models[models.scenario == "SSP2-4.5"]
    pick = lambda area, season, column: medium[(medium.area == area) & (medium.season == season)].set_index("model")[column]
    past = pick("evropa", "rok", "trend_1980_2024_per_decade") / pick("svet", "rok", "trend_1980_2024_per_decade")
    future = pick("evropa", "rok", "d2081_2100") / pick("svet", "rok", "d2081_2100")
    seen = observed[(observed.season == "rok") & observed.year.between(1980, 2024)].pivot(
        index="year", columns="area", values="anomaly_vs_1850_1900_degC")
    slope = {area: np.polyfit(seen.index, seen[area], 1)[0] for area in ("svet", "evropa")}
    result["past_ratio"] = {"measured": round(slope["evropa"] / slope["svet"], 2), "models": summary(past),
                            "models_at_least_measured": int((past >= slope["evropa"] / slope["svet"]).sum()),
                            "models_count": len(past), "correlation_with_future": round(float(np.corrcoef(past, future)[0, 1]), 2)}
    for area in ("svet", "evropa", "cesko"):
        for season in SEASONS:
            result["trend"][f"CMIP6 {area} {season}"] = summary(pick(area, season, "trend_1980_2024_per_decade"))

    # Průběh evropského oteplení: mediánový poměr pro konec století použitý na každý rok křivky IPCC.
    curve = pd.read_csv(ROOT.parent / "globalni-otepleni" / "prubeh-ipcc.csv")
    offset = measured(observed, "evropa", "rok", 1995, 2014)
    result["course"] = {}
    for scenario in SCENARIOS.values():
        chosen = models[(models.scenario == scenario) & (models.season == "rok")]
        ratios = (chosen[chosen.area == "evropa"].set_index("model").d2081_2100
                  / chosen[chosen.area == "svet"].set_index("model").d2081_2100).values
        rows = curve[(curve.scenario == scenario) & (curve.year % 3 == 0)]
        result["course"][scenario] = [
            [int(row.year), *(float(value) for value in combine(offset, ratios, [row.p05_degC - WORLD_OFFSET, row.mean_degC - WORLD_OFFSET, row.p95_degC - WORLD_OFFSET], random, 2))]
            for row in rows.itertuples()]

    # Soubory modelů pro západní a střední Evropu: změna do konce století a dosavadní trend.
    drivers = ("CNRM-CM5 ", "EC-EARTH ", "IPSL-CM5A-MR ", "HadGEM2-ES ", "MPI-ESM-LR ", "NorESM1-M ")
    groups = {"CMIP6": regions[regions.ensemble == "CMIP6"], "CMIP5": regions[regions.ensemble == "CMIP5"],
              "řídicí CMIP5": regions[(regions.ensemble == "CMIP5") & regions.run.str.startswith(drivers)],
              "EURO-CORDEX": regions[regions.ensemble == "EURO-CORDEX"]}
    result["ensembles"] = {}
    for name, table in groups.items():
        for season in SEASONS:
            for label, codes in (("střední", ("ssp245", "rcp45")), ("velmi vysoké", ("ssp585", "rcp85"))):
                rows = table[(table.region == "WCE") & (table.season == season) & table.scenario.isin(codes)]
                result["ensembles"][f"{name} {season} {label}"] = {
                    "count": len(rows), "change": summary(rows.change_1995_2014_to_2081_2100, 1),
                    "trend_1980_2024": summary(rows.trend_1980_2024_per_decade)}

    # Zkouška citlivosti: výchozím bodem je poslední naměřené desetiletí místo let 1995-2014.
    anchor = measured(observed, "evropa", "rok", 2015, 2024)
    world_now = measured(observed, "svet", "rok", 2015, 2024)
    result["anchored_2015_2024"] = {
        scenario: round(float(anchor + np.median((models[(models.scenario == scenario) & (models.area == "evropa") & (models.season == "rok")].set_index("model").d2081_2100
                        / models[(models.scenario == scenario) & (models.area == "svet") & (models.season == "rok")].set_index("model").d2081_2100))
                        * (late.loc[scenario, "mean_degC"] + WORLD_OFFSET - world_now)), 2) for scenario in SCENARIOS.values()}
    result["global_since_1995_2014"] = {period: {scenario: [round(float(value), 2) for value in table.loc[scenario]] for scenario in SCENARIOS.values()}
                                        for period, table in (("2041-2060", middle), ("2081-2100", late))}
    (ROOT / "odhad.json").write_text(json.dumps(result, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")


if __name__ == "__main__":
    main()
