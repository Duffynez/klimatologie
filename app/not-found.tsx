import { DocumentTitle } from "./components/DocumentTitle";
import { PageLead } from "./components/PageLead";
import { siteSections } from "./data/sections";
import styles from "./not-found.module.css";

// Statický export z této stránky vytvoří dist/client/404.html, který GitHub Pages
// zobrazí na každé neexistující adrese. Odkazy proto musí být absolutní.
// Vinext 0.0.50 u not-found.tsx nečte export `metadata`: hlavičku bere z app/layout.tsx
// a sám přidá <meta name="robots" content="noindex">. Titulek záložky proto nastavuje
// až v prohlížeči komponenta DocumentTitle.

// Sekce, jejich otázky a věty jsou společné s úvodní stránkou (app/data/sections.ts).

export default function NotFound() {
  return (
    <div className="page-shell" data-not-found>
      <DocumentTitle title="Stránka nenalezena | Klimatologie.eu" />
      <PageLead eyebrow="Chyba 404" title="Stránka nenalezena" />
      <p className={styles.text}>
        Na této adrese žádná stránka není. Možná se změnila adresa článku, nebo je v odkazu překlep.
        Pokračovat můžete na <a href="/">úvodní stránku</a>, zkusit <a href="/hledat/">hledání</a> nebo
        si vybrat jednu ze sedmi sekcí webu.
      </p>
      <nav className={styles.sections} aria-label="Sekce webu">
        {siteSections.map(({ href, name, question, description }) => (
          <a className={styles.card} href={href} key={href}>
            <p className={styles.section}>{name}</p>
            <h2>{question}</h2>
            <p>{description}</p>
            <span aria-hidden="true">&rarr;</span>
          </a>
        ))}
      </nav>
    </div>
  );
}
