"use client";

import { useEffect, useState, useSyncExternalStore, type ReactNode } from "react";
import Link from "next/link";
import type { HistoryBranch, HistoryCategory, HistoryImportance, HistoryPeriod } from "../data/history";
import { allHistoryFilters, defaultHistoryFilters, historyFiltersForAnchor, historyFiltersFromSearch, historySearchForFilters, matchesHistoryFilters, toggleHistoryImportance, type HistoryFilters } from "./historyFilters";
import styles from "./HistoryTimeline.module.css";

export type HistoryTimelineItem = {
  id: string;
  year: number;
  branch: HistoryBranch;
  category: HistoryCategory;
  importance: HistoryImportance;
  content: ReactNode;
};

const filterChangeEvent = "historyfilterschange";
const subscribeToLocation = (onChange: () => void) => {
  const events = ["popstate", "hashchange", filterChangeEvent];
  events.forEach(event => window.addEventListener(event, onChange));
  return () => events.forEach(event => window.removeEventListener(event, onChange));
};
const locationSnapshot = () => window.location.href;
const serverLocationSnapshot = () => null;
const mobileQuery = "(max-width: 700px)";
const subscribeToMobile = (onChange: () => void) => {
  const query = window.matchMedia(mobileQuery);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
};
const mobileSnapshot = () => window.matchMedia(mobileQuery).matches;
const serverMobileSnapshot = () => false;

