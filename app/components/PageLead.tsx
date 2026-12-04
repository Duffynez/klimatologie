import type { ReactNode } from "react";

// Hlavička stránky má jen štítek, nadpis a datum. Úvodní shrnutí vedle nadpisu se nezobrazuje,
// obsah patří do textu článku (viz CONTENT.md).
export function PageLead({
  eyebrow,
  title,
  meta,
}: {
  eyebrow: string;
  title: string;
  meta?: ReactNode;
}) {
  return (
    <section className="page-lead">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        {meta ? <p className="page-lead__meta">{meta}</p> : null}
      </div>
    </section>
  );
}
