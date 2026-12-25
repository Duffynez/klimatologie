"""Připraví číselné podklady grafů článku o teplotě po zastavení emisí CO₂ (soubor data.json).

Vstupy je potřeba nejdřív stáhnout a rozbalit:
  --zecmip   ZECMIP_data.json        z https://doi.org/10.5281/zenodo.21516985 (CC BY 4.0, results.tar.gz)
  --fair     složka results/fair     z téhož záznamu (soubory historical_*_2024-zec.nc a A1.nc)
  --flat10   složka ESM_data         z https://doi.org/10.5281/zenodo.23736830 (CC BY 4.0)
  --tipmip   složka data_global_stats z https://doi.org/10.5281/zenodo.22085244 (MIT)
  --atlas    modely-ssp245.csv       z článku /projekce/globalni-otepleni/ (Atlas IPCC, CC BY 4.0)
  --evropa   evropa.json             výstup skriptu evropa.py
Vyžaduje numpy a netCDF4. Spuštění: python3 vypocet.py --zecmip … --fair … (dále podle seznamu)
"""

import argparse
import csv
import json
from collections import defaultdict
from pathlib import Path

import netCDF4
import numpy as np

# Názvy modelů podle tabulky 5 v práci MacDougall a kol. 2020 a typ modelu.
MODELS = {
    "ACCESS": ("ACCESS-ESM1.5", "ESM"), "CanESM5": ("CanESM5", "ESM"), "CESM": ("CESM2", "ESM"),
    "CNRM-ESM2-1": ("CNRM-ESM2-1", "ESM"), "GFDL-ESM2M": ("GFDL-ESM2M", "ESM"),
    "MIROC-ES2L": ("MIROC-ES2L", "ESM"), "MPIESM": ("MPI-ESM1.2-LR", "ESM"),
    "NorESM2": ("NorESM2-LM", "ESM"), "UKESM1": ("UKESM1-0-LL", "ESM"),
    "BERN-ecs3k": ("Bern3D-LPX", "EMIC"), "CLIMBER2": ("CLIMBER-2", "EMIC"), "DCESS": ("DCESS", "EMIC"),
    "IAPRAS": ("IAPRAS", "EMIC"), "LOVECLIM": ("LOVECLIM", "EMIC"), "MESM": ("MESM", "EMIC"),
    "MIROC-lite": ("MIROC-lite", "EMIC"), "PLASIM-GENIE": ("PLASIM-GENIE", "EMIC"), "UVic": ("UVic ESCM", "EMIC"),
}
# Tabulka 5 téže práce, sloupec ZEC50. Slouží ke kontrole vlastního přepočtu.
TABLE5 = {
    "ACCESS": 0.01, "CanESM5": -0.13, "CESM": -0.31, "CNRM-ESM2-1": 0.06, "GFDL-ESM2M": -0.27, "MIROC-ES2L": -0.08,
    "MPIESM": -0.27, "NorESM2": -0.33, "UKESM1": 0.28, "BERN-ecs3k": 0.01, "DCESS": 0.06, "CLIMBER2": -0.07,
    "IAPRAS": 0.29, "LOVECLIM": -0.04, "MESM": 0.01, "MIROC-lite": -0.06, "PLASIM-GENIE": -0.36, "UVic": 0.03,
}


def num(x, digits=3):
    return None if x is None or not np.isfinite(x) else round(float(x), digits)


def window(series, stop, year):
    """Průměr 20 let se středem v daném roce po zastavení emisí, např. roky 40 až 59."""
    a, b = stop + year - 10, stop + year + 10
    return float(np.mean(series[a:b])) if len(series) >= b - 1 else float("nan")


def summary(values):
    v = np.array([x for x in values if x is not None and np.isfinite(x)], float)
    return {"n": len(v), "mean": num(v.mean()), "median": num(np.median(v)), "sd": num(v.std(ddof=1)),
            "min": num(v.min()), "max": num(v.max())}


