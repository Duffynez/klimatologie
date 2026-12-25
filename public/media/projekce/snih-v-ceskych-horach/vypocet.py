"""Vlastní výpočty k článku O kolik se může zkrátit sněhová sezona v horách?

Skript čte tři veřejné soubory dat ze Zenodo (všechny CC BY 4.0) a zapíše souhrny do vypocty.json:

  stanice  denní výška sněhu Německé meteorologické služby, 10.5281/zenodo.5109574 (data_daily_DE_DWD.zip)
  dny      dny se sněhem v regionálních modelech, 10.5281/zenodo.6489002 (data_downscaling.zip, data_modis.zip,
           data_biasadjustment.zip)
  zasoba   roční maximum vodní hodnoty a výšky sněhu v modelu Crocus, 10.5281/zenodo.15190216
           (MTMSI-max-swe.zip, MTMSI-max-sd.zip)

Rozbalené soubory patří do složky RAW. Vyžaduje numpy, pandas, rasterio, pyproj a netCDF4.
Spuštění: python3 vypocet.py /cesta/k/RAW
"""

import glob
import json
import math
import os
import re
import sys
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path

import netCDF4
import numpy as np
import pandas as pd
import rasterio
from pyproj import Transformer

RAW = Path(sys.argv[1] if len(sys.argv) > 1 else "raw")
OUT = Path(__file__).resolve().parent / "vypocty.json"
STATIONS = ["Haidmuhle_Bischofsreut", "Mauth_Finsterau", "Philippsreut", "Neureichenau_Duschlberg",
            "Spiegelau_Klingenbrunn"]
FIRST, LAST = 1962, 2018  # zima je označena rokem, ve kterém končí


def summary(values, digits=0):
    v = np.asarray(values, float)
    return {"mean": round(float(v.mean()), digits), "min": round(float(v.min()), digits),
            "max": round(float(v.max()), digits), "n": int(v.size)}


# ---------------------------------------------------------------- stanice

def sen(x, y):
    """Theilův–Senův sklon s 95% intervalem a dvoustranná p-hodnota Mannova–Kendallova testu."""
    x, y = np.asarray(x, float), np.asarray(y, float)
    i, j = np.triu_indices(len(x), 1)
    slopes = np.sort((y[j] - y[i]) / (x[j] - x[i]))
    s = np.sign(y[j] - y[i]).sum()
    n = len(x)
    ties = np.unique(y, return_counts=True)[1]
    var = (n * (n - 1) * (2 * n + 5) - (ties * (ties - 1) * (2 * ties + 5)).sum()) / 18
    z = (s - np.sign(s)) / math.sqrt(var)
    c = 1.96 * math.sqrt(var)
    lo = slopes[max(0, int((len(slopes) - c) / 2))]
    hi = slopes[min(len(slopes) - 1, int((len(slopes) + c) / 2))]
    return {"perDecade": round(10 * float(np.median(slopes)), 1), "ci95": [round(10 * float(lo), 1), round(10 * float(hi), 1)],
            "p": round(math.erfc(abs(z) / math.sqrt(2)), 3)}


