import { InternalVariabilityArticle } from "../../components/InternalVariabilityArticle";
import { PrecipitationMechanismsArticle } from "../../components/PrecipitationMechanismsArticle";
import { CloudFeedbackArticle } from "../../components/CloudFeedbackArticle";
import { WaterVapourFeedbackArticle } from "../../components/WaterVapourFeedbackArticle";
import type { Metadata } from "next";
import { OceanHeatTransportArticle } from "../../components/OceanHeatTransportArticle";
import { OzoneStratosphereArticle } from "../../components/OzoneStratosphereArticle";
import Link from "next/link";
import { AnthropogenicAerosolsArticle } from "../../components/AnthropogenicAerosolsArticle";
import { notFound } from "next/navigation";
import { PageLead } from "../../components/PageLead";
import { EarthEnergyBalanceArticle } from "../../components/EarthEnergyBalanceArticle";
import { CarbonDioxideOriginArticle } from "../../components/CarbonDioxideOriginArticle";
import { GreenhouseRadiationArticle } from "../../components/GreenhouseRadiationArticle";
import { VolcanicAerosolsArticle } from "../../components/VolcanicAerosolsArticle";
import { SolarVariabilityArticle } from "../../components/SolarVariabilityArticle";
import { HeatWaveMechanismsArticle } from "../../components/HeatWaveMechanismsArticle";
import { PhenologyMechanismsArticle } from "../../components/PhenologyMechanismsArticle";
import { PermafrostMechanismsArticle } from "../../components/PermafrostMechanismsArticle";
import { IceSheetMechanismsArticle } from "../../components/IceSheetMechanismsArticle";
import { GlacierMechanismsArticle } from "../../components/GlacierMechanismsArticle";
import { SnowCoverMechanismsArticle } from "../../components/SnowCoverMechanismsArticle";
import { SeaIceMechanismsArticle } from "../../components/SeaIceMechanismsArticle";
import { AlbedoFeedbackArticle } from "../../components/AlbedoFeedbackArticle";
import { OceanAcidificationMechanismArticle } from "../../components/OceanAcidificationMechanismArticle";
import { SeaLevelBudgetArticle } from "../../components/SeaLevelBudgetArticle";
import { ThermalExpansionArticle } from "../../components/ThermalExpansionArticle";
import { climateMechanisms, mechanismBySlug } from "../../data/mechanisms";
import { pageMetadata } from "../../lib/pageMetadata";
import { NextSteps } from "../../components/NextSteps";

const combinedCryosphereSlug = "energeticka-bilance-snehu-a-morskeho-ledu";
const cryosphereSuccessors = ["vznik-tani-a-pohyb-morskeho-ledu", "vznik-a-zanik-snehove-pokryvky-na-sousi"];

export function generateStaticParams() {
  return [...climateMechanisms.map((mechanism) => ({ slug: mechanism.slug })), { slug: combinedCryosphereSlug }];
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  if (slug === combinedCryosphereSlug) {
    return pageMetadata({
      title: "Sníh a mořský led",
      description: "Samostatná témata o vzniku, tání a pohybu mořského ledu a o sněhové pokrývce na souši.",
      path: `/mechanismy/${combinedCryosphereSlug}/`,
    });
  }
  const mechanism = mechanismBySlug(slug);

  if (!mechanism) {
    return {};
  }

  return pageMetadata({
    title: mechanism.title,
    description: mechanism.summary,
    path: `/mechanismy/${mechanism.slug}/`,
    type: "article",
  });
}

