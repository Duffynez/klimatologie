// Obnoví všechny verzované soubory odvozené z článků a médií. Spouští se po každé změně článku,
// odkazu, nadpisu, obrázku nebo souboru s daty:  pnpm generate
// Změněné soubory patří do stejného commitu. Jejich shodu s články hlídají testy.

import { spawn } from "node:child_process";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const scripts = [
  "build-search-index.mjs", // nadpisy pro hledání a obsah článku
  "build-article-links.mjs", // vazby pro blok Kam dál
  "build-article-lengths.mjs", // doby čtení
  "build-file-sizes.mjs", // velikosti souborů ke stažení
  "build-image-variants.mjs", // zmenšené kopie obrázků
];

const folder = dirname(fileURLToPath(import.meta.url));
const results = await Promise.all(scripts.map((name) => new Promise((done) => {
  const child = spawn(process.execPath, [join(folder, name)], { stdio: "inherit" });
  child.on("close", (code) => done(code === 0));
})));
const failed = scripts.filter((_, index) => !results[index]);
if (failed.length) {
  console.error("Neproběhlo: " + failed.join(", "));
  process.exit(1);
}
