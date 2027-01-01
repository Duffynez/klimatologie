// Hledání přes celý web. Modul nemá žádné importy, aby jej šlo načíst i v testech bez sestavení
// (stejně jako sourceSearch.ts, jehož normalizaci bez diakritiky zde opakujeme).
// Index sestavuje app/hledat/searchIndex.ts z katalogů, z app/data/searchSynonyms.ts a z app/data/searchHeadings.json.

// Klíče sekcí v pořadí, ve kterém je čísluje pole `s` záznamu. Názvy a popisy sekcí jsou v app/data/sections.ts.
export const searchSectionKeys = ["pozorovani", "metody", "mechanismy", "projekce", "dusledky", "historie"] as const;

// Nadpis oddílu: kotva (prázdná, když ji nadpis nemá) a text.
export type SearchHeading = [anchor: string, text: string];

// Krátké klíče drží malý objem dat posílaných do prohlížeče.
export type SearchEntry = {
  // Pořadí sekce v searchSectionKeys.
  s: number;
  // Adresa článku nebo milníku.
  u: string;
  // Název.
  t: string;
  // Popis z katalogu, zobrazuje se ve výsledku.
  d: string;
  // Rok historického milníku.
  y?: number;
  // Slova čtenářů z app/data/searchSynonyms.ts, výrazy oddělené středníkem. Nezobrazují se.
  a?: string;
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

// Slova z písmen a číslic. Desetinné číslo zůstává jedním slovem, aby šlo hledat „1,5 °C“.
export function searchWords(value: string) {
  return (normalizeSiteSearchText(value).match(/\d+(?:[.,]\d+)+|[a-z0-9]+/g) ?? []).map((word) => word.replace(/\./g, ","));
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
  synonyms: PreparedField[];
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
    synonyms: (entry.a ?? "").split(";").filter((phrase) => phrase.trim()).map(prepareField),
    description: prepareField(entry.d),
    keywords: prepareField(entry.k ?? ""),
    headings: (entry.h ?? []).map(([, text]) => prepareField(text)),
  }));
}

type QueryToken = { word: string; stem: string };

// Slova, která dotaz jen spojují. Vynecháme je, pokud v dotazu zůstane jiné slovo:
// „proč se otepluje“ hledá „otepluje“.
const fillerWords = new Set(["se", "si", "ve", "ke", "ze", "na", "do", "od", "po", "za", "pro", "pri", "je", "jsou", "to", "co", "jak", "proc", "kdy", "kde", "nebo"]);

export function searchQueryTokens(query: string): QueryToken[] {
  // Jednotlivá písmena by našla skoro vše, proto je vynecháme.
  const words = [...new Set(searchWords(query))].filter((word) => word.length >= 2);
  const meaningful = words.filter((word) => !fillerWords.has(word));
  return (meaningful.length ? meaningful : words).map((word) => ({ word, stem: stemSearchWord(word) }));
}

// 3 = stejné slovo, 2 = slovo v textu začíná slovem dotazu, 1 = shodují se zkrácené tvary, 0 = nic.
function wordMatch(word: string, stem: string, token: QueryToken) {
  if (word === token.word) return 3;
  if (word.startsWith(token.word)) return 2;
  // U krátkých kmenů žádáme úplnou shodu, jinak by „mořem“ našlo i „morény“.
  return (token.stem.length >= 4 ? stem.startsWith(token.stem) : stem === token.stem) ? 1 : 0;
}

function fieldMatch(field: PreparedField, token: QueryToken) {
  let best = 0;
  for (let index = 0; index < field.words.length && best < 3; index += 1) {
    best = Math.max(best, wordMatch(field.words[index], field.stems[index], token));
  }
  return best;
}

// Váha pole, ve kterém se slovo našlo: název, slova čtenářů, popis, další slova, nadpis oddílu.
const weights = { title: 1000, synonyms: 400, description: 100, keywords: 30, heading: 10 };
const strength = [0, 0.8, 0.9, 1];
// Celý víceslovný dotaz nalezený pohromadě v názvu nebo ve slovech čtenářů má přednost před slovy roztroušenými po záznamu.
const phraseBonus = { title: 2000, synonyms: 1600 };
// Milník historie je odstavec na časové ose. Shoda v jeho názvu proto stojí za shodou v názvu
// a ve slovech čtenářů u článku, ale před shodou v popisu.
const historySection = searchSectionKeys.indexOf("historie");
const historyTitle = { word: 0.3, phrase: 0.7 };

// Hledá v poli všechna slova dotazu hned za sebou a ve stejném pořadí („skleníkový efekt“).
// Vrací sílu nejslabšího slova nejlepšího výskytu, nebo 0.
function phraseMatch(field: PreparedField, phrase: QueryToken[]) {
  let best = 0;
  for (let start = 0; start + phrase.length <= field.words.length; start += 1) {
    let weakest = 1;
    for (let offset = 0; offset < phrase.length && weakest > 0; offset += 1) {
      weakest = Math.min(weakest, strength[wordMatch(field.words[start + offset], field.stems[start + offset], phrase[offset])]);
    }
    best = Math.max(best, weakest);
  }
  return best;
}

