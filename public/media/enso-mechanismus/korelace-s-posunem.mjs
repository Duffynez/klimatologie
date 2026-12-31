// Spočítá korelaci zásoby teplé vody s teplotou hladiny v oblasti Niño3 pro posuny 0 až 12 měsíců.
// Čte soubor wwv-nino3-1980-2026.csv uložený vedle tohoto skriptu. Stejný výpočet používá
// interaktivní pomůcka v článku https://klimatologie.eu/mechanismy/vnitrni-promenlivost-atmosfery-a-oceanu/.
// Spuštění: node korelace-s-posunem.mjs            (čtyři období z pomůcky)
//           node korelace-s-posunem.mjs 1985 1995  (vlastní období, celé roky)
import { readFileSync } from "node:fs";

const lines = readFileSync(new URL("wwv-nino3-1980-2026.csv", import.meta.url), "utf8").trim().split(/\r?\n/).slice(1);
const months = lines.map((line) => line.split(",")[0]);
const volume = lines.map((line) => Number(line.split(",")[1]));
const temperature = lines.map((line) => Number(line.split(",")[3]));

function pearson(xs, ys) {
  const n = xs.length;
  const meanX = xs.reduce((sum, x) => sum + x, 0) / n;
  const meanY = ys.reduce((sum, y) => sum + y, 0) / n;
  let sxy = 0, sxx = 0, syy = 0;
  for (let i = 0; i < n; i += 1) {
    sxy += (xs[i] - meanX) * (ys[i] - meanY);
    sxx += (xs[i] - meanX) ** 2;
    syy += (ys[i] - meanY) ** 2;
  }
  return sxy / Math.sqrt(sxx * syy);
}

// Zásoba v měsíci t se porovnává s teplotou v měsíci t + posun. Oba měsíce musí ležet ve zvoleném období.
function laggedCorrelation(lag, start, end) {
  const xs = volume.slice(start, end + 1 - lag);
  const ys = temperature.slice(start + lag, end + 1);
  return { r: pearson(xs, ys), pairs: xs.length };
}

const requested = process.argv.slice(2).map(Number);
const periods = requested.length === 2 ? [requested] : [[1980, 1999], [2000, 2010], [2011, 2026], [1980, 2026]];
for (const [firstYear, lastYear] of periods) {
  const start = months.findIndex((month) => month >= `${firstYear}-01`);
  const end = months.findLastIndex((month) => month <= `${lastYear}-12`);
  console.log(`\nObdobí ${months[start]} až ${months[end]}`);
  let best = { lag: 0, r: -Infinity };
  for (let lag = 0; lag <= 12; lag += 1) {
    const { r, pairs } = laggedCorrelation(lag, start, end);
    if (r > best.r) best = { lag, r };
    console.log(`posun ${String(lag).padStart(2)} měsíců: korelace ${r.toFixed(2)} (${pairs} dvojic měsíců)`);
  }
  console.log(`nejvyšší korelace ${best.r.toFixed(2)} při posunu ${best.lag} měsíců`);
}
