import type { ReactNode } from "react";
import styles from "./HypothesisDiagram.module.css";

export type MechanismHypothesis = {
  id: string;
  name: string;
  prediction: string;
  test: string;
  observation: string;
  verdict: string;
  explanation: string;
  state: "rejected" | "insufficient" | "unresolved" | "supported";
};

type Props = {
  hypotheses: readonly MechanismHypothesis[];
  captionId: string;
  caption: ReactNode;
  context?: ReactNode;
  /** Jak článek porovnávané části nazývá, v jednotném čísle: „Hypotéza“, „Proces“, „Příspěvek“. */
  label?: string;
};

/**
 * Přehled hypotéz. Hodnocení stojí ve zdroji hned za názvem. Na telefonu tak zůstává vidět i bez
 * rozbalení podrobností, na široké obrazovce ho mřížka posune na konec řádku za výsledek testů.
 */
export function HypothesisDiagram({ hypotheses, captionId, caption, context, label = "Hypotéza" }: Props) {
  if (hypotheses.length < 1 || hypotheses.length > 3) {
    throw new Error("HypothesisDiagram requires one to three hypotheses.");
  }

  return (
    <>
      <p className={styles.guide}>
        Diagram porovnává očekávané výsledky zkoušek s tím, co vědci zjistili.
        Předpověď tu říká, co by měla měření nebo výpočty ukázat, pokud vysvětlení platí.
        Hodnocení shrnuje, jak vysvětlení ve zkouškách obstálo.
        Název vede k příslušnému příběhu.
      </p>
      {context}
      <figure className={styles.diagram} aria-labelledby={captionId}>
        <ol className={styles.branches}>
          {hypotheses.map((hypothesis, index) => (
            <li className={styles.branch} key={hypothesis.id}>
              <a className={styles.title} href={`#${hypothesis.id}`}>
                <span className={styles.number} aria-hidden="true">{index + 1}</span>
                <span className={styles.name}>{hypothesis.name}</span>
                <span className={styles.read}>Přečíst příběh ↓</span>
              </a>
              <div className={styles.body}>
                <dl className={`${styles.step} ${styles.verdict} ${styles[hypothesis.state]}`}>
                  <dt>Dnešní hodnocení</dt>
                  <dd><strong>{hypothesis.verdict}</strong><span>{hypothesis.explanation}</span></dd>
                </dl>
                <details className={styles.more}>
                  <summary>Předpověď, test a výsledek</summary>
                  <dl className={styles.steps}>
                    <div className={styles.step}>
                      <dt>Rozlišující předpověď</dt>
                      <dd>{hypothesis.prediction}</dd>
                    </div>
                    <div className={styles.step}>
                      <dt>{label === "Hypotéza" ? "Jak hypotézu testujeme" : "Jak to testujeme"}</dt>
                      <dd>{hypothesis.test}</dd>
                    </div>
                    <div className={styles.step}>
                      <dt>Výsledek testů</dt>
                      <dd>{hypothesis.observation}</dd>
                    </div>
                  </dl>
                </details>
              </div>
            </li>
          ))}
        </ol>
        <figcaption id={captionId}>{caption}</figcaption>
      </figure>
    </>
  );
}
