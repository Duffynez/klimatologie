import textLinks from "./articleTextLinks.json";
import { consequenceAreas, legacyTopicIds } from "./consequences";
import { evidenceTopics } from "./evidence";
import { climateMechanisms } from "./mechanisms";
import { measurementMethods } from "./methods";
import { projectionArticleSlugs, projections } from "./projections";
import { siteSection } from "./sections";

// Obousměrný graf vazeb mezi hotovými články pěti sekcí. Z něj se skládá blok „Kam dál“
// na konci článku (app/components/NextSteps.tsx). Graf má tři zdroje:
//
// 1. Vazby zapsané v katalozích: pole `observation` a `mechanism` u projekcí a důsledků
//    a pole `observations` u mechanismů.
// 2. Redakční odkazy v textu článků. Ze zdrojových souborů je vytahuje
//    scripts/build-article-links.mjs do verzovaného articleTextLinks.json.
//
// 3. Redakční doplňkové vazby v tabulce `editorialLinks` níže. Slouží tam, kde spolu články
//    tematicky sousedí, ale jejich text na sebe neodkazuje.
//
// Vazba zapsaná u jednoho článku se zobrazí u obou konců. Odkaz na kotvu oddílu se počítá
// jako vazba na celý článek. Graf neobsahuje žádnou vazbu mimo tyto tři zdroje.

export type ArticleSection = "metody" | "pozorovani" | "mechanismy" | "projekce" | "dusledky";

/** Pořadí skupin v bloku: stejné jako pořadí kroků na stránce Začněte tady. */
const sectionOrder: ArticleSection[] = ["metody", "pozorovani", "mechanismy", "projekce", "dusledky"];

// Redakční doplňkové vazby: dvojice článků, které se mají nabízet navzájem, i když na sebe
// jejich text neodkazuje. Zapisují se jen věcně zjevná sousedství a každá dvojice má důvod.
// Vazba platí oběma směry a je slabší než vazba z katalogu i z textu, takže v plné skupině
// žádný odkaz z textu nevytlačí. Adresa, která nevede na hotový článek, zastaví sestavení.
const editorialLinks: { pair: [string, string]; reason: string }[] = [
  {
    pair: ["/dusledky/jarni-mraz-v-sadech/", "/dusledky/posun-jara-a-souhra-druhu/"],
    reason: "Oba články vycházejí z dřívějšího nástupu jara a jdou po sobě ve čtenářské cestě Jaro.",
  },
  {
    pair: ["/dusledky/jarni-mraz-v-sadech/", "/dusledky/horko-sucho-a-vynos-psenice/"],
    reason: "Oba sledují českou úrodu a článek o mrazu má vlastní graf pšenice.",
  },
  {
    pair: ["/dusledky/horko-sucho-a-vynos-psenice/", "/dusledky/sucho-a-voda-ve-studnich/"],
    reason: "Oba popisují následky sucha v české krajině.",
  },
  {
    pair: ["/dusledky/zvirata-bez-morskeho-ledu/", "/dusledky/permafrost-a-stavby/"],
    reason: "Oba popisují důsledky oteplení Arktidy.",
  },
  {
    pair: ["/metody/koralova-sclerochronologie/", "/dusledky/beleni-a-obnova-koralu/"],
    reason: "Článek o bělení používá teploty moře určené z chemického složení koster korálů.",
  },
  {
    pair: ["/metody/koralova-sclerochronologie/", "/projekce/pacificke-pasaty/"],
    reason: "Rekonstrukce tichomořského proudění v článku o pasátech využívá korály.",
  },
  {
    pair: ["/metody/dendrochronologie/", "/projekce/pacificke-pasaty/"],
    reason: "Rekonstrukce tichomořského proudění v článku o pasátech využívá dřevo stromů.",
  },
  {
    pair: ["/metody/krapniky-a-jeskynni-sedimenty/", "/projekce/pacificke-pasaty/"],
    reason: "Rekonstrukce tichomořského proudění v článku o pasátech využívá krápníky.",
  },
  {
    pair: ["/metody/sedimentarni-jadra-a-stratigrafie/", "/projekce/pacificke-pasaty/"],
    reason: "Rekonstrukce tichomořského proudění v článku o pasátech využívá jezerní sedimenty.",
  },
  {
    pair: ["/pozorovani/oblaka-a-radiacni-bilance/", "/pozorovani/stopy-v-oblacich/"],
    reason: "Oba sledují oblaka z družic, první jejich vliv na tok záření a druhý jejich proměny za loděmi a průmyslem.",
  },
];

