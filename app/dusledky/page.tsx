import type { Metadata } from "next";
import Link from "next/link";
import { PageLead } from "../components/PageLead";
import { QuestionTile } from "../components/QuestionTile";
import { SourceLink } from "../components/SourceLink";
import { consequenceAreas, legacyTopicIds, type ConsequenceTopic } from "../data/consequences";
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
  const legacyScript = `
    (() => {
      const legacy = ${JSON.stringify(legacyTopicIds)};
      const [, prefix, id] = location.hash.match(/^#(tema-)?(.+)$/) ?? [];
      if (id && legacy[id]) location.replace("#" + (prefix ?? "") + legacy[id]);
    })();
  `;

  return (
    <div className={`page-shell ${styles.page}`}>
      <LocalFragmentNavigation markerId="tematicke-okruhy" />
      <script dangerouslySetInnerHTML={{ __html: legacyScript }} />
      <PageLead eyebrow="Lidé a příroda" title="Důsledky změny klimatu">
        <nav className="mechanism-catalog__nav" aria-label="Oblasti důsledků">
          {consequenceAreas.map(({ id, title }) => (
            <a className="text-link" href={`#${id}`} key={id}>{title}</a>
          ))}
        </nav>
      </PageLead>

      {topics.map((topic) => <TopicDetail key={topic.id} topic={topic} />)}

      <div id="tematicke-okruhy" className={`mechanism-catalog ${styles.directory}`}>
        {consequenceAreas.map((area) => (
          <section className="mechanism-catalog__group" aria-labelledby={area.id} key={area.id}>
            <div className="mechanism-catalog__heading">
              <h2 id={area.id} tabIndex={-1}>{area.title}</h2>
              <span>{area.groups.reduce((count, group) => count + group.topics.length, 0)}</span>
            </div>
            <div className="mechanism-catalog__grid">
              {area.groups.flatMap((group) => group.topics.map((topic, index) => (
                <QuestionTile
                  key={topic.id}
                  id={`tema-${topic.id}`}
                  title={topic.title}
                  summary={topic.question ?? topic.description}
                  category={group.title}
                  categoryId={index === 0 ? group.id : undefined}
                  href={topic.articleHref ?? `#${topic.id}`}
                />
              )))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
