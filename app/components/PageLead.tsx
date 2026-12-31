import type { ReactNode } from "react";
import { eyebrowLinks } from "../lib/sectionLinks";

// Hlavička stránky má jen štítek, nadpis a datum. Úvodní shrnutí vedle nadpisu se nezobrazuje,
// obsah patří do textu článku (viz CONTENT.md).
// Štítek článku ve tvaru „Sekce / Skupina“ se vykreslí jako odkazy: sekce vede na rozcestník,
// skupina na svůj nadpis v rozcestníku, pokud tam kotvu má. Stránky štítek dál předávají jako text.
export function PageLead({
  eyebrow,
  title,
  meta,
}: {
  eyebrow: string;
  title: string;
  meta?: ReactNode;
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
      </div>
    </section>
  );
}
