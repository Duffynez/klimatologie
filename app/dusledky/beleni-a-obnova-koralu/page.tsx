import type { Metadata } from "next";
import { CoralBleachingArticle } from "../../components/CoralBleachingArticle";
import { PageLead } from "../../components/PageLead";
import { LocalFragmentNavigation } from "../LocalFragmentNavigation";
import { pageMetadata } from "../../lib/pageMetadata";
import { NextSteps } from "../../components/NextSteps";

export const metadata: Metadata = pageMetadata({
  title: "Bělení a obnova korálových útesů",
  description: "Ztráta čtvrtiny živých korálů na severu Velkého bariérového útesu po vedru roku 2024, vztah mezi teplem a úhynem, doba obnovy, účinek ochrany, vývoj ve světě, podíl oteplování a výhled.",
  path: "/dusledky/beleni-a-obnova-koralu/",
  type: "article",
});

export default function CoralBleachingPage() {
  return (
    <div className="page-shell" id="clanek-beleni-koralu">
      <LocalFragmentNavigation markerId="clanek-beleni-koralu" />
      <PageLead
        eyebrow="Důsledky / Moře a mořský led"
        title="Bělení a obnova korálových útesů"
        meta={<time dateTime="2026-12-25">25. prosince 2026</time>} />
      <CoralBleachingArticle />
      <NextSteps section="dusledky" slug="beleni-a-obnova-koralu" />
      <a className="text-link catalog-back-link" href="/dusledky/#tema-beleni-a-obnova-koralu">
        ← Zpět na přehled důsledků
      </a>
    </div>
  );
}
