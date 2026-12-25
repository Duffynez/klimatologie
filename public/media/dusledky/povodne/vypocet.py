"""Vlastní výpočty článku Povodně a jejich následky.

Stáhne veřejná data do zadané složky a uloží vypocty.json, krnov-hladina.csv, krnov-srazky.csv
a krnov-prutoky-modely.csv. České škody čte z data.json.

Postup:
1. Hodinové hladiny a průtoky Opavy v Krnově (profil 263000) a denní srážky tří stanic v jejím povodí
   ze září 2024. ČHMÚ, opendata.chmi.cz, CC BY 4.0. Časy se převádějí ze světového na letní středoevropský.
2. České škody se přepočítají na ceny roku 2024 indexem spotřebitelských cen HICP. Pro kontrolu i deflátorem
   HDP a cenami stavebních investic, a také na podíl HDP daného roku. Eurostat, volné užití s uvedením zdroje.
3. Úmrtí a škody evropských povodní po desetiletích. HANZE 2.1, CC BY 4.0.
4. Vliv jednotlivých změn od roku 1950 na evropské a české následky. Skutečný výpočet (scénář 1) se dělí
   výpočtem, v němž jeden vliv zůstal na úrovni roku 1950. Paprotny a kol. 2025, CC BY 4.0.
5. Vrchol denního průtoku Opavy a Opavice v Krnově se současným klimatem a bez vlivu člověka.
   Miersch a kol. 2026, CC BY 4.0. Ze stránek Zenodo se čtou jen potřebné soubory velkého archivu.
6. Názorný převod: naměřený vrchol 455 m³/s zmenšený o rozdíl z bodu 5 a k němu hladina podle vztahu
   hladiny a průtoku, který ČHMÚ pro září 2024 zveřejnil v hodinových datech.

Vyžaduje numpy a pandas. Spuštění: python3 vypocet.py složka-pro-stažená-data
"""

import io
import json
import sys
import urllib.parse
import urllib.request
import zipfile
from pathlib import Path

import numpy as np
import pandas as pd

ROOT = Path(__file__).resolve().parent
CACHE = Path(sys.argv[1] if len(sys.argv) > 1 else "zdrojova-data")
CHMI = "https://opendata.chmi.cz/"
LEVELS = CHMI + "hydrology/historical/data/hourly/H_0-203-1-263000_HQ_2024.json"
RAIN = CHMI + "meteorology/climate/historical_csv/data/daily/precipitation/dly-{}-SRA.csv"
STATIONS = {"0-203-0-20201038001": "Heřmanovice", "0-203-0-20201004001": "Vidly", "0-203-0-11762": "Krnov"}
EUROSTAT = "https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/"
PRICES = {
    "hicp": "prc_hicp_aind?unit=INX_A_AVG&coicop=CP00&geo=CZ",
    "deflatorHdp": "nama_10_gdp?na_item=B1GQ&unit=PD15_NAC&geo=CZ",
    "stavebniInvestice": "nama_10_an6?asset10=N112G&unit=PD15_NAC&geo=CZ",
    "hdp": "nama_10_gdp?na_item=B1GQ&unit=CP_MNAC&geo=CZ",
}
HANZE = "https://zenodo.org/api/records/11259233/files/HANZE_events.csv/content"
ATTRIBUTION = "https://zenodo.org/api/records/13149828/files/Aggregated_data.zip/content"
BORIS = "https://zenodo.org/api/records/18387078/files/" + urllib.parse.quote(
    "Storm Boris flood attribution to climate change.zip") + "/content"
IMPACTS = {"ztraty": "economic_loss", "zasazeni": "pop_affected", "umrti": "fatalities"}
FACTORS = {"klima": 33, "zmenyPovodi": 17, "ochrana": 9, "zranitelnost": 5, "rustMajetkuAObyvatel": 3}
GAUGES = {"Opava": "CZ000309", "Opavice": "CZ000310"}
PEAK_2024 = 455  # Vrchol průtoku Opavy v Krnově, závěrečná zpráva ČHMÚ, tabulka 6.2.1.


def fetch(url, name):
    path = CACHE / name
    if not path.exists():
        request = urllib.request.Request(url, headers={"User-Agent": "python"})
        with urllib.request.urlopen(request, timeout=120) as response:
            path.write_bytes(response.read())
    return path


