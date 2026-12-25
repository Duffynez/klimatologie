import type { Metadata } from "next";
import { FloodConsequencesArticle } from "../../components/FloodConsequencesArticle";
import { PageLead } from "../../components/PageLead";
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
        meta={<time dateTime="2026-12-25">25. prosince 2026</time>} />
      <FloodConsequencesArticle />
      <a className="text-link catalog-back-link" href="/dusledky/#tema-povodne">
        ← Zpět na přehled důsledků
      </a>
    </div>
  );
}
