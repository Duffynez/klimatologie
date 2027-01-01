import { groupAnchor } from "../lib/groupAnchor";

// Skupina pozorování, například Sníh a led. Název a kotvu používá rozcestník i štítek článku.
export type EvidenceTopic = {
  slug: string;
  title: string;
  category: string;
  summary: string;
  status: "mapujeme zdroje" | "připravujeme data" | "hotovo";
};

export const evidenceTopics: EvidenceTopic[] = [
  { slug: "oblaka-a-radiacni-bilance", title: "Oblaka a radiační bilance", category: "Atmosféra", summary: "Družice měří, kolik slunečního světla oblaka odrazí a kolik tepelného záření zadrží. V globálním součtu převažuje odraz.", status: "hotovo" },
  { slug: "gmst", title: "Globální teplota u povrchu", category: "Atmosféra", summary: "Teploměry na souši a měření vody u hladiny oceánu dávají dohromady jedno číslo. Článek ukazuje, jak se počítá a o kolik se Země oteplila.", status: "hotovo" },
  { slug: "stratosfericke-ochlazovani", title: "Teplota stratosféry", category: "Atmosféra", summary: "Balóny a družice měří teplotu vzduchu zhruba 10 až 50 kilometrů nad zemí. Od roku 1979 tam teplota klesá ve všech sledovaných vrstvách.", status: "hotovo" },
  { slug: "slunecni-zareni", title: "Proměny slunečního záření", category: "Atmosféra", summary: "Družice měří nad atmosférou, kolik energie přichází ze Slunce. Záznam z let 2003–2020 kolísá se slunečním cyklem a souvisle neroste.", status: "hotovo" },
  { slug: "stopy-v-oblacich", title: "Stopy lodí a průmyslu v oblacích", category: "Atmosféra", summary: "Za některými loděmi a továrnami zůstávají v nízkých oblacích jasnější pruhy. Družice a letadla v nich měří počet a velikost kapek.", status: "hotovo" },
  { slug: "atmosfericka-koncentrace-co2", title: "Oxid uhličitý v atmosféře", category: "Atmosféra", summary: "Podíl CO₂ ve vzduchu se měří na stanicích, z družic a ve vzorcích z ledu. Na observatoři Mauna Loa od roku 1959 dlouhodobě roste.", status: "hotovo" },
  { slug: "narust-vlhkosti", title: "Vlhkost atmosféry", category: "Atmosféra", summary: "Stanice, sondy a družice měří, kolik vodní páry je ve vzduchu. U povrchu jí od roku 1973 přibývá nad pevninou i nad oceánem.", status: "hotovo" },
  { slug: "srazky-a-privalove-srazky", title: "Srážky a přívalové srážky", category: "Atmosféra", summary: "Srážky se měří za rok, za den i za hodinu. Roční úhrny se mění různě podle oblasti, nejvyšší denní úhrny na většině sledovaných míst rostou.", status: "hotovo" },
  { slug: "tepelny-obsah-oceanu", title: "Obsah tepla v oceánu", category: "Oceán a hladina moře", summary: "Teploměry v různých hloubkách ukazují, kolik tepla se v oceánu ukládá. Od roku 1958 ho ve vrstvě do 2 000 metrů dlouhodobě přibývá.", status: "hotovo" },
  { slug: "gmsl", title: "Globální střední hladina moře", category: "Oceán a hladina moře", summary: "Výšku moře měří stanice na pobřeží a družice. Článek ukazuje, jak z jejich měření vzniká světový průměr a jak rychle hladina stoupá.", status: "hotovo" },
  { slug: "acidifikace-oceanu", title: "Acidifikace oceánu", category: "Oceán a hladina moře", summary: "Kyselost mořské vody vyjadřuje pH. Měří se ve vzorcích a dopočítává do map celého oceánu. Mezi roky 1982 a 2021 pH u hladiny kleslo.", status: "hotovo" },
  { slug: "ubytek-arktickeho-ledu", title: "Arktický mořský led", category: "Sníh a led", summary: "Družice sledují, jakou část arktických moří pokrývá led, jak je silný a starý. Od roku 1979 se jeho rozsah zmenšuje ve všech měsících.", status: "hotovo" },
  { slug: "ustup-ledovcu", title: "Horské ledovce", category: "Sníh a led", summary: "U ledovců se měří poloha čela, plocha, výška povrchu a hmotnost. Mezi roky 2000 a 2023 ztratily hmotnost ve všech 19 sledovaných oblastech.", status: "hotovo" },
  { slug: "nestabilita-prikrovu", title: "Změna hmotnosti ledových příkrovů", category: "Sníh a led", summary: "Hmotnost ledu v Grónsku a Antarktidě se určuje z výšky povrchu, zemské tíže a toku ledu. Oba příkrovy za sledovaná desetiletí hmotnost ztratily.", status: "hotovo" },
  { slug: "snehova-pokryvka-a-permafrost", title: "Sněhová pokrývka a permafrost", category: "Sníh a led", summary: "Měří se plocha sněhu a voda v něm uložená, teplota trvale zmrzlé půdy (permafrostu) a hloubka, do které půda během roku rozmrzne.", status: "hotovo" },
  { slug: "fenologicke-posuny", title: "Sezonní jevy v živé přírodě", category: "Živá příroda", summary: "Pozorovatelé, kamery a družice zapisují, kdy raší listy, kvetou rostliny a táhnou ptáci. V Evropě většina jarních fází rostlin přichází dřív.", status: "hotovo" },
  { slug: "vlny-veder", title: "Vlny veder", category: "Extrémy", summary: "Vlny veder se určují z denních maxim a minim teploty. Od poloviny 20. století dnů ve vlnách veder ve většině sledovaných oblastí souše přibylo.", status: "hotovo" },
];

// Skupiny rozcestníku /pozorovani/ v pořadí, v jakém se kategorie poprvé objeví v katalogu.
export const evidenceGroups = [...new Set(evidenceTopics.map((topic) => topic.category))].map((title) => ({
  id: groupAnchor(title),
  title,
  topics: evidenceTopics.filter((topic) => topic.category === title),
}));

export const evidenceBySlug = (slug: string) =>
  evidenceTopics.find((topic) => topic.slug === slug);
