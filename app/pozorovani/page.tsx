import type { Metadata } from "next";
import { DirectoryLead } from "../components/PageLead";
import { QuestionTile } from "../components/QuestionTile";
import { articleCount, CatalogGroupNav } from "../components/TopicCatalog";
import { evidenceGroups } from "../data/evidence";
import { pageMetadata } from "../lib/pageMetadata";

export const metadata: Metadata = pageMetadata({
  title: "Pozorování",
  description: "Co se na klimatu měří a co měření ukazují: teplota, srážky, oceán, led, sníh a živá příroda. S postupem měření a veřejnými daty.",
  path: "/pozorovani/",
});

export default function EvidenceIndex() {
  return (
    <div className="page-shell">
      <DirectoryLead section="pozorovani" />
      <CatalogGroupNav groups={evidenceGroups.map(({ id, title, topics }) => ({ id, title, count: topics.length }))} />
      {/* Skupiny a jejich pořadí určuje pole category v katalogu (app/data/evidence.ts).
          Název skupiny je v nadpisu, dlaždice ho proto neopakuje. */}
      <div className="mechanism-catalog">
        {evidenceGroups.map(({ id, title, topics }) => (
          <section className="mechanism-catalog__group" aria-labelledby={id} key={id}>
            <div className="mechanism-catalog__heading">
              <h2 id={id}>{title}</h2>
              <span>{articleCount(topics.length)}</span>
            </div>
            <div className="mechanism-catalog__grid">
              {topics.map((topic) => (
                <QuestionTile
                  key={topic.slug}
                  title={topic.title}
                  summary={topic.summary}
                  href={`/pozorovani/${topic.slug}/`}
                />
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
