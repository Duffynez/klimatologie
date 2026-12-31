import type { Metadata } from "next";
import { HeatEmergencyVisitsArticle } from "../../components/HeatEmergencyVisitsArticle";
import { PageLead } from "../../components/PageLead";
import { LocalFragmentNavigation } from "../LocalFragmentNavigation";
import { pageMetadata } from "../../lib/pageMetadata";
import { NextSteps } from "../../components/NextSteps";

export const metadata: Metadata = pageMetadata({
  title: "Vedra a návštěvy pohotovostí",
  description: "O kolik lidí za veder víc přichází na pohotovosti a s čím. Ostravsko v červnu 2026, česká záchranka, Evropa a svět, účinek výstrah, vývoj, podíl oteplování a výhled.",
  path: "/dusledky/vedra-a-zdravi/",
  type: "article",
});

export default function HeatEmergencyVisitsPage() {
  return (
    <div className="page-shell" id="clanek-vedra-a-zdravi">
      <LocalFragmentNavigation markerId="clanek-vedra-a-zdravi" />
      <PageLead
        eyebrow="Důsledky / Lidské zdraví"
        title="Vedra a návštěvy pohotovostí"
        meta={<time dateTime="2026-12-30">30. prosince 2026</time>} />
      <HeatEmergencyVisitsArticle />
      <NextSteps section="dusledky" slug="vedra-a-zdravi" />
      <a className="text-link catalog-back-link" href="/dusledky/#tema-vedra-a-zdravi">
        ← Zpět na přehled důsledků
      </a>
    </div>
  );
}
