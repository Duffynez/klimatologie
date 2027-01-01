import articleLengths from "./articleLengths.json";
import { consequenceAreas } from "./consequences";
import { evidenceTopics } from "./evidence";
import { climateMechanisms } from "./mechanisms";
import { measurementMethods } from "./methods";
import { projectionArticleSlugs, projections } from "./projections";
import { siteSection } from "./sections";

// Čtenářské cesty stránky /zacnete-tady/. Krok jen odkazuje na položku katalogu (sekce a slug),
// název článku a adresu doplní `resolveReadingStep` z katalogu. Věta `about` popisuje obsah
// článku: nesmí přinést nové věcné tvrzení ani číslo, které by potřebovalo citaci.
// Cesta vede jen přes hotové články a drží pořadí metoda, pozorování, mechanismus, projekce, důsledek.
// První cesta je krátká a metody vynechává: začíná výsledkem měření, aby nový čtenář nezačínal
// nejtechničtějším textem. Ostatní cesty začínají metodou záměrně.
//
// Z cest se skládá stránka /zacnete-tady/ a řádek „Cesta …, krok N z M“ v bloku „Kam dál“
// (app/components/NextSteps.tsx). Další krok se bere přímo odsud, nezávisí na odkazech v textu.
// Délky článků ve slovech počítá scripts/build-article-lengths.mjs do articleLengths.json.

export type ReadingSection = "metody" | "pozorovani" | "mechanismy" | "projekce" | "dusledky";

/** Názvy sekcí u kroků, stejné jako v menu (app/data/sections.ts). */
export const readingSectionLabels: Record<ReadingSection, string> = {
  metody: siteSection("metody").name,
  pozorovani: siteSection("pozorovani").name,
  mechanismy: siteSection("mechanismy").name,
  projekce: siteSection("projekce").name,
  dusledky: siteSection("dusledky").name,
};

type ReadingStep = {
  section: ReadingSection;
  /** Slug položky katalogu, u důsledků ID tématu. */
  slug: string;
  /** Jedna věta o tom, co se čtenář v článku dozví. */
  about: string;
};

type ReadingPath = {
  /** Kotva oddílu na stránce. Po zveřejnění se nemění. */
  id: string;
  title: string;
  intro: string;
  steps: ReadingStep[];
};

