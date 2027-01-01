// Načte katalog z app/data/*.ts v obyčejném Node, bez sestavení webu. Používají ho
// scripts/article.mjs a scripts/source.mjs. Soubor převede na JavaScript a stejně
// zpracuje i soubory, které sám importuje.

import { existsSync, readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import ts from "typescript";

export const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");

const urls = new Map();

function moduleUrl(file) {
  if (urls.has(file)) return urls.get(file);
  const text = readFileSync(file, "utf8");
  const code = file.endsWith(".json")
    ? "export default " + text
    : ts.transpileModule(text, { compilerOptions: { target: ts.ScriptTarget.ESNext, module: ts.ModuleKind.ESNext } }).outputText
      .replace(/(\bfrom\s*)"([.@][^"]+)"(?:\s*with\s*\{[^}]*\})?/g, (_, from, name) => {
        const base = name.startsWith("@/") ? join(root, name.slice(2)) : resolve(dirname(file), name);
        return from + JSON.stringify(moduleUrl([base, base + ".ts"].find((path) => /\.\w+$/.test(path) && existsSync(path))));
      });
  const url = "data:text/javascript;base64," + Buffer.from(code).toString("base64");
  urls.set(file, url);
  return url;
}

export const loadData = (name) => import(moduleUrl(join(root, "app/data", name + ".ts")));

// Text bez diakritiky a velkých písmen, pro hledání z příkazové řádky.
export const plain = (text) => text.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
