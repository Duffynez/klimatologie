"use client";

import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { siteSection, siteSections, type SiteSectionKey } from "@/app/data/sections";
import { emptySearchEvent } from "@/app/lib/measurement";
import { reportEvent } from "./Measurement";
import {
  correctedSearchQuery,
  czechPlural,
  prepareSearchIndex,
  searchQueryTokens,
  searchSectionKeys,
  searchSite,
  stemSearchWord,
  searchWords,
  type SearchEntry,
  type SearchResult,
} from "./siteSearch";
import styles from "./SiteSearch.module.css";

// Ve výsledku ukážeme nejvýš tolik oddílů jednoho článku.
const shownHeadings = 3;
// Výběr jedné sekce nabízíme, až když je výsledků víc, než se vejde na obrazovku.
const filterFromResults = 6;

type SearchSectionKey = (typeof searchSectionKeys)[number];
type AddressState = { query: string; section: string };

const subscribeToHistory = (onChange: () => void) => {
  window.addEventListener("popstate", onChange);
  return () => window.removeEventListener("popstate", onChange);
};
const searchInAddress = () => window.location.search;
const searchOnServer = () => "";

function readAddress(search: string): AddressState {
  const params = new URLSearchParams(search);
  return { query: params.get("q") ?? "", section: params.get("sekce") ?? "" };
}

function writeAddress({ query, section }: AddressState) {
  const url = new URL(window.location.href);
  if (query.trim()) url.searchParams.set("q", query);
  else url.searchParams.delete("q");
  if (query.trim() && section) url.searchParams.set("sekce", section);
  else url.searchParams.delete("sekce");
  try {
    // Adresu přepisujeme bez nového záznamu v historii, aby tlačítko Zpět neprocházelo jednotlivá písmena.
    window.history.replaceState(window.history.state, "", url);
  } catch {
    // Safari omezuje počet zápisů do historie za půl minuty. Hledání pak běží dál, jen adresa zůstane starší.
  }
}

// Poloha stránky před odchodem na výsledek. Výsledky se vykreslují až v prohlížeči, takže po návratu
// tlačítkem Zpět je stránka v okamžiku, kdy prohlížeč obnovuje rolování, ještě krátká.
const scrollKey = "hledani-poloha";

function rememberScroll() {
  try {
    window.sessionStorage.setItem(scrollKey, JSON.stringify({ search: window.location.search, y: window.scrollY }));
  } catch {
    // Bez úložiště (soukromý režim) zůstane obnovení polohy na prohlížeči.
  }
}

function rememberedScroll(): number | null {
  try {
    const [navigation] = window.performance.getEntriesByType("navigation") as PerformanceNavigationTiming[];
    if (navigation?.type !== "back_forward") return null;
    const saved = JSON.parse(window.sessionStorage.getItem(scrollKey) ?? "null") as { search?: string; y?: number } | null;
    return saved && saved.search === window.location.search && typeof saved.y === "number" && saved.y > 0 ? saved.y : null;
  } catch {
    return null;
  }
}

// Adresa knihovny zdrojů s předvyplněným dotazem.
const sourcesHref = (query: string) => "/zdroje/?q=" + encodeURIComponent(query.trim());

function SectionLinks() {
  return (
    <nav className={styles.sections} aria-label="Sekce webu">
      {siteSections.map(({ href, name, question, description }) => (
        <a className={styles.sectionCard} href={href} key={href}>
          <strong>{name}</strong>
          <em>{question}</em>
          <span>{description}</span>
        </a>
      ))}
    </nav>
  );
}

function ResultItem({ result }: { result: SearchResult }) {
  const { entry, headings } = result;
  const more = headings.length - shownHeadings;
  return (
    <li className={styles.result}>
      <p className={styles.resultMeta}>
        {siteSection(searchSectionKeys[entry.s]).name}{entry.y === undefined ? "" : ", rok " + entry.y}
      </p>
      <h3>
        <a href={entry.u}>{entry.t}</a>
      </h3>
      <p className={styles.resultText}>{entry.d}</p>
      {headings.length > 0 && (
        <ul className={styles.headings} aria-label={"Oddíly článku " + entry.t}>
          {headings.slice(0, shownHeadings).map(([anchor, text], index) => (
            <li key={anchor || index + text}>
              <a href={anchor ? entry.u + "#" + anchor : entry.u}>{text}</a>
            </li>
          ))}
          {more > 0 && (
            <li className={styles.headingsMore}>
              a {more} {czechPlural(more, "další oddíl", "další oddíly", "dalších oddílů")}
            </li>
          )}
        </ul>
      )}
    </li>
  );
}

