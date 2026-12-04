import type { Metadata } from "next";
import { FloodConsequencesArticle } from "../../components/FloodConsequencesArticle";
import { PageLead } from "../../components/PageLead";
import { SourceLink } from "../../components/SourceLink";
import { LocalFragmentNavigation } from "../LocalFragmentNavigation";

export const metadata: Metadata = {
  title: "Povodně a jejich následky",
  description: "Oběti, škody a zaplavené domy při povodni v září 2024 v Česku a v Krnově, srovnání s povodněmi od roku 1997, evropské studie obětí, škod a ochrany, vliv oteplování a výhled.",
};

export default function FloodConsequencesPage() {
  return (
    <div className="page-shell" id="clanek-povodne">
      <LocalFragmentNavigation markerId="clanek-povodne" />
      <PageLead
        eyebrow="Důsledky / Záplavy"
        title="Povodně a jejich následky"
        meta={<time dateTime="2026-12-04">4. prosince 2026</time>}
      >
        <p>
          Při povodni v září 2024 zemřelo v Česku šest lidí, více než 19 tisíc jich bylo
          evakuováno a škody dosáhly necelých 68,1 miliardy korun. V Krnově voda zasáhla
          81 ze 103 městských bytových domů. Stejné údaje, tedy oběti, škody a zaplavené
          domy, sledujeme u českých povodní od roku 1997 a u evropských povodní z let 2021
          a 2024. Ukazujeme, co o velikosti následků rozhoduje, jak se v Evropě mění
          od roku 1870 a jakou část lze připsat oteplování.{" "}
          <SourceLink id="DOC_MV_Povodne_2024_Vyhodnoceni">(vyhodnocení Ministerstva vnitra)</SourceLink>{" "}
          <SourceLink id="DOC_Krnov_Mestske_Domy_2024">(Krnovské listy, strana 2)</SourceLink>
        </p>
      </PageLead>
      <FloodConsequencesArticle />
      <a className="text-link catalog-back-link" href="/dusledky/#tema-povodne">
        ← Zpět na přehled důsledků
      </a>
    </div>
  );
}
