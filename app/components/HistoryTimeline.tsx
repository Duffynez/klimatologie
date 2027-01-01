"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type MouseEvent, type ReactNode } from "react";
import type { HistoryBranch, HistoryCategory, HistoryImportance, HistoryPeriod } from "../data/history";
import { allHistoryFilters, historyDecadeStops, historyFiltersFromSearch, historyMilestoneNoun, historySearchForFilters, historySelectionForLocation, historySelectionSentence, matchesHistoryFilters, toggleHistoryImportance, type HistoryFilters } from "./historyFilters";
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
  importances: { value: HistoryImportance; label: string; description: string }[];
}) {
  // The URL is the client state, including on Back/Forward and on a shared link.
  // Static HTML remains complete and does not depend on query parameters.
  const locationHref = useSyncExternalStore(subscribeToLocation, locationSnapshot, serverLocationSnapshot);
  const location = locationHref ? new URL(locationHref) : null;
  // A milestone link keeps the current selection when its target is part of it.
  // Otherwise it reveals the whole timeline and the target card says so.
  const { filters, target, revealed } = location
    ? historySelectionForLocation(items, location.hash, location.search)
    : { filters: allHistoryFilters, target: null, revealed: false };
  const mobile = useSyncExternalStore(subscribeToMobile, mobileSnapshot, serverMobileSnapshot);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const filtersOpen = !mobile || mobileFiltersOpen;
  const { branch, category, importances: selectedImportances } = filters;
  const matches = (item: HistoryTimelineItem) => matchesHistoryFilters(item, filters);
  const activeCategory = categories.find(option => option.value === category);
  const visibleItems = items.filter(matches);
  const visiblePeriods = periods.filter(period =>
    visibleItems.some(item => item.year >= period.from && item.year <= period.to));
  const stops = historyDecadeStops(visibleItems);
  const stopIds = new Map(stops.map(stop => [stop.id, stop.decade]));
  const countHelp = "Počet milníků při současném výběru ostatních filtrů";
  const rootRef = useRef<HTMLDivElement>(null);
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

  // While a link has revealed the whole timeline, a jump inside the page would replace its anchor
  // and drop back to the earlier selection. Store the full selection in the address first.
  const keepRevealedSelection = (event: MouseEvent<HTMLDivElement>) => {
    if (!revealed || !(event.target instanceof Element) || !event.target.closest('a[href^="#"]')) return;
    const url = new URL(window.location.href);
    url.search = historySearchForFilters(allHistoryFilters, url.search);
    window.history.replaceState(window.history.state, "", url);
  };
  // On a phone the open panel is taller than the screen. Its button closes it and shows the result.
  const showResults = () => {
    setMobileFiltersOpen(false);
    requestAnimationFrame(() => requestAnimationFrame(() =>
      rootRef.current?.querySelector("li[data-history-year]:not([hidden])")?.scrollIntoView()));
  };
  const targetId = target?.id;

  useEffect(() => {
    if (!targetId) return;
    const frame = requestAnimationFrame(() => document.getElementById("milnik-" + targetId)?.scrollIntoView());
    return () => cancelAnimationFrame(frame);
  }, [targetId, locationHref]);

  // The jump strip sticks below the site header, whose height depends on the width of the window.
  useEffect(() => {
    const header = document.querySelector<HTMLElement>(".site-header");
    const root = rootRef.current;
    if (!header || !root) return;
    const update = () => root.style.setProperty("--history-sticky-top",
      (getComputedStyle(header).position === "sticky" ? Math.ceil(header.getBoundingClientRect().height) : 0) + "px");
    update();
    const observer = new ResizeObserver(update);
    observer.observe(header);
    window.addEventListener("resize", update);
    return () => { observer.disconnect(); window.removeEventListener("resize", update); };
  }, []);

  return (
    <div id="historicka-osa" className={styles.timeline} ref={rootRef} onClickCapture={keepRevealedSelection}>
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
                  data-history-importance-option={option.value}
                  checked={selectedImportances.includes(option.value)}
                  onChange={() => setSelection(toggleHistoryImportance(filters, option.value))} />
                <span>{option.value} · {option.label}</span>
                <span className={styles.choiceCount} aria-hidden="true" title={countHelp}>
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
              aria-pressed={branch === "all"} onClick={() => selectBranch("all")}>
              Všechny <span className={styles.choiceCount} aria-hidden="true" title={countHelp}>{countFor({ branch: "all", category: "all" })}</span>
            </button>
            {branches.map(option => (
              <button key={option.value} type="button" className={styles.branchChoice}
                data-history-branch={option.value}
                aria-pressed={branch === option.value} onClick={() => selectBranch(option.value)}>
                {option.label}{" "}
                <span className={styles.choiceCount} aria-hidden="true" title={countHelp}>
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
              aria-pressed={category === "all"}
              onClick={() => setSelection({ ...filters, category: "all" })}>
              <span className={styles.choiceHeading}>
                <span>Všechny oblasti</span>
                <span className={styles.choiceCount} aria-hidden="true" title={countHelp}>
                  {countFor({ branch: "science", category: "all" })}
                </span>
              </span>
              <span className={styles.choiceDescription}>Celý vývoj vědeckého poznání</span>
            </button>
            {categories.filter(option => option.branch === "science").map(option => (
              <button key={option.value} type="button" className={styles.categoryChoice}
                data-history-category={option.value}
                aria-pressed={category === option.value}
                onClick={() => setSelection({ ...filters, category: option.value })}>
                <span className={styles.choiceHeading}>
                  <span>{option.label}</span>
                  <span className={styles.choiceCount} aria-hidden="true" title={countHelp}>
                    {countFor({ branch: "science", category: option.value })}
                  </span>
                </span>
                <span className={styles.choiceDescription}>
                  {option.description}
                </span>
              </button>
            ))}
          </div>
        </fieldset>
        <p className={styles.countHelp}>Čísla u voleb udávají počet milníků při současném výběru ostatních filtrů.</p>
        {mobile && (
          <div className={styles.applyBar}>
            <button type="button" className={styles.apply} onClick={showResults} disabled={!visibleItems.length}>
              {visibleItems.length
                ? `Zobrazit ${visibleItems.length} ${historyMilestoneNoun(visibleItems.length)} ↓`
                : "Výběru neodpovídá žádný milník"}
            </button>
          </div>
        )}
        </div>
        <div className={styles.filterFooter}>
        <p className={styles.count} role="status" aria-live="polite" aria-atomic="true">
          {historySelectionSentence(filters, visibleItems.length, items.length)}
        </p>
        {visibleItems.length < items.length && (
          <button type="button" className={styles.reset} onClick={reset}>Zobrazit celou osu</button>
        )}
        {activeCategory?.href && (
          <a className={styles.categoryLink} href={activeCategory.href}>
            Prozkoumat {activeCategory.label.toLocaleLowerCase("cs")} →
          </a>
        )}
        </div>
      </div>
      <noscript><p>Filtry vyžadují JavaScript. Níže je celý výběr milníků všech tří stupňů důležitosti.</p></noscript>

      {visibleItems.length ? (
        <nav className={styles.jumpNav} aria-label="Skok po desetiletích">
          <a className={styles.jumpTop} href="#historicka-osa"><span aria-hidden="true">↑</span> Nahoru</a>
          <span className={styles.jumpLabel}>Přejít na desetiletí</span>
          <ul className={styles.jumpList}>
            {stops.map(stop => {
              // The first decade of a period leads to the heading of the period.
              const period = visiblePeriods.find(option =>
                visibleItems.find(item => item.year >= option.from && item.year <= option.to)?.id === stop.id);
              return (
                <li key={stop.decade}>
                  <a href={"#" + (period?.id ?? "desetileti-" + stop.decade)}
                    title={`Milníky z let ${stop.decade}–${stop.decade + 9}`}>{stop.decade}</a>
                </li>
              );
            })}
          </ul>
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
                {stopIds.has(item.id) && <span id={"desetileti-" + stopIds.get(item.id)} className={styles.jumpAnchor} />}
                {revealed && targetId === item.id && (
                  <p className={styles.arrivalNote}>
                    Odkaz vede na tento milník. {historyFiltersFromSearch(location?.search ?? "") ? "Zvolený" : "Výchozí"} výběr
                    ho neobsahuje, proto ukazujeme celou osu se všemi {items.length} milníky.
                  </p>
                )}
                {item.content}
              </li>
            ))}
          </ol>
        </section>
      ))}
    </div>
  );
}