export const readingPaths: ReadingPath[] = [
  {
    id: "nejkratsi",
    title: "Nejkratší cesta",
    intro: "Čtyři články o teplotě bez popisu přístrojů. Cesta začíná výsledkem měření a pokračuje příčinou, výhledem a důsledkem.",
    steps: [
      {
        section: "pozorovani",
        slug: "gmst",
        about: "Vysvětluje, jak se z měření na pevnině a na oceánu počítá globální změna teploty a co ukazují zveřejněná data.",
      },
      {
        section: "mechanismy",
        slug: "energeticka-bilance-zeme",
        about: "Prochází hypotézy o tom, proč v klimatickém systému přibývá energie, a měření, podle kterých mezi nimi vědci rozhodli.",
      },
      {
        section: "projekce",
        slug: "globalni-otepleni",
        about: "Ukazuje, jaké oteplení vychází do poloviny a do konce století při různých emisích a odkud se bere rozpětí výsledků.",
      },
      {
        section: "dusledky",
        slug: "umrti-v-horkych-dnech",
        about: "Popisuje, jak se počítají úmrtí za českých veder, koho horko ohrožuje nejvíc a co počet úmrtí snižuje.",
      },
    ],
  },
  {
    id: "teplota",
    title: "Teplota vzduchu a horké dny",
    intro: "Cesta sleduje teplotu od čidla na meteorologické stanici přes výpočet globálního průměru až k úmrtím za českých veder.",
    steps: [
      {
        section: "metody",
        slug: "odporova-termometrie-a-termistory",
        about: "Vysvětluje, jak čidlo převádí změnu elektrického odporu na teplotu a jak se takový teploměr kalibruje.",
      },
      {
        section: "metody",
        slug: "kontrola-kvality-a-homogenizace",
        about: "Popisuje, jak se v záznamech stanic hledají chybné údaje a posuny způsobené změnou přístroje nebo stanoviště.",
      },
      {
        section: "metody",
        slug: "prostorove-zpracovani-a-plosne-prumery",
        about: "Ukazuje, jak se z nerovnoměrně rozmístěných měření skládá mapa a průměr za region nebo za celou Zemi.",
      },
      {
        section: "pozorovani",
        slug: "gmst",
        about: "Vysvětluje, jak se z měření na pevnině a na oceánu počítá globální změna teploty a co ukazují zveřejněná data.",
      },
      {
        section: "mechanismy",
        slug: "energeticka-bilance-zeme",
        about: "Prochází hypotézy o tom, proč v klimatickém systému přibývá energie, a měření, podle kterých mezi nimi vědci rozhodli.",
      },
      {
        section: "projekce",
        slug: "globalni-otepleni",
        about: "Ukazuje, jaké oteplení vychází do poloviny a do konce století při různých emisích a odkud se bere rozpětí výsledků.",
      },
      {
        section: "dusledky",
        slug: "umrti-v-horkych-dnech",
        about: "Popisuje, jak se počítají úmrtí za českých veder, koho horko ohrožuje nejvíc a co počet úmrtí snižuje.",
      },
    ],
  },
  {
    id: "oxid-uhlicity",
    title: "Oxid uhličitý ve vzduchu a v moři",
    intro: "Cesta začíná u měření oxidu uhličitého ve vzduchu, pokračuje jeho původem a končí u mořských živočichů, kteří si stavějí schránky.",
    steps: [
      {
        section: "metody",
        slug: "absorpcni-spektroskopie",
        about: "Vysvětluje, jak se množství plynu ve vzduchu určuje podle pohlcování světla a jak se přístroje porovnávají se známými směsmi.",
      },
      {
        section: "pozorovani",
        slug: "atmosfericka-koncentrace-co2",
        about: "Ukazuje, jak se oxid uhličitý měří na stanicích, ve vzorcích vzduchu, v ledu a z družic a co říkají zveřejněná data.",
      },
      {
        section: "mechanismy",
        slug: "puvod-rustu-atmosferickeho-co2",
        about: "Prochází hypotézy o původu přibývajícího uhlíku a důkazy, které mezi nimi rozlišují, například izotopové složení plynu.",
      },
      {
        section: "pozorovani",
        slug: "acidifikace-oceanu",
        about: "Popisuje, jak se měří pH a další veličiny chemie mořské vody a co ukazují zveřejněné výsledky.",
      },
      {
        section: "mechanismy",
        slug: "pohlcovani-co2-oceanem-a-uhlicitanova-chemie",
        about: "Vysvětluje, jak se přísun oxidu uhličitého projeví v chemii vody u hladiny.",
      },
      {
        section: "projekce",
        slug: "okyselovani-oceanu",
        about: "Ukazuje, jak se pH u hladiny vyvíjí ve výpočtech při různých emisích a ve kterých oblastech se mění nejvíc.",
      },
      {
        section: "dusledky",
        slug: "okyselovani-more-a-schranky",
        about: "Popisuje úhyn larev v ústřičí líhni, pokusy s různě nasycenou vodou a rozdíly v citlivosti mezi druhy.",
      },
    ],
  },
  {
    id: "hladina-more",
    title: "Hladina moře a zaplavované ulice",
    intro: "Cesta vede od vodočtu na břehu a výškoměru na družici ke globálnímu průměru hladiny a k ulicím, které zaplavuje příliv.",
    steps: [
      {
        section: "metody",
        slug: "pobrezni-mereni-hladiny-a-vyskova-reference",
        about: "Vysvětluje, jak vodočet měří výšku hladiny vůči značkám na pevnině a jak se pozná pohyb samotného pobřeží.",
      },
      {
        section: "metody",
        slug: "radarova-a-laserova-altimetrie",
        about: "Popisuje, jak družice určuje výšku hladiny z doby návratu vyslaného signálu a ze své přesně určené polohy.",
      },
      {
        section: "pozorovani",
        slug: "gmsl",
        about: "Ukazuje, jak z měření na pobřeží a z družic vzniká globální průměr a co říkají zveřejněná data.",
      },
      {
        section: "mechanismy",
        slug: "bilance-globalni-hladiny-more",
        about: "Rozebírá, jak se od sebe oddělí rozpínání ohřáté vody a přítok vody z pevniny.",
      },
      {
        section: "projekce",
        slug: "vzestup-hladiny",
        about: "Ukazuje, jaký vzestup hladiny vychází při různých emisích, z jakých složek se sčítá a která z nich nese největší nejistotu.",
      },
      {
        section: "dusledky",
        slug: "priliv-v-pobreznich-ulicich",
        about: "Sleduje, jak často příliv zaplavuje Benátky a další pobřežní města, kudy se voda do ulic dostává a jak se města chrání.",
      },
    ],
  },
  {
    id: "snih-a-reky",
    title: "Sníh v horách a voda v řekách",
    intro: "Cesta sleduje sníh od měření v terénu přes výhled pro české hory až k otázce, kolik vody teče v létě horskými řekami.",
    steps: [
      {
        section: "metody",
        slug: "mereni-vysky-hustoty-a-vodni-hodnoty-snehu",
        about: "Vysvětluje, jak se z výšky a hustoty sněhu počítá zásoba vody uložená ve sněhové pokrývce.",
      },
      {
        section: "pozorovani",
        slug: "snehova-pokryvka-a-permafrost",
        about: "Popisuje, jak se sleduje plocha, trvání a vodní hodnota sněhové pokrývky a co ukazují zveřejněná data.",
      },
      {
        section: "mechanismy",
        slug: "vznik-a-zanik-snehove-pokryvky-na-sousi",
        about: "Porovnává dvě vysvětlení úbytku sněhu a ukazuje, proč může sněhu ubývat i po vlhké zimě.",
      },
      {
        section: "projekce",
        slug: "snih-v-ceskych-horach",
        about: "Ukazuje, jak se podle výpočtů zkrátí sněhová sezona v českých horských povodích při nízkých a při velmi vysokých emisích.",
      },
      {
        section: "projekce",
        slug: "letni-prutok",
        about: "Rozebírá, jak se s úbytkem sněhu změní letní průtok řek a jakou roli v něm má letní déšť.",
      },
      {
        section: "dusledky",
        slug: "snih-a-letni-prutoky",
        about: "Začíná suchým létem na šumavské Vydře a porovnává průtoky českých horských řek po zimách s málo a hodně sněhem.",
      },
    ],
  },
  {
    id: "morsky-led",
    title: "Arktický mořský led a zvířata na něm závislá",
    intro: "Cesta vede od družicového měření ledu přes příčiny jeho úbytku k ledním medvědům a dalším zvířatům, která led potřebují.",
    steps: [
      {
        section: "metody",
        slug: "pasivni-mikrovlnna-radiometrie",
        about: "Vysvětluje, jak družice podle přirozeného mikrovlnného záření rozliší led od vody, a to i během polární noci.",
      },
      {
        section: "pozorovani",
        slug: "ubytek-arktickeho-ledu",
        about: "Popisuje, jak se měří rozsah, plocha, tloušťka a stáří mořského ledu a co ukazují zveřejněná data.",
      },
      {
        section: "mechanismy",
        slug: "vznik-tani-a-pohyb-morskeho-ledu",
        about: "Porovnává dvě hypotézy o tom, proč ledu na konci léta ubývá a proč je tenčí, a popisuje, jak se ověřovaly.",
      },
      {
        section: "projekce",
        slug: "arkticke-zari",
        about: "Ukazuje, kdy podle modelů a družicových měření může zářijová plocha ledu poprvé klesnout pod zvolený práh.",
      },
      {
        section: "dusledky",
        slug: "zvirata-bez-morskeho-ledu",
        about: "Popisuje vážení ledních medvědů u Hudsonova zálivu a to, co úbytek ledu znamená pro tuleně, mrože a tučňáky.",
      },
    ],
  },
  {
    id: "jaro",
    title: "Jaro v přírodě a v sadech",
    intro: "Cesta začíná u pozorovatelů, kteří zapisují rašení a kvetení, a končí u ptačích hnízd a ovocných sadů. Projekci tato cesta zatím nemá.",
    steps: [
      {
        section: "metody",
        slug: "standardizovane-fenologicke-pozorovani",
        about: "Vysvětluje, podle jakých společných pravidel se zapisuje rašení, kvetení a další fáze, aby šly záznamy porovnávat mezi místy i roky.",
      },
      {
        section: "pozorovani",
        slug: "fenologicke-posuny",
        about: "Ukazuje, jak se listy, květy a tah ptáků sledují v terénu, kamerami a z družic a co říkají zveřejněná data.",
      },
      {
        section: "mechanismy",
        slug: "biologicke-mechanismy-fenologickych-zmen",
        about: "Rozebírá, jak načasování kvetení a tahu závisí na zimním chladu, jarním teple a délce dne.",
      },
      {
        section: "dusledky",
        slug: "posun-jara-a-souhra-druhu",
        about: "Popisuje na příkladech z českých lesů a ptačích hnízd, co se děje, když se druhy vázané na sebe posunou každý o jiný počet dní.",
      },
      {
        section: "dusledky",
        slug: "jarni-mraz-v-sadech",
        about: "Vysvětluje, proč o škodě po jarním mrazu rozhoduje doba květu, a porovnává české sklizně po letech s mrazem.",
      },
    ],
  },
];