class RemoteFile(io.RawIOBase):
    """Soubor na webu čtený po částech, aby se nemusel stahovat celý archiv."""

    def __init__(self, url):
        self.url, self.position = url, 0
        with self.request(0, 0) as response:
            self.size = int(response.headers["Content-Range"].split("/")[1])

    def request(self, first, last):
        headers = {"Range": f"bytes={first}-{last}", "User-Agent": "python"}
        return urllib.request.urlopen(urllib.request.Request(self.url, headers=headers), timeout=120)

    def seekable(self):
        return True

    def readable(self):
        return True

    def tell(self):
        return self.position

    def seek(self, offset, whence=0):
        self.position = {0: offset, 1: self.position + offset, 2: self.size + offset}[whence]
        return self.position

    def readinto(self, buffer):
        if self.position >= self.size:
            return 0
        with self.request(self.position, min(self.size, self.position + len(buffer)) - 1) as response:
            data = response.read()
        buffer[:len(data)] = data
        self.position += len(data)
        return len(data)


def krnov():
    series = {}
    for ts in json.loads(fetch(LEVELS, "opava-krnov-2024.json").read_text())["tsList"]:
        values = ts["tsData"]["data"]["values"]
        series[ts["tsConID"]] = pd.Series([v for _, v in values], pd.to_datetime([t for t, _ in values]))
    table = pd.DataFrame({"hladina_cm": series["HH"], "prutok_m3s": series["QH"]})
    table.index = table.index.tz_convert("Europe/Prague")
    table = table["2024-09-12":"2024-09-18"]
    table.index = table.index.strftime("%Y-%m-%d %H:%M")
    table.to_csv(ROOT / "krnov-hladina.csv", index_label="cas_selc")

    rain = {}
    for wsi, name in STATIONS.items():
        rows = pd.read_csv(fetch(RAIN.format(wsi), f"{wsi}.csv"))
        rows = rows[rows["TIMEFUNC"] == "06:00"].assign(den=rows["DT"].str[:10]).set_index("den")["VALUE"]
        rain[name] = rows
    rain = pd.DataFrame(rain)
    rain.loc["2024-09-11":"2024-09-17"].to_csv(ROOT / "krnov-srazky.csv", index_label="od_8_hodin_dne")
    sums = {f"{year}": {name: round(float(rain.loc[a:b, name].sum()), 1) for name in rain}
            for year, a, b in ((1997, "1997-07-04", "1997-07-08"), (2024, "2024-09-12", "2024-09-16"))}
    return table, {"petidenniSrazkyMm": sums, "nejvyssiHodinovaHladinaCm": int(table["hladina_cm"].max()),
                   "nejvyssiHodinovyPrutok": round(float(table["prutok_m3s"].max()), 1)}


def eurostat(name):
    source = json.loads(fetch(EUROSTAT + PRICES[name], f"{name}.json").read_text())
    years = source["dimension"]["time"]["category"]["index"]
    return {int(year): source["value"][str(i)] for year, i in years.items() if str(i) in source["value"]}


def damages():
    data = json.loads((ROOT / "data.json").read_text(encoding="utf-8"))
    index = {name: eurostat(name) for name in PRICES}
    rows = []
    for row in data["ceskePovodne"]["hodnoty"]:
        year, value = row["rok"], row["skodaMldKc"]
        rows.append({"rok": year, "zemreli": row["zemreli"], "bezneCeny": value,
                     "ceny2024": round(value * index["hicp"][2024] / index["hicp"][year], 1),
                     "ceny2024DeflatorHdp": round(value * index["deflatorHdp"][2024] / index["deflatorHdp"][year], 1),
                     "ceny2024Stavby": round(value * index["stavebniInvestice"][2024] / index["stavebniInvestice"][year], 1),
                     "podilHdpProcent": round(100 * value * 1000 / index["hdp"][year], 2)})
    total = sum(r["ceny2024"] for r in rows)
    factor = index["hicp"][2013] / index["hicp"][2002]
    regions = {name: {"srpen2002CenyRoku2013": round(a * factor / 1000, 1), "cerven2013": round(b / 1000, 1)}
               for name, a, b in data["kraje2002a2013"]["hodnoty"]}
    return {"povodne": rows, "soucet": round(total, 1), "prumerNaRok1997az2024": round(total / 28, 1),
            "indexHicp": {str(r["rok"]): index["hicp"][r["rok"]] for r in rows}, "krajeMldKc": regions}


def europe():
    events = pd.read_csv(fetch(HANZE, "HANZE_events.csv"), encoding="utf-8-sig", low_memory=False)
    events = events[events["Year"].between(1950, 2019)]
    decade = events["Year"] // 10 * 10
    inland = events["Type"].isin(["River", "Flash"])
    grouped = events.groupby(decade)
    czech = events[events["Country code"] == "CZ"].groupby(decade)["Fatalities"].sum()
    decades = [{"desetileti": f"{d}–{d + 9}", "povodni": len(g), "zemreli": int(g["Fatalities"].sum()),
                "zemreliRekyADeste": int(g.loc[inland, "Fatalities"].sum()),
                "zemreliMorskeZaplavy": int(g.loc[~inland, "Fatalities"].sum()),
                "zemreliCesko": int(czech.get(d, 0)), "ztratyMldEur2020": round(g["Losses (2020 euro)"].sum() / 1e9, 1)}
               for d, g in grouped]
    halves = {label: int(events.loc[inland & events["Year"].between(a, b), "Fatalities"].sum())
              for label, a, b in (("1950–1984", 1950, 1984), ("1985–2019", 1985, 2019))}
    return {"desetileti": decades, "zemreliRekyADeste": halves}


