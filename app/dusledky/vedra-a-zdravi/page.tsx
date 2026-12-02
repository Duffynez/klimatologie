import type { Metadata } from "next";
import { HeatEmergencyVisitsArticle } from "../../components/HeatEmergencyVisitsArticle";
import { PageLead } from "../../components/PageLead";
import { SourceLink } from "../../components/SourceLink";

export const metadata: Metadata = {
  title: "Vedra a návštěvy pohotovostí",
  description: "Jak vedro mění návštěvnost pohotovostí? Česká data, čtyři přehledy výzkumu a denní záznamy nemocnic ukazují rozdíly mezi věkovými skupinami i diagnózami.",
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
          Celková návštěvnost přitom může zůstat téměř stejná. Přehled 31 studií o dospělých
          ukazuje, že změnu někdy poznáme až po rozdělení pacientů podle věku nebo důvodu návštěvy.
          Také české urgentní příjmy hlásily během stejných veder různou zkušenost.{" "}
          <SourceLink id="DOI_10_1111_1742_6723_14317">(Wu a kol. 2023)</SourceLink>{" "}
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
