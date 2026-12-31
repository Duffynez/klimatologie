#!/usr/bin/env node
// Doplní koncové lomítko do vnitřních adres stránek ve zdrojích webu.
//
// Web se exportuje s `trailingSlash: true`. Adresu bez lomítka (/metody/x,
// /zdroje#ID) GitHub Pages přesměruje kódem 301 na adresu s lomítkem. Skript
// proto vnitřní adresy stránek přepíše na /metody/x/ a /zdroje/#ID.
//
// Použití:
//   node scripts/fix-trailing-slashes.mjs --check            jen vypíše nálezy
//   node scripts/fix-trailing-slashes.mjs --write            nálezy opraví
//   node scripts/fix-trailing-slashes.mjs --check --root DIR jiný kořen (hledá DIR/app)
//   přepínač --quiet vypíše jen souhrn
//
// Návratový kód: 0 = není co opravit, 1 = existují automaticky opravitelné
// adresy (jen v režimu --check), 2 = chybné spuštění. Místa k ruční kontrole
// se jen vypisují a návratový kód nemění; výsledný stav hlídá
// tests/trailing-slash.test.mjs nad sestaveným webem.
//
// Skript je záměrně opatrný. Mění jen adresy, u kterých pozná, že jde o adresu
// stránky v místě, kde se adresa očekává:
//   1. doslovný atribut JSX       href="/metody/x"   href={"/metody/x"}
//   2. doslovné datové pole       href: "/metody/x"  articleHref: "…"  path: "…"
//   3. doslovný začátek s kotvou  href={"/zdroje#" + id}  href={`/zdroje#${id}`}
//   4. konstantu modulu           const observation = "/pozorovani/x";
//      jen když se v souboru používá výhradně jako href={observation},
//      href={`${observation}#kotva`} nebo href={`${observation}/#kotva`};
//      nadbytečné lomítko v šabloně se přitom odstraní.
// Nemění: adresy souborů s příponou, adresy začínající //, vnější adresy,
// samotné "/", kotvy "#…", předpony (basePath) a řetězce mimo uvedená místa.
// Adresy, jejichž cesta se skládá z proměnných (`/metody/${slug}`), neumí
// bezpečně posoudit a vypíše je k ruční kontrole.
import { existsSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const args = process.argv.slice(2);
const write = args.includes("--write");
const check = args.includes("--check");
const quiet = args.includes("--quiet");
const rootIndex = args.indexOf("--root");
const root = resolve(rootIndex >= 0 ? args[rootIndex + 1] ?? "" : fileURLToPath(new URL("../", import.meta.url)));
const appDir = join(root, "app");

if (write === check || (rootIndex >= 0 && !args[rootIndex + 1]) || !existsSync(appDir)) {
  console.error("Použití: node scripts/fix-trailing-slashes.mjs (--check | --write) [--root DIR] [--quiet]");
  if (!existsSync(appDir)) console.error("Složka neexistuje: " + appDir);
  process.exit(2);
}

// Atributy a pole, jejichž hodnota je adresa. Atribut `basePath` je předpona,
// ke které komponenta sama přidává "/slug/", proto mezi nimi není.
const addressName = "(?:[A-Za-z]*[hH]ref|action|path)";
const prefixNames = new Set(["basePath"]);

function listFiles(directory, extensions) {
  const files = [];
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) files.push(...listFiles(path, extensions));
    else if (extensions.some((extension) => entry.name.endsWith(extension))) files.push(path);
  }
  return files.sort();
}

// Sekce webu jsou složky v app/, které obsahují stránku. Adresu s jiným prvním
// úsekem skript neopravuje, jen ji vypíše.
const sections = new Set(
  readdirSync(appDir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && listFiles(join(appDir, entry.name), ["page.tsx"]).length > 0)
    .map((entry) => entry.name),
);

