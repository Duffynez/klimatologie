import type { ReactNode } from "react";
import { groupAnchor } from "../lib/groupAnchor";

type CatalogTopic = {
  slug: string;
  title: string;
  summary: string;
  category: string;
};

type TopicCatalogProps<T extends CatalogTopic> = {
  basePath: string;
  categories: readonly string[];
  topics: readonly T[];
  isVisible?: (topic: T) => boolean;
  renderLabel?: (topic: T) => ReactNode;
};

// Počet u nadpisu skupiny slovy: 1 článek, 2 až 4 články, jinak článků.
export function articleCount(count: number) {
  if (count === 1) return "1 článek";
  return `${count} ${count >= 2 && count <= 4 ? "články" : "článků"}`;
}

export type CatalogGroupLink = { id: string; title: string; count: number };

// Řádek odkazů na skupiny rozcestníku s počty článků. Stojí pod hlavičkou stránky
// a vede na kotvy nadpisů skupin.
export function CatalogGroupNav({ groups }: { groups: readonly CatalogGroupLink[] }) {
  if (groups.length < 2) return null;
  return (
    <nav className="mechanism-catalog__nav catalog-group-nav" aria-label="Skupiny článků">
      {groups.map(({ id, title, count }) => (
        <a href={`#${id}`} key={id}>
          <span className="catalog-group-nav__title">{title}</span> <span className="catalog-group-nav__count">{count}</span>
        </a>
      ))}
    </nav>
  );
}

export function TopicCatalog<T extends CatalogTopic>({ basePath, categories, topics, isVisible, renderLabel }: TopicCatalogProps<T>) {
  const groups = categories
    .map((category) => ({
      category,
      id: groupAnchor(category),
      group: topics.filter((topic) => topic.category === category && (!isVisible || isVisible(topic))),
    }))
    .filter(({ group }) => group.length > 0);

  return (
    <>
      <CatalogGroupNav groups={groups.map(({ category, id, group }) => ({ id, title: category, count: group.length }))} />
      <div className="method-catalog">
        {groups.map(({ category, id, group }) => (
          <section className="method-catalog__group" aria-labelledby={id} key={category}>
            <div className="method-catalog__heading">
              <h2 id={id}>{category}</h2>
              <span>{articleCount(group.length)}</span>
            </div>
            <div className="method-catalog__grid">
              {group.map((topic) => (
                <a className="method-tile" id={topic.slug} href={`${basePath}/${topic.slug}/`} key={topic.slug}>
                  <div>
                    {renderLabel?.(topic)}
                    <h3>{topic.title}</h3>
                    <p>{topic.summary}</p>
                  </div>
                </a>
              ))}
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
