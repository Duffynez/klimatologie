import type { ReactNode } from "react";
import headingsByAddress from "../data/searchHeadings.json";
import styles from "./ArticleContents.module.css";
import { nextSteps, type ArticleSection } from "../data/articleLinks";
import { ContentsList, type ContentsLink, type ContentsSection } from "./ArticleContentsList";
import { ArticleContentsRail } from "./ArticleContentsRail";
import { headingAnchor } from "./articleHeadingIds";

// Společný obsah článku pro Pozorování, Metody, Mechanismy, Projekce a Důsledky.
//
// Nadpisy bere z verzovaného app/data/searchHeadings.json, který skript
// scripts/build-search-index.mjs vytahuje ze zdrojových souborů článků. Článek proto vlastní
// obsah nepíše: stačí, aby každý nadpis h2 měl id. Do obsahu se dostanou nadpisy h2 a pod ně
// všechny nadpisy h3 oddílu. Nadpis h3 bez id dostane kotvu odvozenou z textu
// (articleHeadingIds.ts). Podrobnosti: docs/ARCHITECTURE.md, oddíl Obsah článku.

type StoredHeading = [level: number, anchor: string, text: string];
const storedHeadings = headingsByAddress as unknown as Record<string, StoredHeading[]>;

export type { ContentsLink };

// Obsah s nejvýš tolika položkami ukazuje pododdíly rovnou. Delší je ukáže až na vyžádání,
// aby seznam na telefonu nebyl vyšší než zhruba jedna obrazovka.
const openPartsLimit = 16;
const summaryId = "shrnuti";
const nextStepsId = "kam-dal";
// Články Pozorování mají blok „Kam dál“ v textu před tímto oddílem, ostatní sekce až za článkem.
const observationSourcesId = "prameny";

// Skript ukládá nadpisy s obyčejnými mezerami. Jednopísmenné předložky a spojky proto znovu
// svážeme s následujícím slovem a číslo s jednotkou, aby je úzký sloupec nerozdělil.
function tieShortWords(text: string) {
  return text
    .replace(/(^|[\s(])([ksvzouaiKSVZOUAI]) /g, "$1$2\u00a0")
    .replace(/(\d) (?=°|%|[a-zA-Zµμ]{1,3}(?:[\s,.)]|$))/g, "$1\u00a0");
}

export function articleSections(path: string, extra: ContentsLink[] = []): ContentsSection[] {
  const stored = storedHeadings[path] ?? [];
  // Kotvy, které už stránka má. Odvozená kotva se s nimi nesmí shodnout.
  const taken = new Set([...stored.map(([, id]) => id), ...extra.map((link) => link.id), nextStepsId, "obsah"]);
  const sections: ContentsSection[] = [];
  let current: ContentsSection | undefined;
  for (const [level, id, text] of stored) {
    if (level === 2) {
      current = id ? { id, title: tieShortWords(text), parts: [], kind: id === summaryId ? "summary" : undefined } : undefined;
      if (current) sections.push(current);
    } else if (current) {
      current.parts.push(id
        ? { id, title: tieShortWords(text) }
        : { id: headingAnchor(current.id, text, taken), title: tieShortWords(text), generated: true });
    }
  }
  for (const link of extra) sections.push({ ...link, parts: [] });
  // Blok „Kam dál“ vkládá stránka. Má ho každý článek, který má navazující články. V Pozorování
  // stojí před oddílem Zdroje a data, jinde je na konci. Obsah drží stejné pořadí.
  const [, section, slug] = path.split("/");
  if (nextSteps(section as ArticleSection, slug).length) {
    const sources = section === "pozorovani" ? sections.findIndex((item) => item.id === observationSourcesId) : -1;
    sections.splice(sources < 0 ? sections.length : sources, 0, { id: nextStepsId, title: "Kam dál", parts: [], kind: "next" });
  }
  return sections;
}

// Obal stránky článku. `path` je adresa článku s lomítky na obou koncích, `extra` jsou oddíly,
// které za článek přidává sama stránka (Zdroje a data v Projekcích). Stránka bez nadpisů v indexu,
// například zachovaný rozcestník na původní adrese, se vykreslí beze změny.
export function ArticleFrame({ path, extra, children }: { path: string; extra?: ContentsLink[]; children: ReactNode }) {
  if ((storedHeadings[path] ?? []).filter(([level, id]) => level === 2 && id).length + (extra?.length ?? 0) < 2) return children;
  const sections = articleSections(path, extra);
  const expandAll = sections.reduce((count, section) => count + 1 + section.parts.length, 0) <= openPartsLimit;
  const headingIds = Object.fromEntries(sections
    .map((section) => [section.id, section.parts.filter((part) => part.generated).map((part) => part.id)] as const)
    .filter(([, anchors]) => anchors.length));

  // Přechod na kotvu vyvolá událost popstate a router Vinextu by kvůli ní znovu stahoval data
  // téže stránky. Skript se zapíše dřív, než se router spustí, a změnu kotvy na stránce tohoto
  // článku nechá prohlížeči. Stejné řešení mají stránky důsledků v LocalFragmentNavigation.
  const keepFragmentNavigationLocal = `(() => {
    const { pathname, search } = location;
    addEventListener("popstate", (event) => {
      if (location.pathname === pathname && location.search === search && document.querySelector(${JSON.stringify(`[data-article-frame="${path}"]`)})) {
        event.stopImmediatePropagation();
      }
    }, true);
  })();`;

  return (
    <div className={`page-shell ${styles.frame}`} data-article-frame={path} data-heading-ids={JSON.stringify(headingIds)}>
      <script dangerouslySetInnerHTML={{ __html: keepFragmentNavigationLocal }} />
      <details className={`method-details ${styles.contents}`}>
        <summary>Obsah článku</summary>
        <nav aria-label="Části článku">
          <ContentsList sections={sections} isOpen={() => expandAll} />
        </nav>
      </details>
      <ArticleContentsRail sections={sections} expandAll={expandAll} />
      {children}
    </div>
  );
}
