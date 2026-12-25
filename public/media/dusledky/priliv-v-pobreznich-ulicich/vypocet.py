"""Vlastní výpočty článku Příliv v pobřežních ulicích. Výsledky ukládá do vypocty.json,
denní nejvyšší hladiny v Benátkách do benatky-denni-maxima.csv.

1. Dny s přílivem aspoň 80 a 110 cm v Benátkách, 1983–2023, a tytéž dny při neměnné průměrné hladině.
2. O kolik přibude dnů, když se hladina zvedne o 5 až 50 cm, na osmi pobřežích.
3. Dny nad stálou výškou v Charlestonu (od roku 1922) a v Sydney (od roku 1915).
4. Tytéž dny bez vzestupu hladiny způsobeného člověkem, 2009–2018.
5. Voda na silnici v pěti ulicích Severní Karolíny, 2023–2026.
6. Nejvyšší hladina na moři a ve městě při 33 zásazích benátských bariér, 2020–2022.
7. Výhled počtu dnů v Benátkách pro roky 2050 a 2100.

Pracovní složka musí obsahovat:
  gesla/    jednotlivé soubory GESLA 4.1 (https://doi.org/10.5281/zenodo.22712060), názvy jsou v seznamu GAUGES
  sdfp/     rozbalený soubor Sunny Day Flooding Project (https://doi.org/10.5281/zenodo.23918886)
  gilford/  SE_attribution_scaled_at_gesla.nc a filtered_stns_meta.csv (https://doi.org/10.5281/zenodo.15446540)
  venezia/  data_msl_prj_share.xlsx (https://doi.org/10.5281/zenodo.5139890)

Vyžaduje numpy, pandas, openpyxl a netCDF4. Spuštění: python3 vypocet.py <pracovní složka>
"""

import json
import sys
from pathlib import Path

import netCDF4
import numpy as np
import pandas as pd

ROOT = Path(__file__).resolve().parent
WORK = Path(sys.argv[1])
FOOT = 0.3048
YEAR = 365.25
HALF_MM = 0.0005  # Vyrovnává zaokrouhlení při porovnání měření udaných na centimetry s prahem.
# Soubor GESLA, posun místního standardního času od UTC v hodinách, řádek stanice v tabulce Gilford a kol.
GAUGES = {
    "Benátky": ("venezia-vene-ita-cv", 1, 3132),
    "Charleston": ("charleston-8665530-usa-noaa", -5, 832),
    "Sydney": ("sydney_fort_denison-60370-aus-bom", 10, 3134),
    "Majuro": ("majuro-005-mhl-uhslc_fd", 12, None),
    "Funafuti": ("funafuti-025-tuv-uhslc_fd", 12, None),
    "Newlyn": ("newlyn-new-gbr-bodc", 0, None),
    "La Rochelle": ("la_rochelle_la_pallice-34-fra-refmar", 1, None),
    "Cuxhaven": ("cuxhaven_steubenhoft-cux-deu-bfg", 1, None),
}
# Prahy v metrech na vodočtu. Benátky: 80 cm nad nulou z roku 1897, od této výšky se zaplavuje náměstí svatého Marka.
# Charleston: 7,0 stopy nad průměrnou nižší nízkou vodou (National Weather Service), tedy 0,377 m nad průměrnou vyšší vysokou vodou 1983–2001.
# Sydney: 2,05 m na stupnici vodočtu, tedy asi 1,05 m nad průměrnou hladinou. Tuto výšku jsme zvolili pro srovnání, úřední práh to není.
CHARLESTON_ABOVE_MHHW = 0.377
SYDNEY = 2.05


def gauge(place, hourly=True):
    name, shift, _ = GAUGES[place]
    rows = pd.read_csv(WORK / "gesla" / name, sep=r"\s+", comment="#", header=None, names=["day", "time", "level", "quality", "use"])
    rows = rows[(rows.use == 1) & (rows.level > -90)]
    series = pd.Series(rows.level.values, index=pd.to_datetime(rows.day + " " + rows.time) + pd.Timedelta(hours=shift))
    return series[series.index.minute == 0] if hourly else series


def daily_max(series):
    days = series.resample("D")
    return days.max()[days.count() >= 20] + HALF_MM


def per_year(maxima, threshold, first, last):
    part = maxima[str(first):str(last)]
    return round(float((part >= threshold).sum() / len(part) * YEAR), 1)


def by_year(maxima, threshold, shortest=330):
    years = maxima.groupby(maxima.index.year)
    return {int(y): round(float((v >= threshold).sum() / len(v) * YEAR), 1) for y, v in years if len(v) >= shortest}


