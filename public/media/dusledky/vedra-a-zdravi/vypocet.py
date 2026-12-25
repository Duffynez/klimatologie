"""Vlastní výpočty článku Vedra a návštěvy pohotovostí.

Stáhne veřejná data a vytvoří tyto soubory:
  mosnov-2026.csv      denní maxima v Mošnově v roce 2026 a obvyklý průběh let 1991–2020 (ČHMÚ)
  tropicke-dny.csv     průměrný počet tropických dnů na dlouhodobých českých stanicích (ČHMÚ)
  severozapad-2021.csv návštěvy kvůli horku na severozápadě USA s oteplením a bez něj (Young a kol. 2026)
  vypocty.json         souhrny, včetně přepočtu veronských dat (Ghirardi a kol. 2015)
Vyžaduje pandas, scipy a openpyxl. Spuštění: python3 vypocet.py
Stažené soubory zůstávají ve složce mimo web, kterou lze změnit proměnnou CACHE.
"""

import io
import json
import os
import tempfile
import urllib.error
import urllib.request
import zipfile
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

import pandas as pd

ROOT = Path(__file__).resolve().parent
DATA = json.loads((ROOT / "data.json").read_text(encoding="utf-8"))
CACHE = Path(os.environ.get("CACHE", Path(tempfile.gettempdir()) / "klimatologie-vedra-pohotovosti"))
CHMU = "https://opendata.chmi.cz/meteorology/climate"
STATIONS = ROOT.parent / "jarni-mraz-v-sadech" / "stanice.csv"
MOSNOV, DOKSANY = "0-20000-0-11782", "0-20000-0-11509"
VERONA = "https://journals.plos.org/plosone/article/file?type=supplementary&id=10.1371/journal.pone.0141054.s002"
ZENODO = "https://zenodo.org/api/records/22680804"


def download(url, name):
    """Stáhne soubor jednou a pak čte uloženou kopii. Chybějící soubor vrací jako None."""
    path = CACHE / name
    if not path.exists():
        for attempt in range(4):
            try:
                path.write_bytes(urllib.request.urlopen(url, timeout=180).read())
                break
            except urllib.error.HTTPError as error:
                if error.code == 404:
                    path.write_bytes(b"")
                    break
                if attempt == 3:
                    raise
            except OSError:
                if attempt == 3:
                    raise
    return path.read_bytes() or None


def maxima(station):
    """Denní maxima stanice od roku 1961. Údaj 20:00 je maximum za klimatologický den."""
    raw = download(f"{CHMU}/historical_csv/data/daily/temperature/dly-{station}-TMA.csv", f"{station}.csv")
    old = pd.read_csv(io.BytesIO(raw), usecols=["TIMEFUNC", "DT", "VALUE"], dtype={"DT": str}, low_memory=False)
    old = old[(old.TIMEFUNC == "20:00") & (old.DT >= "1961") & (old.DT < "2026")].drop_duplicates("DT")
    values = dict(zip(old.DT.str[:10], old.VALUE))
    for month in range(4, 11):
        raw = download(f"{CHMU}/recent/data/daily/{month:02d}/dly-{station}-2026{month:02d}.json", f"{station}-{month:02d}.json")
        if raw:
            values.update(current(raw))
    series = pd.Series(values, dtype=float).sort_index()
    series.index = pd.to_datetime(series.index)
    return series


def current(raw):
    for _, element, function, moment, value, *_ in json.loads(raw)["data"]["data"]["values"]:
        if element == "TMA" and function == "20:00":
            yield moment[:10], value


def czech_heat(result):
    listed = pd.read_csv(STATIONS)
    with ThreadPoolExecutor(12) as pool:
        table = pd.DataFrame(dict(zip(listed.wsi, pool.map(maxima, listed.wsi))))
    warm = table[(table.index.month >= 4) & (table.index.month <= 10)]
    counted = warm.notna().groupby(warm.index.year).sum() >= 205
    low = listed.set_index("wsi").vyska_m <= 600
    keep = [w for w in warm if low[w] and counted.loc[:2025, w].sum() >= 62]
    tropical = (warm[keep] >= 30).groupby(warm.index.year).sum().where(counted[keep])
    years = pd.DataFrame({"rok": tropical.index, "tropickych_dnu": tropical.mean(axis=1).round(2).values,
                          "stanic": tropical.notna().sum(axis=1).values})
    years.to_csv(ROOT / "tropicke-dny.csv", index=False)
    mean = years.set_index("rok").tropickych_dnu
    insured = pd.Series({int(k): v for k, v in DATA["vzp"]["leceni"].items()})
    both = pd.DataFrame({"dny": mean, "leceni": insured}).dropna()
    result["tropickeDny"] = {
        "stanic": len(keep), "prumer1961_1990": round(mean.loc[1961:1990].mean(), 1), "prumer1991_2020": round(mean.loc[1991:2020].mean(), 1),
        "roky": {str(y): round(float(v), 1) for y, v in mean.loc[2019:].items()},
        "nejvyssiRoky": {str(y): round(float(v), 1) for y, v in mean.nlargest(5).items()},
        "korelaceSVzp2019_2025": round(float(both.dny.corr(both.leceni)), 2),
    }

    mosnov = maxima(MOSNOV)
    normal = mosnov.loc["1991":"2020"]
    normal = normal.groupby(normal.index.strftime("%m-%d")).mean()
    wrapped = pd.concat([normal.iloc[-7:], normal, normal.iloc[:7]]).rolling(15, center=True).mean().iloc[7:-7]
    window = mosnov.loc["2026-06-10":"2026-07-08"]
    pd.DataFrame({"den": window.index.strftime("%Y-%m-%d"), "maximum_c": window.values,
                  "obvykle_1991_2020_c": [round(wrapped[d], 1) for d in window.index.strftime("%m-%d")]}).to_csv(ROOT / "mosnov-2026.csv", index=False)
    june = mosnov[mosnov.index.month == 6]
    result["mosnov"] = {"zaznamOd": int(mosnov.index[0].year), "cervnoveMaximum": float(june.max()), "denCervnovehoMaxima": str(june.idxmax().date()),
                        "predchoziCervnoveMaximum": float(june[june.index.year < 2026].max()), "tropickychDnu19az30Cervna": int((mosnov.loc["2026-06-19":"2026-06-30"] >= 30).sum())}
    doksany = maxima(DOKSANY)
    result["doksany"] = {"maximum": float(doksany.max()), "den": str(doksany.idxmax().date())}


