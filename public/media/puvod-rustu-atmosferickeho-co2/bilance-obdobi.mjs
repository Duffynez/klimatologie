#!/usr/bin/env node
// Součty uhlíkové bilance za zvolené období. Podklad pomůcky „Kolik jsme vypustili
// a kolik zůstalo ve vzduchu“ v článku Klimatologie.eu „Proč v atmosféře přibývá CO₂?“.
//
// Použití (soubor bilance-1959-2024.csv musí ležet ve stejné složce):
//   node bilance-obdobi.mjs              vypíše období 1959–2024 a 2015–2024
//   node bilance-obdobi.mjs 1990 1999    vypíše zvolené období
//
// Data: Global Carbon Budget 2025, globální tabulka verze 1.1, list „Global Carbon Budget“,
// https://globalcarbonbudget.org/download/2341/ (DOI vydání 10.18160/GCP-2025).
// Jednotka: miliardy tun uhlíku (GtC). Přírůstek v atmosféře zdroj určuje ze změřené
// koncentrace CO₂, 1 ppm odpovídá 2,124 GtC.
//
// emise     = fosilni_po_karbonataci + zmeny_vyuziti_pudy
// podil     = prirustek_v_atmosfere / emise
// zbytek    = emise − prirustek_v_atmosfere   (tolik musely v součtu pohltit oceán a pevnina)
// odhady    = pohlcovani_oceanem + pohlcovani_pevninou
// neuzavreni = zbytek − odhady
import { readFileSync } from "node:fs";

const lines = readFileSync(new URL("bilance-1959-2024.csv", import.meta.url), "utf8").trim().split("\n");
const names = lines[0].split(",");
const rows = lines.slice(1).map(line => Object.fromEntries(line.split(",").map((value, index) => [names[index], Number(value)])));

function summary(from, to) {
  const selected = rows.filter(row => row.rok >= from && row.rok <= to);
  if (selected.length === 0) throw new RangeError(`Období ${from}–${to} neobsahuje žádný rok dat.`);
  const sum = name => selected.reduce((total, row) => total + row[name], 0);
  const fosilni = sum("fosilni_po_karbonataci");
  const puda = sum("zmeny_vyuziti_pudy");
  const emise = fosilni + puda;
  const prirustek = sum("prirustek_v_atmosfere");
  const ocean = sum("pohlcovani_oceanem");
  const pevnina = sum("pohlcovani_pevninou");
  return {
    obdobi: `${from}-${to}`, pocet_let: selected.length, fosilni, puda, emise, prirustek,
    podil_v_atmosfere: prirustek / emise, zbytek: emise - prirustek, ocean, pevnina,
    odhady_pohlcovani: ocean + pevnina, neuzavreni: emise - prirustek - ocean - pevnina,
  };
}

const [from, to] = process.argv.slice(2).map(Number);
const periods = Number.isFinite(from) && Number.isFinite(to) ? [[Math.min(from, to), Math.max(from, to)]] : [[1959, 2024], [2015, 2024]];
const results = periods.map(([first, last]) => summary(first, last));
console.log(Object.keys(results[0]).join(","));
for (const result of results) {
  console.log(Object.values(result).map(value => typeof value === "number" && !Number.isInteger(value) ? value.toFixed(3) : value).join(","));
}
