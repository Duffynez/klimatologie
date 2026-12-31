import type { Metadata } from "next";
import Link from "next/link";
import { PageLead } from "../components/PageLead";
import { QuestionTile } from "../components/QuestionTile";
import { climateMechanisms } from "../data/mechanisms";
import { pageMetadata } from "../lib/pageMetadata";

export const metadata: Metadata = pageMetadata({
  title: "Mechanismy klimatu",
  description: "Přehled fyzikálních, chemických a biologických mechanismů a důkazů, které mezi vysvětleními rozlišují.",
  path: "/mechanismy/",
});

const questionGroups = [
  {
    id: "hlavni-otazky",
    title: "Hlavní otázky",
    mechanisms: climateMechanisms.filter((mechanism) => mechanism.isMainQuestion),
  },
  {
    id: "dalsi-otazky",
    title: "Další otázky",
    mechanisms: climateMechanisms.filter((mechanism) => !mechanism.isMainQuestion),
  },
];

export default function MechanismsPage() {
  return (
    <div className="page-shell">
      <PageLead eyebrow="Mechanismy" title="Proč se pozorované změny dějí?" />

      <div className="mechanism-catalog">
        {questionGroups.map(({ id, title, mechanisms }) => (
          <section className="mechanism-catalog__group" aria-labelledby={id} key={id}>
            <div className="mechanism-catalog__heading">
              <h2 id={id}>{title}</h2>
              <span>{mechanisms.length}</span>
            </div>
            <div className="mechanism-catalog__grid">
              {mechanisms.map((mechanism) => (
                <QuestionTile
                  key={mechanism.slug}
                  title={mechanism.title}
                  summary={mechanism.cardSummary}
                  category={mechanism.category}
                  href={`/mechanismy/${mechanism.slug}/`}
                >
                  {mechanism.observations?.length ? (
                    <div className="mechanism-tile__observations">
                      <p className="mechanism-tile__observation-label">Pozorování</p>
                      <ul>
                        {mechanism.observations.map(({ href, label }) => (
                          <li key={href}><Link className="text-link" href={href}>{label}</Link></li>
                        ))}
                      </ul>
                    </div>
                  ) : null}
                </QuestionTile>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
