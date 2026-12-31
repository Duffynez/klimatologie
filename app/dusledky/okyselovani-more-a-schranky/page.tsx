import type { Metadata } from "next";
import { PageLead } from "../../components/PageLead";
import { ShellAcidificationArticle } from "../../components/ShellAcidificationArticle";
import { LocalFragmentNavigation } from "../LocalFragmentNavigation";
import { pageMetadata } from "../../lib/pageMetadata";
import { NextSteps } from "../../components/NextSteps";

export const metadata: Metadata = pageMetadata({
  title: "Okyselování moře a život se schránkami",
  description: "Jak kyselejší mořská voda škodí ústřicím, slávkám, plovoucím plžům a dalším živočichům se schránkou. Úhyn larev v oregonské líhni, rozdíly mezi druhy, Balt a Severní moře, ochrana chovů, podíl lidských emisí a výhled do konce století.",
  path: "/dusledky/okyselovani-more-a-schranky/",
  type: "article",
});

export default function ShellAcidificationPage() {
  return (
    <div className="page-shell" id="clanek-okyselovani-more-a-schranky">
      <LocalFragmentNavigation markerId="clanek-okyselovani-more-a-schranky" />
      <PageLead
        eyebrow="Důsledky / Moře a mořský led"
        title="Okyselování moře a život se schránkami"
        meta={<time dateTime="2026-12-25">25. prosince 2026</time>} />
      <ShellAcidificationArticle />
      <NextSteps section="dusledky" slug="okyselovani-more-a-schranky" />
      <a className="text-link catalog-back-link" href="/dusledky/#tema-okyselovani-more-a-schranky">
        ← Zpět na přehled důsledků
      </a>
    </div>
  );
}
