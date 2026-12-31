import { CloudRadiationArticle } from "../../components/CloudRadiationArticle";
import type { Metadata } from "next";
import Link from "next/link";
import { CloudTracksArticle } from "../../components/CloudTracksArticle";
import { notFound } from "next/navigation";
import { AtmosphericCo2Article } from "../../components/AtmosphericCo2Article";
import { AtmosphericHumidityArticle } from "../../components/AtmosphericHumidityArticle";
import { ArcticSeaIceArticle } from "../../components/ArcticSeaIceArticle";
import { GlobalMeanSeaLevelArticle } from "../../components/GlobalMeanSeaLevelArticle";
import { GmstArticle } from "../../components/GmstArticle";
import { IceSheetsArticle } from "../../components/IceSheetsArticle";
import { MountainGlaciersArticle } from "../../components/MountainGlaciersArticle";
import { OceanAcidificationArticle } from "../../components/OceanAcidificationArticle";
import { OceanHeatArticle } from "../../components/OceanHeatArticle";
import { PhenologyArticle } from "../../components/PhenologyArticle";
import { PrecipitationArticle } from "../../components/PrecipitationArticle";
import { HeatWavesArticle } from "../../components/HeatWavesArticle";
import { SnowPermafrostArticle } from "../../components/SnowPermafrostArticle";
import { StratosphericCoolingArticle } from "../../components/StratosphericCoolingArticle";
import { PageLead } from "../../components/PageLead";
import { SolarIrradianceArticle } from "../../components/SolarIrradianceArticle";
import { evidenceBySlug, evidenceTopics } from "../../data/evidence";
import { pageMetadata } from "../../lib/pageMetadata";
import { NextSteps } from "../../components/NextSteps";