// Rozdělí adresu na cestu a zbytek (od prvního ? nebo #). Vložené výrazy
// ${…} se při hledání oddělovače přeskakují.
function splitAddress(value) {
  let depth = 0;
  for (let index = 0; index < value.length; index += 1) {
    if (value.startsWith("${", index)) depth += 1;
    else if (depth > 0 && value[index] === "}") depth -= 1;
    else if (depth === 0 && (value[index] === "#" || value[index] === "?")) {
      return { path: value.slice(0, index), rest: value.slice(index) };
    }
  }
  return { path: value, rest: "" };
}

const hasFileExtension = (path) => /\.[A-Za-z0-9]{1,8}$/.test(path.split("/").at(-1));

// Posoudí adresu: "ok" (není co dělat), "fix" (doplnit lomítko za cestu),
// "manual" (nelze bezpečně rozhodnout), "skip" (není to adresa stránky).
// `complete` říká, zda řetězec tvoří celou adresu, nebo jen její začátek,
// za kterým následuje spojení s další hodnotou.
function classify(value, complete) {
  if (!value.startsWith("/") || value.startsWith("//")) return "skip";
  const { path, rest } = splitAddress(value);
  if (path === "/") return "ok";
  if (path.endsWith("/")) return "ok";
  if (path.includes("${string}")) return "skip"; // typ šablonového řetězce, ne hodnota
  if (path.includes("${")) return hasFileExtension(path) ? "skip" : "manual";
  if (hasFileExtension(path)) return "skip";
  if (!sections.has(path.split("/")[1])) return "manual";
  if (!complete && rest === "") return "manual"; // "/metody/x" + cosi: konec cesty není znám
  return "fix";
}

const withSlash = (value) => {
  const { path, rest } = splitAddress(value);
  return path + "/" + rest;
};

const lineOf = (source, index) => source.slice(0, index).split("\n").length;
const excerpt = (source, index) => {
  const start = source.lastIndexOf("\n", index) + 1;
  const end = source.indexOf("\n", index);
  return source.slice(start, end < 0 ? source.length : end).trim().slice(0, 150);
};

const kinds = {
  attribute: "doslovný atribut JSX",
  field: "doslovné datové pole",
  joined: "začátek adresy spojovaný s kotvou",
  constant: "konstanta modulu",
  template: "nadbytečné lomítko za konstantou v šabloně",
};

