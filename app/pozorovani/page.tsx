import type { Metadata } from "next";
import { PageLead } from "../components/PageLead";
import { QuestionTile } from "../components/QuestionTile";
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
      <PageLead eyebrow="Co pozorujeme" title="Měřitelné stopy změny klimatu." />
      {/* Skupiny a jejich pořadí určuje krajina na úvodní stránce (app/data/landscape.ts).
          Název skupiny je v nadpisu, dlaždice ho proto neopakuje. */}
      <div className="mechanism-catalog">
        {evidenceGroups.map(({ id, title, topics }) => (
          <section className="mechanism-catalog__group" aria-labelledby={id} key={id}>
            <div className="mechanism-catalog__heading">
              <h2 id={id}>{title}</h2>
              <span>{topics.length}</span>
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
