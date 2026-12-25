"""Spočítá z veřejných dat čísla, ze kterých vycházejí grafy článku o ohřevu oceánu.

Vstupy:
  1. esd.zip z datového archivu Vogt a kol. 2025, https://doi.org/10.5281/zenodo.15693980
     (měsíční tok tepla do oceánu hfds, plocha ledu u Antarktidy z 28 modelů CMIP6,
     měřený obsah tepla v oceánu),
  2. soubory Fig9-6d_data.nc a Fig9-6g_data.nc s podklady obrázku 9.6 zprávy IPCC AR6 WGI,
     https://github.com/BrodiePearson/IPCC_AR6_Chapter9_Figures (složka Fig9_06_OHC/Plotted_Data).

Výstupy: modely.csv, prubeh.csv, prodlouzeni.csv, mereni.csv, mapa.csv a souhrn.json.
Vyžaduje numpy a xarray s netCDF4.
Spuštění: python3 vypocet.py <složka rozbaleného esd.zip> <složka se soubory Fig9-6>
"""

import csv
import json
import sys
from pathlib import Path

import numpy as np
import xarray as xr

ESD, IPCC = Path(sys.argv[1]), Path(sys.argv[2])
OUT = Path(__file__).resolve().parent
SCENARIOS = ("ssp126", "ssp245", "ssp370", "ssp585")
OBS_ICE, OBS_ICE_SD = 4.41, 1.0  # mil. km², leden a únor 1980–2020, Vogt a kol. 2025, tabulka A2 a oddíl 2


def series(folder, scenario, model, variable):
    files = sorted((ESD / folder / scenario).glob(f"*_{scenario}_{model}_*.nc"))
    if not files:
        files = sorted((ESD / folder / scenario).glob(f"*_{model}_*.nc"))
    if not files:
        return None
    with xr.open_dataset(files[0], decode_times=False) as d:
        return d[variable].values.ravel().astype(float)


