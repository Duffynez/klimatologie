import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AirborneFractionProjectionArticle } from "../../components/AirborneFractionProjectionArticle";
import { ArcticSeptemberProjectionArticle } from "../../components/ArcticSeptemberProjectionArticle";
import { AtlanticCirculationProjectionArticle } from "../../components/AtlanticCirculationProjectionArticle";
import { CarbonBudgetProjectionArticle } from "../../components/CarbonBudgetProjectionArticle";
import { GlacierMassProjectionArticle } from "../../components/GlacierMassProjectionArticle";
import { EuropeWarmingProjectionArticle } from "../../components/EuropeWarmingProjectionArticle";
import { PermafrostCarbonProjectionArticle } from "../../components/PermafrostCarbonProjectionArticle";
import { GlobalWarmingProjectionArticle } from "../../components/GlobalWarmingProjectionArticle";
import { HeatwaveDurationProjectionArticle } from "../../components/HeatwaveDurationProjectionArticle";
import { TropicalPacificProjectionArticle } from "../../components/TropicalPacificProjectionArticle";
import { HeaviestDayProjectionArticle } from "../../components/HeaviestDayProjectionArticle";
import { OceanAcidificationProjectionArticle } from "../../components/OceanAcidificationProjectionArticle";
import { HotDayFrequencyProjectionArticle } from "../../components/HotDayFrequencyProjectionArticle";
import { IceSheetProjectionArticle } from "../../components/IceSheetProjectionArticle";
import { OceanHeatProjectionArticle } from "../../components/OceanHeatProjectionArticle";
import { PageLead } from "../../components/PageLead";
import { SeaLevelProjectionArticle } from "../../components/SeaLevelProjectionArticle";
import { PrecipitationPatternProjectionArticle } from "../../components/PrecipitationPatternProjectionArticle";
import { SoilMoistureDroughtProjectionArticle } from "../../components/SoilMoistureDroughtProjectionArticle";
import { SourceLink } from "../../components/SourceLink";
import { SnowSeasonProjectionArticle } from "../../components/SnowSeasonProjectionArticle";
import { SummerRunoffProjectionArticle } from "../../components/SummerRunoffProjectionArticle";
import { TropicalCycloneIntensityProjectionArticle } from "../../components/TropicalCycloneIntensityProjectionArticle";
import { ZeroEmissionsTemperatureProjectionArticle } from "../../components/ZeroEmissionsTemperatureProjectionArticle";
import { projectionArticleSlugs, projectionBySlug, projections } from "../../data/projections";
import { pageMetadata } from "../../lib/pageMetadata";
import { NextSteps } from "../../components/NextSteps";

type ProjectionPageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projections.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ProjectionPageProps): Promise<Metadata> {
  const { slug } = await params;
  const topic = projectionBySlug(slug);
  if (!topic) notFound();

  return pageMetadata({
    title: topic.title,
    description: topic.summary,
    path: `/projekce/${topic.slug}/`,
    type: "article",
  });
}

export default async function ProjectionPage({ params }: ProjectionPageProps) {
  const { slug } = await params;
  const topic = projectionBySlug(slug);
  if (!topic) notFound();

  return (
    <div className="page-shell">
      <PageLead
        eyebrow={`Projekce / ${topic.category}`}
        title={topic.title}
        meta={topic.updated && (
          <time dateTime={topic.updated}>
            {new Date(topic.updated).toLocaleDateString("cs-CZ", {
              day: "numeric", month: "long", year: "numeric", timeZone: "UTC",
            })}
          </time>
        )} />
      {!projectionArticleSlugs.has(slug) && (
        <div className="article-layout">
          <div className="article-prose">
            <p>{topic.description}{topic.source.citation && <> <SourceLink id={topic.source.id}>{topic.source.citation}</SourceLink></>}</p>
          </div>
        </div>
      )}
      {slug === "globalni-otepleni" && <GlobalWarmingProjectionArticle />}
      {slug === "otepleni-evropy" && <EuropeWarmingProjectionArticle />}
      {slug === "teplota-po-zastaveni-emisi-co2" && <ZeroEmissionsTemperatureProjectionArticle />}
      {slug === "cetnost-mimoradne-horkych-dnu" && <HotDayFrequencyProjectionArticle />}
      {slug === "sucho-a-pudni-vlhkost" && <SoilMoistureDroughtProjectionArticle />}
      {slug === "atlanticka-cirkulace" && <AtlanticCirculationProjectionArticle />}
      {slug === "ledove-prikrovy" && <IceSheetProjectionArticle />}
      {slug === "arkticke-zari" && <ArcticSeptemberProjectionArticle />}
      {slug === "letni-prutok" && <SummerRunoffProjectionArticle />}
      {slug === "snih-v-ceskych-horach" && <SnowSeasonProjectionArticle />}
      {slug === "delka-vln-veder" && <HeatwaveDurationProjectionArticle />}
      {slug === "hmotnost-svetovych-ledovcu" && <GlacierMassProjectionArticle />}
      {slug === "permafrost-a-uhlik" && <PermafrostCarbonProjectionArticle />}
      {slug === "pacificke-pasaty" && <TropicalPacificProjectionArticle />}
      {slug === "nejdestivejsi-den" && <HeaviestDayProjectionArticle />}
      {slug === "podil-co2-v-atmosfere" && <AirborneFractionProjectionArticle />}
      {slug === "vzestup-hladiny" && <SeaLevelProjectionArticle />}
      {slug === "okyselovani-oceanu" && <OceanAcidificationProjectionArticle />}
      {slug === "nejsilnejsi-tropicke-cyklony" && <TropicalCycloneIntensityProjectionArticle />}
      {slug === "ohrev-svetoveho-oceanu" && <OceanHeatProjectionArticle />}
      {slug === "zbyvajici-uhlikovy-rozpocet" && <CarbonBudgetProjectionArticle />}
      {slug === "rozlozeni-srazek" && <PrecipitationPatternProjectionArticle />}
      <section className="mechanism-detail-evidence" aria-labelledby="podklady">
        <h2 id="podklady">Podklady k projekci</h2>
        <ul className="grid gap-2">
          <li><Link className="text-link" href={topic.observation.href}>{topic.observation.label}</Link></li>
          <li><Link className="text-link" href={topic.mechanism.href}>{topic.mechanism.label}</Link></li>
          <li><SourceLink id={topic.source.id}>{topic.source.label}</SourceLink></li>
          {topic.dataSource && <li><SourceLink id={topic.dataSource.id}>{topic.dataSource.label}</SourceLink></li>}
          {topic.furtherSources?.map(source => (
            <li key={source.id}><SourceLink id={source.id}>{source.label}</SourceLink></li>
          ))}
        </ul>
      </section>
      <NextSteps section="projekce" slug={slug} />
      <Link className="text-link catalog-back-link" href={`/projekce/#${topic.slug}`}>
        &larr; Zpět na všechny projekce
      </Link>
    </div>
  );
}