def zecmip(path):
    raw = json.loads(Path(path).read_text())
    out = {}
    for budget in ("750", "1000", "2000"):
        rows = []
        for key, (name, kind) in MODELS.items():
            run = raw[key].get(budget)
            if not isinstance(run, dict):
                continue
            stop, tas, ref = int(run["stop_index"]), np.array(run["delta_t"], float), run["Tze"]
            row = {"model": name, "type": kind, "warming_at_stop": num(ref)}
            for year in (25, 50, 90, 200, 500, 900):
                row[f"zec{year}"] = num(window(tas, stop, year) - ref)
            if budget == "1000":
                row["table5_zec50"] = TABLE5[key]
                row["series"] = [num(window(tas, stop, y) - ref, 3) for y in range(10, 91, 5)]
                co2 = np.array(run["co2"], float)
                row["co2_at_stop"], row["co2_start"] = num(co2[stop - 1], 1), num(co2[0], 1)
                row["co2_series"] = [0.0] + [num(window(co2, stop, y) - co2[stop - 1], 1) for y in range(10, 91, 10)]
                heat = np.array(run.get("N", []), float)
                # Bern3D-LPX má v souboru místo toku tepla jinou veličinu, proto jej vynecháváme.
                if len(heat) and key != "BERN-ecs3k":
                    row["heat_series"] = [num(np.mean(heat[stop - 10:stop + 10]))] + \
                        [num(window(heat, stop, y)) for y in range(10, 91, 10)]
                if kind == "EMIC" and len(tas) >= stop + 909:
                    row["long_series"] = [num(window(tas, stop, y) - ref) for y in range(50, 901, 50)]
            rows.append(row)
        out[budget] = {"models": rows, **{f"zec{y}": summary([r[f"zec{y}"] for r in rows]) for y in (25, 50, 90)},
                       "warming_at_stop": summary([r["warming_at_stop"] for r in rows])}
    common = set.intersection(*({r["model"] for r in out[b]["models"]} for b in out))
    out["common"] = {"models": sorted(common), **{b: summary([r["zec50"] for r in out[b]["models"] if r["model"] in common])
                                                  for b in ("750", "1000", "2000")}}
    return out


def pct(values):
    q = np.percentile(np.asarray(values, float), [5, 17, 50, 83, 95])
    return [num(x) for x in q]


def fair(folder):
    out = {"columns": ["5. percentil", "17. percentil", "medián", "83. percentil", "95. percentil"], "configs": 841}
    for name in ("co2", "all"):
        data = netCDF4.Dataset(Path(folder) / f"historical_{name}_2024-zec.nc")
        years = np.asarray(data["timebounds"][:]).astype(int)
        temp = np.asarray(data["temperature"][:, 0, :, 0])
        temp = temp - temp[(years >= 1850) & (years <= 1900)].mean(0)
        at = {y: i for i, y in enumerate(years)}
        ref = temp[at[2024]]
        change = temp[at[2024]:at[2125]] - ref
        out[name] = {
            "change": {str(y): pct(temp[at[y]] - ref) for y in (2030, 2050, 2074, 2100, 2124, 2224, 2524, 3024)},
            "change_series": {str(y): pct(temp[at[y]] - ref) for y in [*range(2000, 2041), *range(2045, 2205, 5)]},
            "warming_2024": pct(ref), "warming_2015_2024": pct(temp[at[2015]:at[2025]].mean(0)),
            "peak_change": pct(change.max(0)), "peak_year": pct(change.argmax(0)),
            "back_below_2024": num(np.median([next((i for i in range(3, 101) if c[i] < 0), 101) for c in change.T]), 0),
            "cumulative_gtco2_2024": num(np.median(data["cumulative_emissions"][at[2024], 0]), 0),
        }
    data = netCDF4.Dataset(Path(folder) / "A1.nc")
    temp, stop = np.asarray(data["temperature"][:, 0, :, 0]), np.asarray(data["cess_idx"][:]).astype(int)
    # Model FaIR nemá vlastní kolísání. Teplotu při zastavení proto určuje průměr posledního roku s emisemi a roku
    # po něm. Odpovídá středu 20letého okna v běhu, kde CO₂ dál roste, tedy definici v práci MacDougall a kol. 2020.
    ref = [temp[s - 1:s + 1, i].mean() for i, s in enumerate(stop)]
    zec = [temp[s + 40:s + 60, i].mean() - ref[i] for i, s in enumerate(stop)]
    out["a1"] = {"zec50": pct(zec), "note": "1 000 PgC, růst CO₂ o 1 % ročně, roky 40 až 59 po zastavení.",
                 "warming_at_stop": pct(ref)}
    return out


