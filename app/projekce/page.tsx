import type { Metadata } from "next";
import { PageLead } from "../components/PageLead";
import { SourceLink } from "../components/SourceLink";
import { mechanismBySlug } from "../data/mechanisms";
import { modelEvaluationReferences, projectionGroups, type ProjectionReference } from "../data/projections";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Projekce klimatu",
  description: "Přehled témat o budoucím klimatu, jejich vazby na měření a mechanismy a průvodce čtením klimatických projekcí.",
};

const czechTopics = [
  { id: "rozlozeni-oteplovani", label: "Teplota" },
  { id: "vlny-veder", label: "Vlny veder" },
  { id: "sezonni-srazky", label: "Sezónní srážky" },
  { id: "sucho", label: "Sucho" },
  { id: "snehova-sezona", label: "Sněhová sezóna" },
];

function ReferenceList({
  section,
  references,
}: {
  section: "pozorovani" | "mechanismy";
  references: readonly ProjectionReference[];
}) {
  return (
    <div className={styles.referenceGroup}>
      <dt>{section === "pozorovani" ? "Pozorování" : "Mechanismy"}</dt>
      <dd>
        <ul>
          {references.map(({ slug, label, anchor }) => {
            const href = `/${section}/${slug}/${anchor ? `#${anchor}` : ""}`;
            const isOutline = section === "mechanismy" && !mechanismBySlug(slug)?.isComplete;
            return (
              <li key={href}>
                <a href={href}>{label}</a>
                {isOutline && <span className={styles.outline}> (osnova)</span>}
              </li>
            );
          })}
        </ul>
      </dd>
    </div>
  );
}

