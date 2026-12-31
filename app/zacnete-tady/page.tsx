import type { Metadata } from "next";
import { PageLead } from "../components/PageLead";
import { readingPaths, readingSectionLabels, resolveReadingStep } from "../data/readingPaths";
import { pageMetadata } from "../lib/pageMetadata";
import styles from "./page.module.css";

export const metadata: Metadata = pageMetadata({
  title: "Začněte tady",
  description: "Šest čtenářských cest přes hotové články webu. Každá vede jedním tématem od měření přes zpracování dat a vysvětlení příčin k výhledu a důsledkům.",
  path: "/zacnete-tady/",
});

// Kroky jsou obyčejné odkazy <a>, aby stránka nepřednačítala data desítek článků najednou.
export default function StartHerePage() {
  return (
    <div className="page-shell">
      <PageLead eyebrow="Čtenářské cesty" title="Začněte tady" />
      <p className={styles.intro}>
        Každá cesta provede jedním tématem napříč sekcemi webu. Začíná u přístroje a zpracování dat, pokračuje
        výsledkem měření a vysvětlením příčin a končí výhledem do budoucna a důsledkem pro lidi nebo přírodu.
        Kroky na sebe navazují, každý článek ale můžete číst i samostatně, cestu začít uprostřed nebo některý
        krok vynechat.
      </p>
      <nav className={styles.overview} aria-label="Přehled cest">
        {readingPaths.map(({ id, title }) => (
          <a href={`#${id}`} key={id}>{title}</a>
        ))}
      </nav>
      <div className={styles.paths}>
        {readingPaths.map(({ id, title, intro, steps }) => (
          <section className={styles.path} id={id} key={id} aria-labelledby={`${id}-nadpis`}>
            <h2 id={`${id}-nadpis`}>{title}</h2>
            <p className={styles.pathIntro}>{intro}</p>
            <ol className={styles.steps}>
              {steps.map((step) => {
                const { title: articleTitle, href } = resolveReadingStep(step);
                return (
                  <li className={styles.step} key={href}>
                    <p className={styles.section}>{readingSectionLabels[step.section]}</p>
                    <h3><a href={href}>{articleTitle}</a></h3>
                    <p className={styles.about}>{step.about}</p>
                  </li>
                );
              })}
            </ol>
          </section>
        ))}
      </div>
    </div>
  );
}