export function HistoryTimeline({ items, periods, branches, categories, importances }: {
  items: HistoryTimelineItem[];
  periods: HistoryPeriod[];
  branches: { value: HistoryBranch; label: string }[];
  categories: { value: HistoryCategory; branch: HistoryBranch; label: string; description: string; href: string | null }[];
  importances: { value: HistoryImportance; label: string; description: string; filterLabel: string }[];
}) {
  // The URL is the client state, including on Back/Forward and on a shared link.
  // Static HTML remains complete and does not depend on query parameters.
  const locationHref = useSyncExternalStore(subscribeToLocation, locationSnapshot, serverLocationSnapshot);
  const location = locationHref ? new URL(locationHref) : null;
  const filters = location
    ? historyFiltersForAnchor(items, location.hash) ?? historyFiltersFromSearch(location.search) ?? defaultHistoryFilters
    : allHistoryFilters;
  const mobile = useSyncExternalStore(subscribeToMobile, mobileSnapshot, serverMobileSnapshot);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const filtersOpen = !mobile || mobileFiltersOpen;
  const { branch, category, importances: selectedImportances } = filters;
  const matches = (item: HistoryTimelineItem) => matchesHistoryFilters(item, filters);
  const activeCategory = categories.find(option => option.value === category);
  const visibleItems = items.filter(matches);
  const visiblePeriods = periods.filter(period =>
    visibleItems.some(item => item.year >= period.from && item.year <= period.to));
  const countFor = (overrides: Partial<typeof filters>) =>
    items.filter(item => matchesHistoryFilters(item, { ...filters, ...overrides })).length;

  const setSelection = (next: HistoryFilters) => {
    const url = new URL(window.location.href);
    url.search = historySearchForFilters(next, url.search);
    // A previous deep link must not override a later, deliberate filter change.
    if (url.hash.startsWith("#milnik-")) url.hash = "";
    window.history.replaceState(window.history.state, "", url);
    window.dispatchEvent(new Event(filterChangeEvent));
  };
  const selectBranch = (value: HistoryBranch | "all") => setSelection({ ...filters, branch: value, category: "all" });
  const reset = () => setSelection(allHistoryFilters);
  const selectAllImportances = () => setSelection({ ...filters, importances: allHistoryFilters.importances });
  const selectionLabel = [
    activeCategory?.label ?? branches.find(option => option.value === branch)?.label ?? "Všechny části",
    selectedImportances.length ? `důležitost ${selectedImportances.join(", ")}` : "žádný stupeň",
  ].join(" · ");

  useEffect(() => {
    if (!locationHref) return;
    const hash = new URL(locationHref).hash;
    if (!historyFiltersForAnchor(items, hash)) return;
    const frame = requestAnimationFrame(() => document.getElementById(hash.slice(1))?.scrollIntoView());
    return () => cancelAnimationFrame(frame);
  }, [items, locationHref]);

  return (
    <div id="historicka-osa" className={styles.timeline}>
      <div className={styles.filters} role="region" aria-label="Filtry historické osy">
        <button type="button" className={styles.filterToggle} hidden={!mobile}
          aria-expanded={filtersOpen} aria-controls="history-filter-controls"
          onClick={() => setMobileFiltersOpen(open => !open)}>
          <span>{filtersOpen ? "Skrýt filtry" : "Upravit filtry"}</span>
          <span className={styles.selectionLabel}>{selectionLabel}</span>
        </button>
        <div id="history-filter-controls" className={styles.filterControls} hidden={!filtersOpen}>
        <fieldset className={styles.importances} aria-describedby="history-importance-help">
          <legend>Důležitost milníků</legend>
          <p id="history-importance-help" className={styles.filterHelp}>
            Zaškrtněte libovolnou kombinaci. 1 je nejvyšší důležitost.
          </p>
          <div className={styles.importanceChoices}>
            {importances.map(option => (
              <label key={option.value} className={styles.importanceChoice}
                data-selected={selectedImportances.includes(option.value)}>
                <input type="checkbox" className={styles.importanceCheckbox}
                  data-history-importance-option={option.value} aria-label={option.filterLabel}
                  checked={selectedImportances.includes(option.value)}
                  onChange={() => setSelection(toggleHistoryImportance(filters, option.value))} />
                <span>{option.value} · {option.label}</span>
                <span className={styles.choiceCount} aria-hidden="true">
                  {countFor({ importances: [option.value] })}
                </span>
              </label>
            ))}
          </div>
          <button type="button" className={styles.selectAllImportances} onClick={selectAllImportances}>
            Vybrat všechny stupně
          </button>
        </fieldset>
        <fieldset className={styles.branches}>
          <legend>Část historie</legend>
          <div className={styles.branchChoices}>
            <button type="button" className={styles.branchChoice} data-history-branch="all"
              aria-label="Všechny" aria-pressed={branch === "all"} onClick={() => selectBranch("all")}>
              Všechny <span className={styles.choiceCount} aria-hidden="true">{countFor({ branch: "all", category: "all" })}</span>
            </button>
            {branches.map(option => (
              <button key={option.value} type="button" className={styles.branchChoice}
                data-history-branch={option.value} aria-label={option.label}
                aria-pressed={branch === option.value} onClick={() => selectBranch(option.value)}>
                {option.label}{" "}
                <span className={styles.choiceCount} aria-hidden="true">
                  {countFor({ branch: option.value, category: "all" })}
                </span>
              </button>
            ))}
          </div>
        </fieldset>
        <fieldset className={styles.categories} hidden={branch !== "science"}>
          <legend>Oblast vědy</legend>
          <div className={styles.categoryChoices}>
            <button type="button" className={styles.categoryChoice} data-history-category="all"
              aria-label="Všechny oblasti" aria-pressed={category === "all"}
              onClick={() => setSelection({ ...filters, category: "all" })}>
              <span className={styles.choiceHeading}>
                <span>Všechny oblasti</span>
                <span className={styles.choiceCount} aria-hidden="true">
                  {countFor({ branch: "science", category: "all" })}
                </span>
              </span>
              <span className={styles.choiceDescription}>Celý vývoj vědeckého poznání</span>
            </button>
            {categories.filter(option => option.branch === "science").map(option => (
              <button key={option.value} type="button" className={styles.categoryChoice}
                data-history-category={option.value} aria-label={option.label}
                aria-describedby={`history-area-${option.value}-description`}
                aria-pressed={category === option.value}
                onClick={() => setSelection({ ...filters, category: option.value })}>
                <span className={styles.choiceHeading}>
                  <span>{option.label}</span>
                  <span className={styles.choiceCount} aria-hidden="true">
                    {countFor({ branch: "science", category: option.value })}
                  </span>
                </span>
                <span id={`history-area-${option.value}-description`} className={styles.choiceDescription}>
                  {option.description}
                </span>
              </button>
            ))}
          </div>
        </fieldset>
        </div>
        <div className={styles.filterFooter}>
        <p className={styles.count} role="status" aria-live="polite" aria-atomic="true">
          Zobrazeno {visibleItems.length} z {items.length} milníků
        </p>
        <button type="button" className={styles.reset} onClick={reset}>Zobrazit celou osu</button>
        {activeCategory?.href && (
          <Link className={styles.categoryLink} href={activeCategory.href}>
            Prozkoumat {activeCategory.label.toLocaleLowerCase("cs")} →
          </Link>
        )}
        </div>
      </div>
      <noscript><p>Filtry vyžadují JavaScript. Níže je celý výběr milníků všech tří stupňů důležitosti.</p></noscript>

      {visibleItems.length ? (
        <nav className={styles.periodNav} aria-label="Období historické osy">
          <span>Přejít na období</span>
          {visiblePeriods.map(period => <a key={period.id} href={`#${period.id}`}>{period.label}</a>)}
        </nav>
      ) : (
        <div className={styles.empty}>
          <p>{selectedImportances.length
            ? "Této kombinaci důležitosti a oblasti neodpovídá žádný milník."
            : "Není vybrán žádný stupeň důležitosti. Zaškrtněte alespoň jeden nebo vyberte všechny stupně."}</p>
          <button type="button" onClick={reset}>Zrušit filtry</button>
        </div>
      )}

      {periods.map(period => (
        <section key={period.id} id={period.id} className={styles.period}
          aria-labelledby={`${period.id}-title`}
          hidden={!visiblePeriods.includes(period)}>
          <h2 id={`${period.id}-title`} className={styles.periodTitle}>{period.label}</h2>
          <ol className={styles.events}>
            {items.filter(item => item.year >= period.from && item.year <= period.to).map(item => (
              <li key={item.id} id={`milnik-${item.id}`} className={styles.event}
                data-history-year={item.year} data-history-branch={item.branch}
                data-history-category={item.category} data-history-importance={item.importance} hidden={!matches(item)}>
                {item.content}
              </li>
            ))}
          </ol>
        </section>
      ))}
    </div>
  );
}
