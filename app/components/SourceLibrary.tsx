"use client";

import { useEffect, useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore, type MouseEvent } from "react";
import { emptySearchEvent } from "@/app/lib/measurement";
import { reportEvent } from "./Measurement";
// Jen typ. Hodnoty z app/data/sources.ts se sem neimportují, jinak by se celý katalog
// dostal do skriptu stránky podruhé.
import type { Source } from "../data/sources";
import { SourceCard } from "./SourceCard";
import {
  sourceInPeriod,
  sourceKind,
  sourceKindLabels,
  sourceKindOrder,
  sourcePeriods,
  type SourceKind,
  type SourcePeriod,
} from "./sourcePresentation";
import { buildSourceSearchIndex, matchesSourceQuery } from "./sourceSearch";

type KindFilter = "all" | SourceKind;
type PeriodFilter = "all" | SourcePeriod;
type SortOrder = "oldest" | "newest";
type Filters = { query: string; kind: KindFilter; period: PeriodFilter; sortOrder: SortOrder };

// Kolik karet se vykreslí najednou. Další přidá tlačítko pod seznamem.
const pageSize = 50;

// ---------------------------------------------------------------------------------------------
// Stav v adrese: ?q=hansen&typ=study&obdobi=1950-1999&razeni=nejnovejsi a kotva #ID citovaného zdroje.
// ---------------------------------------------------------------------------------------------

const addressChangeEvent = "zdroje:adresa";

function subscribeToAddress(onChange: () => void) {
  const events = ["popstate", "hashchange", addressChangeEvent];
  for (const name of events) window.addEventListener(name, onChange);
  return () => {
    for (const name of events) window.removeEventListener(name, onChange);
  };
}
const addressSnapshot = () => window.location.search + window.location.hash;
// Prázdný text znamená „adresu ještě neznáme“, tedy sestavení na serveru a první vykreslení v prohlížeči.
const serverAddressSnapshot = () => "";

function readFilters(search: string): Filters {
  const params = new URLSearchParams(search);
  const kind = params.get("typ");
  const period = params.get("obdobi");
  return {
    query: params.get("q") ?? "",
    kind: sourceKindOrder.some((item) => item === kind) ? (kind as SourceKind) : "all",
    period: sourcePeriods.some((item) => item.value === period) ? (period as SourcePeriod) : "all",
    sortOrder: params.get("razeni") === "nejnovejsi" ? "newest" : "oldest",
  };
}

function writeAddress(filters: Filters, keepAnchor: boolean) {
  const url = new URL(window.location.href);
  const set = (name: string, value: string | null) => {
    if (value) url.searchParams.set(name, value);
    else url.searchParams.delete(name);
  };
  set("q", filters.query.trim() ? filters.query : null);
  set("typ", filters.kind === "all" ? null : filters.kind);
  set("obdobi", filters.period === "all" ? null : filters.period);
  set("razeni", filters.sortOrder === "newest" ? "nejnovejsi" : null);
  if (!keepAnchor) url.hash = "";
  try {
    // Adresu přepisujeme bez nového záznamu v historii, aby tlačítko Zpět vedlo rovnou do článku.
    window.history.replaceState(window.history.state, "", url);
    window.dispatchEvent(new Event(addressChangeEvent));
  } catch {
    // Safari omezuje počet zápisů do historie za půl minuty. Knihovna pak běží dál, jen adresa zůstane starší.
  }
}

function anchorId(address: string) {
  const start = address.indexOf("#");
  if (start < 0 || start === address.length - 1) return null;
  try {
    return decodeURIComponent(address.slice(start + 1));
  } catch {
    return address.slice(start + 1);
  }
}

// ---------------------------------------------------------------------------------------------
// Cesta zpět do článku, ze kterého čtenář přišel.
// ---------------------------------------------------------------------------------------------

const subscribeToNothing = () => () => {};
const noReturn = "";

// Vrací „popisek|adresa“, nebo prázdný text, když se není kam vrátit.
function returnSnapshot() {
  try {
    const from = document.referrer ? new URL(document.referrer) : null;
    if (from && from.origin === window.location.origin && from.pathname !== window.location.pathname) {
      const depth = from.pathname.split("/").filter(Boolean).length;
      const label = from.pathname.startsWith("/historie/") ? "Zpět na časovou osu" : depth >= 2 ? "Zpět do článku" : "Zpět";
      return `${label}|${from.pathname}${from.search}`;
    }
  } catch {
    // Nečitelnou adresu odkazující stránky přeskočíme.
  }
  return window.history.length > 1 ? "Zpět|" : noReturn;
}

// 1 234 s pevnou mezerou. Vlastní zápis, aby se server a prohlížeč shodly.
const formatCount = (count: number) => String(count).replace(/\B(?=(\d{3})+$)/g, "\u00a0");
const sourcesWord = (count: number) => (count === 1 ? "zdroj" : count >= 2 && count <= 4 ? "zdroje" : "zdrojů");

