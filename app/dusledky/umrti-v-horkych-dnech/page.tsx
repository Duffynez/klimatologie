import type { Metadata } from "next";
import { HeatMortalityArticle } from "../../components/HeatMortalityArticle";
import { PageLead } from "../../components/PageLead";
import { LocalFragmentNavigation } from "../LocalFragmentNavigation";

export const metadata: Metadata = {
  title: "Úmrtí v horkých dnech",
  description: "Úmrtí za veder v Česku, Evropě a ve světě. Denní počty ze srpna 2015, rozdíly podle věku a pohlaví, vliv ochrany, vývoj v Praze od roku 1982, podíl lidského oteplování a výhled do konce století.",
};

export default function HeatMortalityPage() {
  return (
    <div className="page-shell" id="clanek-umrti-v-horkych-dnech">
      <LocalFragmentNavigation markerId="clanek-umrti-v-horkych-dnech" />
      <PageLead
        eyebrow="Důsledky / Lidské zdraví"
        title="Úmrtí v horkých dnech"
        meta={<time dateTime="2026-12-25">25. prosince 2026</time>} />
      <HeatMortalityArticle />
      <a className="text-link catalog-back-link" href="/dusledky/#tema-umrti-v-horkych-dnech">
        ← Zpět na přehled důsledků
      </a>
    </div>
  );
}
