import { ReanalysisArticle } from "../../components/ReanalysisArticle";
import { UncertaintyArticle } from "../../components/UncertaintyArticle";
import { TimeExtremesArticle } from "../../components/TimeExtremesArticle";
import { SpatialAveragesArticle } from "../../components/SpatialAveragesArticle";
import { QualityHomogenizationArticle } from "../../components/QualityHomogenizationArticle";
import { BoreholeTemperatureArticle } from "../../components/BoreholeTemperatureArticle";
import { RadiometricDatingArticle } from "../../components/RadiometricDatingArticle";
import { ChemicalPaleothermometersArticle } from "../../components/ChemicalPaleothermometersArticle";
import { IsotopePaleothermometryArticle } from "../../components/IsotopePaleothermometryArticle";
import { PollenAnalysisArticle } from "../../components/PollenAnalysisArticle";
import { SpeleothemArticle } from "../../components/SpeleothemArticle";
import { CoralSclerochronologyArticle } from "../../components/CoralSclerochronologyArticle";
import { DendrochronologyArticle } from "../../components/DendrochronologyArticle";
import { SedimentCoreArticle } from "../../components/SedimentCoreArticle";
import { IceCoreArticle } from "../../components/IceCoreArticle";
import { GnssWaterVaporArticle } from "../../components/GnssWaterVaporArticle";
import { RadioOccultationArticle } from "../../components/RadioOccultationArticle";
import { GravimetryArticle } from "../../components/GravimetryArticle";
import { InterferometryArticle } from "../../components/InterferometryArticle";
import { AltimetryArticle } from "../../components/AltimetryArticle";
import { RadarArticle } from "../../components/RadarArticle";
import { LidarArticle } from "../../components/LidarArticle";
import { MicrowaveRadiometryArticle } from "../../components/MicrowaveRadiometryArticle";
import { InfraredRadiometryArticle } from "../../components/InfraredRadiometryArticle";
import { RadiativeFluxArticle } from "../../components/RadiativeFluxArticle";
import { PhotogrammetryArticle } from "../../components/PhotogrammetryArticle";
import { OpticalImagingArticle } from "../../components/OpticalImagingArticle";
import { CoulometryArticle } from "../../components/CoulometryArticle";
import { TitrationArticle } from "../../components/TitrationArticle";
import { PotentiometryArticle } from "../../components/PotentiometryArticle";
import { SpectrophotometryArticle } from "../../components/SpectrophotometryArticle";
import { IsotopeMassSpectrometryArticle } from "../../components/IsotopeMassSpectrometryArticle";
import { AbsorptionSpectroscopyArticle } from "../../components/AbsorptionSpectroscopyArticle";
import { GasChromatographyArticle } from "../../components/GasChromatographyArticle";
import { PhenologyMonitoringArticle } from "../../components/PhenologyMonitoringArticle";
import { ThawDepthArticle } from "../../components/ThawDepthArticle";
import { GlacierBalanceArticle } from "../../components/GlacierBalanceArticle";
import { SnowMeasurementArticle } from "../../components/SnowMeasurementArticle";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageLead } from "../../components/PageLead";
import { ResistanceThermometryArticle } from "../../components/ResistanceThermometryArticle";
import { HygrometryArticle } from "../../components/HygrometryArticle";
import { RadiosoundingArticle } from "../../components/RadiosoundingArticle";
import { PressureHeightArticle } from "../../components/PressureHeightArticle";
import { ConductometryArticle } from "../../components/ConductometryArticle";
import { RainGaugeArticle } from "../../components/RainGaugeArticle";
import { TideGaugeArticle } from "../../components/TideGaugeArticle";
import { measurementMethods, methodBySlug } from "../../data/methods";
import { pageMetadata } from "../../lib/pageMetadata";
import { NextSteps } from "../../components/NextSteps";

const combinedAnalysisSlug = "titrace-a-coulometrie";

export function generateStaticParams() {
  return [
    ...measurementMethods.map((method) => ({ slug: method.slug })),
    { slug: combinedAnalysisSlug },
  ];
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  if (slug === combinedAnalysisSlug) {
    return pageMetadata({
      title: "Titrace a coulometrie",
      description: "Dvě analytické metody používané při rozboru mořské vody.",
      path: `/metody/${combinedAnalysisSlug}/`,
    });
  }
  const method = methodBySlug(slug);

  if (!method) {
    return {};
  }

  return pageMetadata({
    title: method.title,
    description: method.summary,
    path: `/metody/${method.slug}/`,
    type: "article",
  });
}

