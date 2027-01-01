import { Children, cloneElement, isValidElement, type ReactElement, type ReactNode } from "react";
import styles from "./ConsequenceTable.module.css";

type CellProps = { children?: ReactNode; role?: string; scope?: string; "data-label"?: string };

type ConsequenceTableProps = {
  /** Kotva popisku, na kterou tabulka odkazuje v `aria-describedby`. */
  noteId: string;
  caption: ReactNode;
  /** Názvy sloupců. Na telefonu se opakují jako popisky údajů v kartě. */
  columns: string[];
  /** Jak tabulku číst a co v ní porovnávat nelze. */
  note: ReactNode;
  /** Řádky `<tr>` s buňkou `<th scope="row">` a buňkami `<td>` v pořadí sloupců. */
  children: ReactNode;
};

/**
 * Srovnávací tabulka s větami v buňkách. Na telefonu se z každého řádku stane karta: nahoře název
 * řádku, pod ním údaje s názvem sloupce. Změna zobrazení na blok by v některých prohlížečích
 * tabulku čtečkám schovala, proto mají prvky role zapsané výslovně.
 */
export function ConsequenceTable({ noteId, caption, columns, note, children }: ConsequenceTableProps) {
  const rows = Children.toArray(children).filter((row) => isValidElement(row)) as ReactElement<CellProps>[];

  return (
    <figure className={`method-data-output ${styles.comparison}`}>
      <div className="method-data-output__table-wrap">
        <table role="table" aria-describedby={noteId}>
          <caption>{caption}</caption>
          <thead role="rowgroup">
            <tr role="row">
              {columns.map((column) => <th key={column} scope="col" role="columnheader">{column}</th>)}
            </tr>
          </thead>
          <tbody role="rowgroup">
            {rows.map((row) => cloneElement(row, { role: "row" }, (
              Children.toArray(row.props.children).filter((cell) => isValidElement(cell)) as ReactElement<CellProps>[]
            ).map((cell, index) => cloneElement(cell, cell.type === "th"
              ? { role: "rowheader" }
              : { role: "cell", "data-label": columns[index] }))))}
          </tbody>
        </table>
      </div>
      <figcaption id={noteId}>{note}</figcaption>
    </figure>
  );
}
