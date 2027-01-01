// Jediný seznam sekcí webu: název, otázka a jedna věta popisu.
// Používá ho úvodní stránka, stránka 404, rozcestníky sekcí, hledání a blok „Kam dál“,
// aby se stejná sekce všude představovala stejnými slovy.

export type SiteSectionKey =
  | "pozorovani"
  | "metody"
  | "mechanismy"
  | "projekce"
  | "dusledky"
  | "historie"
  | "zdroje";

export type SiteSection = {
  key: SiteSectionKey;
  /** Adresa rozcestníku sekce, s koncovým lomítkem. */
  href: string;
  /** Název sekce, stejný jako v hlavním menu. */
  name: string;
  /** Otázka, na kterou sekce odpovídá. */
  question: string;
  /** Jedna věta o tom, co čtenář v sekci najde. */
  description: string;
};

export const siteSections: SiteSection[] = [
  {
    key: "pozorovani",
    href: "/pozorovani/",
    name: "Pozorování",
    question: "Co se změnilo?",
    description: "Zveřejněná měření ukazují, jak se mění teplota, oceán, led, srážky a složení vzduchu.",
  },
  {
    key: "metody",
    href: "/metody/",
    name: "Metody",
    question: "Jak to víme?",
    description: "Popisujeme, jak měření vznikají a jak se z nich počítají zveřejněné výsledky.",
  },
  {
    key: "mechanismy",
    href: "/mechanismy/",
    name: "Mechanismy",
    question: "Proč se to děje?",
    description: "Porovnáváme možná vysvětlení pozorovaných změn a důkazy, které mezi nimi rozlišují.",
  },
  {
    key: "projekce",
    href: "/projekce/",
    name: "Projekce",
    question: "Co bude dál?",
    description: "Jak se mohou změnit teploty, srážky, sníh a oceán v Česku, v Evropě a ve světě.",
  },
  {
    key: "dusledky",
    href: "/dusledky/",
    name: "Důsledky",
    question: "Co to znamená pro lidi a přírodu?",
    description: "Vedra a zdraví, voda v krajině, úroda a živá příroda s příklady z výzkumu.",
  },
  {
    key: "historie",
    href: "/historie/",
    name: "Historie",
    question: "Jak se na to přišlo?",
    description: "Časová osa milníků vědeckého poznání, klimatické politiky a vnímání ve společnosti.",
  },
  {
    key: "zdroje",
    href: "/zdroje/",
    name: "Zdroje",
    question: "Kde si to ověřím?",
    description: "Původní studie, veřejná data a historické dokumenty, na které vedou citace z článků.",
  },
];

export function siteSection(key: SiteSectionKey): SiteSection {
  const section = siteSections.find((item) => item.key === key);
  if (!section) throw new Error(`Neznámá sekce: ${key}`);
  return section;
}
