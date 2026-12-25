"""Připraví data.json pro grafy článku O kolik může hladina moře stoupnout do roku 2150?

Vybírá hodnoty ze čtyř veřejných souborů a doplňuje k nim čísla přepsaná z tabulek studií.
Spuštění: python3 priprava.py SLOZKA, kde SLOZKA obsahuje

  ar6/            rozbalený soubor ar6.zip, https://doi.org/10.5281/zenodo.6382554
  regional/       ssp126.nc, ssp245.nc a ssp585.nc, tedy přejmenované soubory
                  total_<scénář>_medium_confidence_values.nc ze souboru ar6-regional-confidence.zip téhož záznamu
  igcc.csv        sea-level-rise_global_igcc-assessment_synthesis_annual-mean-timeseries_IGCC-2025a.csv,
                  https://doi.org/10.5281/zenodo.21494229
  sleip.csv       SLEIP_GMSLR_data.csv, https://doi.org/10.5281/zenodo.21027187

Vyžaduje h5py a numpy.
"""

import csv
import json
import sys
from pathlib import Path

import h5py
import numpy as np

SRC = Path(sys.argv[1])
OUT = Path(__file__).resolve().parent / "data.json"
PERCENTILES = {"p5": 0.05, "p17": 0.17, "p50": 0.5, "p83": 0.83, "p95": 0.95}
SCENARIOS = {"ssp119": "velmi nízké emise", "ssp126": "nízké emise", "ssp245": "střední emise",
             "ssp370": "vysoké emise", "ssp585": "velmi vysoké emise"}
COMPONENTS = {"oceandynamics": "Rozpínání vody", "glaciers": "Horské ledovce", "GIS": "Grónsko",
              "AIS": "Antarktida", "landwaterstorage": "Voda na pevnině"}
WORKFLOWS = {"1f": "Antarktida podle AR5", "2f": "Antarktida podle LARMIP-2",
             "3f": "Bortění ledových útesů", "4": "Odhady odborníků"}
PORTS = {"Cuxhaven": 7, "Hoek van Holland": 22, "Świnoujście": 2, "Terst": 154, "Stockholm": 78}

# Preprint Nauels a kol. 2026, tab. 4: průměr mediánů, nejnižší 17. a nejvyšší 83. percentil včetně výpočtů FACTS.
TABLE4 = {"ssp126": {"p17": 28, "p50": 59, "p83": 152}, "ssp245": {"p17": 47, "p50": 96, "p83": 302},
          "ssp585": {"p17": 84, "p50": 189, "p83": 466}}


def quantiles(path, year=None, location=None):
    """Vrátí percentily v centimetrech pro každý rok souboru, nebo jen pro zvolený rok."""
    with h5py.File(path) as f:
        q, years = f["quantiles"][:], [int(y) for y in f["years"][:]]
        data = f["sea_level_change"]
        k = 0 if location is None else int(np.where(f["locations"][:] == location)[0][0])
        values = data[:, :, k].astype(float)
    values[values <= -32000] = np.nan
    pick = {name: int(np.argmin(np.abs(q - p))) for name, p in PERCENTILES.items()}
    rows = [{"year": y, **{n: round(values[i, j] / 10, 1) for n, i in pick.items()}}
            for j, y in enumerate(years) if not np.isnan(values[:, j]).all()]
    return rows if year is None else next(r for r in rows if r["year"] == year)


def confidence(level, scenario, component="total"):
    return SRC / f"ar6/global/confidence_output_files/{level}_confidence/{scenario}/{component}_{scenario}_{level}_confidence_values.nc"


def crossing(rows, height, name):
    """Rok, kdy daný percentil překročí výšku. Mezi desetiletími se interpoluje lineárně."""
    values = [r[name] for r in rows]
    return None if values[-1] < height else round(float(np.interp(height, values, [r["year"] for r in rows])))


def observed():
    with (SRC / "igcc.csv").open(encoding="utf-8") as file:
        return [{"year": int(r["time"]), "cm": round(float(r["GMSL_mean"]) / 10, 2)} for r in csv.DictReader(file)]


