"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { rightAlignedColumns } from "./tableAlign";

// Zarovnání sloupců v tabulkách článků.
//
// Text v buňkách se zarovnává vlevo (výchozí stav v CSS, platí i bez JavaScriptu). Sloupec,
// ve kterém jsou jen čísla s jednotkou, se čte lépe zarovnaný vpravo, a CSS číslo nepozná.
// Komponenta proto po načtení projde tabulky v <main> a buňkám číselných sloupců včetně
// jejich záhlaví doplní `data-align="right"`. Vpravo je pak zarovnají jen styly, které atribut
// znají: `.method-data-output` v app/globals.css a `.table` v ProjectionFigure.module.css.
// Ostatní tabulky mají zarovnání zapsané ve vlastním stylu a atribut u nich nic nemění.
// První sloupec s názvy řádků zůstává vlevo. Ve srovnávací tabulce, kde čísla tvoří menšinu
// sloupců mezi větami, zůstává vlevo všechno. Popis: docs/ARCHITECTURE.md.
// Vazbu hlídá tests/styly.test.mjs.

const alignAttribute = "data-align";

// Text buňky bez odkazů na zdroj a drobných poznámek.
function cellText(cell: HTMLTableCellElement) {
  const copy = cell.cloneNode(true) as HTMLElement;
  for (const extra of copy.querySelectorAll("a.article-reference, sup, small")) extra.remove();
  return copy.textContent ?? "";
}

// Vrátí pro každý sloupec buňky těla tabulky, které v něm leží. Buňky přes víc sloupců
// se do rozhodování nepočítají, jen posouvají pořadí sloupců.
function bodyColumns(table: HTMLTableElement) {
  const found: HTMLTableCellElement[][] = [];
  const occupied: number[] = [];
  for (const body of table.tBodies) {
    for (const row of body.rows) {
      let column = 0;
      for (const cell of row.cells) {
        while ((occupied[column] ?? 0) > 0) column++;
        if (cell.rowSpan > 1) {
          for (let offset = 0; offset < cell.colSpan; offset++) occupied[column + offset] = cell.rowSpan;
        }
        if (cell.colSpan === 1) (found[column] ??= []).push(cell);
        column += cell.colSpan;
      }
      for (let index = 0; index < occupied.length; index++) {
        if (occupied[index] > 0) occupied[index]--;
      }
    }
  }
  return found;
}

function alignTable(table: HTMLTableElement) {
  const columns = Array.from(bodyColumns(table), (cells) => cells ?? []);
  const labelFirst = (columns[0] ?? []).some((cell) => cell.tagName === "TH");
  const numeric = rightAlignedColumns(columns.map((cells) => cells.map(cellText)), labelFirst);
  // Tabulku se spojenými buňkami přes řádky necháváme celou vlevo, pořadí sloupců v ní není jisté.
  const spans = table.querySelector("[rowspan]:not([rowspan='1'])");

  for (const row of table.rows) {
    let column = 0;
    for (const cell of row.cells) {
      // Řádek se spojenými buňkami zůstává vlevo.
      const simple = !spans && cell.colSpan === 1 && row.cells.length === numeric.length;
      if (simple && numeric[column]) cell.setAttribute(alignAttribute, "right");
      else cell.removeAttribute(alignAttribute);
      column += cell.colSpan;
    }
  }
}

export function TableAlign() {
  const address = usePathname();

  useEffect(() => {
    const main = document.querySelector("main");
    if (!main) return;
    for (const table of main.querySelectorAll("table")) alignTable(table);
  }, [address]);

  return null;
}
