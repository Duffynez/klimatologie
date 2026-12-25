"""Vlastní výpočty článku Nízká voda a říční plavba. Výsledky ukládá do vypocty.json.

1. Dny s nízkou vodou v Ústí nad Labem (stav nejvýš 160 cm) a v Děčíně (průtok nejvýš 125 m³/s)
   z otevřených dat ČHMÚ. Rok 2026 je z neověřených provozních údajů do 24. prosince.
2. Účinek přehrad: změřený měsíční průtok v Děčíně a průtok přepočtený na stav bez nádrží a odběrů.
3. Měsíční srážky v české části povodí Labe jako podíl průměru let 1991–2020.
4. Mezinárodní náklad na českém Labi (Eurostat) podle počtu dnů s nízkou vodou ve čtvrtletí.
5. Průtok Labe v Děčíně a Rýna v Lobithu v simulacích Kettaren a kol. 2026
   (https://zenodo.org/records/22124878, CC BY 4.0) bez oteplení, dnes a v teplejším světě.

Vstupy ČHMÚ (https://opendata.chmi.cz), každá skupina ve vlastní podsložce:
  daily/     hydrology/historical/data/daily/H_0-203-1-{221000,240000}_DQ_<rok>.json
  natural/   hydrology/historical/data/natural/H_0-203-1-240000_NATQ_<rok>.json
  rec/       hydrology/recent/data/<RRRRMMDD>_0-203-1-{221000,240000}.json
  p/         meteorology/climate/historical_csv/data/monthly/precipitation, přejmenováno na <stanice>.csv
  r/         meteorology/climate/recent/data/monthly/<měsíc>, přejmenováno na <stanice>-<měsíc>.json
Vyžaduje numpy a netCDF4.
Spuštění: python3 vypocet.py <složka s daty ČHMÚ> <složka s rozbalenými daty Zenodo>
"""

import csv
import json
import sys
from collections import defaultdict
from pathlib import Path

import netCDF4
import numpy as np

ROOT = Path(__file__).resolve().parent
CHMU, ZENODO = Path(sys.argv[1]), Path(sys.argv[2])
DATA = json.loads((ROOT / "data.json").read_text(encoding="utf-8"))
LEVEL_CM, FLOW = 160, 125


def historical(folder, pattern, variable, digits):
    out = {}
    for path in sorted((CHMU / folder).glob(pattern)):
        for series in json.loads(path.read_text(encoding="utf-8"))["tsList"]:
            if series["tsConID"] == variable:
                out.update({t[:digits]: v for t, v in series["tsData"]["data"]["values"] if v is not None})
    return out


def operational(station, variable):
    """Denní průměr z desetiminutových provozních údajů roku 2026."""
    out = {}
    for path in sorted((CHMU / "rec").glob(f"2026*_0-203-1-{station}.json")):
        for series in json.loads(path.read_text(encoding="utf-8"))["objList"][0]["tsList"]:
            values = [v["value"] for v in series["tsData"] if v["value"] is not None]
            if series["tsConID"] == variable and values:
                day = path.name[:8]
                out[f"{day[:4]}-{day[4:6]}-{day[6:]}"] = float(np.mean(values))
    return out


level = {**historical("daily", "H_0-203-1-221000_DQ_*.json", "HD", 10), **operational("221000", "H")}
flow = {**historical("daily", "H_0-203-1-240000_DQ_*.json", "QD", 10), **operational("240000", "Q")}
natural = historical("natural", "H_0-203-1-240000_NATQ_*.json", "QNEX", 7)


def by_year(series):
    out = defaultdict(list)
    for day, value in series.items():
        out[int(day[:4])].append(value)
    return {year: values for year, values in sorted(out.items()) if len(values) >= 350}


def low_water():
    levels, flows = by_year(level), by_year(flow)
    days = {y: sum(v <= FLOW for v in values) for y, values in flows.items()}
    mean = lambda a, b: round(float(np.mean([days[y] for y in range(a, b + 1)])), 1)
    near = [flow[d] for d, v in level.items() if d in flow and 157 <= v <= 163 and "2005" <= d[:4] <= "2025"]
    return {
        "usti_dny_stav_nejvys_160_cm": {y: sum(v <= LEVEL_CM for v in values) for y, values in levels.items()},
        "usti_pocet_dnu_s_udajem": {y: len(values) for y, values in levels.items()},
        "decin_dny_prutok_nejvys_125": days,
        "decin_dny_prutok_nejvys_130": {y: sum(v <= 130 for v in values) for y, values in flows.items() if y >= 1888},
        "decin_pocet_dnu_s_udajem": {y: len(values) for y, values in flows.items()},
        "decin_prumerny_prutok_m3s": {y: round(float(np.mean(values)), 1) for y, values in flows.items()},
        "decin_nejmensi_denni_prutok_m3s": {y: round(min(values), 1) for y, values in flows.items()},
        "decin_prumer_dnu_za_rok": {"1888-1953": mean(1888, 1953), "1954-1990": mean(1954, 1990),
                                    "1991-2014": mean(1991, 2014), "2015-2026": mean(2015, 2026)},
        "prutok_v_decine_pri_stavu_157_az_163_cm_v_usti": {
            "median": round(float(np.median(near)), 1), "pocet_dnu": len(near),
            "p10": round(float(np.percentile(near, 10)), 1), "p90": round(float(np.percentile(near, 90)), 1)},
    }


