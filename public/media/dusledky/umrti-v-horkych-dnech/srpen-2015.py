"""Sečte denní počty zemřelých v srpnu 2015 z veřejného souboru ÚZIS. Použití: python3 srpen-2015.py cesta/k/souboru.csv"""

import argparse
import csv
from collections import Counter
from datetime import date
from pathlib import Path


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("zdroj", type=Path)
    args = parser.parse_args()
    denni_pocty = Counter()
    with args.zdroj.open(encoding="utf-8-sig", newline="") as soubor:
        for radek in csv.DictReader(soubor):
            if radek["datum"].startswith("2015-08-"):
                denni_pocty[radek["datum"]] += int(radek["zem_celkem"])

    data = [date(2015, 8, den).isoformat() for den in range(1, 32)]
    if set(denni_pocty) != set(data):
        raise ValueError("Ve zdrojovém souboru chybí některé srpnové dny.")
    with (Path(__file__).parent / "srpen-2015.csv").open("w", encoding="utf-8", newline="") as soubor:
        zapis = csv.writer(soubor, lineterminator="\n")
        zapis.writerow(["datum", "zem_celkem"])
        zapis.writerows((datum, denni_pocty[datum]) for datum in data)
    print("Součet 3.–15. srpna:", sum(denni_pocty[datum] for datum in data[2:15]))


if __name__ == "__main__":
    main()