// Sekce, jejíž název čtenář napsal jako dotaz („důsledky“, „zdroje“).
function sectionNamedBy(query: string) {
  const tokens = searchQueryTokens(query);
  if (tokens.length !== 1) return undefined;
  return siteSections.find((section) => stemSearchWord(searchWords(section.name)[0] ?? "") === tokens[0].stem);
}

export function SiteSearch({ entries }: { entries: SearchEntry[] }) {
  // Dotaz je v adrese (?q=…), aby šel výsledek sdílet a aby se po návratu z článku obnovil.
  const addressSearch = useSyncExternalStore(subscribeToHistory, searchInAddress, searchOnServer);
  const address = useMemo(() => readAddress(addressSearch), [addressSearch]);
  // Rozepsaný dotaz držíme zvlášť, psaní tak nezávisí na tom, zda se adresu podařilo přepsat.
  const [typed, setTyped] = useState<AddressState | null>(null);
  const { query, section: wantedSection } = typed ?? address;
  const update = (next: AddressState) => {
    setTyped(next);
    writeAddress(next);
  };

  useEffect(() => {
    // Po kroku Zpět nebo Vpřed platí dotaz z adresy.
    const followAddress = () => setTyped(null);
    window.addEventListener("popstate", followAddress);
    return () => window.removeEventListener("popstate", followAddress);
  }, []);

  const input = useRef<HTMLInputElement>(null);
  useEffect(() => {
    // Kdo přišel bez dotazu, může rovnou psát. Stránka se při tom nesmí posunout.
    if (!window.location.search && !window.location.hash) input.current?.focus({ preventScroll: true });
  }, []);

  const index = useMemo(() => prepareSearchIndex(entries), [entries]);
  const searching = query.trim().length > 0;
  const exactResults = useMemo(() => searchSite(index, query), [index, query]);
  // Teprve když dotaz nic nenajde, zkusíme opravit překlep.
  const correction = useMemo(
    () => (searching && exactResults.length === 0 ? correctedSearchQuery(index, query) : null),
    [exactResults.length, index, query, searching],
  );
  const results = useMemo(
    () => (correction ? searchSite(index, correction) : exactResults),
    [correction, exactResults, index],
  );

  const counts = searchSectionKeys
    .map((key, position) => ({ key, count: results.filter((result) => result.entry.s === position).length }))
    .filter(({ count }) => count > 0);
  const section = counts.some(({ key }) => key === wantedSection) ? (wantedSection as SearchSectionKey) : "";
  const shownResults = section ? results.filter((result) => searchSectionKeys[result.entry.s] === section) : results;
  const offerFilter = counts.length >= 2 && results.length >= filterFromResults;
  const namedSection = searching ? sectionNamedBy(query) : undefined;

  // Hledání bez výsledku se zaznamená, až čtenář na chvíli přestane psát.
  const nothingFound = searching && exactResults.length === 0;
  useEffect(() => {
    if (!nothingFound) return;
    const timer = window.setTimeout(() => reportEvent(emptySearchEvent(query, "web")), 2000);
    return () => window.clearTimeout(timer);
  }, [nothingFound, query]);

  // Když web dotaz nezná, spočítáme, kolik zdrojů mu odpovídá v knihovně. Data knihovny se stáhnou až tehdy.
  const [sourceCount, setSourceCount] = useState<{ query: string; count: number } | null>(null);
  useEffect(() => {
    if (!nothingFound) return;
    let current = true;
    const timer = window.setTimeout(() => {
      import("../hledat/sourceCount")
        .then(({ countSources }) => {
          if (current) setSourceCount({ query, count: countSources(query) });
        })
        .catch(() => {
          // Bez počtu zůstane obecný odkaz do knihovny.
        });
    }, 400);
    return () => {
      current = false;
      window.clearTimeout(timer);
    };
  }, [nothingFound, query]);
  // U opraveného překlepu počet neukazujeme, odkaz do knihovny nese opravený dotaz.
  const sourcesFound = nothingFound && !correction && sourceCount?.query === query ? sourceCount.count : null;
  const sourcesQuery = (correction ?? query).trim();

  // Po návratu tlačítkem Zpět vrátíme stránku tam, kde byla, až když jsou výsledky vykreslené.
  const pendingScroll = useRef<number | null | undefined>(undefined);
  useEffect(() => {
    window.addEventListener("pagehide", rememberScroll);
    return () => window.removeEventListener("pagehide", rememberScroll);
  }, []);
  useEffect(() => {
    if (pendingScroll.current === undefined) pendingScroll.current = rememberedScroll();
    const y = pendingScroll.current;
    if (y === null || (window.location.search && shownResults.length === 0)) return;
    pendingScroll.current = null;
    const frame = window.requestAnimationFrame(() => {
      if (Math.abs(window.scrollY - y) > 2) window.scrollTo(0, y);
    });
    return () => window.cancelAnimationFrame(frame);
  }, [shownResults.length]);

  const found = results.length === 0
    ? "Dotazu neodpovídá žádný článek ani milník."
    : czechPlural(results.length, "Nalezen", "Nalezeny", "Nalezeno") + " " + results.length + " " +
      czechPlural(results.length, "výsledek", "výsledky", "výsledků") +
      (counts.length > 1
        ? " " + (counts.length <= 4 ? "ve" : "v") + " " + counts.length + " " + czechPlural(counts.length, "sekci", "sekcích", "sekcích")
        : "") + ".";
  const status = !searching
    ? ""
    : correction
      ? "Pro „" + query.trim() + "“ jsme nic nenašli. Ukazujeme výsledky pro „" + correction + "“. " + found
      : found;

  return (
    <section className={styles.search} aria-label="Hledání na webu">
      <form
        className={styles.form}
        role="search"
        action="/hledat/"
        onSubmit={(event) => event.preventDefault()}
      >
        <label className={styles.field}>
          <span>Hledaný výraz</span>
          <input
            ref={input}
            type="search"
            name="q"
            value={query}
            onChange={(event) => update({ query: event.target.value, section })}
            placeholder="Například permafrost"
            autoComplete="off"
            enterKeyHint="search"
          />
        </label>
        {!searching && (
          <p className={styles.hint}>
            Hledá v článcích a v milnících historie. Na diakritice a velikosti písmen nezáleží.
          </p>
        )}
      </form>

      <p className={styles.status} role="status" aria-live="polite">{status}</p>

      {offerFilter && (
        <div className={styles.filter} role="group" aria-label="Zúžit výsledky na sekci">
          <button type="button" aria-pressed={!section} onClick={() => update({ query, section: "" })}>
            Vše <span>{results.length}</span>
          </button>
          {counts.map(({ key, count }) => (
            <button type="button" key={key} aria-pressed={section === key} onClick={() => update({ query, section: key })}>
              {siteSection(key).name} <span>{count}</span>
            </button>
          ))}
        </div>
      )}

      {namedSection && (
        <p className={styles.namedSection}>
          Celá sekce: <a href={namedSection.href}>{namedSection.name}</a>. {namedSection.description}
        </p>
      )}

      {shownResults.length > 0 && (
        <>
          <h2 className={styles.resultsTitle}>
            {section ? "Výsledky v sekci " + siteSection(section as SiteSectionKey).name : "Výsledky od nejlepší shody"}
          </h2>
          <ol className={styles.results}>
            {shownResults.map((result) => <ResultItem key={result.entry.u} result={result} />)}
          </ol>
        </>
      )}

      {searching && (
        <p className={styles.sources}>
          {sourcesFound === null
            ? "Studie, autory a DOI najdete v knihovně zdrojů. "
            : sourcesFound === 0
              ? "V knihovně zdrojů dotazu „" + query.trim() + "“ také nic neodpovídá. "
              : "V knihovně zdrojů " + czechPlural(sourcesFound, "odpovídá", "odpovídají", "odpovídá") + " dotazu „" + query.trim() + "“ " +
                sourcesFound + " " + czechPlural(sourcesFound, "zdroj", "zdroje", "zdrojů") + ". "}
          <a href={sourcesFound === 0 ? "/zdroje/" : sourcesHref(sourcesQuery)}>
            {sourcesFound === null
              ? "Hledat „" + sourcesQuery + "“ ve zdrojích"
              : sourcesFound === 0
                ? "Otevřít knihovnu zdrojů"
                : czechPlural(sourcesFound, "Zobrazit zdroj", "Zobrazit zdroje", "Zobrazit zdroje")}
          </a>
        </p>
      )}

      {results.length === 0 && (
        <>
          <h2 className={styles.sectionsTitle}>
            {searching ? "Zkuste jiný výraz nebo pokračujte do jedné ze sekcí" : "Sekce webu"}
          </h2>
          <SectionLinks />
        </>
      )}
    </section>
  );
}
