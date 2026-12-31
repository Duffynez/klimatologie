"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./ArticleContents.module.css";
import type { ContentsLink } from "./ArticleContents";

// Přilepený obsah vpravo vedle textu. Seznam odkazů je ve statickém HTML, CSS ho ukáže jen
// na široké obrazovce a jen prohlížeči se zapnutým JavaScriptem. Skript doplňuje dvě věci:
// zvýrazní právě čtený oddíl a sloupec skryje, dokud kolem něj projíždí obrázek nebo tabulka
// širší než sloupec textu, aby je nepřekrýval.

// Oddíl je „právě čtený“, když jeho nadpis vyjel k přilepené hlavičce webu.
const readingLine = 140;
const clearance = 16;

export function ArticleContentsRail({ items }: { items: ContentsLink[] }) {
  const nav = useRef<HTMLElement>(null);
  const [active, setActive] = useState<string | null>(null);
  const [covered, setCovered] = useState(false);

  useEffect(() => {
    const rail = nav.current;
    const article = rail?.closest("[data-article-frame]")?.querySelector("article");
    if (!rail || !article) return;

    const headings = items
      .map((item) => document.getElementById(item.id))
      .filter((heading): heading is HTMLElement => heading !== null);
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
      if (rail.offsetParent === null) return;

      let current: string | null = null;
      for (const heading of headings) {
        if (heading.getBoundingClientRect().top > readingLine) break;
        current = heading.id;
      }
      setActive(current);

      const box = rail.getBoundingClientRect();
      setCovered(obstacles.some((obstacle) => {
        const other = obstacle.getBoundingClientRect();
        return other.bottom > box.top - clearance && other.top < box.bottom + clearance;
      }));
    };

    const schedule = () => {
      if (!scheduled) scheduled = requestAnimationFrame(update);
    };

    measure();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", measure);
    window.addEventListener("load", measure);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", measure);
      window.removeEventListener("load", measure);
      if (scheduled) cancelAnimationFrame(scheduled);
    };
  }, [items]);

  // Dlouhý obsah se posouvá uvnitř sloupce. Zvýrazněný odkaz držíme v jeho viditelné části.
  useEffect(() => {
    const rail = nav.current;
    const link = active ? rail?.querySelector<HTMLElement>(`a[href="#${CSS.escape(active)}"]`) : null;
    if (!rail || !link || rail.scrollHeight <= rail.clientHeight) return;
    const top = link.offsetTop;
    if (top < rail.scrollTop) rail.scrollTop = top - 8;
    else if (top + link.offsetHeight > rail.scrollTop + rail.clientHeight) rail.scrollTop = top + link.offsetHeight - rail.clientHeight + 8;
  }, [active]);

  return (
    <div className={styles.rail} data-covered={covered ? "" : undefined}>
      <nav ref={nav} className={styles.railNav} aria-label="Obsah článku">
        <p className={styles.railTitle}>Obsah článku</p>
        <ol>
          {items.map((item) => (
            <li key={item.id}>
              <a href={`#${item.id}`} aria-current={active === item.id ? "location" : undefined}>{item.title}</a>
            </li>
          ))}
        </ol>
        <a className={styles.railTop} href="#obsah"><span aria-hidden="true">↑</span> Nahoru</a>
      </nav>
    </div>
  );
}
