import textLinks from "./articleTextLinks.json";
import { consequenceAreas, legacyTopicIds } from "./consequences";
import { evidenceTopics } from "./evidence";
import { climateMechanisms } from "./mechanisms";
import { measurementMethods } from "./methods";
import { projectionArticleSlugs, projections } from "./projections";

// Obousměrný graf vazeb mezi hotovými články pěti sekcí. Z něj se skládá blok „Kam dál“
// na konci článku (app/components/NextSteps.tsx). Graf má dva zdroje:
//
// 1. Vazby zapsané v katalozích: pole `observation` a `mechanism` u projekcí a důsledků
//    a pole `observations` u mechanismů.
// 2. Redakční odkazy v textu článků. Ze zdrojových souborů je vytahuje
//    scripts/build-article-links.mjs do verzovaného articleTextLinks.json.
//
// Vazba zapsaná u jednoho článku se zobrazí u obou konců. Odkaz na kotvu oddílu se počítá
// jako vazba na celý článek. Graf neobsahuje žádnou vazbu, která není v katalogu ani v textu.

export type ArticleSection = "metody" | "pozorovani" | "mechanismy" | "projekce" | "dusledky";

/** Pořadí skupin v bloku: stejné jako pořadí kroků na stránce Začněte tady. */
const sectionOrder: ArticleSection[] = ["metody", "pozorovani", "mechanismy", "projekce", "dusledky"];

/** Štítek skupiny, která vede do jiné sekce. */
const chainLabels: Record<ArticleSection, string> = {
  metody: "Jak se to měří",
  pozorovani: "Co se změnilo",
  mechanismy: "Proč se to děje",
  projekce: "Co bude dál",
  dusledky: "Co to znamená",
};

/** Štítek skupiny s články stejné sekce. Stojí v bloku vždy poslední. */
const sameSectionLabels: Record<ArticleSection, string> = {
  metody: "Související metody",
  pozorovani: "Související pozorování",
  mechanismy: "Související mechanismy",
  projekce: "Související projekce",
  dusledky: "Související důsledky",
};

/** Nejvyšší počet odkazů v jedné skupině. */
export const nextStepsGroupLimit = 4;

type Article = { href: string; section: ArticleSection; title: string; position: number };
/** `order` uvádí pro každý konec vazby, kolikátý v pořadí je odkaz v jeho textu. */
type Edge = { catalogue: boolean; order: Map<string, number> };

export type NextStepsGroup = {
  section: ArticleSection;
  label: string;
  links: { href: string; title: string }[];
};

const consequenceTopics = consequenceAreas
  .flatMap((area) => area.groups.flatMap((group) => group.topics))
  .filter((topic) => topic.articleHref);

// Hotové články podle adresy s koncovým lomítkem. Pořadí odpovídá pořadí v katalogu.
const articles = new Map<string, Article>();
function addArticle(section: ArticleSection, slug: string, title: string) {
  const href = `/${section}/${slug}/`;
  articles.set(href, { href, section, title, position: articles.size });
}
measurementMethods.forEach((topic) => addArticle("metody", topic.slug, topic.title));
evidenceTopics.forEach((topic) => addArticle("pozorovani", topic.slug, topic.title));
climateMechanisms.forEach((topic) => addArticle("mechanismy", topic.slug, topic.title));
projections
  .filter((topic) => projectionArticleSlugs.has(topic.slug))
  .forEach((topic) => addArticle("projekce", topic.slug, topic.title));
consequenceTopics.forEach((topic) => addArticle("dusledky", articleSlug(topic.articleHref!), topic.title));

function articleSlug(href: string) {
  return href.split("#")[0].split("/").filter(Boolean)[1] ?? "";
}

/** Převede odkaz z katalogu nebo textu na adresu hotového článku. Jiný cíl vrátí `undefined`. */
function articleAddress(href: string) {
  const [section] = href.split("/").filter(Boolean);
  const slug = articleSlug(href);
  const address = `/${section}/${section === "dusledky" ? legacyTopicIds[slug] ?? slug : slug}/`;
  return articles.has(address) ? address : undefined;
}

const edges = new Map<string, Edge>();
const neighbours = new Map<string, Set<string>>();

const edgeKey = (a: string, b: string) => [a, b].sort().join(" ");

function addLink(from: string | undefined, to: string | undefined, source: "catalogue" | number) {
  if (!from || !to || from === to) return;
  const key = edgeKey(from, to);
  const edge = edges.get(key) ?? { catalogue: false, order: new Map<string, number>() };
  if (source === "catalogue") {
    edge.catalogue = true;
  } else if (!edge.order.has(from)) {
    edge.order.set(from, source);
  }
  edges.set(key, edge);
  for (const [a, b] of [[from, to], [to, from]]) {
    neighbours.set(a, (neighbours.get(a) ?? new Set<string>()).add(b));
  }
}

for (const topic of projections) {
  const from = articleAddress(`/projekce/${topic.slug}/`);
  addLink(from, articleAddress(topic.observation.href), "catalogue");
  addLink(from, articleAddress(topic.mechanism.href), "catalogue");
}
for (const topic of consequenceTopics) {
  const from = articleAddress(topic.articleHref!);
  addLink(from, articleAddress(topic.observation.href), "catalogue");
  addLink(from, articleAddress(topic.mechanism.href), "catalogue");
}
for (const topic of climateMechanisms) {
  for (const observation of topic.observations ?? []) {
    addLink(articleAddress(`/mechanismy/${topic.slug}/`), articleAddress(observation.href), "catalogue");
  }
}
for (const [from, targets] of Object.entries(textLinks as Record<string, string[]>)) {
  targets.forEach((to, index) => addLink(articleAddress(from), articleAddress(to), index));
}

// Slabost vazby z pohledu článku `from`, nižší číslo znamená silnější vazbu. Nejsilnější je
// vazba z katalogu, potom odkaz v textu oběma směry. Při shodě rozhoduje, jak brzy text
// článku `from` na druhý článek odkazuje. Odkaz jen z druhé strany je až za těmito.
function weakness(from: string, to: string) {
  const edge = edges.get(edgeKey(from, to))!;
  return (edge.catalogue ? 0 : 2_000_000) + (edge.order.size > 1 ? 0 : 1_000_000) + (edge.order.get(from) ?? 999_999);
}

/**
 * Skupiny navazujících článků pro blok „Kam dál“. Vrací jen skupiny, které mají aspoň jeden
 * článek, v každé nejvýš `nextStepsGroupLimit` odkazů seřazených podle síly vazby a při shodě
 * podle pořadí v katalogu. Článek sám mezi odkazy není.
 */
export function nextSteps(section: ArticleSection, slug: string): NextStepsGroup[] {
  const address = articleAddress(`/${section}/${slug}/`);
  if (!address) return [];
  const own = articles.get(address)!.section;
  const linked = [...(neighbours.get(address) ?? [])].map((href) => articles.get(href)!);

  return [...sectionOrder.filter((item) => item !== own), own]
    .map((target) => ({
      section: target,
      label: target === own ? sameSectionLabels[target] : chainLabels[target],
      links: linked
        .filter((article) => article.section === target)
        .sort((a, b) => weakness(address, a.href) - weakness(address, b.href) || a.position - b.position)
        .slice(0, nextStepsGroupLimit)
        .map(({ href, title }) => ({ href, title })),
    }))
    .filter((group) => group.links.length > 0);
}
