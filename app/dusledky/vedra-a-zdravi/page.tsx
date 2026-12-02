import type { Metadata } from "next";
import { HeatEmergencyVisitsArticle } from "../../components/HeatEmergencyVisitsArticle";
import { PageLead } from "../../components/PageLead";
import { SourceLink } from "../../components/SourceLink";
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
        meta={<time dateTime="2026-12-02">2. prosince 2026</time>}
      >
        <p>
          V červnu 2026 hlásila Fakultní nemocnice Ostrava při vedrech přibližně o pětinu více
          pacientů. Fakultní nemocnice Brno ve stejné době výraznější nárůst nezaznamenala.
          Mezi potížemi, s nimiž lidé vyhledávali pomoc, české nemocnice uváděly dehydrataci,
          kolapsy a zhoršení chronických onemocnění.{" "}
          <SourceLink id="WEB_MZCR_Vedra_Urgentni_Prijmy_2026">(hlášení nemocnic z 26. června 2026)</SourceLink>
        </p>
      </PageLead>
      <HeatEmergencyVisitsArticle />
      <a className="text-link catalog-back-link" href="/dusledky/#tema-vedra-a-zdravi">
        ← Zpět na přehled důsledků
      </a>
    </div>
  );
}
