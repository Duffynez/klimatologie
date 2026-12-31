import type { Metadata } from "next";
import { FloodConsequencesArticle } from "../../components/FloodConsequencesArticle";
import { PageLead } from "../../components/PageLead";
import { LocalFragmentNavigation } from "../LocalFragmentNavigation";
import { pageMetadata } from "../../lib/pageMetadata";
import { NextSteps } from "../../components/NextSteps";

export const metadata: Metadata = pageMetadata({
  title: "Povodně a jejich následky",
  description: "Kolik lidí a majetku zasáhla povodeň v září 2024 v Česku a v Krnově, srovnání s povodněmi od roku 1997 ve stejných cenách, co následky zmenšuje, jak se v Evropě vyvíjejí, vliv oteplování a výhled.",
  path: "/dusledky/povodne/",
  type: "article",
});

export default function FloodConsequencesPage() {
  return (
    <div className="page-shell" id="clanek-povodne">
      <LocalFragmentNavigation markerId="clanek-povodne" />
      <PageLead
        eyebrow="Důsledky / Záplavy"
        title="Povodně a jejich následky"
        meta={<time dateTime="2026-12-25">25. prosince 2026</time>} />
      <FloodConsequencesArticle />
      <NextSteps section="dusledky" slug="povodne" />
      <a className="text-link catalog-back-link" href="/dusledky/#tema-povodne">
        ← Zpět na přehled důsledků
      </a>
    </div>
  );
}