export default function ProjectionsPage() {
  return (
    <div className="page-shell">
      <PageLead eyebrow="Projekce klimatu" title="Co lze říci o budoucím klimatu?">
        <p>
          Klimatická projekce ukazuje, jak by se klima mohlo vyvíjet za daných předpokladů,
          například při určitém vývoji emisí. U jednotlivých témat najdete otázky,
          které se v projekcích zkoumají, a související měření a vysvětlení.
        </p>
        <nav className={styles.leadLinks} aria-label="Úvod do projekcí">
          <a className="text-link" href="#temata-projekci">Přejít k tématům</a>
          <a className="text-link" href="#cesko">Projekce pro Česko</a>
          <a className="text-link" href="#jak-cist-projekce">Jak číst projekce</a>
        </nav>
      </PageLead>

      <section className={styles.regional} aria-labelledby="cesko">
        <div>
          <h2 id="cesko">Projekce pro Česko</h2>
          <p>
            Projekt PERUN zveřejňuje pro Česko modelové výstupy teplot a srážek.
            U regionální mapy sledujte, které období slouží ke srovnání a jaký scénář
            a model byly použity.
          </p>
          <SourceLink id="WEB_PERUN_Klimaticke_Scenare">Scénáře a data projektu PERUN</SourceLink>
        </div>
        <nav aria-label="Témata důležitá pro Česko">
          <ul>
            {czechTopics.map(({ id, label }) => (
              <li key={id}><a href={`#${id}`}>{label}</a></li>
            ))}
          </ul>
        </nav>
      </section>

      <nav id="temata-projekci" className={styles.topicNav} aria-labelledby="vyber-tematu">
        <h2 id="vyber-tematu">Témata projekcí</h2>
        <ul>
          {projectionGroups.map(({ id, title }) => (
            <li key={id}><a href={`#${id}`}>{title}</a></li>
          ))}
        </ul>
      </nav>

      <div className={styles.catalogue}>
        {projectionGroups.map(({ id, title, topics }) => (
          <section className={styles.group} key={id} aria-labelledby={id}>
            <div className={styles.groupHeading}>
              <h2 id={id}>{title}</h2>
              <a className="text-link" href="#temata-projekci">Všechna témata</a>
            </div>
            <div className={styles.grid}>
              {topics.map((topic) => (
                <article className={styles.card} id={topic.id} key={topic.id}>
                  <h3>{topic.title}</h3>
                  <p>{topic.summary}</p>
                  {(topic.observations || topic.mechanisms || topic.consequence) && (
                    <dl className={styles.references}>
                      {topic.observations && <ReferenceList section="pozorovani" references={topic.observations} />}
                      {topic.mechanisms && <ReferenceList section="mechanismy" references={topic.mechanisms} />}
                      {topic.consequence && (
                        <div className={styles.referenceGroup}>
                          <dt>Důsledky</dt>
                          <dd><a href={`/dusledky/#${topic.consequence.id}`}>{topic.consequence.label}</a></dd>
                        </div>
                      )}
                    </dl>
                  )}
                  {topic.needed && <p className={styles.needed}>{topic.needed}</p>}
                </article>
              ))}
            </div>
          </section>
        ))}
      </div>

      <section className={styles.guide} aria-labelledby="jak-cist-projekce">
        <h2 id="jak-cist-projekce">Jak číst projekce</h2>
        <div className={styles.guideGrid}>
          <section>
            <h3>Jak klimatické modely počítají</h3>
            <p>
              Model rozdělí Zemi na buňky a počítá, jak se mezi nimi přenášejí energie a voda.
              Pro děje menší než buňka, například vznik jednotlivých malých oblaků, používá
              přibližný popis jejich společného účinku.{" "}
              <SourceLink id="DOI_10_1029_2019MS002025">Příklad modelu GISS-E2.1</SourceLink>
            </p>
          </section>
          <section>
            <h3>Co předpokládají emisní scénáře</h3>
            <p>
              Scénář určuje předpokládaný vývoj emisí, využití půdy a dalších vlivů.
              Model z těchto vstupů počítá, jak by klima za daných podmínek reagovalo.{" "}
              <SourceLink id="DOI_10_5194_gmd_9_3461_2016">O’Neill a kol. 2016</SourceLink>
            </p>
          </section>
          <section>
            <h3 id="overovani-modelu">Jak se modely ověřují</h3>
            <p>
              Porovnává se stejná veličina, oblast a období v datech i ve výpočtu.
              Hausfather a kolegové porovnali dříve zveřejněné projekce globální teploty
              s pozdějšími měřeními. Ověřovali zvlášť vývoj teploty v čase a to, jak teplota
              reagovala na změny vnějších vlivů.{" "}
              <SourceLink id="DOI_10_1029_2019GL085378">Hausfather a kol. 2020</SourceLink>{" "}
              <SourceLink id="DATA_Hausfather_OldModels">Data a výpočetní kód</SourceLink>
            </p>
            <dl className={styles.references}>
              <ReferenceList section="pozorovani" references={modelEvaluationReferences.observations} />
              <ReferenceList section="mechanismy" references={modelEvaluationReferences.mechanisms} />
            </dl>
          </section>
          <section>
            <h3>Proč se výsledky liší</h3>
            <p>
              Opakováním výpočtu se stejným modelem a scénářem zjišťujeme vliv odlišných počátečních stavů.
              Porovnáním modelů sledujeme rozdíly v jejich reakci. Porovnáním scénářů zjišťujeme,
              jak záleží na budoucích emisích. Podíl těchto zdrojů nejistoty se mění podle období, oblasti
              a zkoumané veličiny.{" "}
              <SourceLink id="DOI_10_5194_esd_11_491_2020">Lehner a kol. 2020</SourceLink>
            </p>
          </section>
          <section>
            <h3>Co lze zjistit pro konkrétní region</h3>
            <p>
              Regionální model přebírá vývoj na okrajích oblasti z globálního modelu a uvnitř oblasti
              počítá na jemnější síti. Výsledky pro stejné místo je možné porovnat mezi modely,
              pro stejné období nebo při stejné úrovni globálního oteplení.{" "}
              <SourceLink id="DOI_10_24381_cds_5292a2b0">Regionální data atlasu IPCC</SourceLink>
            </p>
          </section>
        </div>
      </section>

      <p className={styles.consequences}>
        Co mohou změny teploty, srážek nebo hladiny moře znamenat pro lidi a přírodu,
        rozebírá sekce <a className="text-link" href="/dusledky/">Důsledky</a>.
      </p>
    </div>
  );
}