def flat10(folder):
    rows = []
    for sub in sorted(Path(folder).iterdir()):
        files = [sub / f"{e}_tas_{sub.name}.nc" for e in ("flat10", "flat10-zec")]
        if not all(f.exists() for f in files):
            continue
        series = []
        for f in files:
            data = netCDF4.Dataset(f)
            key = next(k for k in ("tas", "TAS_GLOB", "temp_mm_1_5m") if k in data.variables)
            tas = np.ma.filled(data[key][:], np.nan).astype(float).squeeze()
            if len(tas) > 1000:  # měsíční data průměrujeme na roky
                tas = tas[:len(tas) // 12 * 12].reshape(-1, 12).mean(1)
            series.append(tas)
        ramp, zero = series
        rows.append({"model": sub.name, "zec50": num(zero[40:60].mean() - ramp[90:110].mean()), "years": len(zero)})
    return {"models": rows, "zec50": summary([r["zec50"] for r in rows])}


def tipmip(folder):
    ramp = ["cx209", "cw988", "cw989"]
    runs = {"1,5": ["cy837", "cz834", "da087"], "2": ["cy838", "cz855", "da266"], "3": ["cz375", "db587", "db597"],
            "4": ["cz376", "db723", "db733"], "5": ["cz377", "db731", "dc324"]}

    def load(name):
        data = netCDF4.Dataset(Path(folder) / f"{name}__tas_glb_mean.nc")
        key = next(k for k, v in data.variables.items() if v.ndim == 1 and "tas" in k)
        t = data["time"]
        return np.array([d.year for d in netCDF4.num2date(t[:], t.units, t.calendar)]), np.asarray(data[key][:], float)

    ramps = [load(r) for r in ramp]
    out = {}
    for level, names in runs.items():
        values = []
        for name, (ry, rt) in zip(names, ramps):
            y, t = load(name)
            ref = rt[(ry >= y[0] - 10) & (ry < y[0] + 10)].mean()
            values.append([t[c - 10:c + 10].mean() - ref for c in (50, 140)])
        out[level] = {"zec50": [num(v[0]) for v in values], "zec140": [num(v[1]) for v in values],
                      "mean50": num(np.mean([v[0] for v in values])), "mean140": num(np.mean([v[1] for v in values]))}
    return out


def historical(path):
    data = defaultdict(dict)
    with open(path, encoding="utf-8") as file:
        for row in csv.DictReader(file):
            data[row["model"]][int(row["year"])] = float(row["annual_anomaly_degC"])
    names = ("ACCESS-ESM1-5", "CanESM5", "CESM2", "CNRM-ESM2-1", "GFDL-ESM4", "MIROC-ES2L", "MPI-ESM1-2-LR",
             "NorESM2-LM", "UKESM1-0-LL")
    rows = [{"model": n, "warming_2016_2025": num(np.mean([data[n][y] for y in range(2016, 2026)]))} for n in names]
    return {"models": rows, "summary": summary([r["warming_2016_2025"] for r in rows])}


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    for name in ("zecmip", "fair", "flat10", "tipmip", "atlas", "evropa"):
        parser.add_argument(f"--{name}", required=True)
    args = parser.parse_args()
    result = {
        "note": "Podklady grafů článku Co se stane s globální teplotou, když čisté emise CO₂ klesnou na nulu. "
                "Připravil skript vypocet.py, grafy kreslí graf.py. Změny teploty jsou ve °C.",
        "zecmip": {"source": "Časové průběhy: Tarshish, Jeevanjee a Fung 2026, DOI 10.5281/zenodo.21516985 (CC BY 4.0). "
                             "Sloupec table5_zec50: MacDougall a kol. 2020, tabulka 5, DOI 10.5194/bg-17-2987-2020 (CC BY 4.0).",
                   **zecmip(args.zecmip)},
        "fair": {"source": "Model FaIR, Tarshish, Jeevanjee a Fung 2026, DOI 10.5281/zenodo.21516985 (CC BY 4.0). "
                           "Percentily spočítala Klimatologie.eu.", **fair(args.fair)},
        "flat10mip": {"source": "Sanderson a kol. 2025, opravené vydání dat, DOI 10.5281/zenodo.23736830 (CC BY 4.0).",
                      **flat10(args.flat10)},
        "ukesm": {"source": "Gibbs a kol. 2026, DOI 10.5281/zenodo.22085244 (MIT). Rozdíly 20letých průměrů spočítala "
                            "Klimatologie.eu.", **tipmip(args.tipmip)},
        "historical": {"source": "Atlas IPCC, Iturbide a kol. 2022, DOI 10.1038/s41597-022-01739-y (CC BY 4.0). "
                                 "Historický běh a od roku 2015 střední emise (SSP2-4.5), oproti 1850–1900.",
                       **historical(args.atlas)},
        "observed": {"warming_2016_2025": [1.26, 1.13, 1.36],
                     "source": "Forster a kol. 2026, DOI 10.5194/essd-18-3889-2026, oddíl 7 a tabulka 6. Odhad a velmi pravděpodobné rozpětí."},
        "fossil_emissions_1850_2014_gtc": {
            "models": [394, 59], "inventory": [400, 20], "unit": "GtC, průměr a jedna směrodatná odchylka",
            "source": "Liddicoat a kol. 2021, tabulka 5 a závěry, DOI 10.1175/JCLI-D-19-0991.1"},
        "borowiak": {"zec50": [-0.19, -0.44, 0.04], "source": "Borowiak a kol. 2025, abstrakt, DOI 10.1038/s41612-025-01148-z. Medián a rozpětí."},
        "europe": json.loads(Path(args.evropa).read_text(encoding="utf-8")),
    }
    target = Path(__file__).resolve().parent / "data.json"
    target.write_text(json.dumps(result, ensure_ascii=False, indent=1), encoding="utf-8")
    print("Uloženo:", target)
