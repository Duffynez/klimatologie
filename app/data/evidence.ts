import { groupAnchor } from "../lib/groupAnchor";
import { landscapeGroups } from "./landscape";

type EvidenceRecord = {
  slug: string;
  title: string;
  summary: string;
  status: "mapujeme zdroje" | "připravujeme data" | "hotovo";
};

// Skupina pozorování, například Led a sníh. Název a kotvu používá rozcestník i štítek článku.
export type EvidenceTopic = EvidenceRecord & { category: string };

const evidenceRecords: EvidenceRecord[] = [
  { slug: "oblaka-a-radiacni-bilance", title: "Oblaka a radiační bilance", summary: "Družicové měření odrazu slunečního světla a úniku tepelného záření. Globální součet, změny v čase a vlastnosti oblaků.", status: "hotovo" },
  { slug: "gmst", title: "Globální teplota u povrchu", summary: "Jak se z pozemních a oceánských měření počítá globální změna teploty a co ukazují zveřejněná data.", status: "hotovo" },
  { slug: "stratosfericke-ochlazovani", title: "Teplota stratosféry", summary: "Jak se teplota stratosféry měří balóny, družicemi a rádiovými zákryty a co ukazují zveřejněná data.", status: "hotovo" },
  { slug: "slunecni-zareni", title: "Proměny slunečního záření", summary: "Družicové měření příkonu nad atmosférou, kalibrace přístrojů a graf z veřejných dat SORCE TIM.", status: "hotovo" },
  { slug: "stopy-v-oblacich", title: "Stopy lodí a průmyslu v oblacích", summary: "Družicové snímky a letecká měření změn kapek, odrazivosti a kapalné vody. Veřejná data z lodního koridoru v Atlantiku.", status: "hotovo" },
  { slug: "atmosfericka-koncentrace-co2", title: "Oxid uhličitý v atmosféře", summary: "Jak se CO₂ měří na stanicích, ve vzorcích vzduchu, v ledu a z družic a co ukazují zveřejněná data.", status: "hotovo" },
  { slug: "narust-vlhkosti", title: "Vlhkost atmosféry", summary: "Jak se vodní pára měří u povrchu, ve výšce a v celém sloupci atmosféry a co ukazují zveřejněná data.", status: "hotovo" },
  { slug: "srazky-a-privalove-srazky", title: "Srážky a přívalové srážky", summary: "Jak se měří celkové úhrny, nejvyšší denní a hodinové srážky a co ukazují zveřejněná data.", status: "hotovo" },
  { slug: "tepelny-obsah-oceanu", title: "Obsah tepla v oceánu", summary: "Měření teploty v oceánu, výpočet změny obsahu tepla a veřejně dostupná data.", status: "hotovo" },
  { slug: "gmsl", title: "Globální střední hladina moře", summary: "Jak se výška moře měří na pobřeží a z družic, jak vzniká globální průměr a co ukazují zveřejněná data.", status: "hotovo" },
  { slug: "acidifikace-oceanu", title: "Acidifikace oceánu", summary: "Jak se měří pH a další veličiny uhličitanového systému, jak vznikají globální rekonstrukce a co ukazují zveřejněná data.", status: "hotovo" },
  { slug: "ubytek-arktickeho-ledu", title: "Arktický mořský led", summary: "Jak se měří rozsah, plocha, stáří, tloušťka a objem mořského ledu a co ukazují zveřejněná data.", status: "hotovo" },
  { slug: "ustup-ledovcu", title: "Horské ledovce", summary: "Jak se měří poloha čela, plocha, výška povrchu a změna hmotnosti ledovců a co ukazují zveřejněná data.", status: "hotovo" },
  { slug: "nestabilita-prikrovu", title: "Změna hmotnosti ledových příkrovů", summary: "Jak se změna hmotnosti Grónska a Antarktidy odvozuje z výšky povrchu, gravitačního pole a toku ledu a co ukazují zveřejněná data.", status: "hotovo" },
  { slug: "snehova-pokryvka-a-permafrost", title: "Sněhová pokrývka a permafrost", summary: "Jak se měří rozsah a vodní hodnota sněhu, teplota permafrostu a hloubka aktivní vrstvy a co ukazují zveřejněná data.", status: "hotovo" },
  { slug: "fenologicke-posuny", title: "Sezónní jevy v živé přírodě", summary: "Jak se sledují listy, květy, tah ptáků a sezóna vegetace v terénu, kamerami a z družic a co ukazují zveřejněná data.", status: "hotovo" },
  { slug: "vlny-veder", title: "Vlny veder", summary: "Jak se z denních maxim a minim určují vlny veder, jak se srovnávají různé definice a co ukazují zveřejněná data.", status: "hotovo" },
];

// Pozorování dělí do skupin jediné místo, krajina na úvodní stránce (landscape.ts).
// Rozcestník /pozorovani/, štítek nad nadpisem článku i hledání berou skupinu odtud.
const recordBySlug = new Map(evidenceRecords.map((record) => [record.slug, record]));

const landscapeTopicGroups = landscapeGroups.map((group) => ({
  id: groupAnchor(group.title),
  title: group.title,
  topics: group.observations.map(({ slug }): EvidenceTopic => {
    const record = recordBySlug.get(slug);
    if (!record) throw new Error(`Krajina uvádí pozorování „${slug}“, které chybí v katalogu.`);
    return { ...record, category: group.title };
  }),
}));

// Pozorování, které v krajině zatím není, patří do poslední skupiny, dokud ho tam nezařadíme.
const placed = new Set(landscapeTopicGroups.flatMap((group) => group.topics.map((topic) => topic.slug)));
const otherTitle = "Další pozorování";
const otherTopics = evidenceRecords
  .filter((record) => !placed.has(record.slug))
  .map((record): EvidenceTopic => ({ ...record, category: otherTitle }));

export const evidenceGroups = otherTopics.length > 0
  ? [...landscapeTopicGroups, { id: groupAnchor(otherTitle), title: otherTitle, topics: otherTopics }]
  : landscapeTopicGroups;

// Pořadí katalogu zůstává podle zápisu výše.
const groupedTopics = new Map(evidenceGroups.flatMap((group) => group.topics).map((topic) => [topic.slug, topic]));

export const evidenceTopics: EvidenceTopic[] = evidenceRecords.map((record) => groupedTopics.get(record.slug)!);

export const evidenceBySlug = (slug: string) =>
  evidenceTopics.find((topic) => topic.slug === slug);
