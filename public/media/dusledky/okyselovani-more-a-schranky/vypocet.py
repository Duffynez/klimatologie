"""Vlastní výpočty článku Okyselování moře a život se schránkami.

Čte převzatá čísla z data.json a ukládá výsledky do vypocty.json.
Stačí Python bez dalších knihoven. Spuštění: python3 vypocet.py
"""

import json
from math import log
from pathlib import Path

ROOT = Path(__file__).resolve().parent
DATA = json.loads((ROOT / "data.json").read_text(encoding="utf-8"))


def mean(values):
    values = list(values)
    return sum(values) / len(values)


def larvae(rows):
    """Průměrný podíl normálních larev v pásmech nasycení a vliv CO2 při podobném nasycení."""
    bands = {"pod_0_7": (0, 0.7), "0_7_az_1_4": (0.7, 1.4), "1_4_a_vic": (1.4, 99)}
    out = {}
    for name, (low, high) in bands.items():
        part = [r["podil_normalnich"] * 100 for r in rows if low <= r["nasyceni"] < high]
        out[name] = {"pocet": len(part), "prumer_pct": round(mean(part), 1), "nejmene_pct": round(min(part)), "nejvice_pct": round(max(part))}
    rich = [r for r in rows if r["nasyceni"] >= 1.4]
    out["pri_nasyceni_1_4_a_vic"] = {
        "co2_pod_1000_uatm_pct": round(mean(100 * r["podil_normalnich"] for r in rich if r["co2_uatm"] < 1000), 1),
        "co2_nad_1000_uatm_pct": round(mean(100 * r["podil_normalnich"] for r in rich if r["co2_uatm"] > 1000), 1),
    }
    return out


def shells():
    rows = DATA["schranky_v_case"]["rady"]
    thicker = {r["obdobi"]: round(100 / (1 + r["starsi_silnejsi_o_pct"] / 100) - 100, 1) for r in rows if "starsi_silnejsi_o_pct" in r}
    micro = [round(100 * (new / old - 1), 1) for r in rows if "tloustka_um" in r for old, new in r["tloustka_um"]]
    return {"slavky_tatoosh_zmena_pct": thicker, "dirkonosci_pacifik_zmena_pct": micro}


def pteropods():
    a, b = DATA["plovouci_plzi"]["koeficienty"]
    return [{**row, "podil_vypocet": [round(a * log(v) + b, 1) for v in row["nasyceni"]]} for row in DATA["plovouci_plzi"]["radky"]]


def main():
    hatchery = DATA["lihen_2008"]
    line = DATA["nadrz_2009"]
    france = {int(y): v for y, v in DATA["francie_ustrice"]["roky"].items()}
    result = {
        "popis": "Výsledky skriptu vypocet.py. CC BY 4.0.",
        "obvykla_sezona_mld_larev": round(hatchery["vyroba_2008"] / hatchery["podil_obvykle_sezony_pct"] * 100, 1),
        "nasyceni_pri_nulove_vyrobe": round(-line["prusecik"] / line["smernice"], 2),
        "larvy_podle_nasyceni": {k: larvae(DATA["nasyceni_a_larvy"][k]) for k in ("ustrice_velka", "slavka_stredomorska")},
        "schranky_v_case": shells(),
        "plovouci_plzi": pteropods(),
        "francie_prumer_t": {
            "2008_2009": round(mean(france[y] for y in range(2008, 2010))),
            "2010_2017": round(mean(france[y] for y in range(2010, 2018))),
            "2018_2024": round(mean(france[y] for y in range(2018, 2025))),
        },
    }
    (ROOT / "vypocty.json").write_text(json.dumps(result, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")


if __name__ == "__main__":
    main()
