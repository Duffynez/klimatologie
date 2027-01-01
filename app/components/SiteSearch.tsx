"use client";

import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { emptySearchEvent } from "@/app/lib/measurement";
import { reportEvent } from "./Measurement";
import { czechPlural, prepareSearchIndex, searchSections, searchSite, type SearchEntry, type SearchResult } from "./siteSearch";
import styles from "./SiteSearch.module.css";

const sections = [
  { href: "/pozorovani/", title: "Pozorování", text: "Co ukazují zveřejněná měření klimatu." },
  { href: "/metody/", title: "Metody", text: "Jak vznikají měření a jak se z nich počítají výsledky." },
  { href: "/mechanismy/", title: "Mechanismy", text: "Jak vědci ověřují příčiny pozorovaných změn." },
  { href: "/projekce/", title: "Projekce", text: "Jak se klima může změnit podle množství vypuštěných skleníkových plynů." },
  { href: "/dusledky/", title: "Důsledky", text: "Co změny klimatu znamenají pro zdraví, vodu, úrodu a přírodu." },
  { href: "/historie/", title: "Historie", text: "Jak se poznání změny klimatu vyvíjelo od 19. století." },
  { href: "/zdroje/", title: "Zdroje", text: "Původní studie, veřejná data a historické dokumenty." },
];

// Ve výsledku ukážeme nejvýš tolik oddílů jednoho článku.
const shownHeadings = 3;

const subscribeToHistory = (onChange: () => void) => {
  window.addEventListener("popstate", onChange);
  return () => window.removeEventListener("popstate", onChange);
};
const queryInAddress = () => new URLSearchParams(window.location.search).get("q") ?? "";
const queryOnServer = () => "";

function writeQueryToAddress(query: string) {
  const url = new URL(window.location.href);
  if (query.trim()) url.searchParams.set("q", query);
  else url.searchParams.delete("q");
  try {
    // Adresu přepisujeme bez nového záznamu v historii, aby tlačítko Zpět neprocházelo jednotlivá písmena.
    window.history.replaceState(window.history.state, "", url);
  } catch {
    // Safari omezuje počet zápisů do historie za půl minuty. Hledání pak běží dál, jen adresa zůstane starší.
  }
}

function SectionLinks() {
  return (
    <nav className={styles.sections} aria-label="Sekce webu">
      {sections.map(({ href, title, text }) => (
        <a className={styles.sectionCard} href={href} key={href}>
          <strong>{title}</strong>
          <span>{text}</span>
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
      <h3>
        <a href={entry.u}>{entry.t}</a>
      </h3>
      <p className={styles.resultMeta}>
        {searchSections[entry.s].label}{entry.y === undefined ? "" : ", rok " + entry.y}
      </p>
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

export function SiteSearch({ entries }: { entries: SearchEntry[] }) {
  // Dotaz je v adrese (?q=…), aby šel výsledek sdílet a aby se po návratu z článku obnovil.
  const addressQuery = useSyncExternalStore(subscribeToHistory, queryInAddress, queryOnServer);
  // Rozepsaný dotaz držíme zvlášť, psaní tak nezávisí na tom, zda se adresu podařilo přepsat.
  const [typedQuery, setTypedQuery] = useState<string | null>(null);
  const query = typedQuery ?? addressQuery;

  useEffect(() => {
    // Po kroku Zpět nebo Vpřed platí dotaz z adresy.
    const followAddress = () => setTypedQuery(null);
    window.addEventListener("popstate", followAddress);
    return () => window.removeEventListener("popstate", followAddress);
  }, []);

  const index = useMemo(() => prepareSearchIndex(entries), [entries]);
  const results = useMemo(() => searchSite(index, query), [index, query]);
  const groups = searchSections
    .map((section, position) => ({ section, results: results.filter((result) => result.entry.s === position) }))
    .filter((group) => group.results.length > 0);
  const searching = query.trim().length > 0;

  // Hledání bez výsledku se zaznamená, až čtenář na chvíli přestane psát.
  const nothingFound = searching && results.length === 0;
  useEffect(() => {
    if (!nothingFound) return;
    const timer = window.setTimeout(() => reportEvent(emptySearchEvent(query, "web")), 2000);
    return () => window.clearTimeout(timer);
  }, [nothingFound, query]);

  const status = !searching
    ? ""
    : results.length === 0
      ? "Dotazu neodpovídá žádný článek ani milník."
      : czechPlural(results.length, "Nalezen", "Nalezeny", "Nalezeno") + " " + results.length + " " +
        czechPlural(results.length, "výsledek", "výsledky", "výsledků") + " " +
        (groups.length >= 2 && groups.length <= 4 ? "ve" : "v") + " " + groups.length + " " +
        czechPlural(groups.length, "sekci", "sekcích", "sekcích") + ".";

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
            type="search"
            name="q"
            value={query}
            onChange={(event) => {
              setTypedQuery(event.target.value);
              writeQueryToAddress(event.target.value);
            }}
            placeholder="Například permafrost, hladina moře nebo Keeling"
            autoComplete="off"
            enterKeyHint="search"
          />
        </label>
        <p className={styles.hint}>
          Hledá se v názvech, popisech a nadpisech oddílů článků a v milnících historie. Na diakritice a velikosti písmen nezáleží.
        </p>
      </form>

      <p className={styles.status} role="status" aria-live="polite">{status}</p>

      {groups.map(({ section, results: sectionResults }) => (
        <section className={styles.group} key={section.href} aria-labelledby={"hledani-" + section.href.replaceAll("/", "")}>
          <h2 id={"hledani-" + section.href.replaceAll("/", "")}>
            {section.label} <span>{sectionResults.length}</span>
          </h2>
          <ul className={styles.results}>
            {sectionResults.map((result) => <ResultItem key={result.entry.u} result={result} />)}
          </ul>
        </section>
      ))}

      {searching && (
        <p className={styles.sources}>
          Studie, autory a DOI najdete v knihovně zdrojů.{" "}
          <a href="/zdroje/">Hledat ve zdrojích</a>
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
