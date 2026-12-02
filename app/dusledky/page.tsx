import type { Metadata } from "next";
import Link from "next/link";
import { PageLead } from "../components/PageLead";
import { SourceLink } from "../components/SourceLink";
import { consequenceAreas, type ConsequenceTopic } from "../data/consequences";
import { LocalFragmentNavigation } from "./LocalFragmentNavigation";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Důsledky změny klimatu",
  description: "Vedra a zdraví, voda v české krajině, úroda a živá příroda. Souvislosti s měřením klimatu a příklady z výzkumu.",
};

function TopicDetail({ topic }: { topic: ConsequenceTopic }) {
  const { study } = topic;
  return (
    <article id={topic.id} className={styles.detail} tabIndex={-1} aria-labelledby={`otazka-${topic.id}`}>
      <a className={styles.back} href={`#tema-${topic.id}`}>
        <span aria-hidden="true">←</span> Zpět na přehled témat
      </a>
      <h2 id={`otazka-${topic.id}`}>{topic.title}</h2>
      <p>{topic.question && `${topic.question} `}{topic.description}</p>
      {topic.articleHref && (
        <p><a className="text-link" href={topic.articleHref}>Přečíst celý článek „{topic.title}“</a></p>
      )}
      {study && (
        <div className={styles.study}>
          <h3>{study.title}</h3>
          <p>{study.summary}</p>
          <ul className={styles.sources} aria-label="Prameny a data" role="list">
            {study.sources.map(({ id, label }) => (
              <li key={id}><SourceLink id={id}>{label}</SourceLink></li>
            ))}
          </ul>
        </div>
      )}
      <dl className={styles.related}>
        <div>
          <dt>Pozorování</dt>
          <dd><Link className="text-link" href={topic.observation.href}>{topic.observation.label}</Link></dd>
        </div>
        <div>
          <dt>Mechanismus</dt>
          <dd><Link className="text-link" href={topic.mechanism.href}>{topic.mechanism.label}</Link></dd>
        </div>
      </dl>
    </article>
  );
}

export default function ConsequencesPage() {
  const topics = consequenceAreas.flatMap((area) => area.groups.flatMap((group) => group.topics));

  return (
    <div className={`page-shell ${styles.page}`}>
      <LocalFragmentNavigation markerId="tematicke-okruhy" />
      <PageLead eyebrow="Lidé a příroda" title="Důsledky změny klimatu" />

      {topics.map((topic) => <TopicDetail key={topic.id} topic={topic} />)}

      <div id="tematicke-okruhy" className={styles.directory}>
        <nav className={styles.shortcuts} aria-label="Oblasti důsledků">
          {consequenceAreas.map((area) => (
            <a key={area.id} href={`#${area.id}`} data-area={area.id} aria-labelledby={`vyber-${area.id}`}>
              <span className={styles.areaTitle} id={`vyber-${area.id}`}>{area.title}</span>
              <span className={styles.areaGroups}>{area.groups.map((group) => group.title).join(" · ")}</span>
              <span className={styles.jumpArrow} aria-hidden="true">↓</span>
            </a>
          ))}
        </nav>
        {consequenceAreas.map((area) => (
          <section className={styles.area} aria-labelledby={area.id} data-area={area.id} key={area.id}>
            <div className="method-catalog__heading">
              <h2 id={area.id} tabIndex={-1}>{area.title}</h2>
            </div>
            {area.groups.map((group) => (
              <div className={styles.group} key={group.id}>
                <h3 id={group.id} tabIndex={-1}>{group.title}</h3>
                <ul className={styles.tiles} role="list">
                  {group.topics.map((topic) => (
                    <li key={topic.id}>
                      <a
                        className={`method-tile ${styles.tile}`}
                        id={`tema-${topic.id}`}
                        href={topic.articleHref ?? `#${topic.id}`}
                        aria-labelledby={`karta-${topic.id} akce-${topic.id}`}
                      >
                        <h4 id={`karta-${topic.id}`}>{topic.title}</h4>
                        <p>{topic.question ?? topic.description}</p>
                        <span className={styles.action} id={`akce-${topic.id}`}>
                          {topic.articleHref ? "Přečíst článek" : "Otevřít téma"} <span aria-hidden="true">→</span>
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </section>
        ))}
      </div>
    </div>
  );
}
