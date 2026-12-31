#!/usr/bin/env python3
"""Připraví podklady pomůcky „Kolik jsme vypustili a kolik zůstalo ve vzduchu“.

Použití:
    python3 scripts/prepare-co2-origin-aid.py /cesta/k/Global_Carbon_Budget_2025_v1.1.xlsx

Vstupem je globální tabulka „Supplemental data of the Global Carbon Budget 2025,
version 1.1“ (https://globalcarbonbudget.org/download/2341/, DOI vydání
10.18160/GCP-2025). Skript přečte list „Global Carbon Budget“, roční hodnoty
1959–2024 v GtC za rok, a zapíše:

    public/media/puvod-rustu-atmosferickeho-co2/bilance-1959-2024.csv
    app/data/aids/co2Origin.ts

Hodnoty jen zaokrouhlí na čtyři desetinná místa. Jediný dopočtený sloupec je
fosilni_po_karbonataci = fossil emissions excluding carbonation − cement
carbonation sink, tedy položka, kterou uvádí tabulka 7 studie i článek.
Vyžaduje balíček openpyxl.
"""
import hashlib
import sys
from pathlib import Path

import openpyxl

ROOT = Path(__file__).resolve().parent.parent
CSV_PATH = ROOT / "public/media/puvod-rustu-atmosferickeho-co2/bilance-1959-2024.csv"
TS_PATH = ROOT / "app/data/aids/co2Origin.ts"
SHEET = "Global Carbon Budget"
EXPECTED_HEADER = [
    "Year",
    "fossil emissions excluding carbonation",
    "land-use change emissions",
    "atmospheric growth",
    "ocean sink",
    "land sink",
    "cement carbonation sink",
    "budget imbalance",
]
CSV_HEADER = [
    "rok",
    "fosilni_bez_karbonatace",
    "karbonatace_cementu",
    "fosilni_po_karbonataci",
    "zmeny_vyuziti_pudy",
    "prirustek_v_atmosfere",
    "pohlcovani_oceanem",
    "pohlcovani_pevninou",
    "neuzavreni_bilance",
]


def main() -> None:
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    source = Path(sys.argv[1])
    digest = hashlib.sha256(source.read_bytes()).hexdigest()
    sheet = openpyxl.load_workbook(source, data_only=True, read_only=True)[SHEET]
    rows = list(sheet.iter_rows(values_only=True))
    header_index = next(i for i, row in enumerate(rows) if row[0] == "Year")
    header = [str(cell).strip() for cell in rows[header_index][:8]]
    if header != EXPECTED_HEADER:
        sys.exit(f"Neočekávaná hlavička listu: {header}")
    if rows[header_index - 1][0] != "GtC/yr":
        sys.exit("List neuvádí jednotku GtC/yr nad hlavičkou.")

    records = []
    for row in rows[header_index + 1:]:
        if not isinstance(row[0], (int, float)):
            continue
        year = int(row[0])
        fossil_gross, land_use, growth, ocean, land, carbonation, imbalance = (float(value) for value in row[1:8])
        closure = fossil_gross + land_use - growth - ocean - land - carbonation
        if abs(closure - imbalance) > 1e-9:
            sys.exit(f"Rok {year}: sloupce nedávají uvedené neuzavření bilance.")
        records.append([year, fossil_gross, carbonation, fossil_gross - carbonation, land_use, growth, ocean, land, imbalance])
    years = [record[0] for record in records]
    if years != list(range(years[0], years[-1] + 1)) or years[0] != 1959:
        sys.exit("Roky nejsou souvislé od roku 1959.")

    lines = [",".join(CSV_HEADER)]
    for record in records:
        lines.append(",".join([str(record[0])] + [f"{value:.4f}" for value in record[1:]]))
    CSV_PATH.write_text("\n".join(lines) + "\n", encoding="utf-8")

    ts = [
        "// Generováno skriptem scripts/prepare-co2-origin-aid.py, neupravovat ručně.",
        "// Zdroj: Supplemental data of the Global Carbon Budget 2025, version 1.1,",
        "// list „Global Carbon Budget“, https://globalcarbonbudget.org/download/2341/",
        f"// SHA-256 zdrojového souboru: {digest}",
        "// Jednotka: miliardy tun uhlíku za rok (GtC/rok). Tatáž čísla jsou v",
        "// public/media/puvod-rustu-atmosferickeho-co2/bilance-1959-2024.csv.",
        "",
        f'export const co2OriginSourceSha256 = "{digest}";',
        "",
        "/** fossil: fosilní paliva a průmysl po odečtení karbonatace cementu. */",
        "export const co2OriginYears: readonly { year: number; fossil: number; landUse: number; growth: number; ocean: number; land: number }[] = [",
    ]
    for year, _gross, _carbonation, fossil, land_use, growth, ocean, land, _imbalance in records:
        ts.append(f"  {{ year: {year}, fossil: {fossil:.4f}, landUse: {land_use:.4f}, growth: {growth:.4f}, ocean: {ocean:.4f}, land: {land:.4f} }},")
    ts.append("];")
    TS_PATH.write_text("\n".join(ts) + "\n", encoding="utf-8")
    print(f"{len(records)} let ({years[0]}–{years[-1]}), SHA-256 {digest}")


if __name__ == "__main__":
    main()
