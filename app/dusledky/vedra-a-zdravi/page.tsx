import type { Metadata } from "next";
import { HeatEmergencyVisitsArticle } from "../../components/HeatEmergencyVisitsArticle";
import { PageLead } from "../../components/PageLead";
import { SourceLink } from "../../components/SourceLink";

export const metadata: Metadata = {
  title: "Vedra a návštěvy pohotovostí",
  description: "Co za veder zaznamenaly české, francouzské a další urgentní příjmy? Denní údaje z Gaborone, Karáčí a Seattlu ukazují, jak se počítá nárůst návštěv.",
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
          Za veder přichází na nemocniční pohotovosti více lidí s přehřátím nebo dehydratací.
          Celková návštěvnost přitom může zůstat téměř stejná. Ve Francii to ukázaly denní počty
          ze 49 pohotovostí. Také v Česku hlásily některé urgentní příjmy během veder více pacientů,
          zatímco jinde výraznější změnu nezaznamenali.{" "}
          <SourceLink id="DOI_10_1186_1472_6947_9_14">(Josseran a kol. 2009)</SourceLink>{" "}
          <SourceLink id="WEB_MZCR_Vedra_Urgentni_Prijmy_2026">(hlášení českých nemocnic, 2026)</SourceLink>
        </p>
      </PageLead>
      <HeatEmergencyVisitsArticle />
      <a className="text-link catalog-back-link" href="/dusledky/#tema-vedra-a-zdravi">
        ← Zpět na přehled důsledků
      </a>
    </div>
  );
}
