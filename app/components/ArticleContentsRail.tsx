"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import styles from "./ArticleContents.module.css";
import { ContentsList, type ContentsSection } from "./ArticleContentsList";
import { ArticleContentsSheet } from "./ArticleContentsSheet";
import { assignHeadingIds, revealTarget } from "./articleHeadingIds";

// Obsah, který zůstává při čtení po ruce. Na široké obrazovce je to přilepený sloupec vpravo
// vedle textu, jinde plovoucí tlačítko „Obsah“ s panelem (ArticleContentsSheet.tsx). Obě podoby
// ukáže CSS jen prohlížeči se zapnutým JavaScriptem. Skript doplňuje tři věci: zvýrazní právě
// čtený oddíl, sloupec skryje, dokud kolem něj projíždí obrázek nebo tabulka širší než sloupec
// textu, a tlačítko ukáže, až sbalený obsah pod hlavičkou článku odjede z okna.

// Oddíl je „právě čtený“, když jeho nadpis vyjel k přilepené hlavičce webu.
const readingLine = 140;
const clearance = 16;

export function ArticleContentsRail({ sections, expandAll }: { sections: ContentsSection[]; expandAll: boolean }) {
  const root = useRef<HTMLDivElement>(null);
  const nav = useRef<HTMLElement>(null);
  const [active, setActive] = useState<string | null>(null);
  const [covered, setCovered] = useState(false);
  const [pastIntro, setPastIntro] = useState(false);
  // Pododdíly, které čtenář sám rozbalil nebo sbalil. Ostatní se řídí právě čteným oddílem.
  const [toggled, setToggled] = useState<Record<string, boolean>>({});

  const sectionOf = useMemo(() => {
    const map = new Map<string, string>();
    for (const section of sections) {
      map.set(section.id, section.id);
      for (const part of section.parts) map.set(part.id, section.id);
    }
    return map;
  }, [sections]);
  const activeSection = active ? sectionOf.get(active) ?? null : null;
  const isOpen = (id: string) => toggled[id] ?? (expandAll || activeSection === id);
  const onToggle = (id: string, open: boolean) => {
    if (open !== isOpen(id)) setToggled((state) => ({ ...state, [id]: open }));
  };

  useEffect(() => {
    const rail = nav.current;
    const frame = root.current?.closest("[data-article-frame]");
    const article = frame?.querySelector("article");
    if (!rail || !frame || !article) return;

    // Nadpisy h3 bez id dostanou kotvu dřív, než se podle kotev hledají nadpisy obsahu.
    assignHeadingIds(frame);
    const headings = [...sectionOf.keys()]
      .map((id) => document.getElementById(id))
      .filter((heading): heading is HTMLElement => heading !== null);
    const collapsed = frame.querySelector(":scope > details");
    let obstacles: Element[] = [];
    let scheduled = 0;

    // Najde prvky článku, které zasahují do sloupce obsahu. Do potomků sestupuje jen tam,
    // kde obsah z rodiče přetéká a rodič ho neořezává.
    const collect = (parent: Element, limit: number) => {
      for (const child of parent.children) {
        if (child.classList.contains("katex") || (child instanceof SVGElement && child.tagName !== "svg")) continue;
        const box = child.getBoundingClientRect();
        if (box.width > 0 && box.height > 0 && box.right > limit) {
          obstacles.push(child);
        } else if (child.childElementCount && child.scrollWidth > child.clientWidth + 1 && getComputedStyle(child).overflowX === "visible") {
          collect(child, limit);
        }
      }
    };

    const measure = () => {
      obstacles = [];
      if (rail.offsetParent !== null) collect(article, rail.getBoundingClientRect().left - clearance);
      update();
    };

    const update = () => {
      scheduled = 0;

      let current: string | null = null;
      for (const heading of headings) {
        // Nadpis v zavřeném rozbalovacím bloku nemá polohu a do čtení se nepočítá.
        if (heading.getClientRects().length === 0) continue;
        if (heading.getBoundingClientRect().top > readingLine) break;
        current = heading.id;
      }
      setActive(current);
      // Sbalený obsah je na široké obrazovce skrytý a jeho rozměry jsou nulové.
      setPastIntro(collapsed !== null && collapsed.getClientRects().length > 0 && collapsed.getBoundingClientRect().bottom < 0);

      if (rail.offsetParent === null) return;
      const box = rail.getBoundingClientRect();
      setCovered(obstacles.some((obstacle) => {
        const other = obstacle.getBoundingClientRect();
        return other.bottom > box.top - clearance && other.top < box.bottom + clearance;
      }));
    };

    const schedule = () => {
      if (!scheduled) scheduled = requestAnimationFrame(update);
    };

    // Odkaz na kotvu uvnitř zavřeného rozbalovacího bloku: blok se otevře dřív, než prohlížeč
    // na cíl posune. Platí pro odkazy všech podob obsahu i pro odkazy v textu článku.
    const reveal = (event: Event) => {
      const link = event.target instanceof Element ? event.target.closest('a[href^="#"]') : null;
      const anchor = link?.getAttribute("href")?.slice(1);
      if (!anchor) return;
      let target: Element | null = null;
      try {
        target = document.getElementById(decodeURIComponent(anchor));
      } catch {
        return;
      }
      if (target && frame.contains(target)) revealTarget(target);
    };

    measure();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", measure);
    window.addEventListener("load", measure);
    frame.addEventListener("click", reveal, true);
    return () => {
      frame.removeEventListener("click", reveal, true);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", measure);
      window.removeEventListener("load", measure);
      if (scheduled) cancelAnimationFrame(scheduled);
    };
  }, [sectionOf]);

  // Dlouhý obsah se posouvá uvnitř sloupce. Zvýrazněný odkaz držíme v jeho viditelné části.
  useEffect(() => {
    const rail = nav.current;
    const link = rail?.querySelector<HTMLElement>('a[aria-current="location"]');
    if (!rail || !link || rail.scrollHeight <= rail.clientHeight) return;
    const top = link.getBoundingClientRect().top - rail.getBoundingClientRect().top + rail.scrollTop;
    if (top < rail.scrollTop) rail.scrollTop = top - 8;
    else if (top + link.offsetHeight > rail.scrollTop + rail.clientHeight) rail.scrollTop = top + link.offsetHeight - rail.clientHeight + 8;
  }, [active]);

  return (
    <div ref={root} className={styles.dock}>
      <div className={styles.rail} data-covered={covered ? "" : undefined}>
        <nav ref={nav} className={styles.railNav} aria-label="Obsah článku">
          <p className={styles.railTitle}>Obsah článku</p>
          <ContentsList sections={sections} isOpen={isOpen} onToggle={onToggle} current={active} currentSection={activeSection} />
          <a className={styles.railTop} href="#obsah"><span aria-hidden="true">↑</span> Nahoru</a>
        </nav>
      </div>
      <ArticleContentsSheet sections={sections} expandAll={expandAll} current={active} currentSection={activeSection} visible={pastIntro} />
    </div>
  );
}
