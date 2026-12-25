"""Spočítá podíl vypuštěného CO₂, který zůstává v ovzduší, v modelech a podle měření.

Vstupy: modely-rocne.csv (skript modely.py), scenare.csv a mereni.csv (skript vstupy.py), data.json.
Výstup: podil.json
Vyžaduje numpy a pandas. Spuštění: python3 podil.py

Podíl za období = přírůstek uhlíku v ovzduší / (přírůstek v ovzduší + oceán + souš), kde
  přírůstek v ovzduší = změna předepsané koncentrace × 2,124 GtC na ppm
  oceán = součet fgco2 po odečtení průměru kontrolního výpočtu
  souš = součet nbp po odečtení průměru kontrolního výpočtu + emise z využití půdy ze scénáře
"""

import json
from pathlib import Path

import numpy as np
import pandas as pd

ROOT = Path(__file__).resolve().parent
GTC_PER_PPM = 2.124
PPM_1850 = 284.317
LABELS = {"ssp119": "SSP1-1.9", "ssp126": "SSP1-2.6", "ssp245": "SSP2-4.5", "ssp370": "SSP3-7.0", "ssp585": "SSP5-8.5"}
FOSSIL_SIGMA, LAND_USE_SIGMA = 0.05, 0.7  # jedna směrodatná odchylka podle Global Carbon Budget

models = pd.read_csv(ROOT / "modely-rocne.csv")
scenarios = pd.read_csv(ROOT / "scenare.csv").set_index(["scenar", "rok"])
measured = pd.read_csv(ROOT / "mereni.csv").set_index("rok")
control = models[models.experiment == "piControl"].groupby(["propad", "model"]).gtc.mean()
table = models[models.experiment != "piControl"].set_index(["experiment", "propad", "model", "rok"]).gtc.sort_index()


def uptake(scenario, sink, model):
    parts = [table.loc[("historical", sink, model)], table.loc[(scenario, sink, model)]]
    return pd.concat(parts) - control[(sink, model)]


def spread(values, digits=1):
    values = np.asarray(list(values), dtype=float)
    return {"mean": round(values.mean(), digits), "sd": round(values.std(ddof=1), digits),
            "min": round(values.min(), digits), "max": round(values.max(), digits), "n": len(values)}


def shares(air, ocean, land):
    total = air + ocean + land
    return 100 * air / total, 100 * ocean / total, 100 * land / total


result = {"popis": __doc__.strip().splitlines()[0], "jednotky": "procenta celkových emisí a GtC", "scenare": {}}
for scenario in ("ssp126", "ssp245", "ssp370", "ssp585"):
    forcing = scenarios.loc[scenario]
    level = forcing.co2_ppm
    names = [m for m in sorted(models.model.unique()) if (scenario, "oceán", m) in table.index]
    windows = {"1850-2100": (1850, 2100), "1850-2014": (1850, 2014), "2015-2100": (2015, 2100)}
    entry = {"oznaceni": LABELS[scenario], "modely": {}}
    curves = {}
    for model in names:
        ocean = uptake(scenario, "oceán", model)
        land = uptake(scenario, "souš", model) + forcing.vyuziti_pudy_gtc
        entry["modely"][model] = {}
        for name, (first, last) in windows.items():
            start = PPM_1850 if first == 1850 else level[first - 1]
            amounts = GTC_PER_PPM * (level[last] - start), ocean.loc[first:last].sum(), land.loc[first:last].sum()
            entry["modely"][model][name] = {
                **dict(zip(("ovzdusi", "ocean", "sous"), np.round(shares(*amounts), 1).tolist())),
                **dict(zip(("ovzdusiGtC", "oceanGtC", "sousGtC"), np.round(amounts, 1).tolist()))}
        air = GTC_PER_PPM * (level - PPM_1850)
        curves[model] = 100 * air / (air + ocean.cumsum() + land.cumsum())
    entry["souhrn"] = {name: {key: spread(m[name][key] for m in entry["modely"].values())
                              for key in ("ovzdusi", "ocean", "sous", "oceanGtC", "sousGtC")} for name in windows}
    frame = pd.DataFrame(curves)
    entry["prubeh"] = [{"rok": y, **spread(frame.loc[y])} for y in [*range(1960, 2100, 5), 2100]]
    result["scenare"][scenario] = entry

# Podíl, který vyplývá ze samotného zadání: emise scénáře a koncentrace z modelu MAGICC.
result["zadaniMAGICC"] = {}
for scenario, label in LABELS.items():
    forcing = scenarios.loc[scenario]
    emitted = (forcing.fosilni_gtc + forcing.vyuziti_pudy_gtc).sum()
    result["zadaniMAGICC"][label] = {"emiseGtC": round(emitted), "podil": round(
        100 * GTC_PER_PPM * (forcing.co2_ppm[2100] - PPM_1850) / emitted, 1), "co2_2100": round(forcing.co2_ppm[2100])}


def observed(first, last):
    span = measured.loc[first:last]
    fossil, land_use = span.fosilni_gtc.sum(), span.vyuziti_pudy_gtc.sum()
    grown = GTC_PER_PPM * span.prirustek_ppm.sum()
    share = 100 * grown / (fossil + land_use)
    sigma = share * np.hypot(FOSSIL_SIGMA * fossil, LAND_USE_SIGMA * len(span)) / (fossil + land_use)
    return {"obdobi": f"{first}–{last}", "emise": round((fossil + land_use) / len(span), 1),
            "prirustek": round(grown / len(span), 1), "podil": round(share, 1), "nejistota": round(sigma, 1)}


