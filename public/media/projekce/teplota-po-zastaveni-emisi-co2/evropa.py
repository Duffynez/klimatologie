"""Spočítá změnu teploty 50 let po zastavení emisí CO₂ ve střední Evropě a na celé Zemi (soubor evropa.json).

Čte měsíční teplotu vzduchu u povrchu (tas) z veřejného úložiště CMIP6 v Amazon S3 (esgf-world), pokus
esm-1pct-brch-1000PgC. Z devíti velkých modelů ZECMIP jsou tam potřebná pole jen u čtyř.
Stáhne asi 2 GB. Vyžaduje numpy, netCDF4 a program curl. Spuštění: python3 evropa.py slozka_pro_stazena_data
"""

import json
import re
import subprocess
import sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

import netCDF4
import numpy as np

BUCKET = "https://esgf-world.s3.amazonaws.com/"
# model: (instituce, větev a název běhu s růstem CO₂ o 1 % ročně, kontrolní běh, soubory kontrolního běhu)
MODELS = {
    "CESM2": ("NCAR", "CMIP", "1pctCO2", "piControl", ("000101-009912", "010001-019912", "020001-029912")),
    "GFDL-ESM4": ("NOAA-GFDL", "CMIP", "1pctCO2", "esm-piControl", ("000101-010012", "010101-020012", "020101-030012")),
    "GISS-E2-1-G-CC": ("NASA-GISS", "C4MIP", "esm-1pctCO2", "piControl", ("185001-190012", "190101-195012", "195101-200012")),
    "NorESM2-LM": ("NCC", "CMIP", "1pctCO2", "esm-piControl", None),
}
BOX = {"lat": (45, 55), "lon": (5, 25)}
DAYS = np.array([31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31.0])


def listing(prefix):
    text = subprocess.run(["curl", "-sS", f"{BUCKET}?list-type=2&max-keys=1000&prefix={prefix}"],
                          capture_output=True, text=True, check=True).stdout
    return re.findall("<Key>([^<]*)", text)


def fetch(key):
    path = FOLDER / Path(key).name
    if not path.exists():
        subprocess.run(["curl", "-sS", "-o", str(path), BUCKET + key], check=True)
    return path


def annual(paths):
    """Roční průměry [celá Země, střední Evropa, pás 30–60° s. š.] podle modelového roku."""
    months = {}
    for path in sorted(paths):
        data = netCDF4.Dataset(path)
        lat, lon = data["lat"][:], data["lon"][:]
        year, month = map(int, re.search(r"_(\d{4})(\d\d)-", path.name).groups())
        tas, weight = np.asarray(data["tas"][:], "f4"), np.cos(np.deg2rad(lat))
        j = (lat >= BOX["lat"][0]) & (lat <= BOX["lat"][1])
        i = (lon >= BOX["lon"][0]) & (lon <= BOX["lon"][1])
        band, zonal = (lat >= 30) & (lat <= 60), tas.mean(2)
        rows = np.stack([zonal @ weight / weight.sum(), tas[:, j][:, :, i].mean(2) @ weight[j] / weight[j].sum(),
                         zonal[:, band] @ weight[band] / weight[band].sum()], axis=1)
        for k, row in enumerate(rows):
            months.setdefault(year + (month - 1 + k) // 12, []).append(row)
    return {y: np.average(v, axis=0, weights=DAYS) for y, v in months.items() if len(v) == 12}


def analyse(zero, ramp, control):
    stop = min(zero)
    years = range(stop - 10, stop + 10)
    # Běh s růstem CO₂ modelu GISS končí rokem zastavení. Druhou půlku okna doplňují první roky po zastavení.
    ref = np.mean([ramp[y] if y in ramp else zero[y] for y in years], axis=0)
    after = np.mean([zero[y] for y in range(stop + 40, stop + 60)], axis=0)
    base = np.array([control[y] for y in sorted(control)])
    # Vlastní kolísání modelu: rozdíl dvou 20letých průměrů vzdálených 50 let v běhu bez růstu CO₂.
    noise = np.std([base[s + 50:s + 70].mean(0) - base[s:s + 20].mean(0) for s in range(len(base) - 70)], axis=0)
    names = ("world", "central_europe", "band_30_60N")
    pack = lambda v: {n: round(float(x), 3) for n, x in zip(names, v)}
    return {"warming_at_stop": pack(ref - base.mean(0)), "zec50": pack(after - ref), "variability_1sd": pack(noise),
            "control_years": len(base), "members": 1}


if __name__ == "__main__":
    FOLDER = Path(sys.argv[1])
    FOLDER.mkdir(parents=True, exist_ok=True)
    jobs = {}
    for name, (group, branch, ramp, control, parts) in MODELS.items():
        run = "r1i1p1f1/Amon/tas/"
        keys = [listing(f"CMIP6/C4MIP/{group}/{name}/esm-1pct-brch-1000PgC/{run}"),
                listing(f"CMIP6/{branch}/{group}/{name}/{ramp}/{run}"), listing(f"CMIP6/CMIP/{group}/{name}/{control}/{run}")]
        keys[2] = [k for k in keys[2] if parts is None or any(p in k for p in parts)]
        jobs[name] = keys
    with ThreadPoolExecutor(8) as pool:
        list(pool.map(fetch, [k for keys in jobs.values() for group in keys for k in group]))
    result = {
        "source": "CMIP6, pokus esm-1pct-brch-1000PgC, veřejné úložiště esgf-world v Amazon S3 (CC BY-SA 4.0). Výpočet Klimatologie.eu.",
        "note": "Střední Evropa: 45–55° s. š., 5–25° v. d., pevnina i moře podle středu buňky. Vždy jeden běh modelu, "
                "rozdíl 20letých průměrů (roky 40 až 59 po zastavení minus 20 let kolem zastavení).",
        "models": {name: analyse(*(annual([fetch(k) for k in group]) for group in keys)) for name, keys in jobs.items()},
    }
    (Path(__file__).resolve().parent / "evropa.json").write_text(json.dumps(result, ensure_ascii=False, indent=1), encoding="utf-8")
    print(json.dumps(result["models"], indent=1))
