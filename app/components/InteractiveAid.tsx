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
 * návod a popisek jsou ve statickém HTML. Do `children` patří klientský ostrov,
 * který výchozí stav vykreslí už na serveru.
 */
export function InteractiveAid({
  id,
  title,
  kind,
  instructions,
  caption,
  children,
}: {
  id: string;
  title: string;
  kind: InteractiveAidKind;
  instructions: ReactNode;
  caption: ReactNode;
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
      <figcaption>{caption}</figcaption>
    </figure>
  );
}