def venice():
    levels = gauge("Benátky")
    top = daily_max(levels)
    (top - HALF_MM).mul(100).round().astype(int).rename("nejvyssi_hladina_cm").to_csv(ROOT / "benatky-denni-maxima.csv", index_label="den")
    mean = levels.groupby(levels.index.year).mean()
    base = levels["1983":"1992"].mean()
    fixed = top - (top.index.year.map(mean) - base)  # Průměrnou hladinu každého roku posuneme na průměr let 1983–1992.
    periods = [(1983, 1992), (1993, 2002), (2003, 2012), (2014, 2023), (2009, 2018)]
    days = by_year(top, 0.80)
    return {
        "dny_80_cm": days,
        "dny_110_cm": by_year(top, 1.10),
        "prumerna_hladina_cm": {int(y): round(v * 100, 1) for y, v in mean.items()},
        "obdobi": {f"{a}-{b}": {
            "dny_80_cm": per_year(top, 0.80, a, b), "dny_110_cm": per_year(top, 1.10, a, b),
            "hladina_cm": round(float(levels[str(a):str(b)].mean() * 100), 1),
            "dny_80_cm_pri_hladine_1983_1992": per_year(fixed, 0.80, a, b)} for a, b in periods},
        "citlivost_2014_2023": {str(c): per_year(top + c / 100, 0.80, 2014, 2023) for c in (-20, -10, -5, 0, 5, 10, 20)},
    }


def sensitivity():
    out = {}
    for place in GAUGES:
        top = daily_max(gauge(place))["2009":"2018"]
        count = round(5 * len(top) / YEAR)
        threshold = np.sort(top.values)[::-1][count - 1] - HALF_MM  # Výška, které hladina dosáhla v průměru v pěti dnech za rok.
        out[place] = {"dnu_s_merenim": len(top), "smerodatna_odchylka_dennich_maxim_cm": round(float(top.std() * 100), 1),
                      "dny_po_zvednuti_hladiny": {str(c): round(float((top + c / 100 >= threshold).sum() / len(top) * YEAR), 1) for c in (0, 5, 10, 20, 30, 50)}}
    return out


def charleston_threshold():
    epoch = gauge("Charleston")["1983":"2001"]
    return float(daily_max(epoch).mean() + CHARLESTON_ABOVE_MHHW)


