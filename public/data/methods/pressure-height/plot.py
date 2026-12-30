"""Create the article figure from calibration.csv. Requires Python and matplotlib."""
from pathlib import Path
import csv
import sys
import matplotlib.pyplot as plt
from matplotlib.ticker import FuncFormatter

base = Path(__file__).resolve().parent
rows = list(csv.DictReader((base / 'calibration.csv').open(encoding='utf-8')))
x = [float(row['reference_psia']) * 0.689476 for row in rows]
before = [(float(row['instrument_psia']) - float(row['reference_psia'])) * 0.689476 for row in rows]
after = [(float(row['corrected_psia']) - float(row['reference_psia'])) * 0.689476 for row in rows]
plt.rcParams.update({'font.family': 'DejaVu Sans', 'font.size': 13, 'axes.spines.top': False, 'axes.spines.right': False})
fig, (top, bottom) = plt.subplots(2, 1, sharex=True, figsize=(10, 7.6), dpi=160)
fig.subplots_adjust(left=.105, right=.98, bottom=.20, top=.86, hspace=.28)
fig.patch.set_facecolor('#faf9f5')
comma = FuncFormatter(lambda value, _: f'{value:.1f}'.replace('.', ','))
# The two panels have different vertical scales: the uncorrected reading is about 8 dbar too high.
for ax, values, color, label, limits in [
    (top, before, '#bd612f', 'Před opravou', (7.5, 9.3)),
    (bottom, after, '#24695b', 'Po opravě', (-.6, .6)),
]:
    ax.set_facecolor('#faf9f5')
    ax.plot(x[:6], values[:6], '-o', color=color, linewidth=1.6, markersize=7)
    ax.plot(x[5:], values[5:], '--s', color=color, linewidth=1.6, markersize=6, markerfacecolor='#faf9f5')
    ax.grid(axis='y', alpha=.16)
    ax.set(xlim=(-180, 7100), ylim=limits)
    ax.yaxis.set_major_formatter(comma)
    ax.set_title(label, loc='left', fontsize=13, color=color, fontweight='bold')
bottom.axhline(0, color='#77776e', linewidth=1)
bottom.set_xlabel('Referenční absolutní tlak (dbar)')
fig.text(.022, .53, 'Údaj přístroje − reference (dbar)', rotation=90, va='center', fontsize=13)
fig.suptitle('SBE 9plus 0906 · kalibrace 15. ledna 2018', x=.105, y=.965, ha='left', fontsize=17, fontweight='bold')
fig.text(.5, .025, 'Plná čára a kruhy: rostoucí tlak · přerušovaná čára a čtverce: klesající tlak\nVšech 11 řádků protokolu Sea-Bird Scientific. Svislé osy obou částí mají různý rozsah.', ha='center', fontsize=11)
output = Path(sys.argv[1]) if len(sys.argv) > 1 else base / 'calibration-residuals.png'
output.parent.mkdir(parents=True, exist_ok=True)
fig.savefig(output, dpi=160, metadata={'Description': 'Own plot of the printed calibration pressure residuals. Not an uncertainty estimate.'})
plt.close(fig)
