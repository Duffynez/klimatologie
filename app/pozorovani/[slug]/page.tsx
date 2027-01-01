import { CloudRadiationArticle } from "../../components/CloudRadiationArticle";
import type { Metadata } from "next";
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
      <PageLead eyebrow={"Pozorování / " + topic.category} title={topic.title} meta="1. ledna 2027" />
      <CloudRadiationArticle beforeSources={<NextSteps section="pozorovani" slug={slug} />} />
      <a className="text-link catalog-back-link" href="/pozorovani/">&larr; Zpět na všechna pozorování</a>
    </div>;
  }

  if (slug === "stopy-v-oblacich") {
    return <div className="page-shell">
      <PageLead eyebrow={"Pozorování / " + topic.category} title="Stopy lodí a průmyslu v oblacích" meta="1. ledna 2027" />
      <CloudTracksArticle beforeSources={<NextSteps section="pozorovani" slug={slug} />} />
      <a className="text-link catalog-back-link" href="/pozorovani/">&larr; Zpět na všechna pozorování</a>
    </div>;
  }

  if (slug === "slunecni-zareni") {
    return <div className="page-shell">
      <PageLead eyebrow={"Pozorování / " + topic.category} title="Proměny slunečního záření" meta="1. ledna 2027" />
      <SolarIrradianceArticle beforeSources={<NextSteps section="pozorovani" slug={slug} />} />
      <a className="text-link" href="/pozorovani/">&larr; Zpět na všechna pozorování</a>
    </div>;
  }

  if (slug === "gmst") {
    return (
      <div className="page-shell">
        <PageLead
          eyebrow={"Pozorování / " + topic.category}
          title="Globální teplota u povrchu"
          meta="1. ledna 2027" />
        <GmstArticle beforeSources={<NextSteps section="pozorovani" slug={slug} />} />
        <a className="text-link" href="/pozorovani/">&larr; Zpět na všechna pozorování</a>
      </div>
    );
  }

  if (slug === "stratosfericke-ochlazovani") {
    return (
      <div className="page-shell">
        <PageLead
          eyebrow={"Pozorování / " + topic.category}
          title="Teplota stratosféry"
          meta="1. ledna 2027" />
        <StratosphericCoolingArticle beforeSources={<NextSteps section="pozorovani" slug={slug} />} />
        <a className="text-link" href="/pozorovani/">&larr; Zpět na všechna pozorování</a>
      </div>
    );
  }

  if (slug === "atmosfericka-koncentrace-co2") {
    return (
      <div className="page-shell">
        <PageLead
          eyebrow={"Pozorování / " + topic.category}
          title="Oxid uhličitý v atmosféře"
          meta="1. ledna 2027" />
        <AtmosphericCo2Article beforeSources={<NextSteps section="pozorovani" slug={slug} />} />
        <a className="text-link" href="/pozorovani/">&larr; Zpět na všechna pozorování</a>
      </div>
    );
  }

  if (slug === "narust-vlhkosti") {
    return (
      <div className="page-shell">
        <PageLead
          eyebrow={"Pozorování / " + topic.category}
          title="Vlhkost atmosféry"
          meta="1. ledna 2027" />
        <AtmosphericHumidityArticle beforeSources={<NextSteps section="pozorovani" slug={slug} />} />
        <a className="text-link" href="/pozorovani/">&larr; Zpět na všechna pozorování</a>
      </div>
    );
  }

  if (slug === "srazky-a-privalove-srazky") {
    return (
      <div className="page-shell">
        <PageLead
          eyebrow={"Pozorování / " + topic.category}
          title="Srážky a přívalové srážky"
          meta="1. ledna 2027" />
        <PrecipitationArticle beforeSources={<NextSteps section="pozorovani" slug={slug} />} />
        <a className="text-link" href="/pozorovani/">&larr; Zpět na všechna pozorování</a>
      </div>
    );
  }

  if (slug === "tepelny-obsah-oceanu") {
    return (
      <div className="page-shell">
        <PageLead
          eyebrow={"Pozorování / " + topic.category}
          title="Obsah tepla v oceánu"
          meta="1. ledna 2027" />
        <OceanHeatArticle beforeSources={<NextSteps section="pozorovani" slug={slug} />} />
        <a className="text-link" href="/pozorovani/">&larr; Zpět na všechna pozorování</a>
      </div>
    );
  }

  if (slug === "gmsl") {
    return (
      <div className="page-shell">
        <PageLead
          eyebrow={"Pozorování / " + topic.category}
          title="Globální střední hladina moře"
          meta="1. ledna 2027" />
        <GlobalMeanSeaLevelArticle beforeSources={<NextSteps section="pozorovani" slug={slug} />} />
        <a className="text-link" href="/pozorovani/">&larr; Zpět na všechna pozorování</a>
      </div>
    );
  }

  if (slug === "acidifikace-oceanu") {
    return (
      <div className="page-shell">
        <PageLead
          eyebrow={"Pozorování / " + topic.category}
          title="Acidifikace oceánu"
          meta="1. ledna 2027" />
        <OceanAcidificationArticle beforeSources={<NextSteps section="pozorovani" slug={slug} />} />
        <a className="text-link" href="/pozorovani/">&larr; Zpět na všechna pozorování</a>
      </div>
    );
  }

  if (slug === "ubytek-arktickeho-ledu") {
    return (
      <div className="page-shell">
        <PageLead
          eyebrow={"Pozorování / " + topic.category}
          title="Arktický mořský led"
          meta="1. ledna 2027" />
        <ArcticSeaIceArticle beforeSources={<NextSteps section="pozorovani" slug={slug} />} />
        <a className="text-link" href="/pozorovani/">&larr; Zpět na všechna pozorování</a>
      </div>
    );
  }

  if (slug === "ustup-ledovcu") {
    return (
      <div className="page-shell">
        <PageLead
          eyebrow={"Pozorování / " + topic.category}
          title="Horské ledovce"
          meta="1. ledna 2027" />
        <MountainGlaciersArticle beforeSources={<NextSteps section="pozorovani" slug={slug} />} />
        <a className="text-link" href="/pozorovani/">&larr; Zpět na všechna pozorování</a>
      </div>
    );
  }

  if (slug === "nestabilita-prikrovu") {
    return (
      <div className="page-shell">
        <PageLead
          eyebrow={"Pozorování / " + topic.category}
          title="Změna hmotnosti ledových příkrovů"
          meta="1. ledna 2027" />
        <IceSheetsArticle beforeSources={<NextSteps section="pozorovani" slug={slug} />} />
        <a className="text-link" href="/pozorovani/">&larr; Zpět na všechna pozorování</a>
      </div>
    );
  }

  if (slug === "snehova-pokryvka-a-permafrost") {
    return (
      <div className="page-shell">
        <PageLead
          eyebrow={"Pozorování / " + topic.category}
          title="Sněhová pokrývka a permafrost"
          meta="1. ledna 2027" />
        <SnowPermafrostArticle beforeSources={<NextSteps section="pozorovani" slug={slug} />} />
        <a className="text-link" href="/pozorovani/">&larr; Zpět na všechna pozorování</a>
      </div>
    );
  }

  if (slug === "fenologicke-posuny") {
    return (
      <div className="page-shell">
        <PageLead
          eyebrow={"Pozorování / " + topic.category}
          title="Sezonní jevy v živé přírodě"
          meta="1. ledna 2027" />
        <PhenologyArticle beforeSources={<NextSteps section="pozorovani" slug={slug} />} />
        <a className="text-link" href="/pozorovani/">&larr; Zpět na všechna pozorování</a>
      </div>
    );
  }

  if (slug === "vlny-veder") {
    return (
      <div className="page-shell">
        <PageLead
          eyebrow={"Pozorování / " + topic.category}
          title="Vlny veder"
          meta="1. ledna 2027" />
        <HeatWavesArticle beforeSources={<NextSteps section="pozorovani" slug={slug} />} />
        <a className="text-link" href="/pozorovani/">&larr; Zpět na všechna pozorování</a>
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
      <a className="text-link" href="/pozorovani/">&larr; Zpět na všechna pozorování</a>
    </div>
  );
}