def emulators():
    with (SRC / "sleip.csv").open(encoding="utf-8") as file:
        rows = [r for r in csv.DictReader(file) if r["variable"] == "total"]
    get = {(r["model"], r["scenario"], r["percentile"]): r["2150-01-01 00:00:00"] for r in rows}
    names = {"BRICK_MAGICC": "BRICK", "FRISIA_MAGICC": "FRISIA", "MAGICC": "MAGICC",
             "MP25": "MP25", "ProFSea_MAGICC": "ProFSea", "SURFER": "SURFER"}
    out = {}
    for s in ("ssp126", "ssp245", "ssp585"):
        value = lambda m, p: round(100 * float(get[m, s, p]), 1) if get.get((m, s, p)) else None
        alone = [{"name": n, "p17": value(m, "17"), "p50": value(m, "50"), "p83": value(m, "83")} for m, n in names.items()]
        medians = [r["p50"] for r in alone]
        out[s] = {
            "emulatorsWithoutFacts": alone,
            "medianRangeWithoutFacts": [min(medians), max(medians)],
            "meanOfMediansWithoutFacts": round(float(np.mean(medians)), 1),
            "table4": TABLE4[s],
        }
    return out


def worked_example():
    """Složky obou způsobů výpočtu, ze kterých vzniká hlavní výsledek pro střední emise v roce 2150."""
    files = {"oceandynamics": "oceandynamics-tlm-oceandynamics-ssp245", "glaciers": "glaciers-ar5-glaciersgmip2-ssp245",
             "GIS": "icesheets-FittedISMIP-icesheets-ssp245_GIS", "landwaterstorage": "landwaterstorage-ssp-landwaterstorage-ssp245"}
    ice = {"1f": "icesheets-ar5-icesheets-ssp245_AIS", "2f": "icesheets-ipccar6-larmipicesheet-ssp245_TOT"}
    return {w: {**{c: quantiles(SRC / f"ar6/global/dist_workflows/wf_{w}/ssp245/{f}_globalsl.nc", 2150)
                   for c, f in {**files, "AIS": ice[w]}.items()},
                "total": quantiles(SRC / f"ar6/global/dist_workflows/wf_{w}/ssp245/total-workflow.nc", 2150)} for w in ice}


