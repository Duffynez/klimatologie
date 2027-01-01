// Počet zdrojů v knihovně, které odpovídají dotazu. Používá stejné funkce jako /zdroje/,
// takže číslo souhlasí s tím, co knihovna po otevření odkazu /zdroje/?q=… ukáže.
// Modul načítá app/components/SiteSearch.tsx až při hledání bez výsledku (dynamický import),
// katalog zdrojů se tak nestahuje s každou návštěvou stránky /hledat/.

import { buildSourceSearchIndex, matchesSourceQuery, type SourceSearchIndex } from "../components/sourceSearch";
import { sources } from "../data/sources";

let indexes: SourceSearchIndex[] | undefined;

export function countSources(query: string) {
  if (!query.trim()) return 0;
  indexes ??= sources.map(buildSourceSearchIndex);
  return indexes.filter((index) => matchesSourceQuery(index, query)).length;
}
