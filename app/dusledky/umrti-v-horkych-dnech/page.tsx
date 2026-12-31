import type { Metadata } from "next";
import { HeatMortalityArticle } from "../../components/HeatMortalityArticle";
import { PageLead } from "../../components/PageLead";
import { LocalFragmentNavigation } from "../LocalFragmentNavigation";
import { pageMetadata } from "../../lib/pageMetadata";
import { NextSteps } from "../../components/NextSteps";

export const metadata: Metadata = pageMetadata({
  title: "Úmrtí v horkých dnech",
  description: "Kolik lidí umírá v Česku kvůli horku a co o tom rozhoduje. Srpen 2015, rozdíly podle věku a pohlaví, Evropa a svět, účinek ochrany, vývoj od roku 1994, podíl oteplování způsobeného člověkem a výhled do konce století.",
  path: "/dusledky/umrti-v-horkych-dnech/",
  type: "article",
});

export default function HeatMortalityPage() {
  return (
    <div className="page-shell" id="clanek-umrti-v-horkych-dnech">
      <LocalFragmentNavigation markerId="clanek-umrti-v-horkych-dnech" />
      <PageLead
        eyebrow="Důsledky / Lidské zdraví"
        title="Úmrtí v horkých dnech"
        meta={<time dateTime="2026-12-26">26. prosince 2026</time>} />
      <HeatMortalityArticle />
      <NextSteps section="dusledky" slug="umrti-v-horkych-dnech" />
      <a className="text-link catalog-back-link" href="/dusledky/#tema-umrti-v-horkych-dnech">
        ← Zpět na přehled důsledků
      </a>
    </div>
  );
}
