import type { ReactNode } from "react";
import styles from "./InteractiveAid.module.css";

export type InteractiveAidKind = "data" | "model" | "example";

const kindLabels: Record<InteractiveAidKind, string> = {
  data: "Naměřená data",
  model: "Zjednodušený model",
  example: "Vymyšlený příklad",
};

/**
 * Společný rámec interaktivní pomůcky. Serverová komponenta: nadpis, štítek druhu,
 * návod, popisek a rozbalovací postup jsou ve statickém HTML. Do `children` patří
 * klientský ostrov, který výchozí stav vykreslí už na serveru (rozvržení AidLayout.tsx).
 * `caption` říká, co graf ukazuje a jak ho číst. Výpočet, parametry, předpoklady, zdroje,
 * soubory a licence patří do `method`.
 */
export function InteractiveAid({
  id,
  title,
  kind,
  instructions,
  caption,
  method,
  children,
}: {
  id: string;
  title: string;
  kind: InteractiveAidKind;
  instructions: ReactNode;
  caption: ReactNode;
  method: ReactNode;
  children: ReactNode;
}) {
  return (
    <figure className={`article-figure light-island ${styles.aid}`} id={id} data-interactive-aid={kind} aria-labelledby={`${id}-nadpis`}>
      <div className={styles.header}>
        <p className={styles.eyebrow}>Vyzkoušejte si</p>
        <h4 className={styles.title} id={`${id}-nadpis`}>{title}</h4>
        <p className={`${styles.kind} ${styles[`kind_${kind}`]}`}><span className={styles.kindPrefix}>Druh pomůcky: </span>{kindLabels[kind]}</p>
      </div>
      <p className={styles.instructions}>{instructions}</p>
      <div className={styles.body}>{children}</div>
      <figcaption>
        {caption}
        <details className={styles.method} data-aid-method="">
          <summary>Jak pomůcka počítá</summary>
          <div className={styles.methodBody}>{method}</div>
        </details>
      </figcaption>
    </figure>
  );
}
