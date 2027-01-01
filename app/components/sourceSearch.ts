// Hledání v knihovně zdrojů. Modul nemá žádné importy, aby jej šlo načíst i v testech bez sestavení.
// Pracuje jen s poli, která karta zdroje už dostává, takže do prohlížeče neposílá žádná další data.
// Dotaz se dělí na slova a každé slovo musí záznam obsahovat, stejně jako při hledání přes celý web.

export type SearchableSource = {
  id: string;
  title: string;
  author: string;
  publication: string;
  type: string;
  year?: number;
  yearLabel?: string;
  citationLabel?: string;
  externalUrl?: string;
  openAccessUrl?: string;
  topics: string[];
};

export type SourceSearchIndex = {
  // Název, autor, rok, vydání, typ a témata bez diakritiky a malými písmeny.
  text: string;
  // Jednotlivá slova téhož textu a jejich zkrácené tvary.
  words: string[];
  stems: string[];
  // ID záznamu a adresy malými písmeny, s dekódovanými znaky typu %3C.
  identifiers: string;
  // Totéž jen z písmen a číslic. Díky tomu se shodne DOI „10.1038/nature08019“ s ID „DOI_10_1038_nature08019“.
  compactIdentifiers: string;
};

const subscriptDigits = "₀₁₂₃₄₅₆₇₈₉";
const superscriptDigits = "⁰¹²³⁴⁵⁶⁷⁸⁹";

// Malá písmena bez diakritiky, indexy převedené na běžné číslice (CO₂ se shodne s CO2).
export function normalizeSearchText(value: string) {
  return value
    .replace(/[₀-₉]/g, (digit) => String(subscriptDigits.indexOf(digit)))
    .replace(/[⁰¹²³⁴-⁹]/g, (digit) => String(superscriptDigits.indexOf(digit)))
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase("cs");
}

function searchWords(normalized: string) {
  return normalized.split(/[^a-z0-9]+/).filter(Boolean);
}

const suffixes = ["ami", "emi", "ymi", "imi", "ach", "ech", "ich", "ych", "eho", "emu", "um", "em", "ym", "im", "om"];

// Hrubé zkrácení českých koncovek, stejné jako v siteSearch.ts (modul nesmí nic importovat, proto je
// funkce zde podruhé). Různé tvary téhož slova skončí stejně: ledovec, ledovce i ledovců dají „ledovc“.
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

function decodeAddress(value: string) {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

function compact(value: string) {
  return value.replace(/[^a-z0-9]+/g, "");
}

// Z dotazu odstraní běžné zápisy předpony DOI: https://doi.org/, dx.doi.org/ nebo „doi:“.
function stripDoiPrefix(value: string) {
  return value
    .replace(/^(?:https?:\/\/)?(?:dx\.)?doi\.org\//, "")
    .replace(/^doi:\s*/, "");
}

export function buildSourceSearchIndex(source: SearchableSource): SourceSearchIndex {
  const text = normalizeSearchText([
    source.title,
    source.author,
    source.year === undefined ? undefined : String(source.year),
    source.yearLabel,
    source.publication,
    source.type,
    source.citationLabel,
    ...source.topics,
  ].filter(Boolean).join(" "));
  const identifiers = [source.id, source.externalUrl, source.openAccessUrl]
    .filter((value): value is string => Boolean(value))
    .map((value) => decodeAddress(value).toLowerCase())
    .join(" ");
  const words = [...new Set(searchWords(text))];

  return { text, words, stems: words.map(stemSearchWord), identifiers, compactIdentifiers: compact(identifiers) };
}

// Slovo dotazu se shodne, když jím některé slovo záznamu začíná, když se shodují zkrácené tvary,
// nebo když je obsaženo v ID či adrese záznamu.
function matchesWord(index: SourceSearchIndex, word: string) {
  const stem = stemSearchWord(word);
  for (let position = 0; position < index.words.length; position += 1) {
    if (index.words[position].startsWith(word)) return true;
    const candidate = index.stems[position];
    // U krátkých kmenů žádáme úplnou shodu, jinak by „mořem“ našlo i „morény“.
    if (stem.length >= 4 ? candidate.startsWith(stem) : candidate === stem) return true;
  }
  return word.length >= 3 && index.identifiers.includes(word);
}

// Celý dotaz jako DOI, ID nebo adresa.
function matchesIdentifier(index: SourceSearchIndex, query: string) {
  const identifierQuery = stripDoiPrefix(decodeAddress(query.trim()).toLowerCase());
  if (!identifierQuery) return false;
  if (index.identifiers.includes(identifierQuery)) return true;

  // Volnější shodu bez oddělovačů zkoušíme jen u dotazů s číslicí, tedy u DOI a ID.
  // Běžná slova by jinak nacházela náhodné shody přes hranice slov v adresách.
  if (!/\d/.test(identifierQuery)) return false;
  const compactQuery = compact(identifierQuery);
  return compactQuery.length >= 4 && index.compactIdentifiers.includes(compactQuery);
}

export function matchesSourceQuery(index: SourceSearchIndex, query: string) {
  const textQuery = normalizeSearchText(query).trim();
  if (!textQuery) return true;
  // Přesná část textu, například dvě slova za sebou nebo úryvek uprostřed slova.
  if (index.text.includes(textQuery)) return true;
  if (matchesIdentifier(index, query)) return true;

  // Jinak musí záznam obsahovat každé slovo dotazu zvlášť: „hansen 1988“, „Hansen Lebedeff“.
  const words = searchWords(textQuery);
  return words.length > 0 && words.every((word) => matchesWord(index, word));
}
