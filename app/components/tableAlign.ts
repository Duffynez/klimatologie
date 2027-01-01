// Rozpoznání číselných sloupců tabulky. Čisté funkce bez přístupu ke stránce,
// používá je app/components/TableAlign.tsx a zkouší tests/styly.test.mjs.

const number = String.raw`[+\-−±]?\s?\d+(?:[\u00a0\u202f ]\d{3})*(?:[.,]\d+)?(?:\s?[×·]\s?10[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+)?`;

// Uvozující slovo nebo znak (asi, přes, <, ≈), číslo, případně rozsah nebo nejistota
// a nakonec krátká jednotka nejvýš o třech slovech.
const numericText = new RegExp(
  String.raw`^(?:(?:asi|kolem|přes|pod|nad|až|do|od|cca|zhruba|nejvýš|nejméně|méně než|více než|[~≈<>≤≥])\s?)?` +
    number +
    String.raw`(?:\s?(?:až|–|-|−|±|/)\s?` +
    number +
    String.raw`)?` +
    String.raw`(?:\s?[^\d\s][^\s]{0,11}(?:\s[^\s\d][^\s]{0,11}){0,2})?$`,
  "i",
);

// Datum bez roku nebo s rokem: „11. 5.“, „27. 4. 2012“.
const dateText = /^\d{1,2}\. ?\d{1,2}\.(?: ?\d{4})?$/;

const placeholder = /^(?:[–—−-]|n\/a|neuvedeno|neuvádí(?: se)?|nepočítá(?:me)?|bez údaje)$/i;

// Text buňky bez poznámek v závorce a vícenásobných mezer.
export function cleanCellText(text: string) {
  return text
    .replace(/\([^()]*\)/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

// Číslo s případnou jednotkou, rozsahem nebo nejistotou: „12,4 mm“, „−0,3 až 0,5 °C“, „1 850“.
// Věta, která číslem jen začíná, číselná není.
export function isNumericText(text: string) {
  const clean = cleanCellText(text);
  return clean.length > 0 && clean.length <= 40 && (numericText.test(clean) || dateText.test(clean));
}

// Sloupec je číselný, když je číslem každá jeho neprázdná buňka. Pomlčka za chybějící údaj nevadí.
export function isNumericColumn(texts: string[]) {
  const filled = texts.map(cleanCellText).filter((text) => text && !placeholder.test(text));
  return filled.length > 0 && filled.every(isNumericText);
}

// Které sloupce tabulky zarovnat vpravo. Vstupem jsou texty buněk těla po sloupcích.
// První sloupec s názvy řádků (labelFirst) zůstává vlevo. Ve srovnávací tabulce, kde čísla tvoří
// menšinu sloupců mezi větami, zůstává vlevo všechno: osamělý sloupec vpravo by se lepil na sousední text.
export function rightAlignedColumns(columns: string[][], labelFirst: boolean) {
  const numeric = columns.map((texts, index) => !(labelFirst && index === 0) && isNumericColumn(texts ?? []));
  const considered = columns.length - (labelFirst ? 1 : 0);
  const count = numeric.filter(Boolean).length;
  return count * 2 >= considered ? numeric : numeric.map(() => false);
}
