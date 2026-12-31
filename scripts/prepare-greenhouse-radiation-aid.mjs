// Připraví vrstvy atmosféry pro pomůcku „Odkud záření uniká do vesmíru“
// v článku /mechanismy/radiacni-pusobeni-sklenikovych-plynu/.
//
// Vstup: původní soubor ČHMÚ s radiosondážním výstupem z Prahy-Libuše 1. ledna 2025,
// který web už zveřejňuje u článku o radiosondáži (public/data/methods/radiosounding/).
// Výstup: CSV s 23 vrstvami po 1 500 geopotenciálních metrech a generovaný modul
// app/data/aids/greenhouseRadiation.ts. Skript nic nestahuje.
//
// Spuštění z kořene repozitáře: node scripts/prepare-greenhouse-radiation-aid.mjs
// S volbou --check jen ověří, že uložené výstupy odpovídají vstupu.
import { createHash } from "node:crypto";
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const sourceCsv = resolve(root, "public/data/methods/radiosounding/25010112_Praha_ascent_111510.csv");
const sourceMeta = resolve(root, "public/data/methods/radiosounding/example.json");
const outCsv = resolve(root, "public/media/radiacni-pusobeni-sklenikovych-plynu/vrstvy-atmosfery-praha-2025-01-01.csv");
const outModule = resolve(root, "app/data/aids/greenhouseRadiation.ts");

const LAYER_THICKNESS_GPM = 1500;
const LAYER_COUNT = 23;

function parse(text) {
  const lines = text.split(/[\r\n]+/).filter((line) => line.trim());
  if (lines.shift() !== "sep=,") throw new Error("Chybí úvodní řádek sep=, formátu ČHMÚ.");
  return lines.map((line) => {
    const cells = line.split(",");
    if (cells.length !== 11 || cells.some((cell) => !/^-?\d+(?:\.\d+)?$/.test(cell))) {
      throw new Error("Očekáváme 11 číselných polí. Chybějící hodnoty nenahrazujeme.");
    }
    const [, , heightGpm, pressureHpa, temperatureC] = cells.map(Number);
    return { heightGpm, pressureHpa, temperatureC };
  });
}

export function buildLayers(rows) {
  const surface = rows[0];
  const edges = Array.from({ length: LAYER_COUNT + 1 }, (_, i) => surface.heightGpm + i * LAYER_THICKNESS_GPM);
  // Tlak na hranici vrstvy: první záznam (v pořadí měření), jehož výška hranici dosáhla.
  // Záznamy jsou od sebe řádově metry, proto neinterpolujeme.
  const edgePressures = edges.map((edge) => {
    const row = rows.find((r) => r.heightGpm >= edge);
    if (!row) throw new Error(`Výstup nedosáhl hranice ${edge} gpm.`);
    return row.pressureHpa;
  });
  const layers = [];
  for (let i = 0; i < LAYER_COUNT; i += 1) {
    const inside = rows.filter((r) => r.heightGpm >= edges[i] && r.heightGpm < edges[i + 1]);
    if (inside.length < 20) throw new Error(`Ve vrstvě ${i + 1} je příliš málo záznamů.`);
    const mean = inside.reduce((sum, r) => sum + r.temperatureC, 0) / inside.length;
    layers.push({
      layer: i + 1,
      bottomGpm: Math.round(edges[i] * 10) / 10,
      topGpm: Math.round(edges[i + 1] * 10) / 10,
      bottomHpa: edgePressures[i],
      topHpa: edgePressures[i + 1],
      meanTemperatureC: Math.round(mean * 10) / 10,
      records: inside.length,
    });
  }
  return { surface, layers };
}

function toCsv({ layers }) {
  const header = "layer,bottom_gpm,top_gpm,bottom_hPa,top_hPa,mean_temperature_C,records";
  const lines = layers.map((l) => [l.layer, l.bottomGpm.toFixed(1), l.topGpm.toFixed(1), l.bottomHpa.toFixed(2), l.topHpa.toFixed(2), l.meanTemperatureC.toFixed(1), l.records].join(","));
  return `${[header, ...lines].join("\n")}\n`;
}

function toModule({ surface, layers }) {
  const rows = layers.map((l) => `  { bottomKm: ${(l.bottomGpm / 1000).toFixed(4)}, topKm: ${(l.topGpm / 1000).toFixed(4)}, bottomHpa: ${l.bottomHpa.toFixed(2)}, topHpa: ${l.topHpa.toFixed(2)}, temperatureC: ${l.meanTemperatureC.toFixed(1)} },`);
  return `// GENEROVÁNO skriptem scripts/prepare-greenhouse-radiation-aid.mjs. Neupravujte ručně.
// Zdroj: ČHMÚ, radiosondážní výstup Praha-Libuš 1. ledna 2025 (start 11:15:10 UTC), CC BY 4.0.
// Vrstvy po 1 500 geopotenciálních metrech od místa vypuštění, teplota je průměr záznamů ve vrstvě.

export type SoundingLayer = {
  /** Spodní hranice, geopotenciální km nad mořem. */
  bottomKm: number;
  /** Horní hranice, geopotenciální km nad mořem. */
  topKm: number;
  /** Naměřený tlak na spodní hranici, hPa. */
  bottomHpa: number;
  /** Naměřený tlak na horní hranici, hPa. */
  topHpa: number;
  /** Průměr naměřených teplot ve vrstvě, °C. */
  temperatureC: number;
};

/** První záznam výstupu: místo vypuštění sondy. */
export const soundingSurface = { heightKm: ${(surface.heightGpm / 1000).toFixed(4)}, pressureHpa: ${surface.pressureHpa.toFixed(2)}, temperatureC: ${surface.temperatureC.toFixed(1)} } as const;

export const soundingLayers: readonly SoundingLayer[] = [
${rows.join("\n")}
];
`;
}

async function main() {
  const [bytes, meta] = await Promise.all([readFile(sourceCsv), readFile(sourceMeta, "utf8").then(JSON.parse)]);
  const sha = createHash("sha256").update(bytes).digest("hex");
  if (sha !== meta.fileSha256) throw new Error("Vstupní soubor neodpovídá kontrolnímu součtu v example.json.");
  const built = buildLayers(parse(bytes.toString("utf8")));
  const csv = toCsv(built);
  const moduleText = toModule(built);
  if (process.argv.includes("--check")) {
    const [savedCsv, savedModule] = await Promise.all([readFile(outCsv, "utf8"), readFile(outModule, "utf8")]);
    if (savedCsv !== csv || savedModule !== moduleText) throw new Error("Uložené výstupy neodpovídají vstupu. Spusťte skript bez --check.");
    console.log("Výstupy odpovídají vstupu.");
    return;
  }
  await mkdir(dirname(outModule), { recursive: true });
  await Promise.all([writeFile(outCsv, csv), writeFile(outModule, moduleText)]);
  console.log(`Zapsáno ${built.layers.length} vrstev: ${outCsv}, ${outModule}`);
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  await main();
}
