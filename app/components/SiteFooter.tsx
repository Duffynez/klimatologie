import { siteSections } from "../data/sections";

// Patička opakuje celé menu, aby čtenář na konci stránky nemusel rolovat nahoru:
// Začněte tady, všech sedm sekcí ze společného seznamu a Hledat.
// Další ovládací prvek (například přepínač vzhledu) patří do bloku site-footer__about pod větu o webu.
export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div className="site-footer__about">
          <p className="site-footer__brand">Klimatologie.eu</p>
          <p>Český rozcestník k datům, metodám a původním zdrojům o klimatu.</p>
        </div>
        <nav className="site-footer__links" aria-label="Navigace v patičce">
          <a href="/zacnete-tady/">Začněte tady</a>
          {siteSections.map(({ href, name }) => <a href={href} key={href}>{name}</a>)}
          <a href="/hledat/">Hledat</a>
        </nav>
      </div>
    </footer>
  );
}
