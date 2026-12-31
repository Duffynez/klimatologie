import { sourceById } from "../data/sources";

// Citační odkaz je obyčejný odkaz, ne komponenta Link. Link by při zobrazení
// i při kliknutí stahoval data celé knihovny zdrojů (zdroje.rsc, asi 400 kB
// po kompresi). Viz docs/ARCHITECTURE.md, oddíl Odkazy bez přednačítání.
export function Citation({ id }: { id: string }) {
  const source = sourceById(id);

  if (!source) {
    return <span className="citation citation--missing">[chybějící zdroj: {id}]</span>;
  }

  return (
    <a
      className={`citation citation--${source.category}`}
      href={`/zdroje/#${source.id}`}
      title={`${source.author} (${source.yearLabel ?? source.year})`}
    >
      [{source.citationLabel ?? `${source.author.split(" ").at(-1)} ${source.year}`}]
    </a>
  );
}
