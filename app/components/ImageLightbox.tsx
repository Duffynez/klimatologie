"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { PointerEvent as ReactPointerEvent } from "react";
import styles from "./ImageLightbox.module.css";

// Prohlížeč obrázku v překryvné vrstvě nad článkem. Otevírá ho WideContent.tsx po kliknutí
// na obrázek nebo na jeho značku lupy. Obrázek ukáže v největší velikosti, která se vejde
// do okna, a dovolí ho přiblížit (dva prsty, kolečko, tlačítka, klávesy + a −) a posouvat.
// Přiblížení mění skutečné rozměry prvku <img>, vektorový obrázek proto zůstává ostrý.
// Popis a pravidla: docs/ARCHITECTURE.md, oddíl Široký obsah na telefonu.

export type LightboxSource = { src: string; width: number; /** Původní soubor, často velký. */ original?: boolean };

export type LightboxImage = {
  /** Soubory téhož obrázku od nejmenšího po největší. Vektorový obrázek má jediný. */
  sources: LightboxSource[];
  /** Pořadí souboru, který už článek načetl. Tím prohlížeč začne. */
  start: number;
  vector: boolean;
  /** Poměr šířky k výšce. */
  ratio: number;
  /** Šířka obrázku v článku v pixelech. */
  shown: number;
  alt: string;
  /** HTML popisku z <figcaption>. Prázdný řetězec, když obrázek popisek nemá. */
  caption: string;
  /** Adresa původního souboru pro odkaz pod obrázkem. */
  file: string;
  /** Prvek, kterému se po zavření vrátí fokus. */
  opener: HTMLElement | null;
};

type View = { scale: number; x: number; y: number };

// Otevřený prohlížeč má v adrese tuto kotvu. Tlačítko Zpět ji odebere a prohlížeč se zavře.
const viewerHash = "#zvetseny-obrazek";
const edge = 12;
const step = 1.5;
const start: View = { scale: 1, x: 0, y: 0 };

const clamp = (value: number, low: number, high: number) => Math.min(high, Math.max(low, value));

function hasHistoryMark() {
  return window.location.hash === viewerHash;
}

export function ImageLightbox({ image, onClose }: { image: LightboxImage | null; onClose: () => void }) {
  return image ? <Viewer key={image.sources[0].src} image={image} onClose={onClose} /> : null;
}

