import type { Metadata } from "next";
import { PageLead } from "../components/PageLead";
import { readingSectionLabels, readingTime, resolvedReadingPaths } from "../data/readingPaths";
import { pageMetadata } from "../lib/pageMetadata";
import styles from "./page.module.css";

export const metadata: Metadata = pageMetadata({
  title: "Začněte tady",
  description: "Čtenářské cesty přes hotové články webu. Nejkratší vede od výsledku měření k důsledku, ostatní začínají u přístroje a zpracování dat.",
  path: "/zacnete-tady/",
});

function articleCount(count: number) {
  return `${count} ${count >= 2 && count <= 4 ? "články" : "článků"}`;
}

// Kroky jsou obyčejné odkazy <a>, aby stránka nepřednačítala data desítek článků najednou.
// Délky a doby čtení se počítají z app/data/articleLengths.json (200 slov za minutu).
export default function StartHerePage() {
  const paths = resolvedReadingPaths();

  return (
    <div className="page-shell">
      <PageLead eyebrow="Čtenářské cesty" title="Začněte tady" />
      <p className={styles.intro}>
        Každá cesta provede jedním tématem napříč sekcemi webu.
        Kroky na sebe navazují, každý článek ale můžete číst i samostatně.
      </p>
      <nav className={styles.overview} aria-label="Přehled cest">
        <ul>
          {paths.map(({ id, title, steps, words }) => (
            <li key={id}>
              <a href={`#${id}`}>{title}</a>
              <span className={styles.overviewMeta}>{articleCount(steps.length)}, {readingTime(words)}</span>
            </li>
          ))}
        </ul>
      </nav>
      <div className={styles.paths}>
        {paths.map(({ id, title, intro, steps, words, leadingMethods }) => (
          <section className={styles.path} id={id} key={id} aria-labelledby={`${id}-nadpis`} data-path-steps={steps.length}>
            <h2 id={`${id}-nadpis`}>{title}</h2>
            <p className={styles.pathIntro}>{intro}</p>
            <p className={styles.pathMeta} data-path-meta>
              {articleCount(steps.length)}, {readingTime(words)} čtení.
              {leadingMethods === 1 ? " Začíná měřením: první krok popisuje metodu." : null}
              {leadingMethods > 1 ? ` Začíná měřením: první ${leadingMethods} kroky popisují metody.` : null}
            </p>
            <ol className={styles.steps}>
              {steps.map((step) => (
                <li className={styles.step} key={step.href}>
                  <p className={styles.section}>{readingSectionLabels[step.section]}</p>
                  <h3><a href={step.href}>{step.title}</a></h3>
                  <p className={styles.about}>{step.about}</p>
                  <p className={styles.length} data-step-length>{readingTime(step.words)}</p>
                </li>
              ))}
            </ol>
          </section>
        ))}
      </div>
    </div>
  );
}