/**
 * Štítek skupiny, která vede do jiné sekce: název sekce a otázka, na kterou sekce odpovídá.
 * Obojí pochází z app/data/sections.ts, takže se sekce jmenuje stejně jako v menu, na úvodu
 * a v rozcestnících. Komponenta obě části vypisuje jako „Pozorování: co se změnilo?“.
 */
function chainLabel(section: ArticleSection) {
  const { name, question } = siteSection(section);
  return `${name}: ${question.charAt(0).toLocaleLowerCase("cs")}${question.slice(1)}`;
}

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
type Edge = { catalogue: boolean; editorial: boolean; order: Map<string, number> };

export type NextStepsGroup = {
  section: ArticleSection;
  /** Celý štítek skupiny, například „Pozorování: co se změnilo?“ nebo „Související metody“. */
  label: string;
  /** Vede skupina do stejné sekce, jako je článek? */
  sameSection: boolean;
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

function addLink(from: string | undefined, to: string | undefined, source: "catalogue" | "editorial" | number) {
  if (!from || !to || from === to) return;
  const key = edgeKey(from, to);
  const edge = edges.get(key) ?? { catalogue: false, editorial: false, order: new Map<string, number>() };
  if (source === "catalogue") {
    edge.catalogue = true;
  } else if (source === "editorial") {
    edge.editorial = true;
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
for (const { pair } of editorialLinks) {
  const [a, b] = pair.map(articleAddress);
  if (!a || !b || a === b) throw new Error(`Redakční vazba nevede mezi dvěma hotovými články: ${pair.join(" a ")}`);
  addLink(a, b, "editorial");
}

// Slabost vazby z pohledu článku `from`, nižší číslo znamená silnější vazbu. Nejsilnější je
// vazba z katalogu, potom odkaz v textu oběma směry. Při shodě rozhoduje, jak brzy text
// článku `from` na druhý článek odkazuje. Odkaz jen z druhé strany je až za těmito
// a samotná redakční doplňková vazba je poslední.
function weakness(from: string, to: string) {
  const edge = edges.get(edgeKey(from, to))!;
  if (!edge.catalogue && edge.order.size === 0) return 4_000_000;
  return (edge.catalogue ? 0 : 2_000_000) + (edge.order.size > 1 ? 0 : 1_000_000) + (edge.order.get(from) ?? 999_999);
}

/** Adresa hotového článku, pod kterou ho znají čtenářské cesty. Jiná stránka vrátí `undefined`. */
export function nextStepsAddress(section: ArticleSection, slug: string) {
  return articleAddress(`/${section}/${slug}/`);
}

/**
 * Skupiny navazujících článků pro blok „Kam dál“. Vrací jen skupiny, které mají aspoň jeden
 * článek, v každé nejvýš `nextStepsGroupLimit` odkazů seřazených podle síly vazby a při shodě
 * podle pořadí v katalogu. Článek sám mezi odkazy není.
 */
export function nextSteps(section: ArticleSection, slug: string): NextStepsGroup[] {
  const address = nextStepsAddress(section, slug);
  if (!address) return [];
  const own = articles.get(address)!.section;
  const linked = [...(neighbours.get(address) ?? [])].map((href) => articles.get(href)!);

  return [...sectionOrder.filter((item) => item !== own), own]
    .map((target) => ({
      section: target,
      label: target === own ? sameSectionLabels[target] : chainLabel(target),
      sameSection: target === own,
      links: linked
        .filter((article) => article.section === target)
        .sort((a, b) => weakness(address, a.href) - weakness(address, b.href) || a.position - b.position)
        .slice(0, nextStepsGroupLimit)
        .map(({ href, title }) => ({ href, title })),
    }))
    .filter((group) => group.links.length > 0);
}
