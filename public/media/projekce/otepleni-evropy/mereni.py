"""Spočítá naměřené oteplení evropské pevniny, jejích oblastí, Česka a světa ze souboru Berkeley Earth.

Spuštění: python3 mereni.py ADRESAR_PRO_STAZENA_DATA
Vstupem je měsíční síť 1° Land_and_Ocean_LatLong1.nc (Berkeley Earth, CC BY-NC 4.0, stav z ledna 2025,
data do prosince 2024) a vymezení oblastí z repozitáře Atlasu IPCC. Průměr je vážený plochou buňky
a podílem pevniny. Výstupem je mereni.csv s ročními a sezonními odchylkami od průměru let 1850-1900.
Zima je průměr ledna, února a prosince téhož kalendářního roku, stejně jako v modelech.
"""

import csv
import sys
from pathlib import Path
from urllib.request import urlopen, urlretrieve

import netCDF4
import numpy as np

OUT = Path(__file__).resolve().parent
BERKELEY = ("https://berkeley-earth-temperature.s3.us-west-1.amazonaws.com/"
            "Global/Gridded/Land_and_Ocean_LatLong1.nc")
REGIONS = ("https://raw.githubusercontent.com/IPCC-WG1/Atlas/ed29da33d38ae767d19caafd4cde06042cbe00f4/"
           "reference-regions/IPCC-WGI-reference-regions-v4_coordinates.csv")
SEASONS = {"rok": range(12), "zima": (0, 1, 11), "jaro": (2, 3, 4), "léto": (5, 6, 7), "podzim": (8, 9, 10)}


def inside(corners, lon, lat):
    """Leží střed buňky uvnitř mnohoúhelníku? Hrany jsou v síti délka-šířka přímky."""
    result = np.zeros(lon.shape, bool)
    for (x1, y1), (x2, y2) in zip(corners, corners[-1:] + corners[:-1]):
        if y1 != y2:
            crossing = (x2 - x1) * (lat - y1) / (y2 - y1) + x1
            result ^= ((y1 > lat) != (y2 > lat)) & (lon < crossing)
    return result


def main(cache):
    cache.mkdir(parents=True, exist_ok=True)
    path = cache / "berkeley.nc"
    if not path.exists():
        urlretrieve(BERKELEY, path)
    data = netCDF4.Dataset(path)
    data.set_auto_scale(False)
    lon, lat = np.meshgrid(data["longitude"][:].data, data["latitude"][:].data)
    land, area = data["land_mask"][:].data, np.cos(np.radians(lat))
    field = np.ma.filled(data["temperature"][:].astype("f4"), np.nan)
    years = np.arange(1850, 1850 + len(field) // 12)
    field = field[:len(years) * 12].reshape(len(years), 12, *lon.shape)
    masks = {"svet": area, "evropa": area * land * ((lon >= -25) & (lon <= 40) & (lat >= 34) & (lat <= 72)),
             "cesko": area * land * ((lon >= 11.85) & (lon <= 19.15) & (lat >= 48.25) & (lat <= 51.25))}
    with urlopen(REGIONS) as reply:
        for row in csv.reader(reply.read().decode("utf-8").splitlines()):
            if row[3] in ("NEU", "WCE", "EEU", "MED"):
                corners = [tuple(map(float, value.split("|"))) for value in row[4:] if value]
                masks[row[3]] = area * land * inside(corners, lon, lat)
    with (OUT / "mereni.csv").open("w", encoding="utf-8", newline="") as file:
        writer = csv.writer(file, lineterminator="\n")
        writer.writerow(["area", "season", "year", "anomaly_vs_1850_1900_degC"])
        for name, weight in masks.items():
            used = weight > 0
            values, share = field[:, :, used], weight[used]
            valid = np.isfinite(values)
            monthly = (np.where(valid, values, 0) * share).sum(2) / (valid * share).sum(2)
            for season, months in SEASONS.items():
                annual = monthly[:, list(months)].mean(1)
                annual -= annual[years <= 1900].mean()
                writer.writerows([name, season, year, f"{value:.3f}"] for year, value in zip(years, annual))
                part = lambda a, b: annual[(years >= a) & (years <= b)].mean()
                if season in ("rok", "léto", "zima"):
                    recent = years >= 1980
                    print(name, season, "1995-2014 %.2f, 2015-2024 %.2f, trend 1980-2024 %.2f" % (
                        part(1995, 2014), part(2015, 2024), 10 * np.polyfit(years[recent], annual[recent], 1)[0]))


if __name__ == "__main__":
    main(Path(sys.argv[1]))
