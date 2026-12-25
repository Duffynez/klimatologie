"""Z měsíčních průměrů oblastí spočítá čísla článku Jak se může změnit El Niño a proudění nad rovníkovým Pacifikem?

Vstupem je adresář se soubory NPZ, který připraví stazeni.py. Výstupem je šest tabulek ve stejné složce:
modely.csv   změny v jednotlivých modelech a scénářích
prubehy.csv  dvacetileté klouzavé průměry a percentily přes modely
profil.csv   oteplení a změna deště podél rovníku, střední emise
urovne.csv   změny ve dvacetiletích, kdy modely poprvé dosáhnou daného globálního oteplení
mereni.csv   roční hodnoty z reanalýzy ERA5 a teploty hladiny z OISST
listopady.csv  listopady silných El Niño v ERA5 a OISST
Spuštění: python3 vypocet.py ADRESAR_SE_STAZENYMI_DATY. Vyžaduje NumPy.
"""
import csv
import re
import sys
from pathlib import Path

import numpy as np

OUT = Path(__file__).resolve().parent
SRC = Path(sys.argv[1])
SCENARIOS = ("ssp126", "ssp245", "ssp370", "ssp585")
REFERENCE = (1850, 1900)
END = (2081, 2100)
SWING_OLD, SWING_NEW = (1850, 1899), (2050, 2099)
DAY = 86400


def load(folder, model, member, experiment, variable):
    path = SRC / folder / f"{model}_{member}_{experiment}_{variable}.npz"
    if not path.exists():
        return None
    z = np.load(path)
    return z["ym"], list(z["names"]), z["data"]


MEMBERS = {}
for path in (SRC / "oblasti").glob("*_historical_ts.npz"):
    match = re.match(r"(.+)_(r\d+i\d+p\d+f\d+)_historical_ts", path.name)
    MEMBERS[match[1]] = match[2]


