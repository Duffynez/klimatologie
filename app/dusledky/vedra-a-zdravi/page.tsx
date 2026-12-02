import type { Metadata } from "next";
import { HeatEmergencyVisitsArticle } from "../../components/HeatEmergencyVisitsArticle";
import { PageLead } from "../../components/PageLead";
import { SourceLink } from "../../components/SourceLink";

export const metadata: Metadata = {
  title: "Vedra a návštěvy pohotovostí",
  description: "Kolik návštěv kvůli horku zachytily pohotovosti na severozápadě USA v červnu 2021? Denní počty ze tří nemocnic v Seattlu lze porovnat s naměřenou teplotou.",
};

export default function HeatEmergencyVisitsPage() {
  return (
    <div className="page-shell">
      <PageLead
        eyebrow="Důsledky / Lidské zdraví"
        title="Vedra a návštěvy pohotovostí"
        meta={<time dateTime="2026-12-02">2. prosince 2026</time>}
      >
        <p>
          V pondělí 28. června 2021 během vlny veder zaznamenaly pohotovosti ve čtyřech státech
          na severozápadě USA <strong>1 038 návštěv kvůli horku</strong>. Stejná pracoviště
          zaznamenala 28. června 2019 takových návštěv devět. Co se v nejteplejších dnech dělo
          přímo v nemocnicích, zachycují podrobnější údaje ze Seattlu.{" "}
          <SourceLink id="DOI_10_15585_mmwr_mm7029e1">(Schramm a kol. 2021)</SourceLink>{" "}
          <SourceLink id="DOI_10_1002_emp2_13098">(Wettstein a kol. 2024)</SourceLink>
        </p>
      </PageLead>
      <HeatEmergencyVisitsArticle />
      <a className="text-link catalog-back-link" href="/dusledky/#tema-vedra-a-zdravi">
        ← Zpět na přehled důsledků
      </a>
    </div>
  );
}