export default async function MethodDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (slug === combinedAnalysisSlug) {
    const relatedMethods = measurementMethods.filter((method) => ["titrace", "coulometrie"].includes(method.slug));
    return (
      <div className="page-shell">
        <PageLead eyebrow="Metody / Laboratorní analýza" title="Titrace a coulometrie" />
        <section className="method-catalog__group">
          <div className="method-catalog__heading">
            <h2>Metody analýzy mořské vody</h2>
          </div>
          <div className="method-catalog__grid">
            {relatedMethods.map((method) => (
              <Link className="method-tile" href={`/metody/${method.slug}/`} key={method.slug}>
                <span>{String(measurementMethods.indexOf(method) + 1).padStart(2, "0")}</span>
                <div>
                  <h3>{method.title}</h3>
                  <p>{method.summary}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
        <NextSteps section="metody" slug={slug} />
        <Link className="text-link catalog-back-link" href="/metody/">
          &larr; Zpět na všechny metody
        </Link>
      </div>
    );
  }
  const method = methodBySlug(slug);

  if (!method) {
    notFound();
  }

  if (slug === "asimilace-dat-a-reanalyzy") {
    return (
      <div className="page-shell">
        <PageLead eyebrow="Metody / Zpracování dat a vyhodnocování výsledků" title="Asimilace dat a reanalýzy" meta="25. prosince 2026" />
        <ReanalysisArticle />
        <NextSteps section="metody" slug={slug} />
        <Link className="text-link" href="/metody/">&larr; Zpět na všechny metody</Link>
      </div>
    );
  }

  if (slug === "vycisleni-a-prenos-nejistoty") {
    return (
      <div className="page-shell">
        <PageLead eyebrow="Metody / Zpracování dat a vyhodnocování výsledků" title="Vyčíslení a přenos nejistoty" meta="25. prosince 2026" />
        <UncertaintyArticle />
        <NextSteps section="metody" slug={slug} />
        <Link className="text-link" href="/metody/">&larr; Zpět na všechny metody</Link>
      </div>
    );
  }

  if (slug === "analyza-casovych-zmen-a-extremu") {
    return (
      <div className="page-shell">
        <PageLead eyebrow="Metody / Zpracování dat a vyhodnocování výsledků" title="Analýza časových změn a extrémů" meta="25. prosince 2026" />
        <TimeExtremesArticle />
        <NextSteps section="metody" slug={slug} />
        <Link className="text-link" href="/metody/">&larr; Zpět na všechny metody</Link>
      </div>
    );
  }

  if (slug === "prostorove-zpracovani-a-plosne-prumery") {
    return (
      <div className="page-shell">
        <PageLead eyebrow="Metody / Zpracování dat a vyhodnocování výsledků" title="Prostorové zpracování a plošné průměry" meta="25. prosince 2026" />
        <SpatialAveragesArticle />
        <NextSteps section="metody" slug={slug} />
        <Link className="text-link" href="/metody/">&larr; Zpět na všechny metody</Link>
      </div>
    );
  }

  if (slug === "kontrola-kvality-a-homogenizace") {
    return (
      <div className="page-shell">
        <PageLead eyebrow="Metody / Zpracování dat a vyhodnocování výsledků" title="Kontrola kvality a homogenizace" meta="25. prosince 2026" />
        <QualityHomogenizationArticle />
        <NextSteps section="metody" slug={slug} />
        <Link className="text-link" href="/metody/">&larr; Zpět na všechny metody</Link>
      </div>
    );
  }

  if (slug === "rekonstrukce-teploty-z-vrtu") {
    return (
      <div className="page-shell">
        <PageLead eyebrow="Metody / Přírodní archivy" title="Rekonstrukce teploty z vrtů" meta="25. prosince 2026" />
        <BoreholeTemperatureArticle />
        <NextSteps section="metody" slug={slug} />
        <Link className="text-link" href="/metody/">&larr; Zpět na všechny metody</Link>
      </div>
    );
  }

  if (slug === "radiometricke-a-expozicni-datovani") {
    return (
      <div className="page-shell">
        <PageLead eyebrow="Metody / Přírodní archivy" title="Radiometrické a expoziční datování" meta="25. prosince 2026" />
        <RadiometricDatingArticle />
        <NextSteps section="metody" slug={slug} />
        <Link className="text-link" href="/metody/">&larr; Zpět na všechny metody</Link>
      </div>
    );
  }

  if (slug === "chemicke-a-biologicke-paleoteplomery") {
    return (
      <div className="page-shell">
        <PageLead eyebrow="Metody / Přírodní archivy" title="Chemické a biologické paleoteploměry" meta="25. prosince 2026" />
        <ChemicalPaleothermometersArticle />
        <NextSteps section="metody" slug={slug} />
        <Link className="text-link" href="/metody/">&larr; Zpět na všechny metody</Link>
      </div>
    );
  }

  if (slug === "izotopova-paleotermometrie") {
    return (
      <div className="page-shell">
        <PageLead eyebrow="Metody / Přírodní archivy" title="Izotopová paleotermometrie" meta="25. prosince 2026" />
        <IsotopePaleothermometryArticle />
        <NextSteps section="metody" slug={slug} />
        <Link className="text-link" href="/metody/">&larr; Zpět na všechny metody</Link>
      </div>
    );
  }

  if (slug === "pylova-analyza-a-mikrofosilie") {
    return (
      <div className="page-shell">
        <PageLead eyebrow="Metody / Přírodní archivy" title="Pylová analýza a mikrofosilie" meta="25. prosince 2026" />
        <PollenAnalysisArticle />
        <NextSteps section="metody" slug={slug} />
        <Link className="text-link" href="/metody/">&larr; Zpět na všechny metody</Link>
      </div>
    );
  }

  if (slug === "krapniky-a-jeskynni-sedimenty") {
    return (
      <div className="page-shell">
        <PageLead eyebrow="Metody / Přírodní archivy" title="Krápníky a jeskynní sedimenty" meta="25. prosince 2026" />
        <SpeleothemArticle />
        <NextSteps section="metody" slug={slug} />
        <Link className="text-link" href="/metody/">&larr; Zpět na všechny metody</Link>
      </div>
    );
  }

  if (slug === "koralova-sclerochronologie") {
    return (
      <div className="page-shell">
        <PageLead eyebrow="Metody / Přírodní archivy" title="Korálová sclerochronologie" meta="25. prosince 2026" />
        <CoralSclerochronologyArticle />
        <NextSteps section="metody" slug={slug} />
        <Link className="text-link" href="/metody/">&larr; Zpět na všechny metody</Link>
      </div>
    );
  }

  if (slug === "dendrochronologie") {
    return (
      <div className="page-shell">
        <PageLead eyebrow="Metody / Přírodní archivy" title="Dendrochronologie" meta="24. prosince 2026" />
        <DendrochronologyArticle />
        <NextSteps section="metody" slug={slug} />
        <Link className="text-link" href="/metody/">&larr; Zpět na všechny metody</Link>
      </div>
    );
  }

  if (slug === "sedimentarni-jadra-a-stratigrafie") {
    return (
      <div className="page-shell">
        <PageLead eyebrow="Metody / Přírodní archivy" title="Sedimentární jádra a stratigrafie" meta="24. prosince 2026" />
        <SedimentCoreArticle />
        <NextSteps section="metody" slug={slug} />
        <Link className="text-link" href="/metody/">&larr; Zpět na všechny metody</Link>
      </div>
    );
  }

  if (slug === "ledova-jadra-a-analyza-uzavreneho-vzduchu") {
    return (
      <div className="page-shell">
        <PageLead eyebrow="Metody / Přírodní archivy" title="Ledová jádra a analýza uzavřeného vzduchu" meta="24. prosince 2026" />
        <IceCoreArticle />
        <NextSteps section="metody" slug={slug} />
        <Link className="text-link" href="/metody/">&larr; Zpět na všechny metody</Link>
      </div>
    );
  }

  if (slug === "pozemni-mereni-vodni-pary-pomoci-gnss") {
    return (
      <div className="page-shell">
        <PageLead eyebrow="Metody / Dálkový průzkum" title="Pozemní měření vodní páry pomocí GNSS" meta="24. prosince 2026" />
        <GnssWaterVaporArticle />
        <NextSteps section="metody" slug={slug} />
        <Link className="text-link" href="/metody/">&larr; Zpět na všechny metody</Link>
      </div>
    );
  }

  if (slug === "radiove-zakryty-gnss") {
    return (
      <div className="page-shell">
        <PageLead eyebrow="Metody / Dálkový průzkum" title="Rádiové zákryty GNSS" meta="24. prosince 2026" />
        <RadioOccultationArticle />
        <NextSteps section="metody" slug={slug} />
        <Link className="text-link" href="/metody/">&larr; Zpět na všechny metody</Link>
      </div>
    );
  }

  if (slug === "druzicova-gravimetrie") {
    return (
      <div className="page-shell">
        <PageLead eyebrow="Metody / Dálkový průzkum" title="Družicová gravimetrie" meta="24. prosince 2026" />
        <GravimetryArticle />
        <NextSteps section="metody" slug={slug} />
        <Link className="text-link" href="/metody/">&larr; Zpět na všechny metody</Link>
      </div>
    );
  }

  if (slug === "radarova-interferometrie-a-sledovani-pohybu-povrchu") {
    return (
      <div className="page-shell">
        <PageLead eyebrow="Metody / Dálkový průzkum" title="Radarová interferometrie a sledování pohybu povrchu" meta="24. prosince 2026" />
        <InterferometryArticle />
        <NextSteps section="metody" slug={slug} />
        <Link className="text-link" href="/metody/">&larr; Zpět na všechny metody</Link>
      </div>
    );
  }

  if (slug === "radarova-a-laserova-altimetrie") {
    return (
      <div className="page-shell">
        <PageLead eyebrow="Metody / Dálkový průzkum" title="Radarová a laserová altimetrie" meta="24. prosince 2026" />
        <AltimetryArticle />
        <NextSteps section="metody" slug={slug} />
        <Link className="text-link" href="/metody/">&larr; Zpět na všechny metody</Link>
      </div>
    );
  }

  if (slug === "lidar-a-laserove-mereni-vzdalenosti") {
    return (
      <div className="page-shell">
        <PageLead eyebrow="Metody / Dálkový průzkum" title="Lidarové měření atmosféry a vegetace" meta="24. prosince 2026" />
        <LidarArticle />
        <NextSteps section="metody" slug={slug} />
        <Link className="text-link" href="/metody/">&larr; Zpět na všechny metody</Link>
      </div>
    );
  }

  if (slug === "aktivni-radarove-mereni") {
    return (
      <div className="page-shell">
        <PageLead eyebrow="Metody / Dálkový průzkum" title="Radarové měření srážek a struktury sněhu a ledu" meta="24. prosince 2026" />
        <RadarArticle />
        <NextSteps section="metody" slug={slug} />
        <Link className="text-link" href="/metody/">&larr; Zpět na všechny metody</Link>
      </div>
    );
  }

  if (slug === "pasivni-mikrovlnna-radiometrie") {
    return (
      <div className="page-shell">
        <PageLead eyebrow="Metody / Dálkový průzkum" title="Pasivní mikrovlnná radiometrie" meta="24. prosince 2026" />
        <MicrowaveRadiometryArticle />
        <NextSteps section="metody" slug={slug} />
        <Link className="text-link" href="/metody/">&larr; Zpět na všechny metody</Link>
      </div>
    );
  }

  if (slug === "pasivni-infracervena-radiometrie") {
    return (
      <div className="page-shell">
        <PageLead eyebrow="Metody / Dálkový průzkum" title="Pasivní infračervená radiometrie" meta="24. prosince 2026" />
        <InfraredRadiometryArticle />
        <NextSteps section="metody" slug={slug} />
        <Link className="text-link" href="/metody/">&larr; Zpět na všechny metody</Link>
      </div>
    );
  }

  if (slug === "mereni-radiacnich-toku") {
    return (
      <div className="page-shell">
        <PageLead eyebrow="Metody / Dálkový průzkum" title="Měření radiačních toků" meta="24. prosince 2026" />
        <RadiativeFluxArticle />
        <NextSteps section="metody" slug={slug} />
        <Link className="text-link" href="/metody/">&larr; Zpět na všechny metody</Link>
      </div>
    );
  }

  if (slug === "fotogrammetrie-a-porovnavani-vyskovych-modelu") {
    return (
      <div className="page-shell">
        <PageLead eyebrow="Metody / Dálkový průzkum" title="Fotogrammetrie a porovnávání výškových modelů" meta="24. prosince 2026" />
        <PhotogrammetryArticle />
        <NextSteps section="metody" slug={slug} />
        <Link className="text-link" href="/metody/">&larr; Zpět na všechny metody</Link>
      </div>
    );
  }

  if (slug === "opticke-a-multispektralni-snimkovani") {
    return (
      <div className="page-shell">
        <PageLead eyebrow="Metody / Dálkový průzkum" title="Optické a multispektrální snímkování" meta="24. prosince 2026" />
        <OpticalImagingArticle />
        <NextSteps section="metody" slug={slug} />
        <Link className="text-link" href="/metody/">&larr; Zpět na všechny metody</Link>
      </div>
    );
  }

  if (slug === "coulometrie") {
    return (
      <div className="page-shell">
        <PageLead eyebrow="Metody / Laboratorní analýza" title="Coulometrie" meta="24. prosince 2026" />
        <CoulometryArticle />
        <NextSteps section="metody" slug={slug} />
        <Link className="text-link" href="/metody/">&larr; Zpět na všechny metody</Link>
      </div>
    );
  }

  if (slug === "titrace") {
    return (
      <div className="page-shell">
        <PageLead eyebrow="Metody / Laboratorní analýza" title="Titrace" meta="24. prosince 2026" />
        <TitrationArticle />
        <NextSteps section="metody" slug={slug} />
        <Link className="text-link" href="/metody/">&larr; Zpět na všechny metody</Link>
      </div>
    );
  }

  if (slug === "potenciometrie") {
    return (
      <div className="page-shell">
        <PageLead eyebrow="Metody / Laboratorní analýza" title="Potenciometrie" meta="24. prosince 2026" />
        <PotentiometryArticle />
        <NextSteps section="metody" slug={slug} />
        <Link className="text-link" href="/metody/">&larr; Zpět na všechny metody</Link>
      </div>
    );
  }

  if (slug === "spektrofotometrie") {
    return (
      <div className="page-shell">
        <PageLead eyebrow="Metody / Laboratorní analýza" title="Spektrofotometrie roztoků" meta="24. prosince 2026" />
        <SpectrophotometryArticle />
        <NextSteps section="metody" slug={slug} />
        <Link className="text-link" href="/metody/">&larr; Zpět na všechny metody</Link>
      </div>
    );
  }

  if (slug === "hmotnostni-a-izotopova-spektrometrie") {
    return (
      <div className="page-shell">
        <PageLead eyebrow="Metody / Laboratorní analýza" title="Hmotnostní a izotopová spektrometrie" meta="24. prosince 2026" />
        <IsotopeMassSpectrometryArticle />
        <NextSteps section="metody" slug={slug} />
        <Link className="text-link" href="/metody/">&larr; Zpět na všechny metody</Link>
      </div>
    );
  }

  if (slug === "absorpcni-spektroskopie") {
    return (
      <div className="page-shell">
        <PageLead eyebrow="Metody / Laboratorní analýza" title="Absorpční spektroskopie plynů" meta="24. prosince 2026" />
        <AbsorptionSpectroscopyArticle />
        <NextSteps section="metody" slug={slug} />
        <Link className="text-link" href="/metody/">&larr; Zpět na všechny metody</Link>
      </div>
    );
  }

  if (slug === "plynova-chromatografie") {
    return (
      <div className="page-shell">
        <PageLead eyebrow="Metody / Laboratorní analýza" title="Plynová chromatografie" meta="24. prosince 2026" />
        <GasChromatographyArticle />
        <NextSteps section="metody" slug={slug} />
        <Link className="text-link" href="/metody/">&larr; Zpět na všechny metody</Link>
      </div>
    );
  }

  if (slug === "standardizovane-fenologicke-pozorovani") {
    return (
      <div className="page-shell">
        <PageLead eyebrow="Metody / Přímá měření" title="Standardizované fenologické pozorování" meta="24. prosince 2026" />
        <PhenologyMonitoringArticle />
        <NextSteps section="metody" slug={slug} />
        <Link className="text-link" href="/metody/">&larr; Zpět na všechny metody</Link>
      </div>
    );
  }

  if (slug === "mereni-hloubky-sezonniho-rozmrzani") {
    return (
      <div className="page-shell">
        <PageLead
          eyebrow="Metody / Přímá měření"
          title="Měření hloubky sezónního rozmrzání"
          meta="24. prosince 2026" />
        <ThawDepthArticle />
        <NextSteps section="metody" slug={slug} />
        <Link className="text-link" href="/metody/">&larr; Zpět na všechny metody</Link>
      </div>
    );
  }

  if (slug === "terenni-mereni-bilance-ledovcu") {
    return (
      <div className="page-shell">
        <PageLead
          eyebrow="Metody / Přímá měření"
          title="Terénní měření bilance ledovců"
          meta="24. prosince 2026" />
        <GlacierBalanceArticle />
        <NextSteps section="metody" slug={slug} />
        <Link className="text-link" href="/metody/">&larr; Zpět na všechny metody</Link>
      </div>
    );
  }

  if (slug === "mereni-vysky-hustoty-a-vodni-hodnoty-snehu") {
    return (
      <div className="page-shell">
        <PageLead
          eyebrow="Metody / Přímá měření"
          title="Měření výšky, hustoty a vodní hodnoty sněhu"
          meta="24. prosince 2026" />
        <SnowMeasurementArticle />
        <NextSteps section="metody" slug={slug} />
        <Link className="text-link" href="/metody/">&larr; Zpět na všechny metody</Link>
      </div>
    );
  }

  if (slug === "pobrezni-mereni-hladiny-a-vyskova-reference") {
    return (
      <div className="page-shell">
        <PageLead
          eyebrow="Metody / Přímá měření"
          title="Pobřežní měření hladiny a výšková reference"
          meta="24. prosince 2026" />
        <TideGaugeArticle />
        <NextSteps section="metody" slug={slug} />
        <Link className="text-link" href="/metody/">&larr; Zpět na všechny metody</Link>
      </div>
    );
  }

  if (slug === "srazkomery-a-disdrometry") {
    return (
      <div className="page-shell">
        <PageLead
          eyebrow="Metody / Přímá měření"
          title="Srážkoměry a disdrometry"
          meta="24. prosince 2026" />
        <RainGaugeArticle />
        <NextSteps section="metody" slug={slug} />
        <Link className="text-link" href="/metody/">&larr; Zpět na všechny metody</Link>
      </div>
    );
  }

  if (slug === "konduktometrie") {
    return (
      <div className="page-shell">
        <PageLead
          eyebrow="Metody / Přímá měření"
          title="Konduktometrie"
          meta="30. prosince 2026" />
        <ConductometryArticle />
        <NextSteps section="metody" slug={slug} />
        <Link className="text-link" href="/metody/">&larr; Zpět na všechny metody</Link>
      </div>
    );
  }

  if (slug === "mereni-tlaku-a-hydrostaticke-vysky") {
    return (
      <div className="page-shell">
        <PageLead
          eyebrow="Metody / Přímá měření"
          title="Měření tlaku a hydrostatické výšky"
          meta="30. prosince 2026" />
        <PressureHeightArticle />
        <NextSteps section="metody" slug={slug} />
        <Link className="text-link" href="/metody/">
          &larr; Zpět na všechny metody
        </Link>
      </div>
    );
  }

  if (slug === "odporova-termometrie-a-termistory") {
    return (
      <div className="page-shell">
        <PageLead
          eyebrow="Metody / Přímá měření"
          title="Odporová termometrie a termistory"
          meta="24. prosince 2026" />
        <ResistanceThermometryArticle />
        <NextSteps section="metody" slug={slug} />
        <Link className="text-link" href="/metody/">
          &larr; Zpět na všechny metody
        </Link>
      </div>
    );
  }

  if (slug === "hygrometrie") {
    return (
      <div className="page-shell">
        <PageLead
          eyebrow="Metody / Přímá měření"
          title="Hygrometrie"
          meta="24. prosince 2026" />
        <HygrometryArticle />
        <NextSteps section="metody" slug={slug} />
        <Link className="text-link" href="/metody/">
          &larr; Zpět na všechny metody
        </Link>
      </div>
    );
  }

  if (slug === "radiosondaz") {
    return (
      <div className="page-shell">
        <PageLead
          eyebrow="Metody / Přímá měření"
          title="Radiosondáž"
          meta="24. prosince 2026" />
        <RadiosoundingArticle />
        <NextSteps section="metody" slug={slug} />
        <Link className="text-link" href="/metody/">&larr; Zpět na všechny metody</Link>
      </div>
    );
  }

  return (
    <div className="page-shell">
      <PageLead eyebrow={`Metody / ${method.category}`} title={method.title} />
      <NextSteps section="metody" slug={slug} />
      <Link className="text-link catalog-back-link" href="/metody/">
        &larr; Zpět na všechny metody
      </Link>
    </div>
  );
}
