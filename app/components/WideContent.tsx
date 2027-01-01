"use client";

import { usePathname } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { ImageLightbox, type LightboxImage, type LightboxSource } from "./ImageLightbox";
import { themeEvent } from "./theme";
import lightboxStyles from "./ImageLightbox.module.css";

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
// Obrázek ve <figure>, který nese informaci (má alternativní text, není součástí ovládacího
// prvku ani interaktivní pomůcky), dostane `data-zoomable` a za sebe tlačítko se značkou lupy
// (`data-zoom-mark`). Kliknutí na obrázek, na značku nebo na odkaz kolem obrázku otevře
// prohlížeč obrázků ImageLightbox.tsx. Bez JavaScriptu zůstává jen odkaz na soubor.
// Popis a pravidla: docs/ARCHITECTURE.md. Vazbu hlídá tests/wide-content.test.mjs
// a tests/obrazky.test.mjs.

const edgeAttribute = "data-scroll-edge";
const addedAttribute = "data-scroll-added";
const zoomAttribute = "data-zoomable";
const markAttribute = "data-zoom-mark";
const zoomBlockers = "button, label, summary, [role='button'], [data-no-zoom], [data-interactive-aid], [data-image-viewer]";
const imageFile = /\.(?:png|jpe?g|webp|gif|avif|svg)(?:[?#]|$)/i;
// Značka lupy, kresba v barvě textu tlačítka.
const markIcon =
  '<span><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true" focusable="false">' +
  '<circle cx="6.8" cy="6.8" r="4.6"/><path d="M10.3 10.3 14.2 14.2M6.8 4.8v4M4.8 6.8h4"/></svg></span>';
// Vzdálenost značky od rohu obrázku.
const markInset = 2;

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

function isVector(image: HTMLImageElement) {
  return /\.svg(?:[?#]|$)/i.test(image.currentSrc || image.src);
}

/** Soubory obrázku ze `srcset` od nejmenšího, s absolutními adresami. */
function listedSources(image: HTMLImageElement): LightboxSource[] {
  const found: LightboxSource[] = [];
  for (const part of (image.getAttribute("srcset") ?? "").split(",")) {
    const [address, size] = part.trim().split(/\s+/);
    const width = size?.endsWith("w") ? Number.parseInt(size, 10) : 0;
    if (address && width > 0) found.push({ src: new URL(address, document.baseURI).href, width });
  }
  return found.sort((first, second) => first.width - second.width);
}

function fullWidth(image: HTMLImageElement) {
  // Vektorový obrázek se dá zvětšit vždy, u rastru rozhoduje skutečná šířka souboru.
  if (isVector(image)) return Infinity;
  // Článek zobrazuje zmenšenou kopii, původní soubor je v `data-full`.
  const original = Number(image.dataset.fullWidth);
  if (original) return original;
  const listed = listedSources(image);
  if (listed.length) return listed[listed.length - 1].width;
  return image.naturalWidth || Number(image.getAttribute("width")) || 0;
}

/** Odkaz kolem obrázku, pokud vede na soubor obrázku a neobsahuje nic dalšího. */
function imageLink(image: HTMLImageElement) {
  const link = image.closest("a");
  if (!link) return null;
  return imageFile.test(link.getAttribute("href") ?? "") && link.querySelectorAll("img").length === 1 ? link : undefined;
}

function canZoom(image: HTMLImageElement) {
  // Ozdobný obrázek bez alternativního textu a obrázek v ovládacím prvku nebo pomůcce se nezvětšuje.
  if (!image.closest("figure") || !image.alt.trim() || image.closest(zoomBlockers)) return false;
  // Odkaz na jinou stránku má přednost před zvětšením.
  if (imageLink(image) === undefined) return false;
  const shown = image.getBoundingClientRect().width;
  return shown > 0 && fullWidth(image) > shown * 1.1;
}

function captionOf(image: HTMLImageElement) {
  const figure = image.closest("figure");
  const caption = figure?.querySelector(":scope > figcaption") ?? figure?.querySelector("figcaption");
  if (!caption) return "";
  const copy = caption.cloneNode(true) as HTMLElement;
  for (const element of copy.querySelectorAll("button, script, style, [hidden]")) element.remove();
  for (const element of copy.querySelectorAll("[id]")) element.removeAttribute("id");
  return copy.innerHTML.trim();
}

/** Podklady pro prohlížeč obrázků: soubory, poměr stran, popisek a adresa původního souboru. */
function describeImage(image: HTMLImageElement, opener: HTMLElement | null): LightboxImage {
  const shown = image.currentSrc || image.src;
  const vector = isVector(image);
  const sources = vector ? [] : listedSources(image);
  if (sources.length === 0) {
    sources.push({ src: shown, width: vector ? Infinity : image.naturalWidth || Number(image.getAttribute("width")) || 0 });
  }
  const original = image.dataset.full ? new URL(image.dataset.full, document.baseURI).href : "";
  const originalWidth = Number(image.dataset.fullWidth);
  if (original && originalWidth > sources[sources.length - 1].width) sources.push({ src: original, width: originalWidth, original: true });
  const bounds = image.getBoundingClientRect();
  const ratio =
    image.naturalWidth && image.naturalHeight
      ? image.naturalWidth / image.naturalHeight
      : bounds.height > 0
        ? bounds.width / bounds.height
        : 1;
  return {
    sources,
    start: Math.max(0, sources.findIndex((source) => source.src === shown)),
    vector,
    ratio,
    shown: bounds.width,
    alt: image.alt,
    caption: captionOf(image),
    file: original || imageLink(image)?.href || shown,
    opener,
  };
}

export function WideContent() {
  const address = usePathname();
  const [viewed, setViewed] = useState<LightboxImage | null>(null);
  const closeViewer = useCallback(() => setViewed(null), []);

  useEffect(() => {
    const main = document.querySelector("main");
    if (!main) return;

    let frame = 0;
    // Značky lupy patří k obrázkům. Posun značky do rohu obrázku si pamatujeme, ať se nemusí měřit od nuly.
    const marks = new Map<HTMLImageElement, HTMLButtonElement>();
    const shifts = new WeakMap<HTMLButtonElement, { x: number; y: number }>();

    const markFor = (image: HTMLImageElement) => {
      let mark = marks.get(image);
      if (!mark) {
        mark = document.createElement("button");
        mark.type = "button";
        mark.className = lightboxStyles.mark;
        mark.setAttribute(markAttribute, "");
        mark.innerHTML = markIcon;
        const link = image.closest("a");
        // Obrázek v odkazu otevře z klávesnice odkaz sám, značka by byla druhá zastávka pro totéž.
        if (link) mark.tabIndex = -1;
        (link ?? image).after(mark);
        marks.set(image, mark);
      }
      const label = `Zvětšit obrázek: ${shorten(image.alt)}`;
      if (mark.getAttribute("aria-label") !== label) mark.setAttribute("aria-label", label);
      return mark;
    };

    const placeMarks = () => {
      const moves: [HTMLButtonElement, number, number][] = [];
      for (const [image, mark] of marks) {
        if (mark.hidden) continue;
        const picture = image.getBoundingClientRect();
        const box = mark.getBoundingClientRect();
        const shift = shifts.get(mark) ?? { x: 0, y: 0 };
        // V posuvném obalu zůstává značka v jeho viditelné části, jinak by roztáhla stránku.
        const frame = image.closest(`[${edgeAttribute}]`)?.getBoundingClientRect();
        const right = Math.min(picture.right, frame?.right ?? Infinity);
        moves.push([mark, shift.x + right - markInset - box.right, shift.y + picture.bottom - markInset - box.bottom]);
      }
      for (const [mark, x, y] of moves) {
        const shift = shifts.get(mark);
        if (shift && Math.abs(shift.x - x) < 0.5 && Math.abs(shift.y - y) < 0.5) continue;
        shifts.set(mark, { x, y });
        mark.style.transform = `translate(${Math.round(x)}px, ${Math.round(y)}px)`;
      }
    };

    const scan = () => {
      frame = 0;
      for (const element of main.querySelectorAll<HTMLElement>(`[${edgeAttribute}]`)) {
        if (!scrollsSideways(element)) resetScroller(element);
      }
      for (const element of main.querySelectorAll<HTMLElement>("*")) {
        if (scrollsSideways(element)) enhanceScroller(element);
      }
      // Obal, který článek popsal jako posuvný, ale obrázek se do něj vešel celý, není zastávkou klávesnice.
      for (const element of main.querySelectorAll<HTMLElement>("figure div[tabindex][aria-label*='posuvn']")) {
        if (element.hasAttribute(edgeAttribute) || !element.querySelector("img")) continue;
        for (const name of ["tabindex", "role", "aria-label"]) element.removeAttribute(name);
      }
      for (const [image, mark] of marks) {
        if (image.isConnected && mark.isConnected) continue;
        mark.remove();
        marks.delete(image);
      }
      for (const image of main.querySelectorAll<HTMLImageElement>("figure img")) {
        const zoomable = canZoom(image);
        image.toggleAttribute(zoomAttribute, zoomable);
        if (zoomable) markFor(image).hidden = false;
        else {
          const mark = marks.get(image);
          if (mark) mark.hidden = true;
        }
      }
      placeMarks();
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
      if (!(target instanceof Element) || event.defaultPrevented || event.button !== 0) return;
      // Kliknutí s klávesou (nová karta, stažení) necháváme odkazu.
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const mark = target.closest<HTMLButtonElement>(`[${markAttribute}]`);
      let image: HTMLImageElement | null | undefined;
      if (mark) image = [...marks].find(([, button]) => button === mark)?.[0];
      else if (target instanceof HTMLImageElement) image = target;
      else image = target.closest("a")?.querySelector<HTMLImageElement>(`img[${zoomAttribute}]`);
      if (!image || !image.hasAttribute(zoomAttribute) || !canZoom(image)) return;
      event.preventDefault();
      const link = image.closest("a");
      setViewed(describeImage(image, link ?? marks.get(image) ?? null));
    };

    scan();
    // Události scroll a load nebublají, proto je zachytáváme cestou dolů.
    main.addEventListener("scroll", onScroll, { capture: true, passive: true });
    main.addEventListener("load", schedule, true);
    main.addEventListener("click", onClick);
    // Rozbalený blok <details> ukáže obrázky, které dosud neměly rozměry. Událost toggle nebublá.
    main.addEventListener("toggle", schedule, true);
    window.addEventListener("resize", schedule);
    window.addEventListener("load", schedule);
    const scheme = window.matchMedia("(prefers-color-scheme: dark)");
    scheme.addEventListener("change", schedule);
    window.addEventListener(themeEvent, schedule);
    // Líně načtené obrázky a rozbalené pomůcky mění výšku obsahu, po změně měříme znovu.
    const sizes = new ResizeObserver(schedule);
    sizes.observe(main);

    return () => {
      if (frame) cancelAnimationFrame(frame);
      main.removeEventListener("scroll", onScroll, { capture: true });
      main.removeEventListener("load", schedule, true);
      main.removeEventListener("click", onClick);
      main.removeEventListener("toggle", schedule, true);
      for (const mark of marks.values()) mark.remove();
      window.removeEventListener("resize", schedule);
      window.removeEventListener("load", schedule);
      scheme.removeEventListener("change", schedule);
      window.removeEventListener(themeEvent, schedule);
      sizes.disconnect();
    };
  }, [address]);

  return <ImageLightbox image={viewed} onClose={closeViewer} />;
}