def attribution():
    result = {}
    with zipfile.ZipFile(fetch(ATTRIBUTION, "attribution.zip")) as archive:
        for impact, name in IMPACTS.items():
            member = next(n for n in archive.namelist() if n.endswith(f"event_{name}.csv"))
            rows = pd.read_csv(archive.open(member), encoding="utf-8-sig")
            for area, part in (("evropa", rows), ("cesko", rows[rows["Code"] == "CZ"])):
                total = part.filter(like="scen_").sum()
                entry = result.setdefault(area, {"povodni": len(part)})
                entry[impact] = {f: round(100 * (total["scen_1"] / total[f"scen_{n}"] - 1), 1) for f, n in FACTORS.items()}
    return result


def boris():
    archive, rows = None, []
    path = CACHE / "krnov-boris.json"
    if not path.exists():
        archive = zipfile.ZipFile(io.BufferedReader(RemoteFile(BORIS), 1 << 20))
        wanted = [n for n in archive.namelist() if "simulations_" in n and "EARLS" in n
                  and any(code in n for code in GAUGES.values())]
        path.write_text(json.dumps({n: archive.read(n).decode() for n in wanted}))
    for name, content in json.loads(path.read_text()).items():
        values = pd.read_csv(io.StringIO(content))["predicted_streamflow"]
        river = next(r for r, code in GAUGES.items() if code in name)
        kind = "skutečné klima" if "_factual_" in name else "bez vlivu člověka"
        model = "E-OBS" if "EOBS" in name else "CESM2" if "CESM2" in name else "AWI-CM1"
        run = name.split("/")[-2] if model == "AWI-CM1" else ""
        rows.append((river, model, kind, run, round(float(values.max()), 4)))
    table = pd.DataFrame(rows, columns=["reka", "model", "klima", "beh", "vrchol_mm_za_hodinu"]).sort_values(["reka", "model", "klima", "beh"])
    result = {}
    for river, part in table.groupby("reka"):
        base = part.loc[part["model"] == "E-OBS", "vrchol_mm_za_hodinu"].iloc[0]
        for model in ("CESM2", "AWI-CM1"):
            changes = 100 * (part.loc[(part["model"] == model) & (part["klima"] == "bez vlivu člověka"), "vrchol_mm_za_hodinu"] / base - 1)
            result.setdefault(river, {})[model] = {"behu": len(changes), "prumer": round(changes.mean(), 1),
                                                   "nejmensi": round(changes.max(), 1), "nejvetsi": round(changes.min(), 1)}
    table.to_csv(ROOT / "krnov-prutoky-modely.csv", index=False)
    return result


def translate(table, change):
    """Hladina, kterou v září 2024 provázel zmenšený průtok na vzestupu vlny."""
    rising = table.iloc[: int(table["prutok_m3s"].argmax()) + 1]
    rising = rising[rising["prutok_m3s"].cummax() == rising["prutok_m3s"]]
    result = {}
    for model, value in change.items():
        flow = PEAK_2024 * (1 + value["prumer"] / 100)
        result[model] = {"prutok": round(flow), "hladinaCm": round(float(np.interp(flow, rising["prutok_m3s"], rising["hladina_cm"])))}
    return result


if __name__ == "__main__":
    CACHE.mkdir(parents=True, exist_ok=True)
    hourly, flood = krnov()
    peaks = boris()
    results = {
        "popis": "Vlastní výpočty Klimatologie.eu pro článek Povodně a jejich následky. Postup je ve skriptu vypocet.py.",
        "krnov": flood,
        "ceskeSkody": {"popis": "Miliardy korun, přepočet na ceny roku 2024.", **damages()},
        "evropskePovodne": {"popis": "Povodně z moře zahrnují i povodně, při nichž se moře spojilo s řekou.", **europe()},
        "vlivyOdRoku1950": {"popis": "Rozdíl v % proti výpočtu, v němž vliv zůstal na úrovni roku 1950. Povodně 1950–2020.", **attribution()},
        "vrcholPrutokuBezVlivuCloveka": {"popis": "Změna nejvyššího denního průtoku v % proti skutečnému klimatu, září 2024.", **peaks},
        "nazornyPrevodProOpavu": translate(hourly, peaks["Opava"]),
    }
    (ROOT / "vypocty.json").write_text(json.dumps(results, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
