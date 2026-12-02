import type { Metadata } from "next";
import { PageLead } from "../../components/PageLead";
import { SourceLink } from "../../components/SourceLink";
import { SpringFrostHarvestArticle } from "../../components/SpringFrostHarvestArticle";
import { LocalFragmentNavigation } from "../LocalFragmentNavigation";

export const metadata: Metadata = {
  title: "Jarní mráz a úroda",
  description: "Sklizeň českých jablek a hroznů po dubnu 2024, mráz v kvetoucí pšenici a francouzská cukrovka, kterou po mrazech museli znovu zasít.",
};

export default function SpringFrostHarvestPage() {
  return (
    <div className="page-shell" id="clanek-jarni-mraz">
      <LocalFragmentNavigation markerId="clanek-jarni-mraz" />
      <PageLead
        eyebrow="Důsledky / Úroda"
        title="Jarní mráz a úroda"
        meta={<time dateTime="2026-12-02">2. prosince 2026</time>}
      >
        <p>
          V dubnu 2024 zastihl v Česku mráz jabloně v květu. Pěstitelé pak z produkčních sadů
          sklidili 36 040 tun jablek oproti průměrným 113 882 tunám ročně v předchozích pěti letech.
          Na vinicích mráz poškodil mladé výhony ještě před květem. Co dokáže s kvetoucím obilím,
          ukázal australský polní pokus. Po dvou mrazivých nocích se v klasech pšenice vytvořilo
          méně zrn a výnos byl o 31 % nižší než na sousedních neochlazených parcelách.{" "}
          <SourceLink id="DATA_UKZUZ_Sklizen_Ovoce_2024">(česká sklizeň ovoce)</SourceLink>{" "}
          <SourceLink id="WEB_MZE_Reva_Vinna_2025">(pozorování z vinic)</SourceLink>{" "}
          <SourceLink id="DOI_10_1111_jac_12319">(polní pokus s pšenicí)</SourceLink>
        </p>
      </PageLead>
      <SpringFrostHarvestArticle />
      <a className="text-link catalog-back-link" href="/dusledky/#tema-jarni-mraz-v-sadech">
        ← Zpět na přehled důsledků
      </a>
    </div>
  );
}