obs = observed()
level = {r["year"]: r["cm"] for r in obs}
totals = {s: quantiles(confidence("medium", s)) for s in SCENARIOS}
data = {
    "description": "Čísla grafů článku O kolik může hladina moře stoupnout do roku 2150? Není-li uvedeno jinak, jde o změnu "
                   "průměrné světové hladiny moře v centimetrech proti průměru let 1995–2014.",
    "scenarios": SCENARIOS,
    "ar6": {
        "source": "Garner a kol. 2021, IPCC AR6 Sea Level Projections, verze 20210809, DOI 10.5281/zenodo.6382554, složka global/confidence_output_files. CC BY 4.0.",
        "range": "Percentily obálky (p-boxu) nejméně dvou způsobů výpočtu. Medián je průměr mediánů, dolní percentily jsou nejnižší a horní nejvyšší z výpočtů.",
        "mediumConfidence": totals,
        "workedExample2150": worked_example(),
        "components2150": {s: {"labels": COMPONENTS, **{c: quantiles(confidence("medium", s, c), 2150) for c in COMPONENTS}} for s in ("ssp126", "ssp245", "ssp585")},
        "lowConfidence": {s: {str(y): quantiles(confidence("low", s), y) for y in (2100, 2150, 2300)} for s in ("ssp126", "ssp245", "ssp585")},
        "crossing": {
            "note": "Vlastní lineární interpolace Klimatologie.eu mezi desetiletími. Horní percentil dosáhne výšky nejdříve. null: do roku 2150 nedosáhne.",
            **{s: {str(h): {"earliest_p83": crossing(totals[s], h, "p83"), "median": crossing(totals[s], h, "p50"), "latest_p17": crossing(totals[s], h, "p17")} for h in (50, 100)} for s in SCENARIOS},
        },
    },
    "workflows2150": {
        "source": "Garner a kol. 2021, složka global/dist_workflows. Popis výpočtů: Kopp a kol. 2023, DOI 10.5194/gmd-16-7461-2023, tab. 2.",
        "labels": WORKFLOWS,
        **{s: {w: quantiles(SRC / f"ar6/global/dist_workflows/wf_{w}/{s}/total-workflow.nc", 2150) for w in WORKFLOWS} for s in ("ssp126", "ssp245", "ssp585")},
    },
    "ports2150": {
        "source": "Garner a kol. 2021, soubor ar6-regional-confidence.zip, total_<scénář>_medium_confidence_values.nc. Hladina vůči místní pevnině, včetně jejího svislého pohybu.",
        "psmslId": PORTS,
        **{s: {n: quantiles(SRC / f"regional/{s}.nc", 2150, i) for n, i in PORTS.items()} for s in ("ssp126", "ssp245", "ssp585")},
    },
    "observed": {
        "source": "Forster a kol. 2026, Indicators of Global Climate Change 2025, DOI 10.5281/zenodo.21494229. CC BY 4.0. Roční průměry vůči průměru let 1995–2014.",
        "level2000": level[2000],
        "rows": obs,
    },
    "trend2007to2018": {
        "source": "Wang a kol. 2021, DOI 10.1038/s41467-021-21265-6, tab. 1. Milimetry za rok, 90% interval.",
        "observed": [{"label": "Družice, CSIRO", "value": 4.0, "ci": 0.4}, {"label": "Družice, NASA/GSFC", "value": 3.8, "ci": 0.3},
                     {"label": "Rekonstrukce, Dangendorf", "value": 3.7, "ci": 0.3}],
        "projected": [{"scenario": "ssp126", "label": "RCP2.6", "value": 3.9, "ci": 0.6}, {"scenario": "ssp245", "label": "RCP4.5", "value": 3.8, "ci": 0.6},
                      {"scenario": "ssp585", "label": "RCP8.5", "value": 3.9, "ci": 0.5}],
    },
    "studies2150": {
        "kopp2014": {
            "source": "Kopp a kol. 2014, DOI 10.1002/2014EF000239, tab. 1. Výchozí rok 2000, hodnoty zaokrouhlené studií na 10 cm.",
            "ssp126": {"scenario": "RCP2.6", "p5": 30, "p17": 50, "p50": 70, "p83": 110, "p95": 150},
            "ssp245": {"scenario": "RCP4.5", "p5": 40, "p17": 60, "p50": 90, "p83": 130, "p95": 170},
            "ssp585": {"scenario": "RCP8.5", "p5": 80, "p17": 100, "p50": 130, "p83": 180, "p95": 230},
        },
        "sleip2026": {
            "source": "Nauels a kol. 2026, data DOI 10.5281/zenodo.21027187, CC BY 4.0. Teplota ze shodného modelu MAGICC. Preprint DOI 10.5194/egusphere-2026-3874, tab. 4.",
            **emulators(),
        },
    },
    "year2300_m": {
        "note": "Metry. Palmer a kol. proti 1986–2005, tedy o 3 cm níže položený začátek (van de Wal a kol. 2022). Ostatní proti 1995–2014.",
        "palmer2020": {"source": "Palmer a kol. 2020, DOI 10.1029/2019EF001413, tab. 2, 5. až 95. percentil",
                       "ssp126": [0.6, 2.2], "ssp245": [0.9, 2.6], "ssp585": [1.7, 4.5]},
        "vandewal2022": {"source": "van de Wal a kol. 2022, DOI 10.1029/2022EF002751, tab. 2, nepříznivý odhad, rozpětí podle závislosti složek",
                         "warming2": [2.2, 2.5], "warming8to10": [9, 10]},
        "nauels2025": {"source": "Nauels a kol. 2025, DOI 10.1038/s41558-025-02452-5, tab. 1, medián a 66% rozpětí. Vzestup do roku 2300, když emise skleníkových plynů skončí v uvedeném roce. Do té doby střední emise (SSP2-4.5).",
                       "rows": [{"until": 2020, "p50": 0.29, "p17": 0.20, "p83": 0.41}, {"until": 2030, "p50": 0.37, "p17": 0.25, "p83": 0.52},
                                {"until": 2050, "p50": 0.58, "p17": 0.41, "p83": 0.88}, {"until": 2090, "p50": 1.08, "p17": 0.69, "p83": 1.77}]},
    },
}
OUT.write_text(json.dumps(data, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