result["mereni"] = {
    "roky": [{"rok": int(y), "podil": round(100 * GTC_PER_PPM * r.prirustek_ppm / (r.fosilni_gtc + r.vyuziti_pudy_gtc), 1)}
             for y, r in measured.loc[1959:].iterrows()],
    "desetileti": [observed(*w) for w in ((1960, 1969), (1970, 1979), (1980, 1989), (1990, 1999), (2000, 2009),
                                          (2010, 2019), (2016, 2025))],
    "cele": observed(1959, 2025)}
emitted = (measured.fosilni_gtc + measured.vyuziti_pudy_gtc).cumsum()
history = scenarios.loc["ssp245"].co2_ppm
level = measured.co2_ppm.combine_first(history.loc[1850:1978])
result["mereni"]["kumulativne"] = [{"rok": y, "podil": round(100 * GTC_PER_PPM * (level[y] - PPM_1850) / emitted[y], 1)}
                                   for y in [*range(1960, 2025, 5), 2025]]

# Starší scénáře proti skutečnosti v letech 2006–2025 a novější v letech 2015–2025.
result["starsiProjekce"] = []
for scenario, start in (("rcp26", 2005), ("rcp45", 2005), ("rcp60", 2005), ("rcp85", 2005), ("mereni", 2005),
                        ("ssp126", 2014), ("ssp245", 2014), ("ssp370", 2014), ("ssp585", 2014), ("mereni", 2014)):
    source = measured if scenario == "mereni" else scenarios.loc[scenario]
    span = source.loc[start + 1:2025]
    fossil, land_use = span.fosilni_gtc.sum(), span.vyuziti_pudy_gtc.sum()
    rise = source.co2_ppm[2025] - source.co2_ppm[start]
    share = 100 * GTC_PER_PPM * rise / (fossil + land_use)
    row = {"scenar": scenario, "od": start + 1, "emiseGtC": round(fossil + land_use, 1), "co2_2025": round(source.co2_ppm[2025], 1),
           "narustPpm": round(rise, 1), "podil": round(share, 1)}
    if scenario == "mereni":
        row["nejistota"] = round(share * np.hypot(FOSSIL_SIGMA * fossil, LAND_USE_SIGMA * len(span)) / (fossil + land_use), 1)
    result["starsiProjekce"].append(row)

# Citlivost podílu v roce 2100 na dvě opravy podle měření. Přírůstek v ovzduší je předepsaný, mění se jen celek.
# Oceán: rozdíl mezi zúženým a původním odhadem podle Terhaar a kol. 2022 (tabulka 1, data.json).
# Minulost: emise let 1850–2014 podle uhlíkové bilance místo součtu, který vyšel v modelech.
constraint = {(r["period"], r["scenario"]): r["constrained"] - r["models"]
              for r in json.loads((ROOT / "data.json").read_text(encoding="utf-8"))["oceanConstraint"]["rows"]}
recorded = float(emitted[2014])
result["citlivost"] = {"emise1850az2014podleBilanceGtC": round(recorded), "scenare": {}}
for scenario, label in LABELS.items():
    if ("2020–2100", label) not in constraint:
        continue
    extra = constraint[("1850–2020", "minulost")] + constraint[("2020–2100", label)]
    rows = {"puvodni": [], "oceanPodleMereni": [], "minulostPodleBilance": []}
    for m in result["scenare"][scenario]["modely"].values():
        total, past = (sum(m[w][k] for k in ("ovzdusiGtC", "oceanGtC", "sousGtC")) for w in ("1850-2100", "1850-2014"))
        air = m["1850-2100"]["ovzdusiGtC"]
        rows["puvodni"].append(100 * air / total)
        rows["oceanPodleMereni"].append(100 * air / (total + extra))
        rows["minulostPodleBilance"].append(100 * air / (total - past + recorded))
    result["citlivost"]["scenare"][label] = {name: spread(values) for name, values in rows.items()}
result["citlivost"]["emise1850az2014vModelechGtC"] = spread(
    (sum(m["1850-2014"][k] for k in ("ovzdusiGtC", "oceanGtC", "sousGtC"))
     for m in result["scenare"]["ssp245"]["modely"].values()), 0)

(ROOT / "podil.json").write_text(json.dumps(result, ensure_ascii=False, indent=1), encoding="utf-8")
if __name__ == "__main__":
    for key, entry in result["scenare"].items():
        print(key, {w: {k: (v["mean"], v["sd"], v["min"], v["max"]) for k, v in s.items()} for w, s in entry["souhrn"].items()})
        print("  ", [(p["rok"], p["mean"], p["min"], p["max"]) for p in entry["prubeh"] if p["rok"] in (1960, 1980, 2000, 2010, 2020, 2050, 2075, 2100)])
    print(result["zadaniMAGICC"], result["mereni"]["desetileti"], result["mereni"]["cele"], result["mereni"]["kumulativne"][-3:], sep="\n")
    print(*result["starsiProjekce"], sep="\n")
    print(result["scenare"]["ssp245"]["modely"]["MPI-ESM1-2-LR"]["1850-2100"])