export default async function MechanismDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (slug === combinedCryosphereSlug) {
    return (
      <div className="page-shell">
        <PageLead eyebrow="Mechanismy / Kryosféra" title="Sníh a mořský led" meta="31. října 2026" />
        <section className="mechanism-catalog__group" aria-labelledby="successor-topics">
          <div className="mechanism-catalog__heading"><h2 id="successor-topics">Samostatná témata</h2></div>
          <div className="mechanism-catalog__grid">
            {cryosphereSuccessors.map((successorSlug, index) => {
              const successor = mechanismBySlug(successorSlug)!;
              return (
                <Link className="mechanism-tile" href={`/mechanismy/${successor.slug}/`} key={successor.slug}>
                  <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                  <div>
                    <h3>{successor.title}</h3>
                    <p>{successor.summary}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
        <NextSteps section="mechanismy" slug={slug} />
        <Link className="text-link catalog-back-link" href="/mechanismy/">&larr; Zpět na všechny mechanismy</Link>
      </div>
    );
  }
  const mechanism = mechanismBySlug(slug);

  if (!mechanism) {
    notFound();
  }

  if (slug === "vnitrni-promenlivost-atmosfery-a-oceanu") {
    return <div className="page-shell">
      <PageLead eyebrow={"Mechanismy / " + mechanism.category} title={mechanism.title} meta="25. prosince 2026" />
      <InternalVariabilityArticle />
      <NextSteps section="mechanismy" slug={slug} />
      <Link className="text-link catalog-back-link" href="/mechanismy/">&larr; Zpět na všechny mechanismy</Link>
    </div>;
  }

  if (slug === "termodynamika-a-dynamika-srazek") {
    return <div className="page-shell">
      <PageLead eyebrow={"Mechanismy / " + mechanism.category} title={mechanism.title} meta="25. prosince 2026" />
      <PrecipitationMechanismsArticle />
      <NextSteps section="mechanismy" slug={slug} />
      <Link className="text-link catalog-back-link" href="/mechanismy/">&larr; Zpět na všechny mechanismy</Link>
    </div>;
  }

  if (slug === "oblaka-a-jejich-klimaticke-zpetne-vazby") {
    return <div className="page-shell">
      <PageLead eyebrow={"Mechanismy / " + mechanism.category} title={mechanism.title} meta="25. prosince 2026" />
      <CloudFeedbackArticle />
      <NextSteps section="mechanismy" slug={slug} />
      <Link className="text-link catalog-back-link" href="/mechanismy/">&larr; Zpět na všechny mechanismy</Link>
    </div>;
  }

  if (slug === "vodni-para-jako-zpetna-vazba") {
    return <div className="page-shell">
      <PageLead eyebrow={"Mechanismy / " + mechanism.category} title={mechanism.title} meta="25. prosince 2026" />
      <WaterVapourFeedbackArticle />
      <NextSteps section="mechanismy" slug={slug} />
      <Link className="text-link catalog-back-link" href="/mechanismy/">&larr; Zpět na všechny mechanismy</Link>
    </div>;
  }

  if (slug === "odrazivost-snehu-a-ledu-jako-zpetna-vazba") {
    return <div className="page-shell">
      <PageLead eyebrow={"Mechanismy / " + mechanism.category} title={mechanism.title} meta="25. prosince 2026" />
      <AlbedoFeedbackArticle />
      <NextSteps section="mechanismy" slug={slug} />
      <Link className="text-link catalog-back-link" href="/mechanismy/">&larr; Zpět na všechny mechanismy</Link>
    </div>;
  }

  if (slug === "pohlcovani-co2-oceanem-a-uhlicitanova-chemie") {
    return <div className="page-shell">
      <PageLead eyebrow={"Mechanismy / " + mechanism.category} title={mechanism.title} meta="25. prosince 2026" />
      <OceanAcidificationMechanismArticle />
      <NextSteps section="mechanismy" slug={slug} />
      <Link className="text-link catalog-back-link" href="/mechanismy/">&larr; Zpět na všechny mechanismy</Link>
    </div>;
  }

  if (slug === "bilance-globalni-hladiny-more") {
    return <div className="page-shell">
      <PageLead eyebrow={"Mechanismy / " + mechanism.category} title={mechanism.title} meta="25. prosince 2026" />
      <SeaLevelBudgetArticle />
      <NextSteps section="mechanismy" slug={slug} />
      <Link className="text-link catalog-back-link" href="/mechanismy/">&larr; Zpět na všechny mechanismy</Link>
    </div>;
  }

  if (slug === "tepelna-roztaznost-morske-vody") {
    return <div className="page-shell">
      <PageLead eyebrow={"Mechanismy / " + mechanism.category} title={mechanism.title} meta="25. prosince 2026" />
      <ThermalExpansionArticle />
      <NextSteps section="mechanismy" slug={slug} />
      <Link className="text-link catalog-back-link" href="/mechanismy/">&larr; Zpět na všechny mechanismy</Link>
    </div>;
  }

  if (slug === "vznik-tani-a-pohyb-morskeho-ledu") {
    return <div className="page-shell">
      <PageLead eyebrow={"Mechanismy / " + mechanism.category} title={mechanism.title} meta="25. prosince 2026" />
      <SeaIceMechanismsArticle />
      <NextSteps section="mechanismy" slug={slug} />
      <Link className="text-link catalog-back-link" href="/mechanismy/">&larr; Zpět na všechny mechanismy</Link>
    </div>;
  }

  if (slug === "vznik-a-zanik-snehove-pokryvky-na-sousi") {
    return <div className="page-shell">
      <PageLead eyebrow={"Mechanismy / " + mechanism.category} title={mechanism.title} meta="25. prosince 2026" />
      <SnowCoverMechanismsArticle />
      <NextSteps section="mechanismy" slug={slug} />
      <Link className="text-link catalog-back-link" href="/mechanismy/">&larr; Zpět na všechny mechanismy</Link>
    </div>;
  }

  if (slug === "hmotnostni-bilance-horskych-ledovcu") {
    return <div className="page-shell">
      <PageLead eyebrow={"Mechanismy / " + mechanism.category} title={mechanism.title} meta="25. prosince 2026" />
      <GlacierMechanismsArticle />
      <NextSteps section="mechanismy" slug={slug} />
      <Link className="text-link catalog-back-link" href="/mechanismy/">&larr; Zpět na všechny mechanismy</Link>
    </div>;
  }

  if (slug === "pohlcovani-a-presun-tepla-oceanem") {
    return <div className="page-shell">
      <PageLead eyebrow={"Mechanismy / " + mechanism.category} title={mechanism.title} meta="25. prosince 2026" />
      <OceanHeatTransportArticle />
      <NextSteps section="mechanismy" slug={slug} />
      <Link className="text-link catalog-back-link" href="/mechanismy/">&larr; Zpět na všechny mechanismy</Link>
    </div>;
  }

  if (slug === "zmeny-ozonu-ve-stratosfere") {
    return <div className="page-shell">
      <PageLead eyebrow={"Mechanismy / " + mechanism.category} title={mechanism.title} meta="25. prosince 2026" />
      <OzoneStratosphereArticle />
      <NextSteps section="mechanismy" slug={slug} />
      <Link className="text-link catalog-back-link" href="/mechanismy/">&larr; Zpět na všechny mechanismy</Link>
    </div>;
  }

  if (slug === "prumyslove-aerosoly-a-oblaka") {
    return <div className="page-shell">
      <PageLead eyebrow={"Mechanismy / " + mechanism.category} title={mechanism.title} meta="25. prosince 2026" />
      <AnthropogenicAerosolsArticle />
      <NextSteps section="mechanismy" slug={slug} />
      <Link className="text-link catalog-back-link" href="/mechanismy/">&larr; Zpět na všechny mechanismy</Link>
    </div>;
  }

  if (slug === "sopecne-aerosoly") {
    return <div className="page-shell">
      <PageLead eyebrow={"Mechanismy / " + mechanism.category} title={mechanism.title} meta="25. prosince 2026" />
      <VolcanicAerosolsArticle />
      <NextSteps section="mechanismy" slug={slug} />
      <Link className="text-link catalog-back-link" href="/mechanismy/">&larr; Zpět na všechny mechanismy</Link>
    </div>;
  }

  if (slug === "hmotnostni-bilance-a-dynamika-ledovych-prikrovu") {
    return <div className="page-shell">
      <PageLead eyebrow={"Mechanismy / " + mechanism.category} title={mechanism.title} meta="25. prosince 2026" />
      <IceSheetMechanismsArticle />
      <NextSteps section="mechanismy" slug={slug} />
      <Link className="text-link catalog-back-link" href="/mechanismy/">&larr; Zpět na všechny mechanismy</Link>
    </div>;
  }

  if (slug === "prenos-tepla-do-pudy-a-tani-permafrostu") {
    return <div className="page-shell">
      <PageLead eyebrow={"Mechanismy / " + mechanism.category} title={mechanism.title} meta="25. prosince 2026" />
      <PermafrostMechanismsArticle />
      <NextSteps section="mechanismy" slug={slug} />
      <Link className="text-link catalog-back-link" href="/mechanismy/">&larr; Zpět na všechny mechanismy</Link>
    </div>;
  }

  if (slug === "biologicke-mechanismy-fenologickych-zmen") {
    return <div className="page-shell">
      <PageLead eyebrow={"Mechanismy / " + mechanism.category} title={mechanism.title} meta="30. prosince 2026" />
      <PhenologyMechanismsArticle />
      <NextSteps section="mechanismy" slug={slug} />
      <Link className="text-link catalog-back-link" href="/mechanismy/">&larr; Zpět na všechny mechanismy</Link>
    </div>;
  }

  if (slug === "mechanismy-vln-veder") {
    return <div className="page-shell">
      <PageLead eyebrow={"Mechanismy / " + mechanism.category} title={mechanism.title} meta="30. prosince 2026" />
      <HeatWaveMechanismsArticle />
      <NextSteps section="mechanismy" slug={slug} />
      <Link className="text-link catalog-back-link" href="/mechanismy/">&larr; Zpět na všechny mechanismy</Link>
    </div>;
  }

  if (slug === "slunecni-promenlivost") {
    return <div className="page-shell">
      <PageLead eyebrow={"Mechanismy / " + mechanism.category} title={mechanism.title} meta="25. prosince 2026" />
      <SolarVariabilityArticle />
      <NextSteps section="mechanismy" slug={slug} />
      <Link className="text-link catalog-back-link" href="/mechanismy/">&larr; Zpět na všechny mechanismy</Link>
    </div>;
  }

  if (slug === "energeticka-bilance-zeme") {
    return (
      <div className="page-shell">
        <PageLead eyebrow={`Mechanismy / ${mechanism.category}`} title={mechanism.title} meta="25. prosince 2026" />
        <EarthEnergyBalanceArticle />
        <NextSteps section="mechanismy" slug={slug} />
        <Link className="text-link catalog-back-link" href="/mechanismy/">&larr; Zpět na všechny mechanismy</Link>
      </div>
    );
  }

  if (slug === "puvod-rustu-atmosferickeho-co2") {
    return (
      <div className="page-shell">
        <PageLead eyebrow={"Mechanismy / " + mechanism.category} title={mechanism.title} meta="25. prosince 2026" />
        <CarbonDioxideOriginArticle />
        <NextSteps section="mechanismy" slug={slug} />
        <Link className="text-link catalog-back-link" href="/mechanismy/">&larr; Zpět na všechny mechanismy</Link>
      </div>
    );
  }

  if (slug === "radiacni-pusobeni-sklenikovych-plynu") {
    return (
      <div className="page-shell">
        <PageLead eyebrow={`Mechanismy / ${mechanism.category}`} title={mechanism.title} meta="25. prosince 2026" />
        <GreenhouseRadiationArticle />
        <NextSteps section="mechanismy" slug={slug} />
        <Link className="text-link catalog-back-link" href="/mechanismy/">&larr; Zpět na všechny mechanismy</Link>
      </div>
    );
  }

  return (
    <div className="page-shell">
      <PageLead eyebrow={`Mechanismy / ${mechanism.category}`} title={mechanism.title} meta="2. listopadu 2026" />

      <section className="mechanism-detail-evidence" aria-labelledby="distinguishing-evidence">
        <p className="eyebrow">Rozlišující důkazy</p>
        <h2 id="distinguishing-evidence">Co musí toto vysvětlení objasnit.</h2>
        <p>{mechanism.distinguishingEvidence}</p>
      </section>

      <NextSteps section="mechanismy" slug={slug} />
      <Link className="text-link catalog-back-link" href="/mechanismy/">
        &larr; Zpět na všechny mechanismy
      </Link>
    </div>
  );
}
