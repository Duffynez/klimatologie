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