def stations():
    parts = []
    for chunk in pd.read_csv(RAW / "data_daily_DE_DWD.csv", chunksize=2_000_000, usecols=["Name", "Date", "HS_after_qc", "HS_after_gapfill"]):
        parts.append(chunk[chunk.Name.isin(STATIONS)])
    d = pd.concat(parts)
    d["Date"] = pd.to_datetime(d.Date)
    d["winter"] = d.Date.dt.year + (d.Date.dt.month >= 8)
    rows = []
    for (name, winter), g in d.groupby(["Name", "winter"]):
        if not FIRST <= winter <= LAST:
            continue
        days = pd.date_range(f"{winter - 1}-08-01", f"{winter}-07-31")
        measured = g.set_index("Date").HS_after_qc.reindex(days)
        if measured[f"{winter - 1}-10-01":f"{winter}-05-31"].notna().mean() < 0.97:
            continue
        depth = measured.fillna(g.set_index("Date").HS_after_gapfill.reindex(days)).fillna(0)
        snow = (depth >= 1).to_numpy()
        best, run = (0, None), 0
        for k, on in enumerate(snow):
            run = run + 1 if on else 0
            if run > best[0]:
                best = (run, k)
        rows.append({"station": name, "winter": int(winter), "days": int(snow.sum()), "longest": best[0],
                     "start": best[1] - best[0] + 1, "end": best[1], "maxDepth_cm": float(depth.max())})
    t = pd.DataFrame(rows)
    out = {"stations": {}, "winters": {}}
    for name, g in t.groupby("station"):
        out["stations"][name] = {
            "winters": len(g),
            "meanDays1981to2005": round(g[g.winter.between(1981, 2005)].days.mean()),
            "meanDays1962to1990": round(g[g.winter <= 1990].days.mean()),
            "meanDays1991to2018": round(g[g.winter >= 1991].days.mean()),
            **{f"trend_{k}": sen(g.winter, g[k]) for k in ("days", "longest", "start", "end")}}
        out["winters"][name] = {str(r.winter): [r.days, r.longest, r.start, r.end, r.maxDepth_cm] for r in g.itertuples()}
    out["columns"] = "dny se sněhem alespoň 1 cm, nejdelší souvislé období, jeho první a poslední den (počet dní od 1. srpna), největší výška v cm"
    # průměr stanic přes odchylky, aby jej neměnily chybějící zimy
    piv = t.pivot(index="winter", columns="station", values="days")
    anom = (piv - piv.loc[1981:2005].mean()).mean(axis=1) + piv.loc[1981:2005].mean().mean()
    out["average"] = {"days": {str(k): round(v, 1) for k, v in anom.items()}, "trend": sen(anom.index, anom.values),
                      "meanDays1981to2005": round(piv.loc[1981:2005].mean().mean()),
                      "meanDays1962to1990": round(anom.loc[:1990].mean()), "meanDays1991to2018": round(anom.loc[1991:].mean())}
    return out, t


# ---------------------------------------------------------------- dny se sněhem v regionálních modelech

BANDS = [(600, 800), (800, 1000), (1000, 1200), (1200, 1400), (1400, 1600), (1600, 1800)]
MOD, DS = RAW / "data_modis", RAW / "data_downscaling"


def read(path):
    a = rasterio.open(path).read(1).astype("f4")
    a[(a < 0) | (a > 366)] = np.nan
    return a


def grid():
    src = rasterio.open(MOD / "aux/eurac_modis_altitude_laea.tif")
    elev = src.read(1)
    h, w = elev.shape
    # Zeměpisné souřadnice počítáme pro každý dvacátý pixel (5 km), výběru oblastí to stačí.
    x = src.transform.c + src.transform.a * (np.arange(w)[::20] + 10)
    y = src.transform.f + src.transform.e * (np.arange(h)[::20] + 10)
    lon, lat = Transformer.from_crs("EPSG:3035", "EPSG:4326", always_xy=True).transform(*np.meshgrid(x, y))
    up = lambda m: np.kron(m.astype("f4"), np.ones((20, 20), "f4"))[:h, :w]
    lon, lat = up(lon), up(lat)
    ok = (rasterio.open(MOD / "aux/eurac_modis_water_mask_laea.tif").read(1) == 0) & (elev > 0)
    ok &= np.isfinite(read(DS / "ensemble_mean_2071_2100/rcp85_noglacier.tif"))
    regions = {"alps": np.ones_like(ok), "northEastAlps": (lat > 47.3) & (lat <= 48.2) & (lon > 12) & (lon < 16.6),
               "borderUplands": (lat > 48.2) & (lon > 12.8) & (lon < 15.6)}
    masks = {}
    for r, m in regions.items():
        for lo, hi in BANDS:
            masks[f"{r}|{lo}-{hi}"] = np.flatnonzero(ok & m & (elev > lo) & (elev <= hi))
        masks[f"{r}|600-1000"] = np.flatnonzero(ok & m & (elev > 600) & (elev <= 1000))
    return masks


def one_run(args):
    name, masks = args
    maps = {p: read(DS / f"single_rcm_{p}/{name}").ravel() for p in ("2001_2020", "2041_2070", "2071_2100")}
    good = np.isfinite(maps["2001_2020"]) & np.isfinite(maps["2041_2070"]) & np.isfinite(maps["2071_2100"])
    return name, {k: [float(maps[p][i[good[i]]].astype("f8").mean()) if good[i].any() else None for p in maps] + [int(good[i].sum())]
                  for k, i in masks.items()}


