#!/usr/bin/env python3
"""Připraví data interaktivní pomůcky „Posuňte zásobu teplé vody proti teplotě hladiny“.

Vstupy (viz podklady.txt):
  wwv.dat                 NOAA PMEL, objem teplé vody (GODAS), přímo ze serveru PMEL:
                          https://www.pmel.noaa.gov/tao/wwv/data/wwv.dat
  ersst_v5_sst.mnmean.nc  NOAA ERSSTv5 v měsíčním souboru NOAA PSL, nezměněná kopie na Zenodu:
                          https://doi.org/10.5281/zenodo.24692075
  ersst5.nino.mth.91-20.ascii  tabulka indexů NOAA CPC, jen pro kontrolu vlastního plošného průměru:
                          https://www.cpc.ncep.noaa.gov/data/indices/ersst5.nino.mth.91-20.ascii

Výstupy:
  public/media/enso-mechanismus/wwv-nino3-1980-2026.csv
  app/data/aids/warmWaterLead.ts

Spuštění z kořene repozitáře (Python 3 s balíčky numpy a netCDF4):
  python3 public/media/enso-mechanismus/priprava-dat-pomucky.py [--cache ADRESÁŘ]
Soubory se stáhnou do adresáře --cache (výchozí .cache/enso-aid), pokud tam ještě nejsou,
a porovná se jejich otisk SHA-256. Kopie na Zenodu se nemění, odlišný otisk proto výpočet zastaví.
Soubory PMEL a CPC se průběžně doplňují o nové měsíce. Odlišný otisk u nich skript jen ohlásí,
použije měsíce do konce záznamu teplot a vypíše, zda se výsledné CSV změnilo.
"""
import argparse
import hashlib
import pathlib
import sys
import time
import urllib.request

import numpy as np
import netCDF4

# Název souboru: adresa, otisk SHA-256 ve stavu z 31. prosince 2026, zda se soubor už nemění.
SOURCES = {
    "wwv.dat": (
        "https://www.pmel.noaa.gov/tao/wwv/data/wwv.dat",
        "e2955bb586667508b3db9a56d4527263dea29c04fea57a58f3c926da3a61cf19",
        False,
    ),
    "ersst_v5_sst.mnmean.nc": (
        "https://zenodo.org/api/records/24692075/files/ersst_v5_sst.mnmean.nc/content",
        "952fad739abab3e3c33c955b168f298b9884d2fe48ab259ebf19ac531d8d8386",
        True,
    ),
    "ersst5.nino.mth.91-20.ascii": (
        "https://www.cpc.ncep.noaa.gov/data/indices/ersst5.nino.mth.91-20.ascii",
        "bedcd0683c07f7ccb2ae358a90cb39d57413dcc8881027e0c30a1811f6d58012",
        False,
    ),
}
FIRST = (1980, 1)
BASE_YEARS = (1981, 2010)  # stejné základní období, jaké používá PMEL pro odchylky objemu
WWV_UNIT = 1e14  # m³
# Oblasti: jižní a severní šířka, západní a východní okraj ve stupních východní délky.
NINO3 = (210.0, 270.0)   # 150° z. d. až 90° z. d.
NINO34 = (190.0, 240.0)  # 170° z. d. až 120° z. d., jen pro kontrolu v podkladech
MAX_LAT = 5.0
PERIODS = [("1980-1999", 1980, 1999), ("2000-2010", 2000, 2010), ("2011-2026", 2011, 2026), ("1980-2026", 1980, 2026)]


def fetch(name, cache):
    url, digest, fixed = SOURCES[name]
    path = cache / name
    if not path.exists():
        for attempt in range(8):
            try:
                with urllib.request.urlopen(url, timeout=600) as response:
                    path.write_bytes(response.read())
                break
            except Exception as error:  # Zenodo občas odpoví 429
                print(f"stahování {name}: {error}, další pokus za 30 s", file=sys.stderr)
                time.sleep(30)
        else:
            raise SystemExit(f"Soubor {name} se nepodařilo stáhnout.")
    actual = hashlib.sha256(path.read_bytes()).hexdigest()
    if actual != digest:
        if fixed:
            raise SystemExit(f"{name}: otisk {actual} neodpovídá očekávanému {digest}.")
        print(f"{name}: otisk {actual} se liší od stavu z 31. 12. 2026, zdroj byl zřejmě doplněn.", file=sys.stderr)
    return path


def read_cpc_nino3(path):
    """Tabulka NOAA CPC: rok, měsíc a pro každou oblast teplota a odchylka. Vrací teplotu Niño3 ve °C."""
    rows = {}
    for line in path.read_text().splitlines():
        parts = line.split()
        if len(parts) == 10 and parts[0].isdigit():
            rows[(int(parts[0]), int(parts[1]))] = float(parts[4])
    return rows


