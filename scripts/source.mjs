// Hledá v katalogu zdrojů, aby se velké soubory articleSources.ts a sources.ts nemusely číst celé.
//
//   pnpm source forster 2026        zdroje, které obsahují všechna slova (autor, rok, název, DOI, téma)
//   pnpm source DOI_10_1038_xxx     podle ID: celý záznam, místo v katalogu a soubory, které ho citují

import { readFileSync, readdirSync } from "node:fs";
import { join, relative } from "node:path";
import { loadData, plain, root } from "./load-data.mjs";

const words = process.argv.slice(2).join(" ").split(/\s+/).filter(Boolean);
if (!words.length) {
  console.error("Napište, co hledat. Příklad: pnpm source forster 2026");
  process.exit(1);
}
const { sources } = await loadData("sources");
const exact = words.length === 1 ? sources.find((source) => source.id === words[0]) : undefined;
const found = exact ? [exact] : sources.filter((source) => {
  const text = plain([source.id, source.author, source.year, source.title, source.publication, source.type, source.externalUrl, ...source.topics].join(" "));
  return words.every((word) => text.includes(plain(word)));
});

if (!found.length) {
  console.log("V katalogu nic takového není (" + sources.length + " zdrojů). Nový záznam: docs/SOURCES-AND-ARCHIVE.md.");
} else if (found.length > 1) {
  const limit = 30;
  for (const source of found.slice(0, limit)) console.log(`${source.id} | ${source.author.slice(0, 60)} (${source.yearLabel ?? source.year}) | ${source.title.slice(0, 110)}`);
  console.log(`Nalezeno ${found.length}` + (found.length > limit ? `, vypsáno prvních ${limit}. Přidejte další slovo.` : ".") + " Celý záznam: pnpm source <ID>");
} else {
  const [source] = found;
  console.log(JSON.stringify(source, null, 2));
  const mentions = readdirSync(join(root, "app"), { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile() && /\.tsx?$/.test(entry.name))
    .flatMap((entry) => {
      const file = join(entry.parentPath, entry.name);
      const line = readFileSync(file, "utf8").split("\n").findIndex((text) => text.includes('"' + source.id + '"'));
      return line < 0 ? [] : [relative(root, file) + ":" + (line + 1)];
    });
  console.log("Výskyt:\n  " + mentions.join("\n  "));
}
