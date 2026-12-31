import type { ReactNode } from "react";
import { sourceById } from "../data/sources";

// Citační odkaz je obyčejný odkaz, ne komponenta Link. Link by při zobrazení
// i při kliknutí stahoval data celé knihovny zdrojů (zdroje.rsc, asi 400 kB
// po kompresi). Viz docs/ARCHITECTURE.md, oddíl Přednačítání odkazů.
export function SourceLink({ id, children }: { id: string; children: ReactNode }) {
  const source = sourceById(id);

  if (!source) {
    return <span className="citation citation--missing">[chybějící zdroj: {id}]</span>;
  }

  return (
    <a
      className={`article-reference article-reference--${source.category}`}
      href={`/zdroje/#${source.id}`}
      title={`${source.author} (${source.yearLabel ?? source.year}): ${source.title}`}
    >
      {children}
    </a>
  );
}
