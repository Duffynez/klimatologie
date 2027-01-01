import type { Metadata } from "next";
import { SourceLink } from "./components/SourceLink";
import { ObservationLandscape } from "./components/ObservationLandscape";
import { landscapeGroups } from "./data/landscape";
import { siteSections } from "./data/sections";
import { pageMetadata } from "./lib/pageMetadata";

// Titulek a popis úvodní stránky zůstávají výchozí z app/layout.tsx, přibývá kanonická adresa a og:url.
export const metadata: Metadata = pageMetadata({ path: "/" });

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
              jak poznání vznikalo a kde si je můžete ověřit.
            </p>
          </div>
          <a className="path-link path-link--start" href="/zacnete-tady/">
            <p className="path-link__section">První návštěva</p>
            <h3>Začněte tady</h3>
            <p>Doporučené pořadí čtení přes hotové články.</p>
            <span aria-hidden="true">&rarr;</span>
          </a>
          {siteSections.map(({ href, name, question, description }) => (
            <a className="path-link" href={href} key={href}>
              <p className="path-link__section">{name}</p>
              <h3>{question}</h3>
              <p>{description}</p>
              <span aria-hidden="true">&rarr;</span>
            </a>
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
    </>
  );
}
