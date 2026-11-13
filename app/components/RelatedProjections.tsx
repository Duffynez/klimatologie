import { modelEvaluationReferences, projectionGroups } from "../data/projections";

export function RelatedProjections({
  section,
  slug,
}: {
  section: "observations" | "mechanisms";
  slug: string;
}) {
  const topics = projectionGroups.flatMap(({ topics }) =>
    topics.filter((topic) => topic[section]?.some((reference) => reference.slug === slug)),
  );
  const showGuide = modelEvaluationReferences[section].some((reference) => reference.slug === slug);

  if (topics.length === 0 && !showGuide) {
    return null;
  }

  return (
    <aside className="article-projections" aria-labelledby="navazujici-projekce">
      <h2 id="navazujici-projekce">Navazující projekce</h2>
      <ul>
        {topics.map(({ id, title }) => (
          <li key={id}><a className="text-link" href={`/projekce/#${id}`}>{title}</a></li>
        ))}
        {showGuide && (
          <li><a className="text-link" href="/projekce/#overovani-modelu">Jak se modely ověřují</a></li>
        )}
      </ul>
    </aside>
  );
}
