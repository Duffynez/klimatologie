import { ThemeSwitch } from "./ThemeSwitch";
import { siteSections } from "../data/sections";

// Patička opakuje celé menu, aby čtenář na konci stránky nemusel rolovat nahoru:
// Začněte tady, všech sedm sekcí ze společného seznamu a Hledat. Navíc má odkaz O projektu.
// Pod větou o webu stojí přepínač vzhledu.
export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div className="site-footer__about">
          <p className="site-footer__brand">Klimatologie.eu</p>
          <p>Český rozcestník k datům, metodám a původním zdrojům o klimatu.</p>
          <ThemeSwitch />
        </div>
        <nav className="site-footer__links" aria-label="Navigace v patičce">
          <a href="/zacnete-tady/">Začněte tady</a>
          {siteSections.map(({ href, name }) => <a href={href} key={href}>{name}</a>)}
          <a href="/hledat/">Hledat</a>
          <a href="/o-projektu/">O projektu</a>
        </nav>
      </div>
    </footer>
  );
}