def snow_days():
    masks = grid()
    # Model KNMI-RACMO22E vyřadili z průměrů také autoři souboru, protože v něm sníh na horách neskutečně narůstá.
    names = sorted(os.path.basename(p) for p in glob.glob(str(DS / "single_rcm_2071_2100/*.tif")) if "KNMI" not in p)
    with ProcessPoolExecutor(4) as pool:
        runs = dict(pool.map(one_run, [(n, masks) for n in names]))
    modis = read(MOD / "clim/2000-08-01_2020-07-31.tif").ravel()
    out = {}
    for key, idx in masks.items():
        region, band = key.split("|")
        entry = {"pixels250m": min(r[key][3] for r in runs.values())}
        if entry["pixels250m"] < 1000:
            continue
        entry["satelliteDays2001to2020"] = round(float(np.nanmean(modis[idx].astype("f8"))))
        for sc in ("rcp26", "rcp85"):
            v = np.array([r[key][:3] for n, r in runs.items() if f"_{sc}_" in n])
            entry[sc] = {"past": summary(v[:, 0])}
            for k, period in ((1, "2041to2070"), (2, "2071to2100")):
                entry[sc][period] = {"days": summary(v[:, k]), "change_days": summary(v[:, k] - v[:, 0]),
                                     "change_percent": summary(100 * (v[:, k] / v[:, 0] - 1))}
        out.setdefault(region, {})[band] = entry
    return out


def months():
    base = RAW / "data_biasadjustment"
    src = rasterio.open(base / "aux_elev/elevation.tif")
    elev = src.read(1)
    h, w = elev.shape
    x = src.transform.c + src.transform.a * (np.arange(w) + 0.5)
    y = src.transform.f + src.transform.e * (np.arange(h) + 0.5)
    lon, lat = Transformer.from_crs("EPSG:3035", "EPSG:4326", always_xy=True).transform(*np.meshgrid(x, y))
    m = (lat > 48.2) & (lon > 12.8) & (lon < 15.6) & (elev > 600) & (elev <= 1000)
    names = ["01-Jan", "02-Feb", "03-Mar", "04-Apr", "05-May", "06-Jun", "07-Jul", "08-Aug", "09-Sep", "10-Oct", "11-Nov", "12-Dec"]
    length = [31, 28.25, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]
    def get(p):
        a = rasterio.open(p).read(1).astype("f8")
        a[(a < 0) | (a > 100)] = np.nan
        return a
    out = {"gridCells": None, "monthlyDays": {}}
    for sc in ("rcp26", "rcp85"):
        root = base / f"month/2071-2100/qdm/{sc}"
        runs = [r for r in sorted(os.listdir(root / "future")) if "KNMI" not in r]
        val = {p: np.array([[get(root / p / r / f"{n}.tif") for n in names] for r in runs]) for p in ("past", "future")}
        ok = m & np.isfinite(val["past"]).all((0, 1)) & np.isfinite(val["future"]).all((0, 1))
        out["gridCells"] = int(ok.sum())
        scale = 0.01 if np.nanmax(val["past"]) > 1.5 else 1.0
        d = {p: val[p][:, :, ok].mean(2) * scale * np.array(length) for p in val}
        out["monthlyDays"][sc] = {"runs": len(runs), "past": [round(v, 1) for v in d["past"].mean(0)],
                                  "future": [round(v, 1) for v in d["future"].mean(0)],
                                  "change": [summary(v, 1) for v in (d["future"] - d["past"]).T],
                                  "change_year": summary((d["future"] - d["past"]).sum(1), 1)}
    return out


# ---------------------------------------------------------------- model Crocus

def crocus_file(kind, name):
    ds = netCDF4.Dataset(RAW / f"MTMSI-max-{kind}/max-{kind}-NS-year_{name}.nc")
    t = netCDF4.num2date(ds["time"][:], ds["time"].units, only_use_cftime_datetimes=False)
    ids = np.array([b"".join(r).decode() for r in np.ma.filled(ds["NUTS3_ID"][:], b"")])
    v = np.ma.filled(ds[f"max-{kind}-NS-year"][:], np.nan).astype("f8")
    return np.array([x.year for x in t]), v, ids, np.asarray(ds["ZS"][:])


