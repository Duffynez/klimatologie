import type { Metadata } from "next";
import { HeatEmergencyVisitsArticle } from "../../components/HeatEmergencyVisitsArticle";
import { PageLead } from "../../components/PageLead";
import { LocalFragmentNavigation } from "../LocalFragmentNavigation";

export const metadata: Metadata = {
  title: "Vedra a návštěvy pohotovostí",
  description: "Červnová vedra v Ostravě a Brně, denní počty návštěv v zahraničních nemocnicích a výsledky šesti přehledových studií.",
};

export default function HeatEmergencyVisitsPage() {
  return (
    <div className="page-shell" id="clanek-vedra-a-zdravi">
      <LocalFragmentNavigation markerId="clanek-vedra-a-zdravi" />
      <PageLead
        eyebrow="Důsledky / Lidské zdraví"
        title="Vedra a návštěvy pohotovostí"
        meta={<time dateTime="2026-12-25">25. prosince 2026</time>} />
      <HeatEmergencyVisitsArticle />
      <a className="text-link catalog-back-link" href="/dusledky/#tema-vedra-a-zdravi">
        ← Zpět na přehled důsledků
      </a>
    </div>
  );
}