def monthly_flow():
    groups = defaultdict(list)
    for day, value in flow.items():
        groups[day[:7]].append(value)
    return {month: float(np.mean(values)) for month, values in groups.items()}


measured = monthly_flow()


def reservoirs():
    """Nejsušší srpny podle přepočteného průtoku a celé období 1979–2025."""
    rows = {}
    for year in range(1979, 2026):
        month = f"{year}-08"
        if month in natural and month in measured:
            rows[year] = {"zmereno": round(measured[month], 2), "bez_nadrzi": round(natural[month], 2)}
    driest = sorted(rows, key=lambda y: rows[y]["bez_nadrzi"])[:8]
    return {"srpen": rows, "nejsussi_srpny": sorted(driest),
            "prutok_2017_2019_m3s": {f"{y}-{m:02d}": round(measured[f"{y}-{m:02d}"], 1)
                                     for y in range(2017, 2020) for m in range(1, 13)},
            "mesice_2018": {f"2018-{m:02d}": {"zmereno": round(measured[f"2018-{m:02d}"], 1),
                                              "bez_nadrzi": round(natural[f"2018-{m:02d}"], 1)} for m in range(1, 13)}}


def precipitation():
    stations = {}
    for path in sorted((CHMU / "p").glob("*.csv")):
        rows = {}
        with path.open(encoding="utf-8") as handle:
            for r in csv.reader(handle):
                if len(r) > 6 and r[5] == "SUM" and r[6] and r[2].isdigit() and int(r[2]) >= 1991:
                    rows[(int(r[2]), int(r[3]))] = float(r[6])
        if sum(y <= 2025 for y, _ in rows) >= 415:  # nejvýš pět chybějících měsíců z 420
            stations[path.stem] = rows
    for path in (CHMU / "r").glob("*.json"):
        station, month = path.stem.rsplit("-", 1)
        for r in json.loads(path.read_text(encoding="utf-8"))["data"]["data"]["values"]:
            # Soubory z října a listopadu 2026 mají v řádcích navíc rok a měsíc, proto se čte od konce.
            if r[1] == "SRA" and r[-4] == "SUM" and station in stations and r[-3] not in ("", None):
                stations[station][(2026, int(month))] = float(r[-3])
    normal = {s: {m: np.mean([rows[(y, m)] for y in range(1991, 2021) if (y, m) in rows]) for m in range(1, 13)}
              for s, rows in stations.items()}
    out, counts = {}, {}
    for year in range(2015, 2027):
        for m in range(1, 13):
            have = [s for s, rows in stations.items() if (year, m) in rows]
            if len(have) > 200:
                out[f"{year}-{m:02d}"] = (float(np.mean([stations[s][(year, m)] for s in have])),
                                          float(np.mean([normal[s][m] for s in have])))
                counts[f"{year}-{m:02d}"] = len(have)
    season = lambda y, months: round(100 * sum(out[f"{y}-{m:02d}"][0] for m in months)
                                     / sum(out[f"{y}-{m:02d}"][1] for m in months))
    return {"pocet_stanic": len(stations), "nejmene_stanic_v_mesici": min(counts.values()),
            "mesice": {k: {"mm": round(a, 1), "procent_normalu": round(100 * a / b)} for k, (a, b) in out.items()},
            "rok_procent_normalu": {y: season(y, range(1, 13)) for y in range(2015, 2026)},
            "duben_az_listopad_procent_normalu": {y: season(y, range(4, 12)) for y in range(2015, 2027)}}


