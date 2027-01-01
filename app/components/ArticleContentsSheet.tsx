"use client";

import { useEffect, useId, useRef, useState } from "react";
import styles from "./ArticleContents.module.css";
import { ContentsList, type ContentsSection } from "./ArticleContentsList";

// Plovoucí tlačítko „Obsah“ a jeho panel pro telefon, tablet a užší okno, kde se nezobrazuje
// sloupec vedle textu. Panel je nativní modální dialog: prohlížeč v něm sám drží fokus, zavírá
// ho klávesou Escape a zbytek stránky po dobu otevření vyřadí z ovládání.
export function ArticleContentsSheet({ sections, expandAll, current, currentSection, visible }: {
  sections: ContentsSection[];
  expandAll: boolean;
  current: string | null;
  currentSection: string | null;
  /** Čtenář už odroloval úvod článku. */
  visible: boolean;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const dialogId = useId();
  const [open, setOpen] = useState(false);
  const [toggled, setToggled] = useState<Record<string, boolean>>({});

  const isOpen = (id: string) => toggled[id] ?? (expandAll || currentSection === id);
  const onToggle = (id: string, state: boolean) => {
    if (state !== isOpen(id)) setToggled((previous) => ({ ...previous, [id]: state }));
  };

  useEffect(() => {
    const panel = dialog.current;
    if (!open || !panel || panel.open) return;
    panel.showModal();
    // Fokus na právě čtený oddíl zároveň posune seznam tak, aby byl oddíl vidět.
    panel.querySelector<HTMLElement>('a[aria-current="location"]')?.focus();
  }, [open]);

  const close = () => dialog.current?.close();

  // Po výběru se panel zavře a stránku na oddíl posune sám odkaz. Fokus přejde na cílový
  // nadpis, aby čtečka i klávesnice pokračovaly od něj, ne od tlačítka.
  const navigate = (id: string) => {
    close();
    requestAnimationFrame(() => {
      const target = document.getElementById(id);
      if (!target) return;
      if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });
    });
  };

  return (
    <>
      <button
        type="button"
        className={styles.sheetButton}
        data-visible={visible || open ? "" : undefined}
        data-contents-button=""
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={dialogId}
        onClick={() => setOpen(true)}
      >
        <span className={styles.sheetButtonIcon} aria-hidden="true" />
        Obsah
      </button>
      <dialog
        ref={dialog}
        id={dialogId}
        className={styles.sheet}
        aria-labelledby={titleId}
        onClose={() => setOpen(false)}
        // Klepnutí mimo panel dopadne na samotný dialog (jeho ::backdrop), ne na jeho obsah.
        onClick={(event) => { if (event.target === event.currentTarget) close(); }}
      >
        <div className={styles.sheetPanel}>
          <div className={styles.sheetHead}>
            <p id={titleId} className={styles.sheetTitle}>Obsah článku</p>
            <button type="button" className={styles.sheetClose} onClick={close} aria-label="Zavřít obsah">
              <span aria-hidden="true">×</span>
            </button>
          </div>
          {open ? (
            <nav className={styles.sheetNav} aria-label="Obsah článku">
              <a className={styles.sheetTop} href="#obsah" onClick={() => navigate("obsah")}><span aria-hidden="true">↑</span> Nahoru</a>
              <ContentsList sections={sections} isOpen={isOpen} onToggle={onToggle} onNavigate={navigate} current={current} currentSection={currentSection} />
            </nav>
          ) : null}
        </div>
      </dialog>
    </>
  );
}
