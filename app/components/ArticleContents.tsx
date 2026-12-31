import type { ReactNode } from "react";
import headingsByAddress from "../data/searchHeadings.json";
import styles from "./ArticleContents.module.css";
import { ArticleContentsRail } from "./ArticleContentsRail";

// Společný obsah článku pro Pozorování, Metody, Mechanismy, Projekce a Důsledky.
//
// Nadpisy bere z verzovaného app/data/searchHeadings.json, který skript
// scripts/build-search-index.mjs vytahuje ze zdrojových souborů článků. Článek proto vlastní
// obsah nepíše: stačí, aby každý nadpis h2 měl id. Do obsahu se dostanou nadpisy h2 a pod ně
// nadpisy h3 těch oddílů, kde mají id všechny. Podrobnosti: docs/ARCHITECTURE.md, oddíl Obsah článku.

type StoredHeading = [level: number, anchor: string, text: string];
const storedHeadings = headingsByAddress as unknown as Record<string, StoredHeading[]>;

export type ContentsLink = { id: string; title: string };
type ContentsSection = ContentsLink & { parts: ContentsLink[] };

// Skript ukládá nadpisy s obyčejnými mezerami. Jednopísmenné předložky a spojky proto znovu
// svážeme s následujícím slovem a číslo s jednotkou, aby je úzký sloupec nerozdělil.
function tieShortWords(text: string) {
  return text
    .replace(/(^|[\s(])([ksvzouaiKSVZOUAI]) /g, "$1$2\u00a0")
    .replace(/(\d) (?=°|%|[a-zA-Zµμ]{1,3}(?:[\s,.)]|$))/g, "$1\u00a0");
}

export function articleSections(path: string, extra: ContentsLink[] = []): ContentsSection[] {
  const sections: (ContentsSection & { complete: boolean })[] = [];
  let current: (typeof sections)[number] | undefined;
  for (const [level, id, text] of storedHeadings[path] ?? []) {
    if (level === 2) {
      current = id ? { id, title: tieShortWords(text), parts: [], complete: true } : undefined;
      if (current) sections.push(current);
    } else if (current) {
      if (id) current.parts.push({ id, title: tieShortWords(text) });
      else current.complete = false;
    }
  }
  // Pododdíly vypíšeme jen tam, kde má id každý nadpis h3 oddílu. Jinak by v obsahu zůstal
  // nahodilý výběr, například kroky 2, 6 a 7 ze sedmi.
  return [
    ...sections.map(({ id, title, parts, complete }) => ({ id, title, parts: complete ? parts : [] })),
    ...extra.map((link) => ({ ...link, parts: [] })),
  ];
}

// Obal stránky článku. `path` je adresa článku s lomítky na obou koncích, `extra` jsou oddíly,
// které za článek přidává sama stránka (Podklady k projekci). Stránka bez nadpisů v indexu,
// například zachovaný rozcestník na původní adrese, se vykreslí beze změny.
export function ArticleFrame({ path, extra, children }: { path: string; extra?: ContentsLink[]; children: ReactNode }) {
  const sections = articleSections(path, extra);
  if (sections.length < 2) return children;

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
    <div className={`page-shell ${styles.frame}`} data-article-frame={path}>
      <script dangerouslySetInnerHTML={{ __html: keepFragmentNavigationLocal }} />
      <details className={`method-details ${styles.contents}`}>
        <summary>Obsah článku</summary>
        <nav aria-label="Části článku">
          <ul>
            {sections.map((section) => (
              <li key={section.id}>
                <a href={`#${section.id}`}>{section.title}</a>
                {section.parts.length ? (
                  <ul>
                    {section.parts.map((part) => (
                      <li key={part.id}><a href={`#${part.id}`}>{part.title}</a></li>
                    ))}
                  </ul>
                ) : null}
              </li>
            ))}
          </ul>
        </nav>
      </details>
      <ArticleContentsRail items={sections.map(({ id, title }) => ({ id, title }))} />
      {children}
    </div>
  );
}
