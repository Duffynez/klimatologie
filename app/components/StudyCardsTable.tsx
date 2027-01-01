import { Children, cloneElement, Fragment, isValidElement, type ReactElement, type ReactNode } from "react";
import styles from "./ProjectionFigure.module.css";

// Srovnávací tabulka studií v Projekcích. Na počítači je to běžná tabulka, na telefonu se každá
// studie vykreslí jako karta s řádky „název sloupce, hodnota“, takže se nic neposouvá do stran.
//
// Dovnitř patří obyčejné <caption>, <thead> a <tbody>. Komponenta každé buňce doplní
// `data-label` s názvem sloupce z hlavičky, který na kartě ukáže CSS (.studyCards). Zobrazení
// jinak než tabulkou ruší v prohlížečích význam tabulky pro čtečky, proto prvky dostávají
// i odpovídající role ARIA. Sloupec „Výsledek“ stojí hned za názvem studie (PROJECTIONS.md, oddíl 7).

type AnyElement = ReactElement<Record<string, unknown> & { children?: ReactNode }>;

function elements(children: ReactNode): AnyElement[] {
  return Children.toArray(children).flatMap((child) => {
    if (!isValidElement(child)) return [];
    const element = child as AnyElement;
    return element.type === Fragment ? elements(element.props.children) : [element];
  });
}

function plainText(node: ReactNode): string {
  return Children.toArray(node).map((child) => {
    if (typeof child === "string" || typeof child === "number") return String(child);
    return isValidElement(child) ? plainText((child as AnyElement).props.children) : "";
  }).join("").replace(/\s+/g, " ").trim();
}

export function StudyCardsTable({ children }: { children: ReactNode }) {
  const parts = elements(children);
  const head = parts.find((part) => part.type === "thead");
  const labels = elements(head?.props.children).flatMap((row) => elements(row.props.children))
    .map((cell) => plainText(cell.props.children));

  const headRow = (row: AnyElement) => cloneElement(row, { role: "row" }, elements(row.props.children).map((cell) => (
    cloneElement(cell, { role: "columnheader" })
  )));
  const bodyRow = (row: AnyElement) => cloneElement(row, { role: "row" }, elements(row.props.children).map((cell, index) => (
    cell.type === "th"
      ? cloneElement(cell, { role: "rowheader" })
      : cloneElement(cell, { role: "cell", "data-label": labels[index] }, <span>{cell.props.children}</span>)
  )));

  return (
    <div className={styles.tableScroll}>
      <table role="table" className={`${styles.table} ${styles.studyTable} ${styles.studyCards}`}>
        {parts.map((part) => (part.type === "caption" ? part : cloneElement(part, { role: "rowgroup" },
          elements(part.props.children).map(part.type === "thead" ? headRow : bodyRow))))}
      </table>
    </div>
  );
}