def ambulance(result):
    source = DATA["janos"]
    share = source["podilHorko"]
    per_year = source["vyjezdu"] / source["let"]
    result["zachranka"] = {"vyjezduRocne": round(per_year), "vyjezduDenne": round(source["vyjezdu"] / source["dnu"]),
                           "pripsanoHorkuRocne": {k: round(per_year * v / 100, -2) for k, v in zip(("odhad", "dolni", "horni"), share)}}


def verona(result):
    data = pd.read_stata(io.BytesIO(download(VERONA, "verona.dta")))
    data["horko"] = data.tempapp_l03 > 28.6
    days = data.groupby("horko").date.nunique()
    visits = data.groupby("horko").visits.sum()
    ages = data.groupby(["age", "horko"], observed=True).visits.mean().unstack()
    result["verona"] = {"dnuHorkych": int(days[True]), "dnuOstatnich": int(days[False]), "navstevHorke": int(visits[True]), "navstevOstatni": int(visits[False]),
                        "denneHorke": round(float(visits[True] / days[True]), 1), "denneOstatni": round(float(visits[False] / days[False]), 1),
                        "vek": {str(a): {"ostatni": round(float(r[False]), 1), "horke": round(float(r[True]), 1)} for a, r in ages.iterrows()}}


def pacific_northwest(result):
    record = json.loads(download(ZENODO, "zenodo.json"))
    archive = next(f for f in record["files"] if f["key"].endswith(".zip"))
    with zipfile.ZipFile(io.BytesIO(download(archive["links"]["self"], "zenodo.zip"))) as packed:
        name = next(n for n in packed.namelist() if n.endswith("April-Oct_daily_HRI_data.xlsx"))
        data = pd.read_excel(io.BytesIO(packed.read(name)), sheet_name="Data")
    region = data[(data.region == "Region 10")].set_index("date").sort_index()
    window = region.loc["2021-06-15":"2021-07-10"]
    columns = {"temp_obs": "maximum_c", "temp_cf": "maximum_bez_oteplovani_c", "ed_visits_obs": "navstevy_na_100000", "scaled_CF_mean": "bez_oteplovani",
               "scaled_lo95_cf": "bez_oteplovani_dolni", "scaled_hi95_cf": "bez_oteplovani_horni"}
    temperatures = ("maximum_c", "maximum_bez_oteplovani_c")
    table = window[list(columns)].rename(columns=columns)
    table = table.round({c: 1 if c in temperatures else 0 for c in table})
    table.index = table.index.strftime("%Y-%m-%d")
    table.to_csv(ROOT / "severozapad-2021.csv", index_label="den")
    heat = window.loc["2021-06-25":"2021-06-30"]
    result["severozapad"] = {"podil25az30Cervna": round(100 * float(1 - heat.scaled_CF_mean.sum() / heat.ed_visits_obs.sum()), 1),
                             "podil28Cervna": round(100 * float(1 - heat.scaled_CF_mean["2021-06-28"] / heat.ed_visits_obs["2021-06-28"]), 1)}


def japan(result):
    months = DATA["japonsko"]["mesice"]
    totals = {y: sum(v[2:5]) for y, v in months.items()}
    result["japonsko"] = {"cervenecAzZari": totals, "prumer2010_2014": round(sum(totals[str(y)] for y in range(2010, 2015)) / 5),
                          "prumer2022_2026": round(sum(totals[str(y)] for y in range(2022, 2027)) / 5)}


if __name__ == "__main__":
    CACHE.mkdir(parents=True, exist_ok=True)
    output = {}
    czech_heat(output)
    for step in (ambulance, verona, pacific_northwest, japan):
        step(output)
    (ROOT / "vypocty.json").write_text(json.dumps(output, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
