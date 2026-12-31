// Vytáhne ze zdrojových souborů článků redakční odkazy na jiné články a uloží je do
// app/data/articleTextLinks.json. Blok „Kam dál“ na konci článku je spojí s vazbami
// z katalogů (app/data/articleLinks.ts).
//
//   node scripts/build-article-links.mjs           přepíše verzovaný soubor
//   node scripts/build-article-links.mjs --check   jen ověří, že soubor odpovídá článkům
//
// Skript nepotřebuje sestavený web. Článek k adrese přiřadí stejně jako
// scripts/build-search-index.mjs. Shodu verzovaného souboru s články hlídá
// tests/next-steps.test.mjs.

import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { articleFiles } from "./build-search-index.mjs";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
export const textLinksFile = join(root, "app/data/articleTextLinks.json");

const articleLink = /["'`]\/(pozorovani|metody|mechanismy|projekce|dusledky)\/([a-z0-9-]+)\/?(?:#[^"'`\s]*)?["'`]/g;

// Soubor článku a komponenty, které si sám importuje (například diagram hypotéz).
function sourceWithLocalImports(file, seen = new Set()) {
  if (seen.has(file) || !existsSync(file)) return "";
  seen.add(file);
  const source = readFileSync(file, "utf8");
  const imported = [...source.matchAll(/from\s*"(\.\/[^"]+)"/g)]
    .map((match) => resolve(dirname(file), match[1] + ".tsx"))
    .map((path) => sourceWithLocalImports(path, seen));
  return [source, ...imported].join("\n");
}

// Adresa článku → adresy článků, na které jeho text odkazuje, v pořadí prvního výskytu v textu.
// Odkaz na kotvu oddílu se počítá jako odkaz na celý článek. Zapisují se všechny cíle
// v pěti sekcích. Které z nich jsou hotové články, rozhodne až app/data/articleLinks.ts.
export function buildArticleTextLinks() {
  const result = {};
  for (const [address, file] of [...articleFiles()].sort(([a], [b]) => a.localeCompare(b, "en"))) {
    const targets = new Set();
    for (const match of sourceWithLocalImports(file).matchAll(articleLink)) {
      const target = "/" + match[1] + "/" + match[2] + "/";
      if (target !== address) targets.add(target);
    }
    if (targets.size) result[address] = [...targets];
  }
  return result;
}

export function serializeArticleTextLinks(links) {
  const lines = Object.entries(links).map(([address, list]) => JSON.stringify(address) + ":" + JSON.stringify(list));
  return "{\n" + lines.join(",\n") + "\n}\n";
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const expected = serializeArticleTextLinks(buildArticleTextLinks());
  if (process.argv.includes("--check")) {
    const current = existsSync(textLinksFile) ? readFileSync(textLinksFile, "utf8") : "";
    if (current !== expected) {
      console.error("app/data/articleTextLinks.json neodpovídá článkům. Spusťte: node scripts/build-article-links.mjs");
      process.exit(1);
    }
    console.log("app/data/articleTextLinks.json odpovídá článkům.");
  } else {
    writeFileSync(textLinksFile, expected);
    const parsed = JSON.parse(expected);
    const count = Object.values(parsed).reduce((sum, list) => sum + list.length, 0);
    console.log("Zapsáno " + count + " vazeb z " + Object.keys(parsed).length + " článků do app/data/articleTextLinks.json (" + Buffer.byteLength(expected) + " bajtů).");
  }
}
