// Samostatný výpočet k pomůcce „Odkud záření uniká do vesmíru“ (Klimatologie.eu, CC BY 4.0).
// Potřebuje Node.js 22 a soubor vrstvy-atmosfery-praha-2025-01-01.csv ve stejné složce.
// Spuštění: node vyska-uniku-zareni.mjs
//
// Jednovlnový přenos záření po vrstvách bez rozptylu. Vrstva o optické tloušťce Δτ propustí
// podíl exp(−Δτ) a sama vyzáří (1 − exp(−Δτ)) · B(T). B je Planckova funkce pro 15 µm.
// Δτ = τ₀ · násobek CO₂ · Δp / p_povrch. Hodnoty τ₀ jsou ilustrační volba, ne měření.
import { readFile } from "node:fs/promises";

const h = 6.62607015e-34, c = 299792458, k = 1.380649e-23; // definiční konstanty SI
const wavelength = 15e-6; // m
const places = [["průhledné okno", 0.02], ["okraj pásma", 2], ["střed pásma", 20]];
const multiples = [0.5, 1, 2, 4];

const planck = (tC) => (2 * h * c * c) / (wavelength ** 5 * Math.expm1((h * c) / (wavelength * k * (tC + 273.15))));
const brightness = (radiance) => (h * c) / (wavelength * k) / Math.log1p((2 * h * c * c) / (wavelength ** 5 * radiance)) - 273.15;

const text = await readFile(new URL("./vrstvy-atmosfery-praha-2025-01-01.csv", import.meta.url), "utf8");
const rows = text.trim().split("\n").slice(1).map((line) => line.split(",").map(Number));
const surfaceTemperature = 7.8; // °C, první záznam výstupu (místo vypuštění)
// [tloušťka v hPa, teplota]. Poslední položka je vzduch nad dosahem sondy s teplotou nejvyšší změřené vrstvy.
const layers = rows.map(([, , , bottom, top, temperature]) => [bottom - top, temperature]);
layers.push([rows.at(-1)[4], rows.at(-1)[5]]);
const totalPressure = layers.reduce((sum, [dp]) => sum + dp, 0);

function transfer(tau0, multiple, fromSpace) {
  const order = layers.map((_, i) => (fromSpace ? layers.length - 1 - i : i));
  const parts = new Array(layers.length).fill(0);
  let path = 1;
  for (const i of order) {
    const t = Math.exp(-tau0 * multiple * layers[i][0] / totalPressure);
    parts[i] = (1 - t) * planck(layers[i][1]) * path;
    path *= t;
  }
  const surface = fromSpace ? planck(surfaceTemperature) * path : 0;
  const radiance = surface + parts.reduce((sum, value) => sum + value, 0);
  let cumulative = surface, origin = "povrch";
  if (cumulative < radiance / 2) {
    for (let i = 0; i < parts.length; i += 1) {
      cumulative += parts[i];
      if (cumulative >= radiance / 2 || i === parts.length - 1) {
        origin = i < rows.length ? `${(rows[i][1] / 1000).toFixed(1)}–${(rows[i][2] / 1000).toFixed(1)} km (${layers[i][1].toFixed(1)} °C)` : "nad dosahem sondy";
        break;
      }
    }
  }
  return { percent: 100 * radiance / planck(surfaceTemperature), brightnessC: brightness(radiance), transmittedPercent: 100 * path, origin };
}

export const results = [];
for (const fromSpace of [true, false]) {
  for (const [name, tau0] of places) {
    for (const multiple of multiples) results.push({ pohled: fromSpace ? "z družice" : "ze země", misto: name, nasobekCO2: multiple, ...transfer(tau0, multiple, fromSpace) });
  }
}

if (process.argv[1] && import.meta.url.endsWith(process.argv[1].split("/").pop())) {
  console.log("pohled | místo ve spektru | CO₂ | % záření povrchu | jasová teplota °C | propustnost sloupce % | typická vrstva původu");
  for (const r of results) console.log(`${r.pohled} | ${r.misto} | ${r.nasobekCO2}× | ${r.percent.toFixed(0)} | ${r.brightnessC.toFixed(0)} | ${r.transmittedPercent.toFixed(0)} | ${r.origin}`);
}
