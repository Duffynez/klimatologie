// Klimatologie.eu, 2026. CC BY 4.0.
// Připraví podklady pomůcky „Přidejte CO₂ nad vzorek vody“ v článku
// /mechanismy/pohlcovani-co2-oceanem-a-uhlicitanova-chemie/.
//
// Použití:
//   node scripts/prepare-ocean-ph-aid.mjs [cesta k HOT_surface_CO2.txt]
//
// 1. Ze souboru HOT_surface_CO2.txt (Hawaii Ocean Time-series, J. E. Dore,
//    https://hahana.soest.hawaii.edu/hot/hotco2/hotco2.html) vybere odběry od
//    října 1988 do prosince 2007 a zapíše aloha-povrch-1988-2007.csv.
//    Bez cesty tento krok přeskočí a ponechá uložený soubor CSV.
// 2. Z app/lib/aids/phOceanu.ts vytvoří veřejnou spustitelnou kopii výpočtu
//    vzorek-vody.mjs (stejný kód bez typových anotací).
import { readFileSync, writeFileSync } from "node:fs";
import { stripTypeScriptTypes } from "node:module";

const media = new URL("../public/media/okyselovani-oceanu-mechanismus/", import.meta.url);
const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function isoDate(text) {
  const [day, month, shortYear] = text.trim().split("-");
  const year = Number(shortYear) >= 88 ? 1900 + Number(shortYear) : 2000 + Number(shortYear);
  return `${year}-${String(months.indexOf(month) + 1).padStart(2, "0")}-${day.padStart(2, "0")}`;
}

const sourcePath = process.argv[2];
if (sourcePath) {
  const lines = readFileSync(sourcePath, "latin1").split(/\r?\n/);
  const headerIndex = lines.findIndex(line => line.startsWith("cruise\t"));
  const header = lines[headerIndex].split("\t");
  const column = name => header.indexOf(name);
  const value = text => (text.trim() === "-999" ? "" : text.trim());
  const rows = [];
  for (const line of lines.slice(headerIndex + 1)) {
    const cells = line.split("\t");
    if (!/^\d+$/.test(cells[0]?.trim() ?? "")) continue;
    const date = isoDate(cells[column("date")]);
    if (date < "1988-10-01" || date > "2007-12-31") continue;
    rows.push([cells[column("cruise")].trim(), date, ...["temp", "sal", "TA", "nTA", "pHcalc_insitu", "pHmeas_insitu"].map(name => value(cells[column(name)]))]);
  }
  const csv = ["cruise,date,temperature_c,salinity,alkalinity_umol_kg,alkalinity_at_salinity_35_umol_kg,ph_calculated_in_situ,ph_measured_in_situ", ...rows.map(row => row.join(","))].join("\n");
  writeFileSync(new URL("aloha-povrch-1988-2007.csv", media), `${csv}\n`);
  console.log(`aloha-povrch-1988-2007.csv: ${rows.length} odběrů`);
}

const source = readFileSync(new URL("../app/lib/aids/phOceanu.ts", import.meta.url), "utf8");
const runner = `
// Spuštění: node vzorek-vody.mjs [počáteční CO₂ v µatm] [konečný CO₂ v µatm] [teplota ve °C]
import { pathToFileURL } from "node:url";
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const start = Number(process.argv[2] ?? ALOHA_TEST.startPCO2);
  const end = Number(process.argv[3] ?? alohaEndPCO2());
  const temperature = Number(process.argv[4] ?? ALOHA_SAMPLE.temperature);
  console.log(JSON.stringify({
    comparison: compareSamples(start, end, temperature),
    alohaPHSlopePerDecade: pHSlopePerDecade(),
  }, null, 2));
}
`;
const banner = "// Vytvořeno skriptem scripts/prepare-ocean-ph-aid.mjs z app/lib/aids/phOceanu.ts. Neupravujte ručně.\n";
// Odstraněné typy zanechají mezery a prázdné řádky. Uklidíme je.
const stripped = stripTypeScriptTypes(source).replace(/[ \t]+$/gm, "").replace(/\n{3,}/g, "\n\n");
writeFileSync(new URL("vzorek-vody.mjs", media), banner + stripped + runner);
console.log("vzorek-vody.mjs zapsán");
