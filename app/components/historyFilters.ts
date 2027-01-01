import type { HistoryBranch, HistoryCategory, HistoryImportance } from "../data/history";

export type HistoryFilters = {
  branch: HistoryBranch | "all";
  category: HistoryCategory | "all";
  importances: readonly HistoryImportance[];
};

type FilterableMilestone = {
  id: string;
  branch: HistoryBranch;
  category: HistoryCategory;
  importance: HistoryImportance;
};

export const defaultHistoryFilters: HistoryFilters = { branch: "all", category: "all", importances: [1] };
export const allHistoryFilters: HistoryFilters = { branch: "all", category: "all", importances: [1, 2, 3] };

// An explicit empty importance parameter represents the empty selection.
export function historyFiltersFromSearch(search: string): HistoryFilters | null {
  const params = new URLSearchParams(search);
  if (!["vetev", "oblast", "dulezitost"].some(key => params.has(key))) return null;
  const branch = params.get("vetev");
  const category = params.get("oblast");
  const values = params.get("dulezitost");
  const importances = allHistoryFilters.importances.filter(value => values?.split(",").includes(String(value)));
  return {
    branch: branch === "science" || branch === "politics" || branch === "culture" ? branch : "all",
    category: branch === "science" && (category === "observations" || category === "methods" || category === "mechanisms")
      ? category : "all",
    importances: values === "" || importances.length ? importances : defaultHistoryFilters.importances,
  };
}

export function historySearchForFilters(filters: HistoryFilters, search = ""): string {
  const params = new URLSearchParams(search);
  if (filters.branch === "all") params.delete("vetev");
  else params.set("vetev", filters.branch);
  if (filters.branch !== "science" || filters.category === "all") params.delete("oblast");
  else params.set("oblast", filters.category);
  params.set("dulezitost", filters.importances.join(","));
  return "?" + params.toString();
}

export function toggleHistoryImportance(filters: HistoryFilters, importance: HistoryImportance): HistoryFilters {
  return {
    ...filters,
    importances: filters.importances.includes(importance)
      ? filters.importances.filter(value => value !== importance)
      : [...filters.importances, importance].sort((a, b) => a - b),
  };
}

export function matchesHistoryFilters(item: FilterableMilestone, filters: HistoryFilters) {
  return filters.importances.includes(item.importance) &&
    (filters.branch === "all" || item.branch === filters.branch) &&
    (filters.category === "all" || item.category === filters.category);
}

export function historyFiltersForAnchor(items: Pick<FilterableMilestone, "id">[], hash: string): HistoryFilters | null {
  return items.some(item => hash === "#milnik-" + item.id) ? allHistoryFilters : null;
}

// A milestone link reveals the whole timeline only when the current selection would hide its target.
// `revealed` tells the page to explain the switch to the reader.
export function historySelectionForLocation<Item extends FilterableMilestone>(items: Item[], hash: string, search: string):
  { filters: HistoryFilters; target: Item | null; revealed: boolean } {
  const selected = historyFiltersFromSearch(search) ?? defaultHistoryFilters;
  const target = items.find(item => hash === "#milnik-" + item.id) ?? null;
  const revealed = target !== null && !matchesHistoryFilters(target, selected);
  return { filters: revealed ? allHistoryFilters : selected, target, revealed };
}

// Jump stops of the timeline: the first shown milestone of every decade.
export function historyDecadeStops<Item extends { id: string; year: number }>(items: Item[]): { decade: number; id: string }[] {
  const stops: { decade: number; id: string }[] = [];
  for (const item of items) {
    const decade = Math.floor(item.year / 10) * 10;
    if (stops.at(-1)?.decade !== decade) stops.push({ decade, id: item.id });
  }
  return stops;
}

// Czech plural of „milník“ after a number in the nominative or accusative.
export function historyMilestoneNoun(count: number): string {
  return count === 1 ? "milník" : count >= 2 && count <= 4 ? "milníky" : "milníků";
}

// The sentence above the timeline. It names how many milestones the selection hides.
export function historySelectionSentence(filters: HistoryFilters, shown: number, total: number): string {
  if (shown === total) return `Ukazujeme všech ${total} milníků.`;
  const hidden = total - shown;
  const rest = hidden === 1 ? "Další 1 zobrazíte" : hidden <= 4 ? `Další ${hidden} zobrazíte` : `Dalších ${hidden} zobrazíte`;
  if (shown === 0) return `Výběru neodpovídá žádný milník. Všech ${total} zobrazíte tlačítkem Zobrazit celou osu.`;
  const onlyEssential = filters.branch === "all" && filters.category === "all" &&
    filters.importances.length === 1 && filters.importances[0] === 1;
  const what = onlyEssential
    ? `${shown} ${shown <= 4 ? "zásadní" : "zásadních"} ${historyMilestoneNoun(shown)}`
    : `${shown} z ${total} milníků`;
  return `Ukazujeme ${what}. ${rest} tlačítkem Zobrazit celou osu.`;
}
