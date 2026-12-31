// Hledání přes celý web. Modul nemá žádné importy, aby jej šlo načíst i v testech bez sestavení
// (stejně jako sourceSearch.ts, jehož normalizaci bez diakritiky zde opakujeme).
// Index sestavuje app/hledat/page.tsx z katalogů a z app/data/searchHeadings.json.

export const searchSections = [
  { label: "Pozorování", href: "/pozorovani/" },
  { label: "Metody", href: "/metody/" },
  { label: "Mechanismy", href: "/mechanismy/" },
  { label: "Projekce", href: "/projekce/" },
  { label: "Důsledky", href: "/dusledky/" },
  { label: "Historie", href: "/historie/" },
] as const;

// Nadpis oddílu: kotva (prázdná, když ji nadpis nemá) a text.
export type SearchHeading = [anchor: string, text: string];

// Krátké klíče drží malý objem dat posílaných do prohlížeče.
export type SearchEntry = {
  // Pořadí sekce v searchSections.
  s: number;
  // Adresa článku nebo milníku.
  u: string;
  // Název.
  t: string;
  // Popis z katalogu, zobrazuje se ve výsledku.
  d: string;
  // Rok historického milníku.
  y?: number;
  // Další slova k hledání, která se nezobrazují. Už normalizovaná a oddělená mezerou.
  k?: string;
  // Nadpisy oddílů článku.
  h?: SearchHeading[];
};

export type SearchResult = {
  entry: SearchEntry;
  score: number;
  // Nadpisy oddílů, ve kterých se našlo některé slovo dotazu, nejlepší shody první.
  headings: SearchHeading[];
};

const subscriptDigits = "₀₁₂₃₄₅₆₇₈₉";
const superscriptDigits = "⁰¹²³⁴⁵⁶⁷⁸⁹";

// Malá písmena bez diakritiky, indexy převedené na běžné číslice (CO₂ se shodne s CO2).
export function normalizeSiteSearchText(value: string) {
  return value
    .replace(/[₀-₉]/g, (digit) => String(subscriptDigits.indexOf(digit)))
    .replace(/[⁰¹²³⁴-⁹]/g, (digit) => String(superscriptDigits.indexOf(digit)))
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase("cs");
}

export function searchWords(value: string) {
  return normalizeSiteSearchText(value).split(/[^a-z0-9]+/).filter(Boolean);
}

const suffixes = ["ami", "emi", "ymi", "imi", "ach", "ech", "ich", "ych", "eho", "emu", "um", "em", "ym", "im", "om"];

// Hrubé zkrácení českých koncovek. Nejde o jazykově správný kmen, stačí, že různé tvary
// téhož slova skončí stejně: ledovec, ledovce i ledovců dají „ledovc“, moře i mořem dají „mor“.
export function stemSearchWord(word: string) {
  if (/\d/.test(word)) return word;
  let stem = word;
  for (let round = 0; round < 2; round += 1) {
    const suffix = suffixes.find((ending) => stem.endsWith(ending) && stem.length - ending.length >= 3);
    if (suffix) stem = stem.slice(0, -suffix.length);
    while (stem.length > 3 && /[aeiouy]$/.test(stem)) stem = stem.slice(0, -1);
  }
  // Pohyblivé e: ledovec a ledovce, výsledek a výsledky.
  if (stem.length >= 5 && /[^aeiouy]e[ck]$/.test(stem)) stem = stem.slice(0, -2) + stem.slice(-1);
  return stem;
}

// Slova z dalších textů, která ještě nejsou v názvu a popisu. Každé jen jednou.
export function searchKeywords(texts: string[], alreadyIndexed: string[]) {
  const known = new Set(alreadyIndexed.flatMap(searchWords));
  const words = new Set<string>();
  for (const word of texts.flatMap(searchWords)) {
    if (word.length >= 3 && !known.has(word)) words.add(word);
  }
  return [...words].join(" ");
}

type PreparedField = { words: string[]; stems: string[] };
type PreparedEntry = {
  entry: SearchEntry;
  title: PreparedField;
  description: PreparedField;
  keywords: PreparedField;
  headings: PreparedField[];
};
export type PreparedSearchIndex = PreparedEntry[];

function prepareField(text: string): PreparedField {
  const words = searchWords(text);
  return { words, stems: words.map(stemSearchWord) };
}

// Slova a zkrácené tvary připravíme jednou, ne při každém stisku klávesy.
export function prepareSearchIndex(entries: SearchEntry[]): PreparedSearchIndex {
  return entries.map((entry) => ({
    entry,
    title: prepareField(entry.t),
    description: prepareField(entry.d),
    keywords: prepareField(entry.k ?? ""),
    headings: (entry.h ?? []).map(([, text]) => prepareField(text)),
  }));
}

type QueryToken = { word: string; stem: string };

export function searchQueryTokens(query: string): QueryToken[] {
  // Jednotlivá písmena by našla skoro vše, proto je vynecháme.
  return [...new Set(searchWords(query))]
    .filter((word) => word.length >= 2)
    .map((word) => ({ word, stem: stemSearchWord(word) }));
}

// 2 = slovo v textu začíná slovem dotazu, 1 = shodují se zkrácené tvary, 0 = nic.
function fieldMatch(field: PreparedField, token: QueryToken) {
  let best = 0;
  for (let index = 0; index < field.words.length; index += 1) {
    if (field.words[index].startsWith(token.word)) return 2;
    const stem = field.stems[index];
    // U krátkých kmenů žádáme úplnou shodu, jinak by „mořem“ našlo i „morény“.
    if (token.stem.length >= 4 ? stem.startsWith(token.stem) : stem === token.stem) best = 1;
  }
  return best;
}

const weights = { title: 1000, description: 100, keywords: 30, heading: 10 };
const strength = [0, 0.8, 1];

// Všechna slova dotazu musí být nalezena. Řadí se shoda v názvu, pak v popisu, pak v nadpisu oddílu.
export function searchSite(index: PreparedSearchIndex, query: string): SearchResult[] {
  const tokens = searchQueryTokens(query);
  if (!tokens.length) return [];

  const results: Array<SearchResult & { order: number }> = [];
  index.forEach((prepared, order) => {
    const headingHits = prepared.headings.map(() => 0);
    let score = 0;

    for (const token of tokens) {
      let best = Math.max(
        weights.title * strength[fieldMatch(prepared.title, token)],
        weights.description * strength[fieldMatch(prepared.description, token)],
        weights.keywords * strength[fieldMatch(prepared.keywords, token)],
      );
      prepared.headings.forEach((heading, position) => {
        const match = fieldMatch(heading, token);
        if (!match) return;
        headingHits[position] += 1;
        best = Math.max(best, weights.heading * strength[match]);
      });
      if (!best) return;
      score += best;
    }

    const headings = (prepared.entry.h ?? [])
      .map((heading, position) => ({ heading, hits: headingHits[position], position }))
      .filter(({ hits }) => hits > 0)
      .sort((a, b) => b.hits - a.hits || a.position - b.position)
      .map(({ heading }) => heading);
    results.push({ entry: prepared.entry, score, headings, order });
  });

  return results
    .sort((a, b) => a.entry.s - b.entry.s || b.score - a.score || a.order - b.order)
    .map(({ entry, score, headings }) => ({ entry, score, headings }));
}

// 1 výsledek, 2 výsledky, 5 výsledků.
export function czechPlural(count: number, one: string, few: string, many: string) {
  if (count === 1) return one;
  return count >= 2 && count <= 4 ? few : many;
}