// Všechna slova dotazu musí být nalezena. Výsledky se řadí podle síly shody bez ohledu na sekci:
// název, slova čtenářů, popis, další slova, nadpis oddílu. Při stejné síle rozhoduje pořadí sekcí a katalogu.
export function searchSite(index: PreparedSearchIndex, query: string): SearchResult[] {
  const tokens = searchQueryTokens(query);
  if (!tokens.length) return [];
  // Sousloví posuzujeme se všemi slovy dotazu, i s těmi spojovacími.
  const phrase = searchWords(query).map((word) => ({ word, stem: stemSearchWord(word) }));

  const results: Array<SearchResult & { order: number }> = [];
  index.forEach((prepared, order) => {
    const headingHits = prepared.headings.map(() => 0);
    const history = prepared.entry.s === historySection;
    const titleFactor = history ? historyTitle.word : 1;
    let score = 0;

    for (const token of tokens) {
      let best = Math.max(
        weights.title * titleFactor * strength[fieldMatch(prepared.title, token)],
        weights.synonyms * Math.max(0, ...prepared.synonyms.map((field) => strength[fieldMatch(field, token)])),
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

    if (phrase.length >= 2) {
      score += Math.max(
        phraseBonus.title * (history ? historyTitle.phrase : 1) * phraseMatch(prepared.title, phrase),
        phraseBonus.synonyms * Math.max(0, ...prepared.synonyms.map((field) => phraseMatch(field, phrase))),
      );
    }

    const headings = (prepared.entry.h ?? [])
      .map((heading, position) => ({ heading, hits: headingHits[position], position }))
      .filter(({ hits }) => hits > 0)
      .sort((a, b) => b.hits - a.hits || a.position - b.position)
      .map(({ heading }) => heading);
    results.push({ entry: prepared.entry, score, headings, order });
  });

  return results
    .sort((a, b) => b.score - a.score || a.entry.s - b.entry.s || a.order - b.order)
    .map(({ entry, score, headings }) => ({ entry, score, headings }));
}

// Liší se slova právě jednou úpravou? Záměna písmene, prohození dvou sousedních, jedno písmeno navíc nebo chybějící.
export function differsByOneEdit(a: string, b: string) {
  if (a === b || Math.abs(a.length - b.length) > 1) return false;
  let same = 0;
  while (same < a.length && same < b.length && a[same] === b[same]) same += 1;
  if (a.length === b.length) {
    if (a.slice(same + 1) === b.slice(same + 1)) return true;
    return a[same] === b[same + 1] && a[same + 1] === b[same] && a.slice(same + 2) === b.slice(same + 2);
  }
  const [shorter, longer] = a.length < b.length ? [a, b] : [b, a];
  return shorter.slice(same) === longer.slice(same + 1);
}

type KnownWord = { shown: string; count: number };
const vocabularies = new WeakMap<PreparedSearchIndex, Map<string, KnownWord>>();

// Slova z názvů, slov čtenářů, popisů a nadpisů v podobě, v jaké je web píše, a počet záznamů, kde se vyskytují.
function vocabulary(index: PreparedSearchIndex) {
  let known = vocabularies.get(index);
  if (known) return known;
  known = new Map();
  for (const { entry } of index) {
    const text = [entry.t, entry.a ?? "", entry.d, ...(entry.h ?? []).map((heading) => heading[1])].join(" ");
    const seen = new Set<string>();
    for (const shown of text.toLocaleLowerCase("cs").match(/[\p{L}\p{N}]+/gu) ?? []) {
      const words = searchWords(shown);
      if (words.length !== 1 || words[0].length < 5 || seen.has(words[0])) continue;
      const word = words[0];
      seen.add(word);
      const item = known.get(word);
      if (item) item.count += 1;
      else known.set(word, { shown, count: 1 });
    }
  }
  vocabularies.set(index, known);
  return known;
}

// Slova dotazu delší než tolik znaků smíme při překlepu opravit.
const correctionMinLength = 6;

// Dotaz s opraveným překlepem, nebo null. Opravujeme jen slovo, které web vůbec nezná,
// a jen na slovo lišící se jednou úpravou a stejným prvním písmenem. Volá se až po hledání bez výsledku.
export function correctedSearchQuery(index: PreparedSearchIndex, query: string): string | null {
  const known = vocabulary(index);
  const replacements = new Map<string, string>();
  for (const token of searchQueryTokens(query)) {
    if (searchSite(index, token.word).length) continue;
    if (token.word.length < correctionMinLength || /\d/.test(token.word)) return null;
    let best: KnownWord | undefined;
    for (const [word, item] of known) {
      if (word[0] !== token.word[0] || !differsByOneEdit(word, token.word)) continue;
      if (!best || item.count > best.count) best = item;
    }
    if (!best) return null;
    replacements.set(token.word, best.shown);
  }
  if (!replacements.size) return null;
  const corrected = query.trim().split(/\s+/).map((part) => {
    const words = searchWords(part);
    return words.length === 1 ? replacements.get(words[0]) ?? part : part;
  }).join(" ");
  return searchSite(index, corrected).length ? corrected : null;
}

// 1 výsledek, 2 výsledky, 5 výsledků.
export function czechPlural(count: number, one: string, few: string, many: string) {
  if (count === 1) return one;
  return count >= 2 && count <= 4 ? few : many;
}