export function SourceLibrary({ sources }: { sources: Source[] }) {
  const address = useSyncExternalStore(subscribeToAddress, addressSnapshot, serverAddressSnapshot);
  const returnTarget = useSyncExternalStore(subscribeToNothing, returnSnapshot, () => noReturn);
  // Filtry drží komponenta a do adresy je jen zapisuje. Z adresy je čte, dokud je čtenář nezmění.
  const [edited, setEdited] = useState<Filters | null>(null);
  const [shown, setShown] = useState(pageSize);
  const [closedAnchor, setClosedAnchor] = useState<string | null>(null);
  const arrival = useRef<HTMLDivElement>(null);
  const searchField = useRef<HTMLInputElement>(null);

  const addressFilters = useMemo(() => readFilters(address.split("#")[0]), [address]);
  const filters = edited ?? addressFilters;
  const { query, kind, period, sortOrder } = filters;

  // Vyhledávací texty a typ připravíme jednou, ne při každém stisku klávesy.
  const indexedSources = useMemo(
    () => sources.map((source, index) => ({ source, index, kind: sourceKind(source), search: buildSourceSearchIndex(source) })),
    [sources],
  );
  const kindCounts = useMemo(() => {
    const counts = new Map<SourceKind, number>();
    for (const item of indexedSources) counts.set(item.kind, (counts.get(item.kind) ?? 0) + 1);
    return counts;
  }, [indexedSources]);

  const visibleSources = useMemo(() => {
    return indexedSources
      .filter(({ search }) => matchesSourceQuery(search, query))
      .filter((item) => kind === "all" || item.kind === kind)
      .filter(({ source }) => sourceInPeriod(source.year, period))
      .sort((a, b) => {
        const yearDifference = sortOrder === "oldest"
          ? a.source.year - b.source.year
          : b.source.year - a.source.year;
        return yearDifference || a.index - b.index;
      })
      .map(({ source }) => source);
  }, [indexedSources, kind, period, query, sortOrder]);

  // Citovaný zdroj z kotvy v adrese. Ukáže se sám, zbytek knihovny až na vyžádání.
  const anchor = anchorId(address);
  const cited = useMemo(
    () => (anchor && anchor !== closedAnchor ? sources.find((source) => source.id === anchor) ?? null : null),
    [anchor, closedAnchor, sources],
  );
  const unknownAnchor = Boolean(anchor) && anchor !== closedAnchor && !cited;

  useLayoutEffect(() => {
    // Adresu už známe, styl z app/zdroje/page.tsx tedy můžeme odstranit a seznam znovu ukázat.
    if (address !== "") document.getElementById("source-arrival")?.remove();
  }, [address]);

  useLayoutEffect(() => {
    // Na nízké obrazovce může karta skončit pod okrajem. Posuneme k ní rovnou, bez plynulého rolování.
    const block = arrival.current;
    if (!cited || !block) return;
    if (block.getBoundingClientRect().bottom > window.innerHeight) block.scrollIntoView({ block: "start", behavior: "instant" });
  }, [cited]);

  // Hledání bez výsledku se zaznamená jen bez dalších filtrů a až čtenář přestane psát.
  const filtered = kind !== "all" || period !== "all";
  const searching = query.trim().length > 0;
  const nothingFound = visibleSources.length === 0 && !filtered && searching && !cited;
  useEffect(() => {
    if (!nothingFound) return;
    const timer = window.setTimeout(() => reportEvent(emptySearchEvent(query, "zdroje")), 2000);
    return () => window.clearTimeout(timer);
  }, [nothingFound, query]);

  function change(next: Partial<Filters>) {
    const updated = { ...filters, ...next };
    setEdited(updated);
    setShown(pageSize);
    writeAddress(updated, Boolean(cited));
  }

  function showLibrary() {
    setClosedAnchor(anchor);
    writeAddress(filters, false);
    // Pole hledání vznikne až po překreslení.
    window.requestAnimationFrame(() => {
      window.scrollTo({ top: 0, behavior: "instant" });
      searchField.current?.focus({ preventScroll: true });
    });
  }

  function goBack(click: MouseEvent<HTMLAnchorElement>) {
    // Krok zpět v historii vrátí čtenáře na stejné místo v článku. V nové kartě historie není,
    // tam zůstane obyčejný odkaz na stránku, ze které čtenář přišel.
    if (window.history.length <= 1) return;
    click.preventDefault();
    window.history.back();
  }

  const [returnLabel, returnHref] = returnTarget.split("|");
  const staticList = (
    <noscript>
      {/* Bez JavaScriptu je na stránce celý katalog, takže kotvy z citací fungují dál.
          Stejné karty čte po sestavení scripts/finish-build.mjs pro strukturovaná data článků. */}
      <style dangerouslySetInnerHTML={{ __html: ".source-library__browse{display:none}" }} />
      <div className="source-list">
        {indexedSources
          .slice()
          .sort((a, b) => a.source.year - b.source.year || a.index - b.index)
          .map(({ source }) => <SourceCard key={source.id} source={source} />)}
      </div>
    </noscript>
  );

  if (cited) {
    return (
      <section className="source-library" aria-label="Knihovna zdrojů">
        <div className="source-arrival" ref={arrival}>
          <nav className="source-arrival__bar" aria-label="Návrat z citovaného zdroje">
            {returnLabel ? <a href={returnHref || "/"} onClick={goBack}>← {returnLabel}</a> : null}
            <button type="button" onClick={showLibrary}>Zobrazit celou knihovnu</button>
          </nav>
          <p className="source-arrival__label">Citovaný zdroj</p>
          <SourceCard source={cited} />
        </div>
        {staticList}
      </section>
    );
  }

  const listed = visibleSources.slice(0, shown);
  const remaining = visibleSources.length - listed.length;
  const selection = [kind !== "all" ? "typu" : null, period !== "all" ? "období" : null].filter(Boolean).join(" a ");

  return (
    <section className="source-library" aria-label="Knihovna zdrojů">
      <div className="source-library__browse">
        <div className="source-filters">
          <label className="source-filters__field source-filters__field--search">
            <span>Hledat ve zdrojích</span>
            <input
              ref={searchField}
              type="search"
              value={query}
              onChange={(event) => change({ query: event.target.value })}
              placeholder="Název, autor, rok, téma nebo DOI"
            />
          </label>

          <label className="source-filters__field">
            <span>Typ zdroje</span>
            <select value={kind} onChange={(event) => change({ kind: event.target.value as KindFilter })}>
              <option value="all">Všechny typy</option>
              {sourceKindOrder.filter((item) => kindCounts.has(item)).map((item) => (
                <option key={item} value={item}>{sourceKindLabels[item]} ({formatCount(kindCounts.get(item) ?? 0)})</option>
              ))}
            </select>
          </label>

          <label className="source-filters__field">
            <span>Období</span>
            <select value={period} onChange={(event) => change({ period: event.target.value as PeriodFilter })}>
              <option value="all">Všechna období</option>
              {sourcePeriods.map((option) => (
                <option key={option.value} value={option.value}>{option.label}</option>
              ))}
            </select>
          </label>

          <label className="source-filters__field">
            <span>Řazení</span>
            <select value={sortOrder} onChange={(event) => change({ sortOrder: event.target.value as SortOrder })}>
              <option value="oldest">Od nejstarších</option>
              <option value="newest">Od nejnovějších</option>
            </select>
          </label>

          <p className="source-filters__count" aria-live="polite">
            {searching || filtered ? (
              <>Nalezeno <strong>{formatCount(visibleSources.length)}</strong> z {formatCount(sources.length)}</>
            ) : (
              <><strong>{formatCount(sources.length)}</strong> {sourcesWord(sources.length)}</>
            )}
          </p>
        </div>

        {unknownAnchor ? (
          <p className="source-library__note">Zdroj s označením „{anchor}“ v knihovně není. Zkuste ho vyhledat podle názvu nebo autora.</p>
        ) : null}
        <p className="source-library__note">Odkazy na kartách se otevírají v nové kartě prohlížeče (↗).</p>

        {listed.length > 0 ? (
          <>
            <div className="source-list">
              {listed.map((source) => <SourceCard key={source.id} source={source} />)}
            </div>
            {remaining > 0 ? (
              <div className="source-list__more">
                <p>Zobrazeno {formatCount(listed.length)} z {formatCount(visibleSources.length)}.</p>
                <button type="button" onClick={() => setShown(shown + pageSize)}>
                  Zobrazit dalších {Math.min(pageSize, remaining)}
                </button>
              </div>
            ) : null}
          </>
        ) : (
          <div className="source-library__empty">
            <p>
              {searching
                ? `Dotazu „${query.trim()}“${selection ? ` ve vybraném ${selection}` : ""} neodpovídá žádný zdroj.`
                : `Vybranému ${selection} neodpovídá žádný zdroj.`}
            </p>
            {searching ? <p>Zkuste jen příjmení autora nebo jedno slovo z názvu.</p> : null}
            <div className="source-library__empty-actions">
              {filtered ? (
                <button type="button" onClick={() => change({ kind: "all", period: "all" })}>
                  {searching ? "Hledat ve všech typech a obdobích" : "Zrušit filtry"}
                </button>
              ) : null}
              {searching ? <button type="button" onClick={() => change({ query: "" })}>Vymazat hledání</button> : null}
            </div>
          </div>
        )}
      </div>
      {staticList}
    </section>
  );
}
