// Spočítá délku výkladu každého článku ve slovech a uloží ji do app/data/articleLengths.json.
// Stránka /zacnete-tady/ z ní uvádí přibližnou dobu čtení kroku a celé cesty
// (app/data/readingPaths.ts, 200 slov za minutu).
//
//   node scripts/build-article-lengths.mjs           přepíše verzovaný soubor
//   node scripts/build-article-lengths.mjs --check   jen ověří, že soubor odpovídá článkům
//
// Skript nepotřebuje sestavený web. Článek k adrese přiřadí stejně jako
// scripts/build-search-index.mjs a projde jeho komponentu i komponenty, které si sám importuje.
// Počítá text, který čtenář čte jako výklad: text mezi značkami JSX a textové řetězce v datech
// komponenty. Nepočítá sbalené části (<details>), oddíl pramenů (od nadpisu h2 s id "prameny"
// nebo "zdroje" do konce článku) ani atributy značek. Počet je zaokrouhlený na desítky slov,
// protože slouží jen k údaji „asi N minut“. Shodu verzovaného souboru s články hlídá
// tests/cesty.test.mjs.

import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import ts from "typescript";
import { articleFiles } from "./build-search-index.mjs";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
export const lengthsFile = join(root, "app/data/articleLengths.json");

const sourceHeadingIds = new Set(["prameny", "zdroje"]);

function tagName(node) {
  const opening = ts.isJsxElement(node) ? node.openingElement : ts.isJsxSelfClosingElement(node) ? node : undefined;
  return opening?.tagName.getText() ?? "";
}

function idAttribute(node) {
  const opening = ts.isJsxElement(node) ? node.openingElement : undefined;
  const attribute = opening?.attributes.properties.find((item) => ts.isJsxAttribute(item) && item.name.getText() === "id");
  const value = attribute?.initializer;
  if (!value) return "";
  if (ts.isStringLiteral(value)) return value.text;
  return ts.isJsxExpression(value) && value.expression && ts.isStringLiteral(value.expression) ? value.expression.text : "";
}

const isSourcesHeading = (node) => tagName(node) === "h2" && sourceHeadingIds.has(idAttribute(node));

// Řetězec v datech komponenty se počítá jen tehdy, když vypadá jako věta nebo popisek:
// obsahuje mezeru a není to cesta, adresa ani seznam tříd.
function isProse(text) {
  return /\p{L}{2,}\s+\p{L}/u.test(text) && !/^[./@#]|^https?:|^[a-z0-9-]+( [a-z0-9-]+)*$|[{};=]|\.(json|csv|svg|png|webp|tsx?)$/.test(text.trim());
}

const countWords = (text) => (text.match(/[\p{L}\p{N}]+(?:[.,−-][\p{L}\p{N}]+)*/gu) ?? []).length;

function wordsInFile(file, seen) {
  if (seen.has(file) || !existsSync(file)) return 0;
  seen.add(file);
  const source = ts.createSourceFile(file, readFileSync(file, "utf8"), ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  let words = 0;

  function visit(node) {
    if (ts.isImportDeclaration(node)) {
      const from = node.moduleSpecifier.text;
      if (from.startsWith("./")) words += wordsInFile(resolve(dirname(file), from + ".tsx"), seen);
      return;
    }
    if (ts.isJsxAttribute(node) || ts.isTypeNode(node)) return;
    if (tagName(node) === "details" || tagName(node) === "style") return;
    if (ts.isJsxText(node)) {
      words += countWords(node.text.replace(/&[a-z]+;|&#\d+;/g, " "));
      return;
    }
    if (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)) {
      if (isProse(node.text)) words += countWords(node.text);
      return;
    }
    // Za nadpisem pramenů už v témž rodiči nic nepočítáme.
    if (ts.isJsxElement(node) || ts.isJsxFragment(node)) {
      for (const child of node.children) {
        if (isSourcesHeading(child)) break;
        visit(child);
      }
      return;
    }
    ts.forEachChild(node, visit);
  }

  visit(source);
  return words;
}

// Adresa článku → počet slov výkladu zaokrouhlený na desítky.
export function buildArticleLengths() {
  const result = {};
  for (const [address, file] of [...articleFiles()].sort(([a], [b]) => a.localeCompare(b, "en"))) {
    result[address] = Math.round(wordsInFile(file, new Set()) / 10) * 10;
  }
  return result;
}

export function serializeArticleLengths(lengths) {
  const lines = Object.entries(lengths).map(([address, words]) => JSON.stringify(address) + ":" + words);
  return "{\n" + lines.join(",\n") + "\n}\n";
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const expected = serializeArticleLengths(buildArticleLengths());
  if (process.argv.includes("--check")) {
    const current = existsSync(lengthsFile) ? readFileSync(lengthsFile, "utf8") : "";
    if (current !== expected) {
      console.error("app/data/articleLengths.json neodpovídá článkům. Spusťte: node scripts/build-article-lengths.mjs");
      process.exit(1);
    }
    console.log("app/data/articleLengths.json odpovídá článkům.");
  } else {
    writeFileSync(lengthsFile, expected);
    console.log("Zapsány délky " + Object.keys(JSON.parse(expected)).length + " článků do app/data/articleLengths.json (" + Buffer.byteLength(expected) + " bajtů).");
  }
}
