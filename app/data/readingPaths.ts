import { consequenceAreas } from "./consequences";
import { evidenceTopics } from "./evidence";
import { climateMechanisms } from "./mechanisms";
import { measurementMethods } from "./methods";
import { projectionArticleSlugs, projections } from "./projections";

// Čtenářské cesty stránky /zacnete-tady/. Krok jen odkazuje na položku katalogu (sekce a slug),
// název článku a adresu doplní `resolveReadingStep` z katalogu. Věta `about` popisuje obsah
// článku: nesmí přinést nové věcné tvrzení ani číslo, které by potřebovalo citaci.
// Cesta vede jen přes hotové články a drží pořadí metoda, pozorování, mechanismus, projekce, důsledek.

export type ReadingSection = "metody" | "pozorovani" | "mechanismy" | "projekce" | "dusledky";

export const readingSectionLabels: Record<ReadingSection, string> = {
  metody: "Metody",
  pozorovani: "Pozorování",
  mechanismy: "Mechanismy",
  projekce: "Projekce",
  dusledky: "Důsledky",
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