def read_wwv(path):
    rows = {}
    for line in path.read_text().splitlines():
        parts = line.split()
        if len(parts) == 3 and parts[0].isdigit() and len(parts[0]) == 6:
            rows[(int(parts[0][:4]), int(parts[0][4:]))] = (float(parts[1]), float(parts[2]))
    return rows


def box_mean(sst, lat, lon, west, east):
    """Plošný průměr 5° j. š. až 5° s. š. Buňky sítě mají 2° × 2° se středy v sudých stupních,
    krajní buňky v délce do oblasti zasahují polovinou a dostanou poloviční váhu."""
    rows = np.where(np.abs(lat) < MAX_LAT)[0]
    lon_weight = np.clip(np.minimum(lon + 1.0, east) - np.maximum(lon - 1.0, west), 0.0, None)
    cols = np.where(lon_weight > 0)[0]
    block = sst[:, rows][:, :, cols]
    if np.ma.is_masked(block):
        raise SystemExit("V oblasti jsou chybějící hodnoty.")
    weight = np.cos(np.deg2rad(lat[rows]))[:, None] * lon_weight[cols][None, :]
    return (np.asarray(block, dtype=float) * weight).sum(axis=(1, 2)) / weight.sum()


def anomalies(values, months):
    result = values.copy()
    for month in range(1, 13):
        in_month = np.array([m == month for (_, m) in months])
        in_base = np.array([BASE_YEARS[0] <= y <= BASE_YEARS[1] and m == month for (y, m) in months])
        result[in_month] -= values[in_base].mean()
    return result


def lagged_correlation(lead, follow, lag, start, end):
    xs = lead[start:end + 1 - lag]
    ys = follow[start + lag:end + 1]
    return float(np.corrcoef(xs, ys)[0, 1])


def running_mean5(values):
    out = np.full(len(values), np.nan)
    out[2:-2] = np.convolve(values, np.ones(5) / 5, "valid")
    return out


