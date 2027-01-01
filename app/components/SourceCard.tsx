import type { Source } from "../data/sources";
import { sourceActions, sourceKind, sourceKindLabels, sourceTypeDetail, sourceYearText } from "./sourcePresentation";

// Karta jednoho zdroje. Typ, rok a tlačítka sjednocuje sourcePresentation.ts, katalog se nemění.
// Značku <article> s třídou a id čte po sestavení scripts/finish-build.mjs, proto má jen tyto dva atributy
// a odkazy začínají atributem href. Značky jsou úsporné, protože celý katalog je ve stránce i pro čtení
// bez JavaScriptu. Šipku a slova „otevře se v nové kartě“ u tlačítek doplňuje CSS (globals.css).
export function SourceCard({ source }: { source: Source }) {
  const typeDetail = sourceTypeDetail(source);

  return (
    <article className={`source-card source-card--${source.category}`} id={source.id}>
      <div className="source-card__meta">
        <span className="source-card__category">{sourceKindLabels[sourceKind(source)]}</span>
        <time dateTime={`${source.year}`}>{sourceYearText(source)}</time>
      </div>
      <div className="source-card__body">
        <h2>{source.title}</h2>
        <p className="source-card__author">{source.author}</p>
        {typeDetail ? <p className="source-card__type">{typeDetail}</p> : null}
        <p className="source-card__publication">{source.publication}</p>
      </div>
      <div className="source-card__actions">
        {sourceActions(source).map((action) => (
          <a href={action.href} key={action.href} className={action.primary ? "is-primary" : undefined} title={action.original ?? undefined} target="_blank" rel="noreferrer">
            {action.label}
            {action.note ? <small>{action.note}</small> : null}
          </a>
        ))}
      </div>
    </article>
  );
}