def crocus(table):
    pairs = sorted(re.match(r".*NS-year_(.*)_(RCP\d\d)\.nc", f).groups() for f in glob.glob(str(RAW / "MTMSI-max-swe/*RCP*.nc")))
    _, ref, ids, z = crocus_file("swe", "UERRA")
    pick = np.array([i.startswith("CZ") for i in ids]) & (z >= 600)
    # Některé kraje sdílejí tentýž bod reanalýzy. Každou řadu započítáme jen jednou.
    _, first = np.unique(np.round(ref[:, pick], 3), axis=1, return_index=True)
    col = np.flatnonzero(pick)[np.sort(first)]
    years, res, series = None, {}, {}
    for run, sc in pairs:
        yh, vh, *_ = crocus_file("swe", f"{run}_HISTORICAL")
        yf, vf, *_ = crocus_file("swe", f"{run}_{sc}")
        y, v = np.r_[yh, yf], np.vstack([vh, vf])[:, col]
        past = v[(y >= 1981) & (y <= 2005)].mean(0)
        entry = res.setdefault(sc, {})
        for period, (a, b) in {"2041to2070": (2041, 2070), "2070to2099": (2070, 2099)}.items():
            fut = v[(y >= a) & (y <= b)].mean(0)
            for label, k in {"all": z[col] >= 600, "600-700": z[col] <= 700, "800-900": (z[col] >= 800) & (z[col] <= 900), "1000-1200": z[col] >= 1000}.items():
                entry.setdefault(period, {}).setdefault(label, []).append(100 * (fut[k].mean() / past[k].mean() - 1))
        s = pd.Series(100 * v.mean(1) / past.mean(), index=y).loc[1981:2099].rolling(21, center=True).mean().dropna()
        series.setdefault(sc, []).append(s)
    out = {"points": len(col), "regions": sorted(set(ids[col])), "elevations_m": sorted({int(a) for a in z[col]}),
           "change_percent": {sc: {p: {l: summary(v) for l, v in e.items()} for p, e in r.items()} for sc, r in res.items()},
           "running21": {}}
    for sc, runs in series.items():
        f = pd.concat(runs, axis=1).dropna()
        out["running21"][sc] = {"years": [int(f.index[0]), int(f.index[-1])], "mean": [round(v, 1) for v in f.mean(axis=1)],
                                "min": [round(v, 1) for v in f.min(axis=1)], "max": [round(v, 1) for v in f.max(axis=1)]}
    # srovnání s měřením: největší výška sněhu v zimě na hranici Šumavy, okres DE225, 900 a 1 000 m
    y, v, ids, z = crocus_file("sd", "UERRA")
    k = (ids == "DE225") & np.isin(z, [900, 1000])
    model = pd.Series(100 * v[:, k].mean(1), index=y)
    three = ["Haidmuhle_Bischofsreut", "Mauth_Finsterau", "Philippsreut"]
    obs = table[table.station.isin(three)].pivot(index="winter", columns="station", values="maxDepth_cm").dropna()
    both = pd.concat([obs.mean(axis=1).rename("obs"), model.rename("model")], axis=1).dropna()
    detr = both.apply(lambda s: s - np.polyval(np.polyfit(s.index, s, 1), s.index))
    # Trendy srovnáváme ve stejných zimách. Běh, který začíná později než roku 1971, vynecháme.
    window = both.loc[1971:2015].index
    clim = {}
    for run in sorted({r for r, _ in pairs}):
        yh, vh, *_ = crocus_file("sd", f"{run}_HISTORICAL")
        yf, vf, *_ = crocus_file("sd", f"{run}_RCP45")
        s = pd.Series(100 * np.vstack([vh, vf])[:, k].mean(1), index=np.r_[yh, yf])
        clim[run] = {"mean1981to2005_cm": round(s.loc[1981:2005].mean()),
                     "trend": sen(window, s.loc[window].values) if s.index[0] <= 1971 else None}
    out["depthCheck"] = {"stations": three, "winters": len(both), "correlation": round(float(both.corr().iloc[0, 1]), 2),
                         "correlationDetrended": round(float(detr.corr().iloc[0, 1]), 2),
                         "mean_obs_cm": round(both.obs.mean()), "mean_model_cm": round(both.model.mean()),
                         "trend_obs": sen(both.index, both.obs), "trend_model": sen(both.index, both.model),
                         "years": [int(i) for i in both.index], "obs_cm": [round(i) for i in both.obs], "model_cm": [round(i) for i in both.model],
                         "climateRuns": clim, "trendWinters1971to2015": len(window),
                         "trend_obs_1971to2015": sen(window, both.obs.loc[window]), "trend_model_1971to2015": sen(window, both.model.loc[window])}
    return out


if __name__ == "__main__":
    s, table = stations()
    result = {"stanice": s, "dny": snow_days(), "mesice": months(), "crocus": crocus(table)}
    OUT.write_text(json.dumps(result, ensure_ascii=False, indent=1), encoding="utf-8")
    print("zapsáno", OUT)
