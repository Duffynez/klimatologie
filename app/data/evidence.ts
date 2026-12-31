import { groupAnchor } from "../lib/groupAnchor";

// Skupina pozorování, například Kryosféra. Název a kotvu používá rozcestník i štítek článku.
export type EvidenceTopic = {
  slug: string;
  title: string;
  category: string;
  summary: string;
  status: "mapujeme zdroje" | "připravujeme data" | "hotovo";
};

export const evidenceTopics: EvidenceTopic[] = [
  { slug: "oblaka-a-radiacni-bilance", title: "Oblaka a radiační bilance", category: "Atmosféra", summary: "Družicové měření odrazu slunečního světla a úniku tepelného záření. Globální součet, změny v čase a vlastnosti oblaků.", status: "hotovo" },
  { slug: "gmst", title: "Globální teplota u povrchu", category: "Atmosféra", summary: "Jak se z pozemních a oceánských měření počítá globální změna teploty a co ukazují zveřejněná data.", status: "hotovo" },
  { slug: "stratosfericke-ochlazovani", title: "Teplota stratosféry", category: "Atmosféra", summary: "Jak se teplota stratosféry měří balóny, družicemi a rádiovými zákryty a co ukazují zveřejněná data.", status: "hotovo" },
  { slug: "slunecni-zareni", title: "Proměny slunečního záření", category: "Atmosféra", summary: "Družicové měření příkonu nad atmosférou, kalibrace přístrojů a graf z veřejných dat SORCE TIM.", status: "hotovo" },
  { slug: "stopy-v-oblacich", title: "Stopy lodí a průmyslu v oblacích", category: "Atmosféra", summary: "Družicové snímky a letecká měření změn kapek, odrazivosti a kapalné vody. Veřejná data z lodního koridoru v Atlantiku.", status: "hotovo" },
  { slug: "atmosfericka-koncentrace-co2", title: "Oxid uhličitý v atmosféře", category: "Atmosféra", summary: "Jak se CO₂ měří na stanicích, ve vzorcích vzduchu, v ledu a z družic a co ukazují zveřejněná data.", status: "hotovo" },
  { slug: "narust-vlhkosti", title: "Vlhkost atmosféry", category: "Atmosféra", summary: "Jak se vodní pára měří u povrchu, ve výšce a v celém sloupci atmosféry a co ukazují zveřejněná data.", status: "hotovo" },
  { slug: "srazky-a-privalove-srazky", title: "Srážky a přívalové srážky", category: "Atmosféra", summary: "Jak se měří celkové úhrny, nejvyšší denní a hodinové srážky a co ukazují zveřejněná data.", status: "hotovo" },
  { slug: "tepelny-obsah-oceanu", title: "Obsah tepla v oceánu", category: "Oceány", summary: "Měření teploty v oceánu, výpočet změny obsahu tepla a veřejně dostupná data.", status: "hotovo" },
  { slug: "gmsl", title: "Globální střední hladina moře", category: "Oceány", summary: "Jak se výška moře měří na pobřeží a z družic, jak vzniká globální průměr a co ukazují zveřejněná data.", status: "hotovo" },
  { slug: "acidifikace-oceanu", title: "Acidifikace oceánu", category: "Oceány", summary: "Jak se měří pH a další veličiny uhličitanového systému, jak vznikají globální rekonstrukce a co ukazují zveřejněná data.", status: "hotovo" },
  { slug: "ubytek-arktickeho-ledu", title: "Arktický mořský led", category: "Kryosféra", summary: "Jak se měří rozsah, plocha, stáří, tloušťka a objem mořského ledu a co ukazují zveřejněná data.", status: "hotovo" },
  { slug: "ustup-ledovcu", title: "Horské ledovce", category: "Kryosféra", summary: "Jak se měří poloha čela, plocha, výška povrchu a změna hmotnosti ledovců a co ukazují zveřejněná data.", status: "hotovo" },
  { slug: "nestabilita-prikrovu", title: "Změna hmotnosti ledových příkrovů", category: "Kryosféra", summary: "Jak se změna hmotnosti Grónska a Antarktidy odvozuje z výšky povrchu, gravitačního pole a toku ledu a co ukazují zveřejněná data.", status: "hotovo" },
  { slug: "snehova-pokryvka-a-permafrost", title: "Sněhová pokrývka a permafrost", category: "Kryosféra", summary: "Jak se měří rozsah a vodní hodnota sněhu, teplota permafrostu a hloubka aktivní vrstvy a co ukazují zveřejněná data.", status: "hotovo" },
  { slug: "fenologicke-posuny", title: "Sezónní jevy v živé přírodě", category: "Živá příroda", summary: "Jak se sledují listy, květy, tah ptáků a sezóna vegetace v terénu, kamerami a z družic a co ukazují zveřejněná data.", status: "hotovo" },
  { slug: "vlny-veder", title: "Vlny veder", category: "Extrémy", summary: "Jak se z denních maxim a minim určují vlny veder, jak se srovnávají různé definice a co ukazují zveřejněná data.", status: "hotovo" },
];

// Skupiny rozcestníku /pozorovani/ v pořadí, v jakém se kategorie poprvé objeví v katalogu.
export const evidenceGroups = [...new Set(evidenceTopics.map((topic) => topic.category))].map((title) => ({
  id: groupAnchor(title),
  title,
  topics: evidenceTopics.filter((topic) => topic.category === title),
}));

export const evidenceBySlug = (slug: string) =>
  evidenceTopics.find((topic) => topic.slug === slug);