const consequenceTopics = consequenceAreas.flatMap((area) => area.groups.flatMap((group) => group.topics));

/**
 * Doplní ke kroku název a adresu z katalogu. Neexistující položka nebo položka bez hotového
 * článku zastaví sestavení, takže cesta nemůže vést na prázdnou stránku.
 */
export function resolveReadingStep({ section, slug }: Pick<ReadingStep, "section" | "slug">) {
  const missing = () => new Error(`Čtenářská cesta odkazuje na článek, který v katalogu není: ${section}/${slug}`);

  if (section === "dusledky") {
    const topic = consequenceTopics.find((item) => item.id === slug);
    if (!topic?.articleHref) throw missing();
    return { title: topic.title, href: topic.articleHref };
  }

  const catalogue = {
    metody: measurementMethods,
    pozorovani: evidenceTopics,
    mechanismy: climateMechanisms,
    projekce: projections,
  }[section];
  const topic = catalogue.find((item) => item.slug === slug);
  if (!topic || (section === "projekce" && !projectionArticleSlugs.has(slug))) throw missing();
  return { title: topic.title, href: `/${section}/${slug}/` };
}

const wordsPerMinute = 200;

/** Počet slov výkladu článku bez pramenů a sbalených částí. Článek bez údaje zastaví sestavení. */
export function articleWords(href: string) {
  const words = (articleLengths as Record<string, number>)[href];
  if (!words) throw new Error(`Chybí délka článku ${href}. Spusťte: node scripts/build-article-lengths.mjs`);
  return words;
}