export function generateStaticParams() {
  return evidenceTopics.map((topic) => ({ slug: topic.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const topic = evidenceBySlug(slug);

  if (!topic) {
    return {};
  }

  return pageMetadata({
    title: topic.title,
    description: topic.summary,
    path: `/pozorovani/${topic.slug}/`,
    type: "article",
  });
}

export default async function EvidenceDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const topic = evidenceBySlug(slug);

  if (!topic) {
    notFound();
  }

  if (slug === "oblaka-a-radiacni-bilance") {
    return <div className="page-shell">
      <PageLead eyebrow={"Pozorování / " + topic.category} title={topic.title} meta="24. prosince 2026" />
      <CloudRadiationArticle />
      <NextSteps section="pozorovani" slug={slug} />
      <Link className="text-link catalog-back-link" href="/pozorovani/">&larr; Zpět na všechna pozorování</Link>
    </div>;
  }

  if (slug === "stopy-v-oblacich") {
    return <div className="page-shell">
      <PageLead eyebrow={"Pozorování / " + topic.category} title="Stopy lodí a průmyslu v oblacích" meta="24. prosince 2026" />
      <CloudTracksArticle />
      <NextSteps section="pozorovani" slug={slug} />
      <Link className="text-link catalog-back-link" href="/pozorovani/">&larr; Zpět na všechna pozorování</Link>
    </div>;
  }

  if (slug === "slunecni-zareni") {
    return <div className="page-shell">
      <PageLead eyebrow={"Pozorování / " + topic.category} title="Proměny slunečního záření" meta="6. listopadu 2026" />
      <SolarIrradianceArticle />
      <NextSteps section="pozorovani" slug={slug} />
      <Link className="text-link" href="/pozorovani/">&larr; Zpět na všechna pozorování</Link>
    </div>;
  }

  if (slug === "gmst") {
    return (
      <div className="page-shell">
        <PageLead
          eyebrow={"Pozorování / " + topic.category}
          title="Globální teplota u povrchu"
          meta="24. prosince 2026" />
        <GmstArticle />
        <NextSteps section="pozorovani" slug={slug} />
        <Link className="text-link" href="/pozorovani/">&larr; Zpět na všechna pozorování</Link>
      </div>
    );
  }

  if (slug === "stratosfericke-ochlazovani") {
    return (
      <div className="page-shell">
        <PageLead
          eyebrow={"Pozorování / " + topic.category}
          title="Teplota stratosféry"
          meta="24. prosince 2026" />
        <StratosphericCoolingArticle />
        <NextSteps section="pozorovani" slug={slug} />
        <Link className="text-link" href="/pozorovani/">&larr; Zpět na všechna pozorování</Link>
      </div>
    );
  }

  if (slug === "atmosfericka-koncentrace-co2") {
    return (
      <div className="page-shell">
        <PageLead
          eyebrow={"Pozorování / " + topic.category}
          title="Oxid uhličitý v atmosféře"
          meta="24. prosince 2026" />
        <AtmosphericCo2Article />
        <NextSteps section="pozorovani" slug={slug} />
        <Link className="text-link" href="/pozorovani/">&larr; Zpět na všechna pozorování</Link>
      </div>
    );
  }

  if (slug === "narust-vlhkosti") {
    return (
      <div className="page-shell">
        <PageLead
          eyebrow={"Pozorování / " + topic.category}
          title="Vlhkost atmosféry"
          meta="24. prosince 2026" />
        <AtmosphericHumidityArticle />
        <NextSteps section="pozorovani" slug={slug} />
        <Link className="text-link" href="/pozorovani/">&larr; Zpět na všechna pozorování</Link>
      </div>
    );
  }

  if (slug === "srazky-a-privalove-srazky") {
    return (
      <div className="page-shell">
        <PageLead
          eyebrow={"Pozorování / " + topic.category}
          title="Srážky a přívalové srážky"
          meta="24. prosince 2026" />
        <PrecipitationArticle />
        <NextSteps section="pozorovani" slug={slug} />
        <Link className="text-link" href="/pozorovani/">&larr; Zpět na všechna pozorování</Link>
      </div>
    );
  }

  if (slug === "tepelny-obsah-oceanu") {
    return (
      <div className="page-shell">
        <PageLead
          eyebrow={"Pozorování / " + topic.category}
          title="Obsah tepla v oceánu"
          meta="24. prosince 2026" />
        <OceanHeatArticle />
        <NextSteps section="pozorovani" slug={slug} />
        <Link className="text-link" href="/pozorovani/">&larr; Zpět na všechna pozorování</Link>
      </div>
    );
  }

  if (slug === "gmsl") {
    return (
      <div className="page-shell">
        <PageLead
          eyebrow={"Pozorování / " + topic.category}
          title="Globální střední hladina moře"
          meta="24. prosince 2026" />
        <GlobalMeanSeaLevelArticle />
        <NextSteps section="pozorovani" slug={slug} />
        <Link className="text-link" href="/pozorovani/">&larr; Zpět na všechna pozorování</Link>
      </div>
    );
  }

  if (slug === "acidifikace-oceanu") {
    return (
      <div className="page-shell">
        <PageLead
          eyebrow={"Pozorování / " + topic.category}
          title="Acidifikace oceánu"
          meta="24. prosince 2026" />
        <OceanAcidificationArticle />
        <NextSteps section="pozorovani" slug={slug} />
        <Link className="text-link" href="/pozorovani/">&larr; Zpět na všechna pozorování</Link>
      </div>
    );
  }

  if (slug === "ubytek-arktickeho-ledu") {
    return (
      <div className="page-shell">
        <PageLead
          eyebrow={"Pozorování / " + topic.category}
          title="Arktický mořský led"
          meta="24. prosince 2026" />
        <ArcticSeaIceArticle />
        <NextSteps section="pozorovani" slug={slug} />
        <Link className="text-link" href="/pozorovani/">&larr; Zpět na všechna pozorování</Link>
      </div>
    );
  }

  if (slug === "ustup-ledovcu") {
    return (
      <div className="page-shell">
        <PageLead
          eyebrow={"Pozorování / " + topic.category}
          title="Horské ledovce"
          meta="24. prosince 2026" />
        <MountainGlaciersArticle />
        <NextSteps section="pozorovani" slug={slug} />
        <Link className="text-link" href="/pozorovani/">&larr; Zpět na všechna pozorování</Link>
      </div>
    );
  }

  if (slug === "nestabilita-prikrovu") {
    return (
      <div className="page-shell">
        <PageLead
          eyebrow={"Pozorování / " + topic.category}
          title="Změna hmotnosti ledových příkrovů"
          meta="24. prosince 2026" />
        <IceSheetsArticle />
        <NextSteps section="pozorovani" slug={slug} />
        <Link className="text-link" href="/pozorovani/">&larr; Zpět na všechna pozorování</Link>
      </div>
    );
  }

  if (slug === "snehova-pokryvka-a-permafrost") {
    return (
      <div className="page-shell">
        <PageLead
          eyebrow={"Pozorování / " + topic.category}
          title="Sněhová pokrývka a permafrost"
          meta="24. prosince 2026" />
        <SnowPermafrostArticle />
        <NextSteps section="pozorovani" slug={slug} />
        <Link className="text-link" href="/pozorovani/">&larr; Zpět na všechna pozorování</Link>
      </div>
    );
  }

  if (slug === "fenologicke-posuny") {
    return (
      <div className="page-shell">
        <PageLead
          eyebrow={"Pozorování / " + topic.category}
          title="Sezónní jevy v živé přírodě"
          meta="24. prosince 2026" />
        <PhenologyArticle />
        <NextSteps section="pozorovani" slug={slug} />
        <Link className="text-link" href="/pozorovani/">&larr; Zpět na všechna pozorování</Link>
      </div>
    );
  }

  if (slug === "vlny-veder") {
    return (
      <div className="page-shell">
        <PageLead
          eyebrow={"Pozorování / " + topic.category}
          title="Vlny veder"
          meta="24. prosince 2026" />
        <HeatWavesArticle />
        <NextSteps section="pozorovani" slug={slug} />
        <Link className="text-link" href="/pozorovani/">&larr; Zpět na všechna pozorování</Link>
      </div>
    );
  }

  return (
    <div className="page-shell">
      <PageLead eyebrow={"Pozorování / " + topic.category} title={topic.title} />
      <section className="method-grid">
        <div>
          <p>Než sem přidáme výklad nebo graf, doplníme prvozdroj, metodiku, datum aktualizace a odkaz ke stažení dat.</p>
        </div>
        <div>
          <p className="eyebrow">Budoucí struktura</p>
          <ol>
            <li>Co přesně pozorujeme.</li>
            <li>Jak se veličina měří.</li>
            <li>Datové řady, jejich limity a zdroje.</li>
          </ol>
        </div>
      </section>
      <NextSteps section="pozorovani" slug={slug} />
      <Link className="text-link" href="/pozorovani/">&larr; Zpět na všechna pozorování</Link>
    </div>
  );
}
