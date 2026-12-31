import type { Metadata } from "next";
import { PageLead } from "../../components/PageLead";
import { LowWaterArticle } from "../../components/LowWaterArticle";
import { LocalFragmentNavigation } from "../LocalFragmentNavigation";
import { pageMetadata } from "../../lib/pageMetadata";
import { NextSteps } from "../../components/NextSteps";

export const metadata: Metadata = pageMetadata({
  title: "Nízká voda a říční plavba",
  description: "Jak nízká voda omezuje lodě na Labi, Rýně, Dunaji, Mississippi a v Amazonii. Labe v roce 2018 a měření od roku 1888, náklad při malém ponoru, účinek přehrad, jezů a mělkých lodí, podíl oteplování a výhled do konce století.",
  path: "/dusledky/nizka-voda-a-ricni-plavba/",
  type: "article",
});

export default function LowWaterPage() {
  return (
    <div className="page-shell" id="clanek-nizka-voda-a-ricni-plavba">
      <LocalFragmentNavigation markerId="clanek-nizka-voda-a-ricni-plavba" />
      <PageLead
        eyebrow="Důsledky / Budovy a doprava"
        title="Nízká voda a říční plavba"
        meta={<time dateTime="2026-12-25">25. prosince 2026</time>} />
      <LowWaterArticle />
      <NextSteps section="dusledky" slug="nizka-voda-a-ricni-plavba" />
      <a className="text-link catalog-back-link" href="/dusledky/#tema-nizka-voda-a-ricni-plavba">
        ← Zpět na přehled důsledků
      </a>
    </div>
  );
}