function Viewer({ image, onClose }: { image: LightboxImage; onClose: () => void }) {
  const dialog = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const picture = useRef<HTMLImageElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const [box, setBox] = useState({ width: 0, height: 0 });
  const [view, setView] = useState<View>(start);
  const [sourceIndex, setSourceIndex] = useState(image.start);

  const measured = useRef(false);

  const geometryFor = useCallback(
    (width: number, height: number) => {
      const largest = image.sources[image.sources.length - 1].width;
      const roomWidth = Math.max(width - 2 * edge, 40);
      const roomHeight = Math.max(height - 2 * edge, 40);
      // Základní velikost: celý obrázek v okně. Rastrový obrázek nezvětšujeme nad jeho vlastní šířku.
      const fitWidth = Math.min(roomWidth, roomHeight * image.ratio, image.vector ? Infinity : largest);
      const maxScale = image.vector ? 10 : clamp((largest * 2) / fitWidth, 2, 10);
      return { fitWidth, maxScale, roomWidth, roomHeight, ratio: image.ratio };
    },
    [image],
  );

  const { fitWidth, maxScale } = geometryFor(box.width, box.height);
  const geometry = useRef(geometryFor(box.width, box.height));

  const settle = useCallback((next: View): View => {
    const current = geometry.current;
    const scale = clamp(next.scale, 1, current.maxScale);
    const width = current.fitWidth * scale;
    const height = width / current.ratio;
    const reachX = Math.max(0, (width - current.roomWidth) / 2);
    const reachY = Math.max(0, (height - current.roomHeight) / 2);
    return { scale, x: clamp(next.x, -reachX, reachX), y: clamp(next.y, -reachY, reachY) };
  }, []);

  /** Přiblíží kolem bodu zadaného vzhledem ke středu plochy a případně obrázek posune. */
  const zoomAt = useCallback(
    (factor: number, pointX = 0, pointY = 0, moveX = 0, moveY = 0) => {
      setView((current) => {
        const scale = clamp(current.scale * factor, 1, geometry.current.maxScale);
        const ratio = scale / current.scale;
        return settle({
          scale,
          x: pointX - (pointX - current.x) * ratio + moveX,
          y: pointY - (pointY - current.y) * ratio + moveY,
        });
      });
    },
    [settle],
  );

  const requestClose = useCallback(() => {
    // Zavření jde přes historii, aby po něm tlačítko Zpět neotevíralo prohlížeč znovu.
    if (hasHistoryMark()) window.history.back();
    else onClose();
  }, [onClose]);

  // Tlačítko Zpět zavře prohlížeč a čtenář zůstane v článku. Otevření přidá do historie záznam
  // s kotvou, návrat z něj ohlásí událost hashchange. Na událost popstate se spolehnout nedá:
  // stránky článků ji pro změny v rámci téže stránky zastavují dřív (ArticleContents.tsx),
  // aby směrovač Vinextu nestahoval stránku znovu. Ze stejného důvodu ji tu zastavujeme také.
  useEffect(() => {
    if (!hasHistoryMark()) window.history.pushState(window.history.state, "", viewerHash);
    const onHashChange = () => {
      if (!hasHistoryMark()) onClose();
    };
    const onPopState = (event: PopStateEvent) => {
      event.stopImmediatePropagation();
      if (!hasHistoryMark()) onClose();
    };
    window.addEventListener("hashchange", onHashChange);
    window.addEventListener("popstate", onPopState, true);
    return () => {
      window.removeEventListener("hashchange", onHashChange);
      window.removeEventListener("popstate", onPopState, true);
    };
  }, [onClose]);

  // Stránka pod prohlížečem se neposouvá, fokus začíná na křížku a po zavření se vrací.
  useEffect(() => {
    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    const previousPadding = root.style.paddingRight;
    const scrollbar = window.innerWidth - root.clientWidth;
    root.style.overflow = "hidden";
    if (scrollbar > 0) root.style.paddingRight = `${scrollbar}px`;
    closeButton.current?.focus({ preventScroll: true });
    const opener = image.opener;
    return () => {
      root.style.overflow = previousOverflow;
      root.style.paddingRight = previousPadding;
      if (opener?.isConnected) opener.focus({ preventScroll: true });
    };
  }, [image.opener]);

  useEffect(() => {
    const element = stage.current;
    if (!element) return;
    const measure = () => {
      const current = geometryFor(element.clientWidth, element.clientHeight);
      geometry.current = current;
      setBox({ width: element.clientWidth, height: element.clientHeight });
      if (measured.current) {
        setView((now) => settle(now));
        return;
      }
      measured.current = true;
      // Vysoké schéma by se celé vešlo jen zmenšené, sotva větší než v článku. Takové otevřeme
      // rovnou přiblížené na čitelnou šířku od horního okraje. Celek ukáže tlačítko „Celý obrázek“.
      if (current.fitWidth <= image.shown * 1.02) {
        const wanted = Math.min(current.roomWidth, Math.max(image.shown * 1.5, 900));
        const scale = clamp(wanted / current.fitWidth, 1, current.maxScale);
        setView(settle({ scale, x: 0, y: Infinity }));
      }
    };
    measure();
    const sizes = new ResizeObserver(measure);
    sizes.observe(element);
    // Kolečko přibližuje kolem ukazatele. Posluchač nesmí být pasivní, jinak by se posouvala stránka.
    const onWheel = (event: WheelEvent) => {
      event.preventDefault();
      const bounds = element.getBoundingClientRect();
      const factor = Math.exp(-event.deltaY * (event.ctrlKey ? 0.01 : 0.0018));
      zoomAt(factor, event.clientX - bounds.left - bounds.width / 2, event.clientY - bounds.top - bounds.height / 2);
    };
    element.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      sizes.disconnect();
      element.removeEventListener("wheel", onWheel);
    };
  }, [settle, zoomAt, geometryFor, image.shown]);

  // Při větším přiblížení načte ostřejší soubor. Původní soubor bývá velký, proto až s rezervou.
  useEffect(() => {
    const needed = fitWidth * view.scale * (window.devicePixelRatio || 1);
    let next = sourceIndex;
    while (next < image.sources.length - 1 && image.sources[next].width * (image.sources[next + 1].original ? 1.5 : 1) < needed) next += 1;
    if (next === sourceIndex) return;
    let cancelled = false;
    const probe = new Image();
    probe.onload = () => {
      if (!cancelled) setSourceIndex((current) => Math.max(current, next));
    };
    probe.src = image.sources[next].src;
    return () => {
      cancelled = true;
    };
  }, [fitWidth, view.scale, sourceIndex, image.sources]);

  // Dotyk a myš: jeden ukazatel posouvá, dva přibližují, dvojí ťuknutí přiblíží a vrátí.
  const pointers = useRef(new Map<number, { x: number; y: number }>());
  const tap = useRef<{ x: number; y: number; time: number; onPicture: boolean; moved: boolean } | null>(null);
  const lastTap = useRef({ x: 0, y: 0, time: 0 });

  const fromCentre = (x: number, y: number) => {
    const bounds = stage.current?.getBoundingClientRect();
    return bounds ? { x: x - bounds.left - bounds.width / 2, y: y - bounds.top - bounds.height / 2 } : { x: 0, y: 0 };
  };

  const onPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    try {
      event.currentTarget.setPointerCapture(event.pointerId);
    } catch {
      // Ukazatel mezitím skončil, posun pak jen nepokračuje mimo plochu.
    }
    pointers.current.set(event.pointerId, { x: event.clientX, y: event.clientY });
    tap.current =
      pointers.current.size === 1
        ? { x: event.clientX, y: event.clientY, time: event.timeStamp, onPicture: event.target === picture.current, moved: false }
        : null;
  };

  const onPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const previous = pointers.current.get(event.pointerId);
    if (!previous) return;
    const current = { x: event.clientX, y: event.clientY };
    pointers.current.set(event.pointerId, current);
    if (pointers.current.size === 1) {
      const started = tap.current;
      if (started && Math.hypot(current.x - started.x, current.y - started.y) > 8) started.moved = true;
      setView((now) => settle({ scale: now.scale, x: now.x + current.x - previous.x, y: now.y + current.y - previous.y }));
      return;
    }
    if (pointers.current.size !== 2) return;
    const other = [...pointers.current.entries()].find(([id]) => id !== event.pointerId)?.[1];
    if (!other) return;
    const before = Math.hypot(previous.x - other.x, previous.y - other.y);
    const after = Math.hypot(current.x - other.x, current.y - other.y);
    if (before < 1) return;
    const middle = fromCentre((current.x + other.x) / 2, (current.y + other.y) / 2);
    zoomAt(after / before, middle.x, middle.y, (current.x - previous.x) / 2, (current.y - previous.y) / 2);
  };

  const onPointerUp = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!pointers.current.delete(event.pointerId)) return;
    const started = tap.current;
    tap.current = null;
    if (event.type !== "pointerup" || !started || started.moved || event.timeStamp - started.time > 400) return;
    if (!started.onPicture) {
      requestClose();
      return;
    }
    const previous = lastTap.current;
    if (event.timeStamp - previous.time < 350 && Math.hypot(started.x - previous.x, started.y - previous.y) < 40) {
      lastTap.current = { x: 0, y: 0, time: 0 };
      if (view.scale > 1.05) setView(start);
      else {
        const point = fromCentre(started.x, started.y);
        zoomAt(2.5, point.x, point.y);
      }
      return;
    }
    lastTap.current = { x: started.x, y: started.y, time: event.timeStamp };
  };

  // Klávesy posloucháme na dokumentu: po ťuknutí do plochy obrázku fokus uvnitř prohlížeče nezůstává.
  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === "Escape") {
      event.preventDefault();
      requestClose();
      return;
    }
    if (event.key === "Tab") {
      // Fokus zůstává uvnitř prohlížeče.
      const stops = [...(dialog.current?.querySelectorAll<HTMLElement>("button:not([disabled]), a[href]") ?? [])];
      if (stops.length === 0) return;
      const first = stops[0];
      const last = stops[stops.length - 1];
      const active = document.activeElement;
      if (event.shiftKey && (active === first || !dialog.current?.contains(active))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (active === last || !dialog.current?.contains(active))) {
        event.preventDefault();
        first.focus();
      }
      return;
    }
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    if (event.key === "+" || event.key === "=") zoomAt(step);
    else if (event.key === "-") zoomAt(1 / step);
    else if (event.key === "0") setView(start);
    else if (event.key.startsWith("Arrow") && view.scale > 1 && !(event.target instanceof Element && event.target.closest("[data-caption]"))) {
      const move = 80;
      const x = event.key === "ArrowLeft" ? move : event.key === "ArrowRight" ? -move : 0;
      const y = event.key === "ArrowUp" ? move : event.key === "ArrowDown" ? -move : 0;
      setView((now) => settle({ scale: now.scale, x: now.x + x, y: now.y + y }));
    } else return;
    event.preventDefault();
  };

  const keyHandler = useRef(onKeyDown);
  useEffect(() => {
    keyHandler.current = onKeyDown;
  });
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => keyHandler.current(event);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  const width = fitWidth * view.scale;
  const zoomed = view.scale > 1.001;
  const percent = Math.round(view.scale * 100);

  return (
    <div ref={dialog} className={styles.viewer} role="dialog" aria-modal="true" aria-label="Zvětšený obrázek" data-image-viewer>
      <div className={styles.bar}>
        <p className={styles.level} aria-live="polite">
          <span className={styles.levelLabel}>Přiblížení </span>{percent}&nbsp;%
        </p>
        <button type="button" className={styles.control} onClick={() => zoomAt(1 / step)} disabled={!zoomed} aria-label="Oddálit" title="Oddálit (−)">
          <span aria-hidden="true">−</span>
        </button>
        <button type="button" className={styles.control} onClick={() => zoomAt(step)} disabled={view.scale >= maxScale - 0.001} aria-label="Přiblížit" title="Přiblížit (+)">
          <span aria-hidden="true">+</span>
        </button>
        <button type="button" className={`${styles.control} ${styles.controlText}`} onClick={() => setView(start)} disabled={!zoomed} title="Celý obrázek (0)">
          Celý obrázek
        </button>
        <button ref={closeButton} type="button" className={`${styles.control} ${styles.close}`} onClick={requestClose} aria-label="Zavřít obrázek" title="Zavřít (Esc)">
          <span aria-hidden="true">×</span>
        </button>
      </div>
      <div
        ref={stage}
        className={styles.stage}
        data-zoomed={zoomed ? "" : undefined}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
      >
        {box.width > 0 ? (
          // eslint-disable-next-line @next/next/no-img-element -- statický export, soubor už článek načetl
          <img
            ref={picture}
            className={`light-island ${styles.picture}`}
            data-viewer-image
            src={image.sources[sourceIndex].src}
            alt={image.alt}
            draggable={false}
            decoding="async"
            style={{
              width: `${width}px`,
              height: `${width / image.ratio}px`,
              transform: `translate(calc(-50% + ${view.x}px), calc(-50% + ${view.y}px))`,
            }}
          />
        ) : null}
      </div>
      <div className={styles.caption} data-caption>
        {image.caption ? <div dangerouslySetInnerHTML={{ __html: image.caption }} /> : <p>{image.alt}</p>}
        <p className={styles.file}>
          <a href={image.file}>Otevřít soubor obrázku</a>
        </p>
      </div>
    </div>
  );
}