def yearly_heat(scenario, model):
    """Roční přírůstek tepla v ZJ. Měsíční hodnoty v archivu jsou už sečtené přes plochu oceánu a čas."""
    v = series("ohu_global", scenario, model, "hfds")
    return None if v is None else v[: len(v) // 12 * 12].reshape(-1, 12).sum(1) / 1e21


def heat(model, scenario):
    """Přírůstek tepla po odečtení průměru kontrolního výpočtu, roky od 1850."""
    future = yearly_heat(scenario, model)
    if future is None:
        return None, None
    joined = np.concatenate([yearly_heat("historical", model), future]) - yearly_heat("piControl", model).mean()
    return 1850 + np.arange(len(joined)), joined


def ice(model):
    parts = [series("antarctic_seaice_extent", s, model, "extent") for s in ("historical", "ssp585")]
    monthly = np.concatenate([p[: len(p) // 12 * 12] for p in parts]).reshape(-1, 12) / 1e12
    years = 1850 + np.arange(len(monthly))
    return monthly[(years >= 1980) & (years <= 2020), :2].mean()


def total(years, h, first, last):
    return h[(years >= first) & (years <= last)].sum()


def period_change(years, h):
    c = np.cumsum(h)
    return c[(years >= 2081) & (years <= 2100)].mean() - c[(years >= 1995) & (years <= 2014)].mean()


def spread(values):
    v = np.array(values)
    return {"n": len(v), "median": round(float(np.median(v)), 1), "p17": round(float(np.percentile(v, 17)), 1),
            "p83": round(float(np.percentile(v, 83)), 1), "min": round(float(v.min()), 1), "max": round(float(v.max()), 1)}


def constrain(x, y):
    """Lineární vztah mezi plochou ledu a ohřevem, použitý na naměřenou plochu ledu."""
    x, y = np.array(x), np.array(y)
    slope, intercept = np.polyfit(x, y, 1)
    residual = (y - intercept - slope * x).std(ddof=2)
    return {"n": len(x), "r": round(float(np.corrcoef(x, y)[0, 1]), 2), "slope": round(float(slope), 1),
            "intercept": round(float(intercept), 1), "centre": round(float(intercept + slope * OBS_ICE)),
            "sd": round(float(np.hypot(slope * OBS_ICE_SD, residual)))}


def write(name, header, rows):
    with open(OUT / name, "w", newline="", encoding="utf-8") as f:
        w = csv.writer(f, lineterminator="\n")
        w.writerow(header)
        w.writerows(rows)


models = sorted(p.name.split("_")[3] for p in (ESD / "ohu_global" / "historical").glob("*.nc"))
sea_ice = {m: ice(m) for m in models}
summary, rows, course = {"scenarios": {}}, [], []
for s in SCENARIOS:
    data = {m: heat(m, s) for m in models}
    data = {m: v for m, v in data.items() if v[1] is not None}
    sums = {m: total(*v, 2024, 2100) for m, v in data.items()}
    changes = {m: period_change(*v) for m, v in data.items()}
    ice_x = [sea_ice[m] for m in data]
    summary["scenarios"][s] = {
        "total2024_2100": spread(list(sums.values())), "change1995_2014_to_2081_2100": spread(list(changes.values())),
        "constrainedTotal": constrain(ice_x, list(sums.values())), "constrainedChange": constrain(ice_x, list(changes.values())),
        "rate2024_2040": spread([total(*v, 2024, 2040) / 17 for v in data.values()]),
        "rate2081_2100": spread([total(*v, 2081, 2100) / 20 for v in data.values()]),
    }
    rows += [[m, s, f"{sea_ice[m]:.2f}", f"{sums[m]:.0f}", f"{changes[m]:.0f}"] for m in data]
    for year in range(1960 if s == "ssp585" else 2015, 2101):
        values = []
        for years, h in data.values():
            c = np.cumsum(h)
            values.append(c[years == year][0] - c[years == 2023][0])
        course.append([s, year, len(values), *(f"{v:.1f}" for v in (np.median(values), *np.percentile(values, [17, 83])))])
write("modely.csv", ["model", "scenar", "led_leden_unor_1980_2020_mil_km2", "ohrev_2024_2100_ZJ", "zmena_1995_2014_az_2081_2100_ZJ"], rows)
write("prubeh.csv", ["scenar", "rok", "pocet_modelu", "median_ZJ_od_konce_2023", "p17", "p83"], course)

hist = [heat(m, "ssp585") for m in models]
summary["history"] = {f"{a}_{b}": spread([total(y, h, a, b) for y, h in hist]) for a, b in ((1972, 2018), (1972, 2020), (2006, 2020), (2006, 2025))}

# Měřený obsah tepla (inventura GCOS, von Schuckmann a kol. 2023) a stejné modely, obojí proti průměru let 2006–2020.
with xr.open_dataset(ESD / "observational_data" / "ohc_timeseries_miniere_et_al_2023.nc", decode_times=False) as d:
    obs, sd, obs_years = d.ohc_GCOS.values / 1e21, d.ohc_uncertainty_GCOS.values / 1e21, d.time.values
ref = (obs_years >= 2006) & (obs_years <= 2020)
compare = []
for year in range(1960, 2021):
    values = []
    for years, h in hist:
        c = np.cumsum(h)
        values.append(c[years == year][0] - c[(years >= 2006) & (years <= 2020)].mean())
    i = int(np.where(obs_years == year)[0][0])
    compare.append([year, *(f"{v:.1f}" for v in (obs[i] - obs[ref].mean(), sd[i], np.median(values), *np.percentile(values, [17, 83]), min(values), max(values)))])
write("mereni.csv", ["rok", "mereni_ZJ", "nejistota_mereni_ZJ", "modely_median", "modely_p17", "modely_p83", "modely_min", "modely_max"], compare)

extension, summary["extension"] = [], {}
for s in ("ssp126", "ssp585"):
    for m in models:
        years, h = heat(m, s)
        if h is None or len(h) < 440:
            continue
        c = np.cumsum(h) - np.cumsum(h)[years == 2023][0]
        extension += [[s, m, y, f"{c[years == y][0]:.0f}"] for y in range(2025, 2300) if y % 5 == 0 or y == 2299]
        summary["extension"][f"{s}_{m}"] = {
            **{f"to{y}": round(float(c[years == y][0])) for y in (2100, 2200, 2299)}}
write("prodlouzeni.csv", ["scenar", "model", "rok", "ohrev_ZJ_od_konce_2023"], extension)

# Mapa: průměr 2° × 2°, jen pole, kde má buňka aspoň dvě mořské hodnoty ze čtyř.
grid, summary["map"] = [], {}
for panel, s in (("g", "ssp126"), ("d", "ssp585")):
    with xr.open_dataset(IPCC / f"Fig9-6{panel}_data.nc") as d:
        field, lats, lons = d.OHC_ChangeRate.values[:360].T, d.Latitude.values, d.Longitude.values[:360]
    field = np.where(field == 0, np.nan, field)
    area = np.cos(np.radians(lats))[:, None] * np.ones((1, 360)) * (6.371e6 * np.pi / 180) ** 2
    area = np.where(np.isfinite(field), area, 0)
    share = lambda mask: round(float(np.nansum(field * area * mask) / np.nansum(field * area)), 3)
    L, O = np.meshgrid(lats, lons, indexing="ij")
    mean = lambda mask: round(float(np.nansum(field * area * mask) / (area * mask).sum()), 2)
    summary["map"][s] = {
        "meanWm2": mean(np.ones_like(L, bool)), "ZJperYear": round(float(np.nansum(field * area) * 3.1536e7 / 1e21), 1),
        "south30": share(L < -30), "south30area": round(float((area * (L < -30)).sum() / area.sum()), 3),
        "midSouth_30_55": mean((L < -30) & (L > -55)), "southOf60": mean(L < -60), "tropics20": mean(abs(L) < 20),
        "northAtlantic20_45": mean((L > 20) & (L < 45) & (O > -80) & (O < -5)),
        "subpolarAtlantic50_60": mean((L > 50) & (L < 60) & (O > -40) & (O < -20)),
        "min": round(float(np.nanmin(field)), 2), "max": round(float(np.nanmax(field)), 2)}
    for i in range(0, 180, 2):
        for j in range(0, 360, 2):
            cell = field[i:i + 2, j:j + 2]
            if np.isfinite(cell).sum() >= 2:
                grid.append([s, f"{lats[i:i + 2].mean():.1f}", f"{lons[j:j + 2].mean():.1f}", f"{np.nanmean(cell):.2f}"])
write("mapa.csv", ["scenar", "sirka", "delka", "W_na_m2"], grid)
(OUT / "souhrn.json").write_text(json.dumps(summary, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
