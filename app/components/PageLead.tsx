import type { ReactNode } from "react";
import { siteSection, type SiteSectionKey } from "../data/sections";
import { eyebrowLinks } from "../lib/sectionLinks";

// Hlavička článku má jen štítek, nadpis a datum. Úvodní shrnutí vedle nadpisu se u článku nezobrazuje,
// obsah patří do textu článku (viz CONTENT.md). Rozcestník sekce článek není: pod nadpisem má jednu
// větu o sekci a řádek s pořadím sekcí, viz DirectoryLead níže.
// Štítek článku ve tvaru „Sekce / Skupina“ se vykreslí jako odkazy: sekce vede na rozcestník,
// skupina na svůj nadpis v rozcestníku, pokud tam kotvu má. Stránky štítek dál předávají jako text.
export function PageLead({
  eyebrow,
  title,
  meta,
  children,
}: {
  eyebrow: string;
  title: string;
  meta?: ReactNode;
  children?: ReactNode;
}) {
  const links = eyebrowLinks(eyebrow);

  return (
    <section className="page-lead">
      <div>
        <p className="eyebrow">
          {links ? (
            <>
              <a href={links.sectionHref}>{links.section}</a>
              {" / "}
              {links.groupHref ? <a href={links.groupHref}>{links.group}</a> : links.group}
            </>
          ) : eyebrow}
        </p>
        <h1>{title}</h1>
        {meta ? <p className="page-lead__meta">{meta}</p> : null}
        {children}
      </div>
    </section>
  );
}

// Pořadí, ve kterém na sebe sekce navazují. Stejné pořadí má hlavní menu i úvodní stránka.
const sectionOrder: SiteSectionKey[] = ["pozorovani", "metody", "mechanismy", "projekce", "dusledky"];

// Hlavička rozcestníku sekce. Štítek je vždy název sekce, nadpis otázka sekce a pod ním jedna věta
// o sekci, všechno ze seznamu v app/data/sections.ts. Řádek pod větou ukazuje pořadí pěti sekcí
// a vyznačuje tu aktuální. Výběr uvnitř sekce (území v Projekcích) se předává jako `selection`
// a doplní štítek na „Sekce / Výběr“.
export function DirectoryLead({ section, selection }: { section: SiteSectionKey; selection?: string }) {
  const { name, question, description } = siteSection(section);

  return (
    <PageLead eyebrow={selection ? `${name} / ${selection}` : name} title={question}>
      <p className="page-lead__description">{description}</p>
      <nav className="section-order" aria-label="Pořadí sekcí">
        <ol>
          {sectionOrder.map((key) => {
            const item = siteSection(key);
            return (
              <li key={key}>
                <a href={item.href} aria-current={key !== section ? undefined : selection ? "true" : "page"}>{item.name}</a>
              </li>
            );
          })}
        </ol>
      </nav>
    </PageLead>
  );
}
