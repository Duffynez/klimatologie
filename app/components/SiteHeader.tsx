"use client";

import { usePathname } from "next/navigation";
import { useSyncExternalStore } from "react";

// Hlavička je klientská komponenta jen kvůli adrese stránky: serverová komponenta ji ve Vinextu
// 0.0.50 nezjistí. Při statickém exportu se předvykreslí, takže označení aktuální sekce
// (aria-current) je už v HTML každé stránky a funguje bez JavaScriptu.
// Hlavička používá obyčejné odkazy, ne komponentu Link: na statickém hostingu by Link
// jen stahoval data cílové stránky navíc. Viz docs/ARCHITECTURE.md, oddíl Odkazy bez přednačítání.
const navigation = [
  { href: "/", label: "Úvod" },
  { href: "/pozorovani/", label: "Pozorování" },
  { href: "/metody/", label: "Metody" },
  { href: "/mechanismy/", label: "Mechanismy" },
  { href: "/projekce/", label: "Projekce" },
  { href: "/dusledky/", label: "Důsledky" },
  { href: "/historie/", label: "Historie" },
  { href: "/zdroje/", label: "Zdroje" },
];

// Položka menu patří k adrese, která je rozcestníkem sekce nebo leží pod ním.
// Úvod odpovídá jen úvodní stránce. Stránky mimo sekce a stránka 404 neoznačí nic.
function isCurrentSection(href: string, pathname: string) {
  if (href === "/") return pathname === "/";
  const section = href.replace(/\/$/, "");
  return pathname === section || pathname.startsWith(section + "/");
}

// Stránku 404 zobrazí GitHub Pages na libovolné adrese, třeba /metody/preklep/. Její statické
// HTML žádnou sekci neoznačuje a nesmí ji označit ani prohlížeč podle adresy. Stránku pozná
// podle značky data-not-found, kterou nese app/not-found.tsx.
const subscribeToNothing = () => () => {};
const pageIsNotFound = () => document.querySelector("[data-not-found]") !== null;
const serverPageIsNotFound = () => false;

export function SiteHeader() {
  const address = usePathname();
  const notFound = useSyncExternalStore(subscribeToNothing, pageIsNotFound, serverPageIsNotFound);
  const pathname = notFound ? "" : address;

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <a className="brand" href="/">
          <span className="brand__mark" aria-hidden="true">K</span>
          <span>Klimatologie.eu</span>
        </a>
        <nav className="site-nav" aria-label="Hlavní navigace">
          {navigation.map((item) => (
            <a key={item.href} href={item.href} aria-current={isCurrentSection(item.href, pathname) ? "page" : undefined}>
              {item.label}
            </a>
          ))}
        </nav>
        {/* Začněte tady a Hledat stojí mimo seznam sekcí, aby menu na telefonu zůstalo dva řádky po čtyřech. */}
        <a className="site-start-link" href="/zacnete-tady/" aria-current={isCurrentSection("/zacnete-tady/", pathname) ? "page" : undefined}>
          Začněte tady
        </a>
        <a className="site-search-link" href="/hledat/">
          <svg viewBox="0 0 16 16" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true" focusable="false">
            <circle cx="6.8" cy="6.8" r="4.6" />
            <path d="m10.4 10.4 3.8 3.8" />
          </svg>
          <span>Hledat</span>
        </a>
      </div>
    </header>
  );
}
