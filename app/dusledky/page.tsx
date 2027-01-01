import type { Metadata } from "next";
import { DirectoryLead } from "../components/PageLead";
import { QuestionTile } from "../components/QuestionTile";
import { articleCount, CatalogGroupNav } from "../components/TopicCatalog";
import { consequenceAreas, legacyTopicIds } from "../data/consequences";
import { LocalFragmentNavigation } from "./LocalFragmentNavigation";
import styles from "./page.module.css";
import { pageMetadata } from "../lib/pageMetadata";

export const metadata: Metadata = pageMetadata({
  title: "Důsledky změny klimatu",
  description: "Vedra a zdraví, voda v české krajině, úroda a živá příroda. Souvislosti s měřením klimatu a příklady z výzkumu.",
  path: "/dusledky/",
});

export default function ConsequencesPage() {
  const areas = consequenceAreas.map((area) => ({
    ...area,
    count: area.groups.reduce((count, group) => count + group.topics.length, 0),
  }));
  // Starší adresy /dusledky/#id a /dusledky/#tema-id sloučených témat vedou na dlaždici nástupnického článku.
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
      <DirectoryLead section="dusledky" />
      <CatalogGroupNav groups={areas} />

      <div id="tematicke-okruhy" className={`mechanism-catalog ${styles.directory}`}>
        {areas.map((area) => (
          <section className="mechanism-catalog__group" aria-labelledby={area.id} key={area.id}>
            <div className="mechanism-catalog__heading">
              <h2 id={area.id} tabIndex={-1}>{area.title}</h2>
              <span>{articleCount(area.count)}</span>
            </div>
            <div className="mechanism-catalog__grid">
              {/* Dlaždice nese kotvu tema-id, na kterou se vrací odkaz pod článkem. Kotva id na jejím odkazu
                  zachytí starší adresy /dusledky/#id, které dřív otevíraly kartu tématu. */}
              {area.groups.flatMap((group) => group.topics.map((topic, index) => (
                <QuestionTile
                  key={topic.id}
                  id={`tema-${topic.id}`}
                  linkId={topic.id}
                  title={topic.title}
                  summary={topic.question ?? topic.description}
                  category={group.title}
                  categoryId={index === 0 ? group.id : undefined}
                  href={topic.articleHref}
                />
              )))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
