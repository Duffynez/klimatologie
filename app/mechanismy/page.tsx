import type { Metadata } from "next";
import { DirectoryLead } from "../components/PageLead";
import { QuestionTile } from "../components/QuestionTile";
import { articleCount, CatalogGroupNav } from "../components/TopicCatalog";
import { climateMechanisms, mechanismCategories } from "../data/mechanisms";
import { groupAnchor } from "../lib/groupAnchor";
import { pageMetadata } from "../lib/pageMetadata";

export const metadata: Metadata = pageMetadata({
  title: "Mechanismy klimatu",
  description: "Přehled fyzikálních, chemických a biologických mechanismů a důkazů, které mezi vysvětleními rozlišují.",
  path: "/mechanismy/",
});

// Skupiny podle tématu, stejně jako v ostatních sekcích. Hlavní otázky (isMainQuestion) stojí
// ve skupině první a dlaždice je označuje štítkem.
const questionGroups = mechanismCategories
  .map((title) => {
    const inGroup = climateMechanisms.filter((mechanism) => mechanism.category === title);
    return {
      id: groupAnchor(title),
      title,
      mechanisms: [...inGroup.filter((mechanism) => mechanism.isMainQuestion), ...inGroup.filter((mechanism) => !mechanism.isMainQuestion)],
    };
  })
  .filter(({ mechanisms }) => mechanisms.length > 0);

export default function MechanismsPage() {
  return (
    <div className="page-shell">
      <DirectoryLead section="mechanismy" />
      <CatalogGroupNav groups={questionGroups.map(({ id, title, mechanisms }) => ({ id, title, count: mechanisms.length }))} />

      <div className="mechanism-catalog">
        {questionGroups.map(({ id, title, mechanisms }) => (
          <section className="mechanism-catalog__group" aria-labelledby={id} key={id}>
            <div className="mechanism-catalog__heading">
              <h2 id={id}>{title}</h2>
              <span>{articleCount(mechanisms.length)}</span>
            </div>
            <div className="mechanism-catalog__grid">
              {mechanisms.map((mechanism) => (
                <QuestionTile
                  key={mechanism.slug}
                  title={mechanism.title}
                  summary={mechanism.cardSummary}
                  category={mechanism.isMainQuestion ? "Hlavní otázka" : undefined}
                  href={`/mechanismy/${mechanism.slug}/`}
                >
                  {mechanism.observations?.length ? (
                    <div className="mechanism-tile__observations">
                      <p className="mechanism-tile__observation-label">Vysvětluje pozorování</p>
                      <ul>
                        {mechanism.observations.map(({ href, label }) => (
                          <li key={href}><a className="text-link" href={href}>{label}</a></li>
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
