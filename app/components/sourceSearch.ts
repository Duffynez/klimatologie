// Hledání v knihovně zdrojů. Modul nemá žádné importy, aby jej šlo načíst i v testech bez sestavení.
// Pracuje jen s poli, která karta zdroje už dostává, takže do prohlížeče neposílá žádná další data.

export type SearchableSource = {
  id: string;
  title: string;
  author: string;
  publication: string;
  type: string;
  citationLabel?: string;
  externalUrl?: string;
  openAccessUrl?: string;
  topics: string[];
};

export type SourceSearchIndex = {
  // Název, autor, vydání, typ a témata bez diakritiky a malými písmeny.
  text: string;
  // ID záznamu a adresy malými písmeny, s dekódovanými znaky typu %3C.
  identifiers: string;
  // Totéž jen z písmen a číslic. Díky tomu se shodne DOI „10.1038/nature08019“ s ID „DOI_10_1038_nature08019“.
  compactIdentifiers: string;
};

export function normalizeSearchText(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase("cs");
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
    source.publication,
    source.type,
    source.citationLabel,
    ...source.topics,
  ].filter(Boolean).join(" "));
  const identifiers = [source.id, source.externalUrl, source.openAccessUrl]
    .filter((value): value is string => Boolean(value))
    .map((value) => decodeAddress(value).toLowerCase())
    .join(" ");

  return { text, identifiers, compactIdentifiers: compact(identifiers) };
}

export function matchesSourceQuery(index: SourceSearchIndex, query: string) {
  const textQuery = normalizeSearchText(query).trim();
  if (!textQuery) return true;
  if (index.text.includes(textQuery)) return true;

  const identifierQuery = stripDoiPrefix(decodeAddress(query.trim()).toLowerCase());
  if (!identifierQuery) return false;
  if (index.identifiers.includes(identifierQuery)) return true;

  // Volnější shodu bez oddělovačů zkoušíme jen u dotazů s číslicí, tedy u DOI a ID.
  // Běžná slova by jinak nacházela náhodné shody přes hranice slov v adresách.
  if (!/\d/.test(identifierQuery)) return false;
  const compactQuery = compact(identifierQuery);
  return compactQuery.length >= 4 && index.compactIdentifiers.includes(compactQuery);
}
