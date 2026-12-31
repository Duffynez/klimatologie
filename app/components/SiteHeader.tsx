// Hlavička používá obyčejné odkazy, ne komponentu Link: na statickém hostingu by Link
// jen stahoval data cílové stránky navíc. Viz docs/ARCHITECTURE.md, oddíl Přednačítání odkazů.
const navigation = [
  { href: "/", label: "Úvod" },
  { href: "/pozorovani", label: "Pozorování" },
  { href: "/metody", label: "Metody" },
  { href: "/mechanismy", label: "Mechanismy" },
  { href: "/projekce", label: "Projekce" },
  { href: "/dusledky", label: "Důsledky" },
  { href: "/historie", label: "Historie" },
  { href: "/zdroje", label: "Zdroje" },
];

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <a className="brand" href="/">
          <span className="brand__mark" aria-hidden="true">K</span>
          <span>Klimatologie.eu</span>
        </a>
        <nav className="site-nav" aria-label="Hlavní navigace">
          {navigation.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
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