/** Přibližná doba čtení: do hodiny po pěti minutách, potom po půlhodinách. */
export function readingTime(words: number) {
  const minutes = words / wordsPerMinute;
  if (minutes < 52.5) return `asi ${Math.max(5, Math.round(minutes / 5) * 5)} minut`;
  const halves = Math.round(minutes / 30);
  if (halves === 2) return "asi 1 hodina";
  const hours = String(halves / 2).replace(".", ",");
  return `asi ${hours} ${halves % 2 === 1 || halves < 10 ? "hodiny" : "hodin"}`;
}

/** Cesta s kroky doplněnými z katalogu a s délkami. Používá ji stránka /zacnete-tady/. */
export function resolvedReadingPaths() {
  return readingPaths.map((path) => {
    const steps = path.steps.map((step) => {
      const { title, href } = resolveReadingStep(step);
      return { ...step, title, href, words: articleWords(href) };
    });
    const words = steps.reduce((sum, step) => sum + step.words, 0);
    return {
      ...path,
      steps,
      words,
      /** Kolik kroků na začátku cesty je ze sekce Metody. */
      leadingMethods: Math.max(0, steps.findIndex((step) => step.section !== "metody")),
    };
  });
}

/** „z 5“, ale „ze 4“ a „ze 7“: předložka podle toho, jak se číslovka čte. */
export function outOf(count: number) {
  return `${[2, 3, 4, 6, 7, 12, 13, 14, 16, 17].includes(count) ? "ze" : "z"} ${count}`;
}

export type ReadingPathPosition = {
  pathId: string;
  pathTitle: string;
  /** Pořadí kroku v cestě, od jedné. */
  step: number;
  total: number;
  /** Další krok cesty. U posledního kroku chybí. */
  next?: { title: string; href: string };
};

/** Všechny cesty, ve kterých je článek krokem, v pořadí cest na stránce /zacnete-tady/. */
export function readingPathPositions(articleHref: string): ReadingPathPosition[] {
  return readingPaths.flatMap((path) => {
    const steps = path.steps.map(resolveReadingStep);
    const index = steps.findIndex((step) => step.href === articleHref);
    if (index < 0) return [];
    return [{ pathId: path.id, pathTitle: path.title, step: index + 1, total: steps.length, next: steps[index + 1] }];
  });
}