def fmt(value):
    text = f"{value:.2f}"
    return "0.00" if text == "-0.00" else text


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--cache", default=".cache/enso-aid")
    args = parser.parse_args()
    root = pathlib.Path(__file__).resolve().parents[3]
    cache = pathlib.Path(args.cache)
    cache.mkdir(parents=True, exist_ok=True)

    wwv = read_wwv(fetch("wwv.dat", cache))
    data = netCDF4.Dataset(fetch("ersst_v5_sst.mnmean.nc", cache))
    dates = netCDF4.num2date(data["time"][:], data["time"].units)
    all_months = [(d.year, d.month) for d in dates]
    keep = [i for i, key in enumerate(all_months) if key >= FIRST and key in wwv]
    months = [all_months[i] for i in keep]
    for (y0, m0), (y1, m1) in zip(months, months[1:]):
        if (y1 * 12 + m1) - (y0 * 12 + m0) != 1:
            raise SystemExit("Měsíce na sebe nenavazují.")
    if months[0] != FIRST or months[-1] != min(all_months[-1], max(wwv)):
        raise SystemExit("Záznam objemu a teploty se nepřekrývají v očekávaném období.")
    lat = np.asarray(data["lat"][:], dtype=float)
    lon = np.asarray(data["lon"][:], dtype=float)
    sst = data["sst"][keep[0]:keep[-1] + 1, :, :]

    nino3_sst = box_mean(sst, lat, lon, *NINO3)
    nino3 = np.round(anomalies(nino3_sst, months), 2)
    nino34 = np.round(anomalies(box_mean(sst, lat, lon, *NINO34), months), 2)
    wwv_anomaly = np.round(np.array([wwv[key][1] for key in months]) / WWV_UNIT, 2)

    csv_path = root / "public/media/enso-mechanismus/wwv-nino3-1980-2026.csv"
    previous_csv = csv_path.read_text() if csv_path.exists() else ""
    with csv_path.open("w", newline="\n") as handle:
        handle.write("month,wwv_anomaly_1e14_m3,nino3_sst_c,nino3_anomaly_c\n")
        for i, (year, month) in enumerate(months):
            handle.write(f"{year}-{month:02d},{fmt(wwv_anomaly[i])},{nino3_sst[i]:.2f},{fmt(nino3[i])}\n")

    def ts_array(values):
        lines = []
        for start in range(0, len(values), 12):
            lines.append("  " + ", ".join(fmt(v) for v in values[start:start + 12]) + ",")
        return "\n".join(lines)

    module = f"""// Generováno skriptem public/media/enso-mechanismus/priprava-dat-pomucky.py. Neupravovat ručně.
// Zdroj a postup: public/media/enso-mechanismus/podklady.txt, tatáž čísla jsou v CSV
// public/media/enso-mechanismus/wwv-nino3-1980-2026.csv.

/** První měsíc obou záznamů. Další hodnoty následují po měsících bez mezer. */
export const warmWaterFirstYear = {months[0][0]};
export const warmWaterFirstMonth = {months[0][1]};

/** Odchylka objemu vody teplejší než 20 °C (5° j. š. až 5° s. š., 120° v. d. až 80° z. d.)
 * od průměru téhož kalendářního měsíce v letech 1981–2010, v 10^14 m³. NOAA PMEL, rozbor GODAS. */
export const warmWaterVolumeAnomaly: readonly number[] = [
{ts_array(wwv_anomaly)}
];

/** Odchylka teploty hladiny v oblasti Niño3 (5° j. š. až 5° s. š., 150° až 90° z. d.)
 * od průměru téhož kalendářního měsíce v letech 1981–2010, ve °C. Vlastní plošný průměr z NOAA ERSSTv5. */
export const nino3TemperatureAnomaly: readonly number[] = [
{ts_array(nino3)}
];
"""
    (root / "app/data/aids/warmWaterLead.ts").write_text(module)

    index = {key: i for i, key in enumerate(months)}
    print(f"měsíců: {len(months)}, {months[0]} až {months[-1]}")
    for label, series in (("Niño3", nino3), ("Niño3.4", nino34)):
        for smooth in (False, True):
            a = running_mean5(wwv_anomaly) if smooth else wwv_anomaly
            b = running_mean5(series) if smooth else series
            for name, first, last in PERIODS:
                start = index[(first, 1)] + (2 if smooth and first == months[0][0] else 0)
                end = index.get((last, 12), len(months) - 1) - (2 if smooth and (last, 12) not in index else 0)
                rs = [lagged_correlation(a, b, lag, start, end) for lag in range(0, 13)]
                best = int(np.argmax(rs))
                print(f"{label:8s} {'pětiměsíční průměr' if smooth else 'měsíční hodnoty   '} {name}: "
                      f"vrchol {best} měs., r = {rs[best]:.2f} | " + " ".join(f"{r:.2f}" for r in rs))
    check = [nino34[index[key]] for key in ((1997, 11), (1997, 12), (1998, 1))]
    print(f"kontrola Niño3.4, průměr XI 1997 až I 1998: {np.mean(check):.2f} °C (tabulka ONI uvádí 2,4)")
    cpc = read_cpc_nino3(fetch("ersst5.nino.mth.91-20.ascii", cache))
    common = [key for key in months if key in cpc]
    own_sst = np.array([nino3_sst[index[key]] for key in common])
    cpc_sst = np.array([cpc[key] for key in common])
    cpc_anomaly = anomalies(cpc_sst, common)
    own_anomaly = np.array([nino3[index[key]] for key in common])
    print(f"kontrola Niño3 proti tabulce NOAA CPC, {len(common)} měsíců, {common[0]} až {common[-1]}: "
          f"střední rozdíl teplot {np.mean(own_sst - cpc_sst):+.3f} °C, "
          f"polovina rozdílů do {np.median(np.abs(own_sst - cpc_sst)):.3f} °C, "
          f"největší {np.max(np.abs(own_sst - cpc_sst)):.2f} °C "
          f"({common[int(np.argmax(np.abs(own_sst - cpc_sst)))]}), "
          f"korelace odchylek {np.corrcoef(own_anomaly, cpc_anomaly)[0, 1]:.4f}")
    for name, first, last in PERIODS:
        start = common.index((first, 1))
        end = common.index((last, 12)) if (last, 12) in common else len(common) - 1
        volume = np.array([wwv_anomaly[index[key]] for key in common])
        ours = [lagged_correlation(volume, own_anomaly, lag, start, end) for lag in range(0, 13)]
        theirs = [lagged_correlation(volume, cpc_anomaly, lag, start, end) for lag in range(0, 13)]
        print(f"  {name} do {common[end]}: vlastní průměr vrchol {int(np.argmax(ours))} měs., r = {max(ours):.2f}, "
              f"tabulka CPC vrchol {int(np.argmax(theirs))} měs., r = {max(theirs):.2f}, "
              f"největší rozdíl korelací {max(abs(a - b) for a, b in zip(ours, theirs)):.3f}")
    print("CSV se " + ("nezměnilo" if csv_path.read_text() == previous_csv else "změnilo"))
    print(f"Niño3 XII 1997: {nino3[index[(1997, 12)]]:.2f} °C")
    print(f"rozsahy: objem {wwv_anomaly.min():.2f} až {wwv_anomaly.max():.2f}, Niño3 {nino3.min():.2f} až {nino3.max():.2f}")


if __name__ == "__main__":
    main()