def joined(model, scenario, variable, folder="oblasti"):
    """Naváže scénář na historický výpočet, vrátí roky a pole rok × měsíc × oblast."""
    parts = [load(folder, model, MEMBERS[model], e, variable) for e in ("historical", scenario)]
    if None in parts:
        return None
    ym = np.concatenate([p[0] for p in parts])
    data = np.concatenate([p[2] for p in parts])
    keep = ym <= 210012
    ym, first = np.unique(ym[keep], return_index=True)
    data = data[keep][first]
    years = np.arange(ym[0] // 100, ym[-1] // 100 + 1)
    if len(ym) != 12 * len(years) or years[0] > 1851 or years[-1] < 2099:
        return None
    return years, {n: data[:, i].reshape(len(years), 12) for i, n in enumerate(parts[0][1])}


def between(years, span):
    return (years >= span[0]) & (years <= span[1])


def change(series, span=END):
    """Rozdíl průměru období proti letům 1850–1900. series je dvojice roky, roční hodnoty."""
    years, values = series
    return values[between(years, span)].mean() - values[between(years, REFERENCE)].mean()


def base(series):
    return series[1][between(series[0], REFERENCE)].mean()


def gradient(run):
    return run[0], (run[1]["sstW2"] - run[1]["sstE2"]).mean(1)


def pressure(run):
    return run[0], (run[1]["slpE"] - run[1]["slpW"]).mean(1) / 100


def wind(run):
    return run[0], run[1]["nino4"].mean(1)


def trend(series, span):
    keep = between(series[0], span)
    return np.polyfit(series[0][keep], series[1][keep], 1)[0] * 10


def residual(x):
    """Odečte průměrný roční chod a kvadratický trend, každý kalendářní měsíc zvlášť."""
    t = np.linspace(-1, 1, len(x))
    v = np.vander(t, 3)
    return x - v @ np.linalg.lstsq(v, x, rcond=None)[0]


def swing(run, name, span):
    keep = between(run[0], span)
    if keep.sum() != span[1] - span[0] + 1:
        return np.nan
    return residual(run[1][name][keep]).std()


def swing_change(run, name, old=SWING_OLD, new=SWING_NEW):
    return 100 * (swing(run, name, new) / swing(run, name, old) - 1)


def winters(run, name, span):
    """Průměry prosinec–únor, rok zimy je rok ledna."""
    years, x = run[0], run[1][name]
    first = int(np.flatnonzero(years == span[0])[0])
    return np.array([(x[first + k - 1, 11] + x[first + k, 0] + x[first + k, 1]) / 3
                     for k in range(0 if first else 1, span[1] - span[0] + 1)])


def europe(ts, other, span, relative=False):
    """O kolik se změní zimní průměr střední Evropy na 1 °C odchylky oblasti Niño3.4."""
    n, e = winters(ts, "nino34", span), winters(other, "eurC", span)
    slope = np.polyfit(residual(n), residual(e), 1)[0]
    return 100 * slope / e.mean() if relative else slope


def number(value, digits=3):
    return "" if value is None or not np.isfinite(value) else f"{value:.{digits}f}"


def models_table():
    header = ["model", "beh", "scenar", "otepleni_C", "rozdil_teplot_1850_1900_C", "zmena_rozdilu_teplot_C",
              "rozdil_tlaku_1850_1900_hPa", "zmena_rozdilu_tlaku_hPa", "vitr_1850_1900_m_s", "zmena_vetru_m_s",
              "teplotni_vykyvy_1850_1899_C", "zmena_teplotnich_vykyvu_pct", "zmena_teplotnich_vykyvu_1900_99_a_2000_99_pct",
              "zmena_teplotnich_vykyvu_1950_99_a_2050_99_pct", "zmena_teplotnich_vykyvu_1850_99_a_1900_49_pct",
              "destove_vykyvy_1850_1899_mm_den", "zmena_destovych_vykyvu_pct",
              "zimy_s_destem_nad_5_mm_1900_1999_pct", "zimy_s_destem_nad_5_mm_2000_2099_pct", "sikmost_deste_1900_1999",
              "trend_rozdilu_teplot_1979_2025_C_na_10_let", "trend_rozdilu_tlaku_1979_2025_hPa_na_10_let",
              "trend_vetru_1979_2025_m_s_na_10_let",
              "evropa_kolisani_zim_1950_1999_C", "evropa_teplota_1950_1999_C_na_C", "evropa_teplota_2050_2099_C_na_C",
              "evropa_srazky_1950_1999_pct_na_C", "evropa_srazky_2050_2099_pct_na_C"]
    rows = []
    for scenario in SCENARIOS:
        for model in sorted(MEMBERS, key=str.lower):
            ts, psl, pr, tas, uas = (joined(model, scenario, v) for v in ("ts", "psl", "pr", "tas", "uas"))
            if ts is None:
                continue
            g = gradient(ts)
            p = pressure(psl) if psl else None
            u = wind(uas) if uas else None
            t = (tas[0], tas[1]["glob"].mean(1)) if tas else None
            rain = {}
            if pr:
                for span in ((1900, 1999), (2000, 2099)):
                    rain[span] = DAY * winters(pr, "nino3", span)
                old = rain[(1900, 1999)]
                skew = ((old - old.mean()) ** 3).mean() / old.std() ** 3
            now, future = (1950, 1999), (2050, 2099)
            rows.append([model, MEMBERS[model], scenario, number(change(t)) if t else "",
                         number(base(g)), number(change(g)),
                         number(base(p)) if p else "", number(change(p)) if p else "",
                         number(base(u)) if u else "", number(change(u)) if u else "",
                         number(swing(ts, "nino34", SWING_OLD)), number(swing_change(ts, "nino34"), 2),
                         number(swing_change(ts, "nino34", (1900, 1999), (2000, 2099)), 2),
                         number(swing_change(ts, "nino34", (1950, 1999), (2050, 2099)), 2),
                         number(swing_change(ts, "nino34", (1850, 1899), (1900, 1949)), 2),
                         number(DAY * swing(pr, "nino34", SWING_OLD)) if pr else "",
                         number(swing_change(pr, "nino34"), 2) if pr else "",
                         number(100 * (rain[(1900, 1999)] > 5).mean(), 1) if pr else "",
                         number(100 * (rain[(2000, 2099)] > 5).mean(), 1) if pr else "",
                         number(skew, 2) if pr else "",
                         number(trend(g, (1979, 2025)), 4), number(trend(p, (1979, 2025)), 4) if p else "",
                         number(trend(u, (1979, 2025)), 4) if u else "",
                         number(residual(winters(tas, "eurC", now)).std()) if tas else "",
                         number(europe(ts, tas, now)) if tas else "", number(europe(ts, tas, future)) if tas else "",
                         number(europe(ts, pr, now, True), 2) if pr else "",
                         number(europe(ts, pr, future, True), 2) if pr else ""])
    write("modely.csv", header, rows)


def write(name, header, rows):
    with (OUT / name).open("w", newline="", encoding="utf-8") as file:
        w = csv.writer(file, lineterminator="\n")
        w.writerow(header)
        w.writerows(rows)
    print(name, len(rows))


def quantiles(values, digits=3):
    return [number(v, digits) for v in np.percentile(values, (5, 17, 50, 83, 95), axis=0)]


def courses_table():
    rows = []
    for scenario in SCENARIOS:
        series = {"rozdil_teplot_C": [], "rozdil_tlaku_hPa": [], "teplotni_vykyvy_pct": [], "destove_vykyvy_pct": []}
        for model in MEMBERS:
            ts, psl, pr = (joined(model, scenario, v) for v in ("ts", "psl", "pr"))
            for name, run, make in (("rozdil_teplot_C", ts, gradient), ("rozdil_tlaku_hPa", psl, pressure)):
                if run:
                    years, values = make(run)
                    values = values - values[between(years, REFERENCE)].mean()
                    series[name].append([values[between(years, (c - 10, c + 9))].mean() for c in range(1861, 2092, 5)])
            for name, run in (("teplotni_vykyvy_pct", ts), ("destove_vykyvy_pct", pr)):
                if run and run[0][0] == 1850:
                    series[name].append([swing_change(run, "nino34", SWING_OLD, (c - 15, c + 14))
                                         for c in range(1865, 2086, 5)])
        for name, values in series.items():
            start = 1861 if name.startswith("rozdil") else 1865
            values = np.array(values)
            for i in range(values.shape[1]):
                rows.append([scenario, name, start + 5 * i, len(values), *quantiles(values[:, i])])
    write("prubehy.csv", ["scenar", "velicina", "stred_okna", "modelu", "p5", "p17", "median", "p83", "p95"], rows)


def profile_table():
    rows = []
    for variable, factor in (("ts", 1), ("pr", DAY)):
        values = []
        for model in MEMBERS:
            run = joined(model, "ssp245", variable, "profil")
            if run:
                values.append([factor * change((run[0], run[1][f"x{lon}"].mean(1))) for lon in range(120, 280, 10)])
        values = np.array(values)
        for i, lon in enumerate(range(120, 280, 10)):
            rows.append(["teplota_hladiny_C" if variable == "ts" else "srazky_mm_den", lon, lon + 10, len(values),
                         *quantiles(values[:, i])])
    write("profil.csv", ["velicina", "delka_od_v_d", "delka_do_v_d", "modelu", "p5", "p17", "median", "p83", "p95"], rows)


def levels_table():
    """První dvacetiletí, jehož průměrné globální oteplení překročí danou úroveň, ve všech čtyřech scénářích."""
    runs = []
    for scenario in SCENARIOS:
        for model in MEMBERS:
            ts, psl, tas = (joined(model, scenario, v) for v in ("ts", "psl", "tas"))
            if ts and psl and tas and len(ts[0]) == len(tas[0]):
                warm = tas[1]["glob"].mean(1)
                warm = warm - warm[between(tas[0], REFERENCE)].mean()
                runs.append((model, np.convolve(warm, np.ones(20) / 20, "valid"), gradient(ts), pressure(psl)))
    rows = []
    for level in (1.5, 1.7, 2, 3, 4):
        found, models = {"rozdil_teplot_C": [], "rozdil_tlaku_hPa": []}, set()
        for model, warm, g, p in runs:
            above = np.flatnonzero(warm > level)
            if len(above):
                models.add(model)
                for name, series in (("rozdil_teplot_C", g), ("rozdil_tlaku_hPa", p)):
                    start = series[0][above[0]]
                    found[name].append(change(series, (start, start + 19)))
        for name, values in found.items():
            weaker = 100 * np.mean(np.array(values) < 0)
            rows.append([level, name, len(models), len(values), *quantiles(values), number(weaker, 1)])
    write("urovne.csv", ["otepleni_C", "velicina", "modelu", "vypoctu", "p5", "p17", "median", "p83", "p95",
                         "podil_zeslabeni_pct"], rows)


def monthly(name):
    z = np.load(SRC / f"{name}.npz")
    return z["ym"], list(z["names"]), z["data"]


def observations_table():
    data = {n: monthly(n) for n in ("era5_tlak", "era5_hladina", "era5_vitr", "oisst_hladina")}
    rows = []

    def yearly(name, year, make):
        ym, names, values = data[name]
        keep = ym // 100 == year
        if keep.sum() != 12:
            return ""
        return number(make({n: values[keep, i] for i, n in enumerate(names)}).mean())

    for year in range(1979, 2026):
        rows.append([year, yearly("era5_hladina", year, lambda b: b["sstW2"] - b["sstE2"]),
                     yearly("oisst_hladina", year, lambda b: b["sstW2"] - b["sstE2"]),
                     yearly("era5_tlak", year, lambda b: (b["slpE"] - b["slpW"]) / 100),
                     yearly("era5_vitr", year, lambda b: b["nino4"])])
    write("mereni.csv", ["rok", "rozdil_teplot_ERA5_C", "rozdil_teplot_OISST_C", "rozdil_tlaku_ERA5_hPa",
                         "vitr_ERA5_m_s"], rows)
    events = []
    for name, label in (("era5_hladina", "ERA5"), ("oisst_hladina", "OISST")):
        ym, names, values = data[name]
        column = {n: values[:, i] for i, n in enumerate(names)}
        normal = {n: column[n][(ym % 100 == 11) & (ym // 100 >= 1991) & (ym // 100 <= 2020)].mean() for n in column}
        for year in (1982, 1997, 2015, 2026):
            k = ym == 100 * year + 11
            events.append([label, year, number(column["nino34"][k][0] - normal["nino34"], 2),
                           number((column["sstW2"] - column["sstE2"])[k][0], 2),
                           number(normal["sstW2"] - normal["sstE2"], 2)])
    write("listopady.csv", ["zdroj", "rok", "odchylka_Nino34_C", "rozdil_teplot_C", "obvykly_rozdil_1991_2020_C"], events)


if __name__ == "__main__":
    models_table()
    courses_table()
    profile_table()
    levels_table()
    observations_table()
