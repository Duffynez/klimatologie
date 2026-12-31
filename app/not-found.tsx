import Link from "next/link";
import { DocumentTitle } from "./components/DocumentTitle";
import { PageLead } from "./components/PageLead";
import styles from "./not-found.module.css";

// Statický export z této stránky vytvoří dist/client/404.html, který GitHub Pages
// zobrazí na každé neexistující adrese. Odkazy proto musí být absolutní.
// Vinext 0.0.50 u not-found.tsx nečte export `metadata`: hlavičku bere z app/layout.tsx
// a sám přidá <meta name="robots" content="noindex">. Titulek záložky proto nastavuje
// až v prohlížeči komponenta DocumentTitle.

const sections = [
  { href: "/pozorovani/", title: "Pozorování", text: "Co ukazují zveřejněná měření klimatu." },
  { href: "/metody/", title: "Metody", text: "Jak vznikají měření a jak se z nich počítají výsledky." },
  { href: "/mechanismy/", title: "Mechanismy", text: "Jak vědci ověřují příčiny pozorovaných změn." },
  { href: "/projekce/", title: "Projekce", text: "Jak se klima může změnit podle množství vypuštěných skleníkových plynů." },
  { href: "/dusledky/", title: "Důsledky", text: "Co změny klimatu znamenají pro zdraví, vodu, úrodu a přírodu." },
  { href: "/historie/", title: "Historie", text: "Jak se poznání změny klimatu vyvíjelo od 19. století." },
  { href: "/zdroje/", title: "Zdroje", text: "Původní studie, veřejná data a historické dokumenty." },
];

export default function NotFound() {
  return (
    <div className="page-shell" data-not-found>
      <DocumentTitle title="Stránka nenalezena | Klimatologie.eu" />
      <PageLead eyebrow="Chyba 404" title="Stránka nenalezena" />
      <p className={styles.text}>
        Na této adrese žádná stránka není. Možná se změnila adresa článku, nebo je v odkazu překlep.
        Pokračovat můžete na <a href="/">úvodní stránku</a> nebo do jedné ze sedmi sekcí webu.
      </p>
      <nav className={styles.sections} aria-label="Sekce webu">
        {sections.map(({ href, title, text }) => (
          <Link className={styles.card} href={href} key={href} prefetch={false}>
            <h2>{title}</h2>
            <p>{text}</p>
            <span aria-hidden="true">&rarr;</span>
          </Link>
        ))}
      </nav>
    </div>
  );
}
