import type { Metadata } from "next";
import { HeatEmergencyVisitsArticle } from "../../components/HeatEmergencyVisitsArticle";
import { PageLead } from "../../components/PageLead";
import { SourceLink } from "../../components/SourceLink";

export const metadata: Metadata = {
  title: "Vedra a návštěvy pohotovostí",
  description: "Kdo přichází na pohotovost za horkých dnů a s jakým zpožděním? Česká data, šest přehledových studií a zkušenosti nemocnic od Francie po Jižní Koreu.",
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
          Celkový počet návštěv pohotovosti se za vedra může změnit jen málo, i když přibývá lidí
          s přehřátím nebo dehydratací. Záleží také na tom, co se dá vyčíst ze zdravotnických
          záznamů. Ve Francii by v létě 2023 přibližně čtvrtina návštěv se sledovanými potížemi
          unikla, kdyby se počítala jen hlavní diagnóza. V Česku máme jak svědectví nemocnic
          z konkrétních horkých dnů, tak údaje o tom, kolik lidí za celý rok ošetřily.{" "}
          <SourceLink id="DOI_10_1111_1742_6723_14317">(Wu a kol. 2023)</SourceLink>{" "}
          <SourceLink id="WEB_SPF_Falola_Urgences_2023">(francouzská studie)</SourceLink>{" "}
          <SourceLink id="DATA_UZIS_Urgentni_Prijmy_2025">(česká data o urgentních příjmech)</SourceLink>
        </p>
      </PageLead>
      <HeatEmergencyVisitsArticle />
      <a className="text-link catalog-back-link" href="/dusledky/#tema-vedra-a-zdravi">
        ← Zpět na přehled důsledků
      </a>
    </div>
  );
}
