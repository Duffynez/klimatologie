import { consequenceAreas } from "../data/consequences";
import { evidenceGroups } from "../data/evidence";
import { methodCategories } from "../data/methods";
import { projectionCategories } from "../data/projections";
import { groupAnchor } from "./groupAnchor";

// Sekce, jejichž články mají štítek ve tvaru „Sekce / Skupina“, s adresou rozcestníku
// a s kotvami skupin, které rozcestník opravdu obsahuje. Mechanismy mají v rozcestníku
// jiné dělení (Hlavní a Další otázky), jejich oblast proto zůstává ve štítku textem.
const byTitle = (titles: readonly string[]) => new Map(titles.map((title) => [title, groupAnchor(title)]));

const sections: Record<string, { href: string; groups: Map<string, string> }> = {
  "Pozorování": { href: "/pozorovani/", groups: new Map(evidenceGroups.map(({ title, id }) => [title, id])) },
  "Metody": { href: "/metody/", groups: byTitle(methodCategories) },
  "Mechanismy": { href: "/mechanismy/", groups: new Map() },
  "Projekce": { href: "/projekce/", groups: byTitle(projectionCategories) },
  "Důsledky": {
    href: "/dusledky/",
    groups: new Map(consequenceAreas.flatMap((area) => [
      [area.title, area.id] as const,
      ...area.groups.map((group) => [group.title, group.id] as const),
    ])),
  },
};

export type EyebrowLinks = {
  section: string;
  sectionHref: string;
  group: string;
  groupHref?: string;
};

// Rozloží štítek článku na sekci a skupinu. Pro jiný štítek, například samotný název sekce
// na rozcestníku, vrací null a štítek zůstane prostým textem.
export function eyebrowLinks(eyebrow: string): EyebrowLinks | null {
  const separator = eyebrow.indexOf(" / ");
  if (separator < 0) return null;
  const section = eyebrow.slice(0, separator);
  const group = eyebrow.slice(separator + 3);
  const target = sections[section];
  if (!target) return null;
  const anchor = target.groups.get(group);
  return { section, sectionHref: target.href, group, groupHref: anchor ? `${target.href}#${anchor}` : undefined };
}