def long_records():
    out = {}
    for place, threshold in (("Charleston", charleston_threshold()), ("Sydney", SYDNEY)):
        days = by_year(daily_max(gauge(place)), threshold)
        decade = pd.Series(days).groupby(lambda y: y // 10 * 10).agg(["mean", "count"])
        out[place] = {"prah_m": round(threshold, 3), "dny": days,
                      "desetileti": {int(k): {"dny": round(r["mean"], 1), "roku": int(r["count"])} for k, r in decade.iterrows()}}
    return out


def human_share():
    data = netCDF4.Dataset(WORK / "gilford" / "SE_attribution_scaled_at_gesla.nc")
    years = list(range(1900, 2019))
    rise = np.ma.filled(data["SE_aslr"][:], np.nan) / 1000
    out = {}
    for place, threshold in (("Benátky", 0.80), ("Charleston", charleston_threshold()), ("Sydney", SYDNEY)):
        top = daily_max(gauge(place))["2009":"2018"]
        column = rise[:, :, GAUGES[place][2]]
        lifted = [pd.Series(column[q], index=years) for q in range(3)]
        without = [round(float((top - top.index.year.map(s) >= threshold).sum() / len(top) * YEAR), 1) for s in lifted]
        out[place] = {"skutecnost": per_year(top, threshold, 2009, 2018),
                      "bez_vlivu_cloveka": {"stred": without[1], "p17": without[2], "p83": without[0]},
                      "vzestup_zpusobeny_clovekem_cm": {k: round(float(s.loc[2009:2018].mean() * 100), 1) for k, s in zip(("p17", "stred", "p83"), lifted)}}
    return out


def clock(values):
    return pd.to_datetime(values.astype(str).str.replace(r"-0?5:00$", "", regex=True), format="mixed", errors="coerce")


def streets():
    names = {"CB01": "Carolina Beach", "BF01": "Beaufort", "DE01": "Sea Level", "DE03": "Davis", "NB01": "New Bern"}
    out = {}
    for code, name in names.items():
        for path in sorted((WORK / "sdfp").rglob(f"{code}*_floods.csv")):
            if path.name.startswith("._"):
                continue
            rows = pd.read_csv(path, encoding="utf-8-sig", dtype=str)
            rows.columns = [c.strip().replace(" ", "").replace("_ext", "_storms") for c in rows.columns]
            number = lambda column: max(int(p) for v in rows[column].dropna() for p in v.replace(".0", "").replace(" ", "").split(",") if p)
            season = "–".join(path.name.split("_")[2:4])
            depth = pd.to_numeric(rows["max_road_water_level_ft"], errors="coerce") * FOOT * 100
            hours = (clock(rows.end_time_EST) - clock(rows.start_time_EST)).dt.total_seconds() / 3600
            out.setdefault(name, {})[season] = {
                "dny": number("flood_days"), "dny_bez_bouri": number("flood_days_excluding_storms"), "zaplav": len(rows),
                "hodin_median": round(float(hours.median()), 1),
                "hloubka_median_cm": round(float(depth.median())), "hloubka_nejvyssi_cm": round(float(depth.max()))}
    path = next(p for p in (WORK / "sdfp").rglob("CB01*2024_2025_WL_time_series.csv") if not p.name.startswith("._"))
    road = pd.read_csv(path, encoding="utf-8-sig")
    road = pd.Series(road.road_water_level_ft.values * FOOT * 100, index=clock(road.time_EST)).sort_index()
    road = road["2024-09-18":"2024-09-24"].clip(lower=0).resample("30min").max().fillna(0)
    sea = pd.read_csv(WORK / "gesla" / "wrightsville_beach-8658163-usa-noaa", sep=r"\s+", comment="#", header=None, names=["day", "time", "level", "quality", "use"])
    sea = pd.Series(sea.level.values, index=pd.to_datetime(sea.day + " " + sea.time) - pd.Timedelta(hours=5))
    usual = daily_max(sea["2023-05":"2026-04"]).mean()
    week = (sea["2024-09-18":"2024-09-24"] - usual) * 100
    event = {"obvykly_denni_priliv": "0 = průměrné denní maximum hladiny na vodočtu Wrightsville Beach, květen 2023 až duben 2026",
             "hladina_cm": {t.strftime("%Y-%m-%d %H:%M"): round(float(v), 1) for t, v in week.items()},
             "voda_na_silnici_cm": {t.strftime("%Y-%m-%d %H:%M"): round(float(v), 1) for t, v in road.items() if v > 0}}
    return out, event


def barriers(events):
    levels = gauge("Benátky", hourly=False)
    rows = []
    for day, sea in events:
        city = levels[pd.Timestamp(day):pd.Timestamp(day) + pd.Timedelta(hours=23, minutes=59)].max()
        rows.append({"den": day, "more_cm": sea, "mesto_cm": round(float(city * 100))})
    return rows


def outlook():
    table = pd.read_excel(WORK / "venezia" / "data_msl_prj_share.xlsx").set_index("year")
    levels = gauge("Benátky")
    top = daily_max(levels)["1986":"2005"]
    out = {"zaklad_1986_2005": {"dny_80_cm": per_year(top, 0.80, 1986, 2005), "dny_110_cm": per_year(top, 1.10, 1986, 2005)}}
    observed = levels["2014":"2023"].mean() - levels["1986":"2005"].mean()
    out["kontrola_2014_2023"] = {"posun_cm": round(float(observed * 100), 1), "vypocet_dny_80_cm": per_year(top + observed, 0.80, 1986, 2005),
                                 "zmereno_dny_80_cm": per_year(daily_max(levels), 0.80, 2014, 2023)}
    for label, column in (("RCP2.6", "rcp2.6"), ("RCP8.5", "rcp8.5")):
        for year in (2050, 2100):
            shift = {k: float(table.loc[year, f"{column}_{q}"]) for k, q in (("dolni", "05"), ("stred", "50"), ("horni", "95"))}
            out[f"{label} {year}"] = {"posun_cm": {k: round(v * 100) for k, v in shift.items()},
                                      "dny_80_cm": {k: per_year(top + v, 0.80, 1986, 2005) for k, v in shift.items()},
                                      "dny_110_cm": {k: per_year(top + v, 1.10, 1986, 2005) for k, v in shift.items()}}
    return out


if __name__ == "__main__":
    given = json.loads((ROOT / "data.json").read_text(encoding="utf-8"))
    counts, week = streets()
    result = {
        "note": "Vlastní výpočty článku Příliv v pobřežních ulicích. Postup je v souboru vypocet.py, původ vstupních dat v souboru data.json.",
        "benatky": venice(), "citlivost": sensitivity(), "dlouhe_rady": long_records(), "podil_cloveka_2009_2018": human_share(),
        "ulice": counts, "tyden_carolina_beach": week, "bariery": barriers(given["benatky_more_110_cm"]["udalosti"]), "vyhled_benatky": outlook(),
    }
    (ROOT / "vypocty.json").write_text(json.dumps(result, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
