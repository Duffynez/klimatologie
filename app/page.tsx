import Link from "next/link";
import { SourceLink } from "./components/SourceLink";
import { ObservationLandscape } from "./components/ObservationLandscape";
import { landscapeGroups } from "./data/landscape";
import { sources } from "./data/sources";

const paths = [
  {
    href: "/pozorovani/",
    title: "Pozorování",
    text: "Co ukazují zveřejněná měření klimatu.",
  },
  {
    href: "/metody/",
    title: "Metody",
    text: "Jak vznikají měření a jak se z nich počítají výsledky.",
  },
  {
    href: "/mechanismy/",
    title: "Mechanismy",
    text: "Jak vědci ověřují příčiny pozorovaných změn.",
  },
  {
    href: "/zdroje/",
    title: "Zdroje",
    text: "Původní studie, veřejná data a historické dokumenty.",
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

      <section className="section-shell home-directory" aria-labelledby="rozcestnik-nadpis">
        <div className="section-heading">
          <h2 id="rozcestnik-nadpis">Rozcestník</h2>
        </div>
        <div className="path-section">
          {paths.map(({ href, title, text }) => (
            <Link className="path-link" href={href} key={href}>
              <h3>{title}</h3>
              <p>{text}</p>
              <span aria-hidden="true">&rarr;</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="source-band" aria-labelledby="knihovna-nadpis">
        <div className="section-shell source-band__inner">
          <div>
            <h2 id="knihovna-nadpis">Knihovna zdrojů</h2>
            <p>V katalogu je {sources.length.toLocaleString("cs-CZ")} záznamů o studiích, datech a dalších dokumentech.</p>
          </div>
          <Link className="action action--primary" href="/zdroje/">Otevřít katalog</Link>
        </div>
      </section>
    </>
  );
}
