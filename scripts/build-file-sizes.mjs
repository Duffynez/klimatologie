// Zapíše velikosti souborů ke stažení do app/data/fileSizes.json. Komponenta FileList
// (app/components/FileLinks.tsx) z nich u každého souboru uvádí formát a velikost.
//
//   node scripts/build-file-sizes.mjs           přepíše verzovaný soubor
//   node scripts/build-file-sizes.mjs --check   jen ověří, že soubor odpovídá složkám public/media a public/data
//
// Obrázky skript vynechává, ty se na stránkách zobrazují. Shodu hlídá tests/soubory.test.mjs.

import { readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const publicDir = join(root, "public");
export const sizesFile = join(root, "app/data/fileSizes.json");
const images = /\.(?:svg|png|jpe?g|webp)$/i;

function filesIn(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    return entry.isDirectory() ? filesIn(path) : images.test(entry.name) ? [] : [path];
  });
}

export function buildFileSizes() {
  return Object.fromEntries(["media", "data"]
    .flatMap((name) => filesIn(join(publicDir, name)))
    .map((file) => ["/" + relative(publicDir, file).split(sep).join("/"), statSync(file).size])
    .sort(([first], [second]) => (first < second ? -1 : 1)));
}

export const serializeFileSizes = (sizes) => JSON.stringify(sizes, null, 1) + "\n";

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const content = serializeFileSizes(buildFileSizes());
  if (process.argv.includes("--check")) {
    if (readFileSync(sizesFile, "utf8") !== content) {
      console.error("app/data/fileSizes.json je zastaralý. Spusťte: node scripts/build-file-sizes.mjs");
      process.exit(1);
    }
  } else {
    writeFileSync(sizesFile, content);
    console.log(`Velikosti ${Object.keys(JSON.parse(content)).length} souborů zapsané do app/data/fileSizes.json`);
  }
}
