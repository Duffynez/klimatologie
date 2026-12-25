"""Vlastní výpočty k článku Lední medvědi a další zvířata bez mořského ledu. Ukládá vypocty.json.

1. Medvědi: denní změna hmotnosti dvaceti medvědů a průměry skupin z tabulky 1 práce Pagano a kol. 2024.
2. Led: počet dní v roce, kdy led pokrýval méně než 15 % západní části Hudsonova zálivu. Vstupem je soubor
   led-hudsonuv-zaliv.csv z reanalýzy ERA5 (vytváří jej led.py), vyhlazený pětidenním klouzavým průměrem.
3. Vliv člověka: stejný počet dní v modelech se všemi vlivy a jen s přirozenými vlivy (modely-led.csv, modely.py).
   Měsíční průměry se mezi středy měsíců proloží úsečkami. Totéž se pro kontrolu provede s ERA5.
4. Tučňáci: úspěšnost hnízdění podle vzdálenosti k okraji ledu z dat Labrousse a kol. 2021.

Vyžaduje pandas. Spuštění: python3 vypocet.py
"""

import json
from pathlib import Path

import numpy as np
import pandas as pd

ROOT = Path(__file__).resolve().parent
DATA = json.loads((ROOT / "data.json").read_text(encoding="utf-8"))
LIMIT = 15
PERIODS = {"1981-1989": (1981, 1989), "2012-2021": (2012, 2021), "2017-2026": (2017, 2026)}


def bears():
    table = pd.DataFrame(DATA["medvedi"]["hodnoty"])
    table["zmena"] = table.druheKg - table.prvniKg
    table["denne"] = table.zmena / table.dni
    table["procent"] = 100 * table.zmena / table.prvniKg
    by_year = table.groupby("rok")
    return {
        "zmenaKgDenne": {row.medved: round(row.denne, 2) for row in table.itertuples()},
        "prumer": round(table.denne.mean(), 2),
        "prumerZhublych": round(table.denne[table.zmena < 0].mean(), 2),
        "prumerProcentHmotnosti": round(table.procent.mean(), 1),
        "ztratiliProcentHmotnosti": [round(-v, 1) for v in (table.procent[table.zmena < 0].max(), table.procent.min())],
        "skupiny": table.groupby("skupina").denne.mean().round(2).to_dict(),
        "rok2021": {"pocet": int(by_year.size()[2021]), "prumerProcent": round(by_year.procent.mean()[2021], 1)},
    }


def smoothed():
    table = pd.read_csv(ROOT / "led-hudsonuv-zaliv.csv", index_col="den")
    ice = table.unstack().dropna()
    ice.index = pd.to_datetime([f"{year}-{day}" for year, day in ice.index])
    return ice, ice.rolling(5, center=True, min_periods=1).mean()


def ice_free(cover, limit=LIMIT):
    return (cover < limit).groupby(cover.index.year).sum()


def interpolated(monthly):
    days = pd.date_range(monthly.index[0], monthly.index[-1])
    return ice_free(monthly.reindex(days).interpolate("linear"))


def means(days, periods=PERIODS):
    return {name: round(float(days.loc[a:b].mean()), 1) for name, (a, b) in periods.items()}


def ice():
    daily, smooth = smoothed()
    days = ice_free(smooth)
    low = smooth[smooth < LIMIT]
    edges = low.groupby(low.index.year).agg(lambda s: (s.index[0], s.index[-1]))
    position = lambda k: np.array([e[k].dayofyear for e in edges])
    slope = lambda v: round(float(np.polyfit(days.index, v, 1)[0] * 10), 1)
    monthly = daily.resample("MS").mean()
    monthly.index += pd.Timedelta(days=14)
    check = interpolated(monthly)
    decade = {"1981-1989": (1981, 1989), "2011-2020": (2011, 2020)}
    result = {
        "mezProcent": LIMIT,
        "dniBezLedu": {int(k): int(v) for k, v in days.items()},
        "prumery": means(days),
        "prumeryPriJineMezi": {str(limit): means(ice_free(smooth, limit)) for limit in (30, 50)},
        "zmenaZaDesetileti": {"dni": slope(days.values), "zacatek": slope(position(0)), "konec": slope(position(1))},
        "rok2021": {"od": f"{edges[2021][0]:%Y-%m-%d}", "do": f"{edges[2021][1]:%Y-%m-%d}", "dni": int(days[2021])},
        "kontrolaMesicnihoPostupu": {"denni": means(days, decade), "zMesicu": means(check, decade)},
    }
    return result


def models():
    table = pd.read_csv(ROOT / "modely-led.csv")
    rows = []
    for (model, forcing, member), group in table.groupby(["model", "vlivy", "beh"]):
        monthly = group.set_index("rok").drop(columns=["model", "vlivy", "beh"]).stack()
        monthly.index = pd.to_datetime([f"{y}-{int(m):02d}-15" for y, m in monthly.index])
        days = interpolated(monthly.dropna())
        rows.append((model, forcing, days.loc[1981:1989].mean(), days.loc[2011:2020].mean()))
    runs = pd.DataFrame(rows, columns=["model", "vlivy", "1981-1989", "2011-2020"])
    result = {}
    for model, group in runs.groupby("model"):
        part = {}
        for forcing, members in group.groupby("vlivy"):
            recent = members["2011-2020"]
            part[forcing] = {"behu": len(members), "1981-1989": round(members["1981-1989"].mean(), 1),
                             "2011-2020": round(recent.mean(), 1), "rozpetiBehu": [round(recent.min(), 1), round(recent.max(), 1)]}
        part["rozdil"] = round(part["vsechny"]["2011-2020"] - part["prirozene"]["2011-2020"], 1)
        result[model] = part
    return result


def penguins():
    table = pd.DataFrame(DATA["tucnaci"]["hodnoty"])
    groups = {"do 20 km": (0, 20), "20 az 60 km": (20, 60), "nad 60 km": (60, 1000)}
    return {
        "korelaceNaDruhou": round(table.vzdalenostKm.corr(table.uspesnost) ** 2, 2),
        "skupiny": {name: {"let": len(part), "prumer": round(part.uspesnost.mean(), 2), "od": round(part.uspesnost.min(), 2), "do": round(part.uspesnost.max(), 2)}
                    for name, (a, b) in groups.items() for part in [table[(table.vzdalenostKm >= a) & (table.vzdalenostKm < b)]]},
    }


if __name__ == "__main__":
    output = {"medvedi": bears(), "led": ice(), "vlivCloveka": models(), "tucnaci": penguins()}
    (ROOT / "vypocty.json").write_text(json.dumps(output, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
