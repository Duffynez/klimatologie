// Vytáhne nadpisy oddílů (h2 a h3) ze zdrojových souborů článků a uloží je do
// app/data/searchHeadings.json. Stránka /hledat/ je spojí s katalogy z app/data/*.ts.
//
//   node scripts/build-search-index.mjs           přepíše verzovaný soubor
//   node scripts/build-search-index.mjs --check   jen ověří, že soubor odpovídá článkům
//
// Skript nepotřebuje sestavený web. Článek k adrese přiřadí podle větví `slug === "…"`
// v routách app/<sekce>/[slug]/page.tsx a podle složek app/dusledky/<id>/page.tsx.
// Shodu verzovaného souboru s články hlídá tests/site-search.test.mjs.

import { existsSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
export const headingsFile = join(root, "app/data/searchHeadings.json");

const slugSections = ["pozorovani", "metody", "mechanismy", "projekce"];

const entities = {
  "&nbsp;": " ", "&amp;": "&", "&lt;": "<", "&gt;": ">", "&quot;": "\"", "&apos;": "'",
  "&ndash;": "–", "&mdash;": "—", "&hellip;": "…", "&rarr;": "→", "&larr;": "←",
  "&deg;": "°", "&times;": "×", "&minus;": "−", "&plusmn;": "±", "&shy;": "",
};

// Převede obsah JSX nadpisu na prostý text: zahodí značky, rozbalí řetězce ve složených závorkách.
function plainText(jsx) {
  return jsx
    .replace(/\{\s*"((?:[^"\\]|\\.)*)"\s*\}/g, "$1")
    .replace(/\{\s*'((?:[^'\\]|\\.)*)'\s*\}/g, "$1")
    .replace(/\{[^{}]*\}/g, "")
    .replace(/<[^>]+>/g, "")
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
    .replace(/&#x([0-9a-f]+);/gi, (_, code) => String.fromCodePoint(parseInt(code, 16)))
    .replace(/&[a-z]+;/g, (entity) => entities[entity] ?? entity)
    .replace(/\s+/g, " ")
    .trim();
}

function attribute(attributes, name) {
  return attributes.match(new RegExp("\\b" + name + "=(?:\"([^\"]*)\"|\\{\"([^\"]*)\"\\})"))?.slice(1).find((value) => value !== undefined);
}

// Vrátí nadpisy jednoho souboru v pořadí, v jakém v něm stojí: [úroveň 2 nebo 3, kotva nebo "", text].
export function headingsInSource(source) {
  const found = [];
  const heading = /<h([23])\b([^>]*)>([\s\S]*?)<\/h\1>/g;
  for (const match of source.matchAll(heading)) {
    const text = plainText(match[3]);
    if (text) found.push({ index: match.index, level: Number(match[1]), id: attribute(match[2], "id") ?? "", text });
  }
  // Příběh hypotézy vykresluje nadpis h3 komponenta HypothesisStory z vlastností id a title.
  for (const match of source.matchAll(/<HypothesisStory\b([^>]*)>/g)) {
    const title = attribute(match[1], "title");
    if (title) found.push({ index: match.index, level: 3, id: attribute(match[1], "id") ?? "", text: plainText(title) });
  }
  return found.sort((a, b) => a.index - b.index).map(({ level, id, text }) => [level, id, text]);
}

// Jména importovaných komponent a jejich soubory.
function componentImports(routeFile) {
  const source = readFileSync(routeFile, "utf8");
  const imports = new Map();
  for (const match of source.matchAll(/import\s*\{([^}]+)\}\s*from\s*"(\.[^"]+)"/g)) {
    const file = resolve(dirname(routeFile), match[2] + ".tsx");
    for (const name of match[1].split(",").map((part) => part.trim()).filter(Boolean)) {
      if (name.endsWith("Article") && existsSync(file)) imports.set(name, file);
    }
  }
  return { source, imports };
}

// Adresa článku → soubor jeho komponenty. Používá ji také scripts/build-article-links.mjs.
export function articleFiles() {
  const articles = new Map();

  for (const section of slugSections) {
    const routeFile = join(root, "app", section, "[slug]", "page.tsx");
    const { source, imports } = componentImports(routeFile);
    const branches = [...source.matchAll(/slug === "([^"]+)"/g)];
    branches.forEach((branch, position) => {
      const end = branches[position + 1]?.index ?? source.length;
      const body = source.slice(branch.index, end);
      const component = [...body.matchAll(/<([A-Z]\w*Article)\b/g)].map((match) => match[1]).find((name) => imports.has(name));
      if (component) articles.set("/" + section + "/" + branch[1] + "/", imports.get(component));
    });
  }

  const consequences = join(root, "app/dusledky");
  for (const entry of readdirSync(consequences, { withFileTypes: true })) {
    const routeFile = join(consequences, entry.name, "page.tsx");
    if (!entry.isDirectory() || !existsSync(routeFile)) continue;
    const { source, imports } = componentImports(routeFile);
    const component = [...source.matchAll(/<([A-Z]\w*Article)\b/g)].map((match) => match[1]).find((name) => imports.has(name));
    if (component) articles.set("/dusledky/" + entry.name + "/", imports.get(component));
  }

  return articles;
}

export function buildSearchHeadings() {
  const result = {};
  for (const [address, file] of [...articleFiles()].sort(([a], [b]) => a.localeCompare(b, "en"))) {
    const headings = headingsInSource(readFileSync(file, "utf8"));
    if (headings.length) result[address] = headings;
  }
  return result;
}

export function serializeSearchHeadings(headings) {
  const lines = Object.entries(headings).map(([address, list]) => JSON.stringify(address) + ":" + JSON.stringify(list));
  return "{\n" + lines.join(",\n") + "\n}\n";
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const expected = serializeSearchHeadings(buildSearchHeadings());
  if (process.argv.includes("--check")) {
    const current = existsSync(headingsFile) ? readFileSync(headingsFile, "utf8") : "";
    if (current !== expected) {
      console.error("app/data/searchHeadings.json neodpovídá článkům. Spusťte: node scripts/build-search-index.mjs");
      process.exit(1);
    }
    console.log("app/data/searchHeadings.json odpovídá článkům.");
  } else {
    writeFileSync(headingsFile, expected);
    const count = Object.values(JSON.parse(expected)).reduce((sum, list) => sum + list.length, 0);
    console.log("Zapsáno " + count + " nadpisů z " + Object.keys(JSON.parse(expected)).length + " článků do app/data/searchHeadings.json (" + Buffer.byteLength(expected) + " bajtů).");
  }
}
