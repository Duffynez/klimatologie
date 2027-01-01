"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

// Společná obsluha širokého obsahu v článcích: posuvné obaly a zvětšení obrázků.
//
// Posuvné obaly grafů a tabulek jsou zapsané ručně v jednotlivých článcích a mají různé třídy
// (`.article-figure__scroll`, `.method-data-output__table-wrap`, `tableScroll` a `figureScroll`
// v modulech CSS). Komponenta proto po načtení najde každý prvek v <main>, který se opravdu
// posouvá do stran, a doplní mu:
// - `data-scroll-edge` (start, middle, end) pro náznak posunu v app/globals.css,
// - `tabindex`, roli a název, pokud je článek nezapsal sám, aby šel posouvat klávesnicí,
// - proměnné `--scroll-window` a `--scroll-surface` pro nadpis tabulky a přilepený první sloupec.
// Když se obal posouvat přestane (širší okno), doplněné atributy zase odebere.
//
// Obrázek ve <figure>, který není odkazem a je zobrazený menší než jeho plná velikost,
// dostane `data-zoomable` a kliknutím nebo ťuknutím otevře soubor obrázku.
// Popis a pravidla: docs/ARCHITECTURE.md. Vazbu hlídá tests/wide-content.test.mjs.

const edgeAttribute = "data-scroll-edge";
const addedAttribute = "data-scroll-added";
const zoomAttribute = "data-zoomable";
const zoomBlockers = "a, button, label, summary, [role='button'], [data-no-zoom]";

function scrollsSideways(element: HTMLElement) {
  if (element.scrollWidth <= element.clientWidth + 1) return false;
  const overflow = getComputedStyle(element).overflowX;
  return overflow === "auto" || overflow === "scroll";
}

function shorten(text: string) {
  const clean = text.replace(/\s+/g, " ").trim();
  const sentence = clean.split(/(?<=[.!?])\s/)[0] ?? clean;
  return sentence.length > 90 ? `${sentence.slice(0, 87).trimEnd()}…` : sentence.replace(/[.:]$/, "");
}

function scrollerName(element: HTMLElement) {
  const table = element.querySelector("table");
  const image = element.querySelector("img[alt]");
  const kind = table ? "Tabulka posuvná do stran" : image || element.querySelector("svg") ? "Obrázek posuvný do stran" : "Obsah posuvný do stran";
  const text =
    table?.querySelector("caption")?.textContent ||
    element.closest("figure")?.querySelector("figcaption")?.textContent ||
    image?.getAttribute("alt") ||
    "";
  const short = shorten(text);
  return short ? `${kind}: ${short}` : kind;
}

function surfaceColor(element: HTMLElement) {
  for (let current: HTMLElement | null = element; current; current = current.parentElement) {
    const color = getComputedStyle(current).backgroundColor;
    if (color && color !== "transparent" && !/^rgba\(.*,\s*0\)$/.test(color)) return color;
  }
  return "";
}

function updateEdge(element: HTMLElement) {
  const reach = element.scrollWidth - element.clientWidth;
  const position = Math.abs(element.scrollLeft);
  const edge = position <= 1 ? "start" : position >= reach - 1 ? "end" : "middle";
  if (element.getAttribute(edgeAttribute) !== edge) element.setAttribute(edgeAttribute, edge);
}

function enhanceScroller(element: HTMLElement) {
  if (!element.hasAttribute(addedAttribute)) {
    const added: string[] = [];
    if (!element.hasAttribute("tabindex")) {
      element.setAttribute("tabindex", "0");
      added.push("tabindex");
    }
    if (!element.hasAttribute("role")) {
      // Název se na stránce může opakovat, proto obecná role `group`, ne orientační bod `region`.
      element.setAttribute("role", "group");
      added.push("role");
    }
    if (!element.hasAttribute("aria-label") && !element.hasAttribute("aria-labelledby")) {
      element.setAttribute("aria-label", scrollerName(element));
      added.push("aria-label");
    }
    element.setAttribute(addedAttribute, added.join(" "));
  }
  element.style.setProperty("--scroll-window", `${element.clientWidth}px`);
  const table = element.querySelector("table");
  const surface = table ? surfaceColor(table) : "";
  if (surface) element.style.setProperty("--scroll-surface", surface);
  updateEdge(element);
}

function resetScroller(element: HTMLElement) {
  for (const name of (element.getAttribute(addedAttribute) ?? "").split(" ")) {
    if (name) element.removeAttribute(name);
  }
  element.removeAttribute(addedAttribute);
  element.removeAttribute(edgeAttribute);
  element.style.removeProperty("--scroll-window");
  element.style.removeProperty("--scroll-surface");
}

function fullWidth(image: HTMLImageElement) {
  // Vektorový obrázek se dá zvětšit vždy, u rastru rozhoduje skutečná šířka souboru.
  if (/\.svg(\?|$)/i.test(image.currentSrc || image.src)) return Infinity;
  // Článek zobrazuje zmenšenou kopii, zvětšení otevírá původní soubor z `data-full`.
  const original = Number(image.dataset.fullWidth);
  if (original) return original;
  return image.naturalWidth || Number(image.getAttribute("width")) || 0;
}

function canZoom(image: HTMLImageElement) {
  if (!image.closest("figure") || image.closest(zoomBlockers)) return false;
  const shown = image.getBoundingClientRect().width;
  return shown > 0 && fullWidth(image) > shown * 1.25;
}

export function WideContent() {
  const address = usePathname();

  useEffect(() => {
    const main = document.querySelector("main");
    if (!main) return;

    let frame = 0;

    const scan = () => {
      frame = 0;
      for (const element of main.querySelectorAll<HTMLElement>(`[${edgeAttribute}]`)) {
        if (!scrollsSideways(element)) resetScroller(element);
      }
      for (const element of main.querySelectorAll<HTMLElement>("*")) {
        if (scrollsSideways(element)) enhanceScroller(element);
      }
      for (const image of main.querySelectorAll<HTMLImageElement>("figure img")) {
        image.toggleAttribute(zoomAttribute, canZoom(image));
      }
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(scan);
    };

    const onScroll = (event: Event) => {
      const target = event.target;
      if (target instanceof HTMLElement && target.hasAttribute(edgeAttribute)) updateEdge(target);
    };

    const onClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof HTMLImageElement) || !target.hasAttribute(zoomAttribute)) return;
      if (event.defaultPrevented || event.button !== 0 || !canZoom(target)) return;
      window.location.assign(target.dataset.full || target.currentSrc || target.src);
    };

    scan();
    // Události scroll a load nebublají, proto je zachytáváme cestou dolů.
    main.addEventListener("scroll", onScroll, { capture: true, passive: true });
    main.addEventListener("load", schedule, true);
    main.addEventListener("click", onClick);
    window.addEventListener("resize", schedule);
    window.addEventListener("load", schedule);
    const scheme = window.matchMedia("(prefers-color-scheme: dark)");
    scheme.addEventListener("change", schedule);
    // Líně načtené obrázky a rozbalené pomůcky mění výšku obsahu, po změně měříme znovu.
    const sizes = new ResizeObserver(schedule);
    sizes.observe(main);

    return () => {
      if (frame) cancelAnimationFrame(frame);
      main.removeEventListener("scroll", onScroll, { capture: true });
      main.removeEventListener("load", schedule, true);
      main.removeEventListener("click", onClick);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("load", schedule);
      scheme.removeEventListener("change", schedule);
      sizes.disconnect();
    };
  }, [address]);

  return null;
}
