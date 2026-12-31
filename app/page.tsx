import type { Metadata } from "next";
import Link from "next/link";
import { SourceLink } from "./components/SourceLink";
import { ObservationLandscape } from "./components/ObservationLandscape";
import { landscapeGroups } from "./data/landscape";
import { sources } from "./data/sources";
import { pageMetadata } from "./lib/pageMetadata";

// Titulek a popis úvodní stránky zůstávají výchozí z app/layout.tsx, přibývá kanonická adresa a og:url.
export const metadata: Metadata = pageMetadata({ path: "/" });

const paths = [
  {
    href: "/pozorovani/",
    section: "Pozorování",
    question: "Co se změnilo?",
    text: "Zveřejněná měření ukazují, jak se mění teplota, oceán, led, srážky a složení vzduchu.",
  },
  {
    href: "/metody/",
    section: "Metody",
    question: "Jak to víme?",
    text: "Popisujeme, jak měření vznikají a jak se z nich počítají zveřejněné výsledky.",
  },
  {
    href: "/mechanismy/",
    section: "Mechanismy",
    question: "Proč se to děje?",
    text: "Porovnáváme možná vysvětlení pozorovaných změn a důkazy, které mezi nimi rozlišují.",
  },
  {
    href: "/projekce/",
    section: "Projekce",
    question: "Co bude dál?",
    text: "Jak se mohou změnit teploty, srážky, sníh a oceán v Česku, v Evropě a ve světě.",
  },
  {
    href: "/dusledky/",
    section: "Důsledky",
    question: "Co to znamená pro lidi a přírodu?",
    text: "Vedra a zdraví, voda v krajině, úroda a živá příroda s příklady z výzkumu.",
  },
  {
    href: "/historie/",
    section: "Historie",
    question: "Jak se na to přišlo?",
    text: "Časová osa milníků vědeckého poznání, klimatické politiky a vnímání ve společnosti.",
  },
  {
    href: "/zdroje/",
    section: "Zdroje",
    question: "Kde si to ověřím?",
    text: "Katalog původních studií, veřejných dat a historických dokumentů s odkazy.",
  },
];

export default function Home() {
  const sourceLinks = Object.fromEntries(landscapeGroups.flatMap(group =>
    group.observations.map(observation => [
      observation.slug,
      observation.sources.map(source => (
        <SourceLink key={source.id} id={source.id}>{source.label}</SourceLink>
      )),
    ]),
  ));

  return (
    <>
      <ObservationLandscape sourceLinks={sourceLinks} />

      <section className="section-shell home-directory" aria-labelledby="rozcestnik-nadpis">
        <div className="path-section">
          <div className="home-directory__intro">
            <h2 id="rozcestnik-nadpis">Rozcestník</h2>
            <p>
              Sekce webu postupují od měření přes jejich vysvětlení k důsledkům. Historie a Zdroje ukazují,
              jak poznání vznikalo a kde si je můžete ověřit. Doporučené pořadí čtení nabízí
              stránka <Link className="text-link" href="/zacnete-tady/">Začněte tady</Link>.
            </p>
          </div>
          {paths.map(({ href, section, question, text }) => (
            <Link className="path-link" href={href} key={href} prefetch={false}>
              <p className="path-link__section">{section}</p>
              <h3>{question}</h3>
              <p>{text}</p>
              <span aria-hidden="true">&rarr;</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="home-purpose" id="proc-klimatologie" aria-labelledby="proc-klimatologie-nadpis">
        <div className="section-shell home-purpose__inner">
          <div className="section-heading">
            <h2 id="proc-klimatologie-nadpis">Proč děláme Klimatologie.eu</h2>
          </div>
          <p className="home-purpose__intro">
            Chceme zpřístupnit poznatky o klimatu i lidem bez odborného vzdělání. Články vám pomohou přečíst graf,
            najít podklady k vlastní otázce a posoudit, jak dobře měření podpírají jednotlivá vysvětlení.
          </p>
          <div className="home-purpose__principles">
            <div>
              <h3>Co měření říkají</h3>
              <p>
                Vysvětlujeme, co vědci měřili, kde a kdy měření proběhla a jak z nich vznikl zveřejněný výsledek.
                Rozlišujeme pozorování, vysvětlení příčin, odhady budoucího vývoje a jeho důsledků i politická rozhodnutí.
              </p>
            </div>
            <div>
              <h3>Jak si výsledek ověřit</h3>
              <p>
                U důležitých tvrzení odkazujeme na původní studie a veřejná data. Ukazujeme, z jakých údajů
                vznikly grafy a jak vědci počítali výsledky. U početních příkladů si můžete výsledek z podkladů přepočítat.
              </p>
            </div>
            <div>
              <h3>Proč závěrům přikládáme váhu</h3>
              <p>
                Když se shodnou výsledky nezávislých měření, máme pro závěr víc opory. Ukazujeme, kde se odhady liší,
                jak velká je nejistota a kdy nové důkazy vedly k opravě staršího vysvětlení.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="source-band" aria-labelledby="knihovna-nadpis">
        <div className="section-shell source-band__inner">
          <div>
            <h2 id="knihovna-nadpis">Knihovna zdrojů</h2>
            <p>V katalogu je {sources.length.toLocaleString("cs-CZ")} záznamů o studiích, datech a dalších dokumentech.</p>
          </div>
          <Link className="action action--primary" href="/zdroje/" prefetch={false}>Otevřít katalog</Link>
        </div>
      </section>
    </>
  );
}
