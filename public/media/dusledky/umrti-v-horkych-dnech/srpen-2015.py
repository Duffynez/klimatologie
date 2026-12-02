"""Vytvoří tabulku a graf z veřejného souboru ÚZIS. Použití: python srpen-2015.py cesta/k/souboru.csv"""

import argparse
import csv
from collections import Counter
from datetime import date
from pathlib import Path

import matplotlib.pyplot as plt


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("zdroj", type=Path)
    args = parser.parse_args()
    denni_pocty = Counter()
    with args.zdroj.open(encoding="utf-8-sig", newline="") as soubor:
        for radek in csv.DictReader(soubor):
            if radek["datum"].startswith("2015-08-"):
                denni_pocty[radek["datum"]] += int(radek["zem_celkem"])

    dny = range(1, 32)
    data = [date(2015, 8, den).isoformat() for den in dny]
    if set(denni_pocty) != set(data):
        raise ValueError("Ve zdrojovém souboru chybí některé srpnové dny.")
    vystup = Path(__file__).parent
    with (vystup / "srpen-2015.csv").open("w", encoding="utf-8", newline="") as soubor:
        zapis = csv.writer(soubor, lineterminator="\n")
        zapis.writerow(["datum", "zem_celkem"])
        zapis.writerows((datum, denni_pocty[datum]) for datum in data)

    graf, osa = plt.subplots(figsize=(6, 3.6))
    graf.subplots_adjust(left=0.14, right=0.96, bottom=0.23, top=0.86)
    osa.axvspan(2.5, 15.5, color="#f4ded1", linewidth=0)
    osa.text(9, 425, "3.–15. srpna", ha="center", color="#804225", fontsize=16)
    osa.plot(dny, [denni_pocty[datum] for datum in data], color="#175a62",
             linewidth=2.2, marker="o", markersize=3.6)
    osa.set(xlim=(0.5, 31.5), ylim=(0, 470), xticks=[1, 8, 15, 22, 31],
            yticks=[0, 100, 200, 300, 400])
    osa.set_title("Počet úmrtí za den", loc="left", fontsize=18, color="#193239", pad=6)
    osa.set_xlabel("Den v srpnu 2015", fontsize=17, labelpad=5)
    osa.set_axisbelow(True)
    osa.grid(axis="y", color="#d5ddda", linewidth=0.7)
    osa.tick_params(labelsize=16, colors="#243f43", length=3)
    osa.spines[["top", "right", "left"]].set_visible(False)
    osa.spines["bottom"].set_color("#9fadaa")
    graf.savefig(vystup / "srpen-2015.png", dpi=200)
    plt.close(graf)


if __name__ == "__main__":
    main()
