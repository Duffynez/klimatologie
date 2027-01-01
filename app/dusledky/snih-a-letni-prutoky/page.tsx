import type { Metadata } from "next";
import { PageLead } from "../../components/PageLead";
import { SnowRunoffConsequencesArticle } from "../../components/SnowRunoffConsequencesArticle";
import { LocalFragmentNavigation } from "../LocalFragmentNavigation";
import { pageMetadata } from "../../lib/pageMetadata";
import { NextSteps } from "../../components/NextSteps";

export const metadata: Metadata = pageMetadata({
  title: "Zimní sníh a letní průtoky řek",
  description: "Kolik vody teče řekami po zimě s málo sněhem. Vydra v létě 2025, deset českých horských povodí od roku 1981, cesta vody ze sněhu do řeky, Alpy, Pád a Kalifornie, letní déšť, nádrže, lidský vliv na sníh a výhled do konce století.",
  path: "/dusledky/snih-a-letni-prutoky/",
  type: "article",
});

export default function SnowRunoffPage() {
  return (
    <div className="page-shell" id="clanek-snih-a-letni-prutoky">
      <LocalFragmentNavigation markerId="clanek-snih-a-letni-prutoky" />
      <PageLead
        eyebrow="Důsledky / Voda v české krajině"
        title="Zimní sníh a letní průtoky řek"
        meta={<time dateTime="2026-12-25">25. prosince 2026</time>} />
      <SnowRunoffConsequencesArticle />
      <NextSteps section="dusledky" slug="snih-a-letni-prutoky" />
      <a className="text-link catalog-back-link" href="/dusledky/#tema-snih-a-letni-prutoky">
        ← Zpět na přehled důsledků
      </a>
    </div>
  );
}
