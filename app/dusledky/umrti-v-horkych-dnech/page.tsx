import type { Metadata } from "next";
import { HeatMortalityArticle } from "../../components/HeatMortalityArticle";
import { PageLead } from "../../components/PageLead";
import { SourceLink } from "../../components/SourceLink";
import { LocalFragmentNavigation } from "../LocalFragmentNavigation";

export const metadata: Metadata = {
  title: "Úmrtí v horkých dnech",
  description: "Denní počty zemřelých v Česku za veder v srpnu 2015, odhady úmrtí navíc v Evropě i jinde ve světě a podíl lidského oteplování v Praze.",
};

export default function HeatMortalityPage() {
  return (
    <div className="page-shell" id="clanek-umrti-v-horkych-dnech">
      <LocalFragmentNavigation markerId="clanek-umrti-v-horkych-dnech" />
      <PageLead
        eyebrow="Důsledky / Lidské zdraví"
        title="Úmrtí v horkých dnech"
        meta={<time dateTime="2026-12-02">2. prosince 2026</time>}
      >
        <p>
          Od 3. do 15. srpna 2015 zemřelo v Česku 4 351 lidí. Kolik z nich by za mírnějšího počasí
          žilo déle? Tým Aleše Urbana srovnal každý z těchto třinácti dnů s počtem úmrtí, který
          by v dané části léta očekával bez vlny veder. Z přirozených příčin umíralo denně
          v průměru o pětinu více lidí, než odpovídalo tomuto odhadu.{" "}
          <SourceLink id="DATA_UZIS_Denni_Umrti">(denní počty ÚZIS)</SourceLink>{" "}
          <SourceLink id="DOI_10_3390_ijerph14121562">(Urban a kol., tabulka 2)</SourceLink>
        </p>
      </PageLead>
      <HeatMortalityArticle />
      <a className="text-link catalog-back-link" href="/dusledky/#tema-umrti-v-horkych-dnech">
        ← Zpět na přehled důsledků
      </a>
    </div>
  );
}