def freight():
    quarters = {int(y): v for y, v in DATA["naklad_eurostat"]["ctvrtleti_mezinarodni_tis_t"].items()}
    days = {}
    for year in quarters:
        for q in range(4):
            months = {f"{year}-{m:02d}" for m in range(3 * q + 1, 3 * q + 4)}
            days[(year, q)] = sum(v <= FLOW for d, v in flow.items() if d[:7] in months)
    out = {}
    for a, b in ((1997, 2006), (2007, 2014), (2015, 2025)):
        groups = {"nejvys_10_dnu": [], "11_az_45_dnu": [], "vice_nez_45_dnu": []}
        for y in range(a, b + 1):
            for q in range(4):
                n = days[(y, q)]
                key = "nejvys_10_dnu" if n <= 10 else "11_az_45_dnu" if n <= 45 else "vice_nez_45_dnu"
                groups[key].append(quarters[y][q])
        out[f"{a}-{b}"] = {k: {"pocet_ctvrtleti": len(v), "prumer_tis_t": round(float(np.mean(v)), 1),
                               "nejmene": min(v), "nejvice": max(v)} for k, v in groups.items() if v}
    return {"skupiny": out,
            "dny_ve_ctvrtleti": {y: [days[(y, q)] for q in range(4)] for y in quarters},
            "druhe_pololeti_tis_t": {y: v[2] + v[3] for y, v in quarters.items()}}


def simulations():
    base = ZENODO / "monmean/monmean"
    with netCDF4.Dataset(base / "PD/Qrouted_monmean_2018_2026_m1.nc") as data:
        lat, lon = np.array(data["lat"][:]), np.array(data["lon"][:])
        river = np.isfinite(np.ma.filled(data["Qrouted"][0], np.nan))
    cells = {}
    for name, (la, lo) in {"Decin": (50.70, 14.20), "Lobith": (51.86, 6.09)}.items():
        x, y = np.meshgrid(lon, lat)
        distance = np.where(river, np.hypot((x - lo) * np.cos(np.radians(la)), y - la), 99)
        cells[name] = np.unravel_index(distance.argmin(), distance.shape)
    runs = {}
    for climate in ("PI", "PD"):
        for member in range(1, 6):
            with netCDF4.Dataset(base / f"{climate}/Qrouted_monmean_2018_2026_m{member}.nc") as data:
                for name, (i, j) in cells.items():
                    runs[(climate, member, name)] = np.array(data["Qrouted"][:, i, j])
    change = lambda pd, pi: round(100 * (float(pd) / float(pi) - 1), 1)
    out = {}
    for name, (i, j) in cells.items():
        seasons = {}
        for year in range(2018, 2027):
            months = range(6, 12) if year < 2026 else range(4, 8)
            index = [(year - 2018) * 12 + m - 1 for m in months]
            pi = [runs[("PI", k, name)][index].mean() for k in range(1, 6)]
            pd = [runs[("PD", k, name)][index].mean() for k in range(1, 6)]
            each = [change(b, a) for a, b in zip(pi, pd)]
            seasons[year] = {"mesice": f"{months[0]}-{months[-1]}", "zmena_procent": change(np.mean(pd), np.mean(pi)),
                             "nejmensi": min(each), "nejvetsi": max(each), "vypocty": each}
        july = {}
        for climate in ("PI", "PD", "2K", "3K"):
            with netCDF4.Dataset(ZENODO / f"storyline_july2026/{climate}_ensmean_july2026.nc") as data:
                july[climate] = round(float(data["Qrouted"][0, i, j]), 1)
        each = [change(runs[("PD", k, name)][102], runs[("PI", k, name)][102]) for k in range(1, 6)]
        with netCDF4.Dataset(base / "LONG_PD/Qrouted_monmean_1980_2026_m1.nc") as data:
            long = np.array(data["Qrouted"][:552, i, j])
        out[name] = {"bunka": [float(lat[i]), float(lon[j])], "obdobi": seasons,
                     "cervenec_2026_m3s": july,
                     "cervenec_2026_procent_proti_PI": {c: change(july[c], july["PI"]) for c in ("PD", "2K", "3K")},
                     "cervenec_2026_PD_proti_PI_vypocty": each}
        if name == "Decin":
            keys = [f"{y}-{m:02d}" for y in range(1980, 2026) for m in range(1, 13)]
            obs = np.array([natural[k] for k in keys])
            out[name]["overeni_1980_2025"] = {"prumer_model_m3s": round(float(long.mean())),
                                              "prumer_prepocteny_z_mereni_m3s": round(float(obs.mean())),
                                              "korelace_mesicnich_hodnot": round(float(np.corrcoef(long, obs)[0, 1]), 2)}
    return out


result = {"nizka_voda": low_water(), "prehrady": reservoirs(), "srazky_povodi_labe": precipitation(),
          "naklad_a_nizka_voda": freight(), "simulace_kettaren_2026": simulations()}
(ROOT / "vypocty.json").write_text(json.dumps(result, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
