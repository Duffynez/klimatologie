// Pevné mezery v textu článků.
//
// Autor píše v komponentách obyčejné mezery. Při sestavení je modul Vite tieTextPlugin
// (vite.config.ts) nahradí pevnými na místech, kde se řádek nesmí zlomit: mezi číslem
// a jednotkou, kolem ±, mezi skupinami číslic a za jednopísmennou předložkou nebo spojkou.
// Mění jen text mezi značkami JSX, nikdy atributy, adresy ani řetězce v datech.
// Hlídá to tests/mezery.test.mjs.

import ts from "typescript";

const tie = "\u00a0";
const units = "°C|°|%|‰|W\\/m²|W|kW|MW|GW|TW|kWh|TWh|EJ|ZJ|J|K|Pa|hPa|kPa|nm|µm|μm|mm|cm|dm|m|km|m²|km²|m³|km³|g|kg|t|Gt|Mt|Pg|ppm|ppb|ppt|ml|l|s|ms|ns|h|Hz|kHz|MHz|GHz|V|mV|mA|A|Ω|Kč|°C\\/W|tun|tuny|let|lety|dní|dny|hodin|minut|milionu|milionů|milionech|miliony|miliardy|miliard|tisíc|procent|procenta|stupně|stupňů|centimetrů|centimetru|centimetry|metrů|metru|metry|kilometrů|milimetrů|milimetru|milimetry";

export function tieText(text) {
  return text
    .replace(new RegExp(`(\\d)\\s+(?=(?:${units})(?![\\p{L}\\d]))`, "gu"), `$1${tie}`)
    .replace(/(\d)\s+(?=\d{3}(?!\d))/g, (whole, digit, at, all) => (/(?:^|[^\d])\d{1,3}$/.test(all.slice(Math.max(0, at - 3), at + 1)) ? digit + tie : whole))
    .replace(/±\s+(?=\d)/g, `±${tie}`)
    .replace(/(?<=\d)\s+±/g, `${tie}±`)
    .replace(/(?<=^|[\s(„\u00a0])([ksvzuoaiKSVZUOAI])\s+(?=[\p{L}\d„(])/gu, `$1${tie}`);
}

export function tieSource(code, name) {
  const file = ts.createSourceFile(name, code, ts.ScriptTarget.Latest, false, ts.ScriptKind.TSX);
  const edits = [];
  const visit = (node) => {
    if (ts.isJsxText(node)) {
      const text = code.slice(node.pos, node.end);
      const tied = tieText(text);
      if (tied !== text) edits.push([node.pos, node.end, tied]);
    }
    ts.forEachChild(node, visit);
  };
  visit(file);
  let result = code;
  for (const [start, end, text] of edits.reverse()) result = result.slice(0, start) + text + result.slice(end);
  return result;
}

/** Modul Vite. Pracuje před překladem JSX, takže server i prohlížeč dostanou stejný text. */
export function tieTextPlugin() {
  return {
    name: "klimatologie-pevne-mezery",
    enforce: "pre",
    transform(code, id) {
      const name = id.split("?")[0];
      if (!/\/app\/.*\.tsx$/.test(name) || name.includes("/node_modules/")) return null;
      const tied = tieSource(code, name);
      return tied === code ? null : { code: tied, map: null };
    },
  };
}