function processFile(file) {
  const source = readFileSync(file, "utf8");
  const edits = []; // { start, end, text, kind }
  const manual = []; // { index, reason }
  const handled = []; // rozsahy řetězců, které už některé pravidlo posoudilo
  const covered = (start) => handled.some(([from, to]) => start >= from && start < to);

  const consider = (kind, value, valueStart, complete, reason) => {
    handled.push([valueStart - 1, valueStart + value.length + 1]);
    const verdict = classify(value, complete);
    if (verdict === "fix") edits.push({ start: valueStart, end: valueStart + value.length, text: withSlash(value), kind });
    else if (verdict === "manual") {
      const unknownSection = !value.includes("${") && !sections.has(value.split(/[/?#]/)[1]);
      manual.push({ index: valueStart, reason: unknownSection ? "adresa bez přípony mimo známé sekce webu" : reason });
    }
  };

  // 1 a 3: atributy JSX. href="…", href={"…"}, href={"…" + x}, href={`…`}
  const attribute = new RegExp(`(?<![\\w.])(${addressName})=(\\{?)(["'\`])`, "g");
  for (const match of source.matchAll(attribute)) {
    const quote = match[3];
    const valueStart = match.index + match[0].length;
    const valueEnd = source.indexOf(quote, valueStart);
    if (valueEnd < 0) continue;
    const value = source.slice(valueStart, valueEnd);
    if (value.includes("\n")) continue;
    const after = source.slice(valueEnd + 1).match(/^\s*(\S)/)?.[1];
    const complete = match[2] === "" || after === "}";
    if (match[2] === "{" && !complete && after !== "+") continue; // jiný výraz, například podmínka
    const kind = quote === "`" || !complete ? "joined" : "attribute";
    consider(quote === "`" && !value.includes("${") ? "attribute" : kind, value, valueStart, complete || quote === "`",
      "cesta se skládá v kódu, zkontrolujte koncové lomítko ručně");
  }

  // 2 a 3: datová pole. href: "…", articleHref: "…", path: "…", href: "…#" + x, href: `…`
  const field = new RegExp(`(?<![\\w.])(${addressName})\\??\\s*:\\s*(["'\`])`, "g");
  for (const match of source.matchAll(field)) {
    const quote = match[2];
    const valueStart = match.index + match[0].length;
    if (covered(valueStart)) continue;
    const valueEnd = source.indexOf(quote, valueStart);
    if (valueEnd < 0) continue;
    const value = source.slice(valueStart, valueEnd);
    if (value.includes("\n")) continue;
    const after = source.slice(valueEnd + 1).match(/^\s*(\S)/)?.[1];
    const complete = after !== "+";
    consider(quote === "`" && value.includes("${") || !complete ? "joined" : "field", value, valueStart, complete,
      "cesta se skládá v kódu, zkontrolujte koncové lomítko ručně");
  }

  // 4: konstanty modulu s adresou stránky a jejich použití.
  for (const match of source.matchAll(/^(?:export )?const ([A-Za-z_$][\w$]*)(?:\s*:\s*string)? = (["'])(\/[^"'\n]*)\2;/gm)) {
    const [, name, , value] = match;
    const valueStart = match.index + match[0].length - value.length - 2;
    const verdict = classify(value, true);
    // Předpony složek se soubory (/media/…, /data/…) nejsou adresy stránek.
    if (verdict === "skip" || !sections.has(value.split(/[/?#]/)[1])) continue;
    handled.push([valueStart - 1, valueStart + value.length + 1]);
    const { rest } = splitAddress(value);

    // Všechna použití jména v souboru. Klíče objektů (`name:`), vlastnosti
    // (`.name`) a části delších slov (`article-name-x`) použitím nejsou.
    const uses = [];
    const usage = new RegExp(`(?<![\\w.$-])${name.replace(/\$/g, "\\$")}(?![\\w$-])`, "g");
    for (const use of source.matchAll(usage)) {
      if (use.index > match.index && use.index < match.index + match[0].length) continue;
      const before = source.slice(Math.max(0, use.index - 12), use.index);
      const afterUse = source.slice(use.index + name.length, use.index + name.length + 4);
      if (/^\s*:(?!:)/.test(afterUse) && !/\?\s*$/.test(before)) continue; // klíč objektu
      uses.push({ index: use.index, before, after: afterUse });
    }

    const templateEdits = [];
    let safe = uses.length > 0;
    let doubled = false;
    for (const use of uses) {
      const end = use.index + name.length;
      if (/href=\{$/.test(use.before) && use.after.startsWith("}")) continue; // href={name}
      if (/href=\{`\$\{$/.test(use.before) && use.after.startsWith("}")) {
        const tail = source.slice(end + 1, end + 3);
        if (tail.startsWith("`") && source[end + 2] === "}") continue; // href={`${name}`}
        if (rest === "" && (tail[0] === "#" || tail[0] === "?")) continue; // `${name}#kotva`
        if (rest === "" && (tail === "/#" || tail === "/?" || tail === "/`")) {
          doubled = true;
          templateEdits.push({ start: end + 1, end: end + 2, text: "", kind: "template" }); // `${name}/#kotva`
          continue;
        }
      }
      safe = false;
      break;
    }

    if (verdict === "ok") {
      // Konstanta už lomítko má; lomítko v šabloně by dalo adresu se dvěma lomítky.
      if (safe && doubled) edits.push(...templateEdits);
      else if (!safe && uses.some((use) => /\$\{$/.test(use.before) && source.slice(use.index + name.length + 1, use.index + name.length + 2) === "/")) {
        manual.push({ index: match.index, reason: `konstanta ${name} končí lomítkem a šablona za ni přidává další` });
      }
      continue;
    }
    if (!safe) {
      manual.push({ index: match.index, reason: `konstantu ${name} skript neumí bezpečně upravit (používá se i jinak než jako href)` });
      continue;
    }
    edits.push({ start: valueStart, end: valueStart + value.length, text: withSlash(value), kind: "constant" }, ...templateEdits);
  }

  // Zbytek: doslovné adresy stránek bez lomítka na místech, která skript nezná.
  for (const match of source.matchAll(/(["'`])(\/[^"'`\n]*)\1/g)) {
    if (covered(match.index + 1)) continue;
    const before = source.slice(Math.max(0, match.index - 40), match.index);
    const owner = before.match(/([A-Za-z_$][\w$]*)\s*=\s*\{?$/)?.[1];
    if (owner && prefixNames.has(owner)) continue;
    if (/\bfrom\s*$|\bimport\(\s*$/.test(before)) continue; // cesta k modulu
    const after = source.slice(match.index + match[0].length).match(/^\s*(\S)/)?.[1];
    const verdict = classify(match[2], after !== "+");
    if ((verdict === "fix" || verdict === "manual") && sections.has(match[2].split(/[/?#]/)[1])) {
      manual.push({ index: match.index, reason: "adresa stránky bez lomítka mimo atribut href a datové pole" });
    }
  }

  // Dvě pravidla nesmějí upravit stejné místo.
  edits.sort((a, b) => a.start - b.start);
  for (let index = 1; index < edits.length; index += 1) {
    if (edits[index].start < edits[index - 1].end) throw new Error("Překrývající se úpravy v " + file);
  }

  let result = source;
  for (const edit of [...edits].reverse()) result = result.slice(0, edit.start) + edit.text + result.slice(edit.end);
  return { source, result, edits, manual };
}

const totals = Object.fromEntries(Object.keys(kinds).map((kind) => [kind, 0]));
let changedFiles = 0;
let manualCount = 0;
const report = [];

for (const file of listFiles(appDir, [".ts", ".tsx"])) {
  const { source, result, edits, manual } = processFile(file);
  const name = relative(root, file);
  for (const edit of edits) {
    totals[edit.kind] += 1;
    report.push(`${name}:${lineOf(source, edit.start)}  [${kinds[edit.kind]}]  ${excerpt(source, edit.start)}`);
  }
  for (const item of manual) {
    manualCount += 1;
    report.push(`${name}:${lineOf(source, item.index)}  [RUČNĚ: ${item.reason}]  ${excerpt(source, item.index)}`);
  }
  if (edits.length > 0) {
    changedFiles += 1;
    if (write) writeFileSync(file, result);
  }
}

// Rejstřík nadpisů pro hledání vyrábí scripts/build-search-index.mjs. Klíče
// jsou adresy stránek; skript je neopravuje, jen ohlásí odchylku.
const headings = join(appDir, "data", "searchHeadings.json");
if (existsSync(headings)) {
  for (const key of Object.keys(JSON.parse(readFileSync(headings, "utf8")))) {
    if (!key.endsWith("/")) {
      manualCount += 1;
      report.push(`${relative(root, headings)}  [RUČNĚ: klíč bez lomítka, opravte scripts/build-search-index.mjs]  ${key}`);
    }
  }
}

if (!quiet) for (const line of report) console.log(line);

const fixable = Object.values(totals).reduce((sum, count) => sum + count, 0);
console.log(`\nKořen: ${root}`);
console.log(`${write ? "Opraveno" : "K opravě"}: ${fixable} míst v ${changedFiles} souborech`);
for (const [kind, count] of Object.entries(totals)) if (count > 0) console.log(`  ${kinds[kind]}: ${count}`);
console.log(`K ruční kontrole: ${manualCount}`);

process.exit(check && fixable > 0 ? 1 : 0);
