import type { Metadata } from "next";
import { PageLead } from "../../components/PageLead";
import { SourceLink } from "../../components/SourceLink";
import { WheatHeatDroughtArticle } from "../../components/WheatHeatDroughtArticle";
import { LocalFragmentNavigation } from "../LocalFragmentNavigation";

export const metadata: Metadata = {
  title: "Horko, sucho a výnos pšenice",
  description: "České sklizně pšenice v suchém roce 2018 a v letech 2012 až 2023, polní pokus v Praze-Ruzyni, evropské ztráty při suchu a vedru, pokusy s horkem při kvetení a růstu zrna, vliv oteplování a výhled.",
};

export default function WheatHeatDroughtPage() {
  return (
    <div className="page-shell" id="clanek-horko-sucho-psenice">
      <LocalFragmentNavigation markerId="clanek-horko-sucho-psenice" />
      <PageLead
        eyebrow="Důsledky / Úroda"
        title="Horko, sucho a výnos pšenice"
        meta={<time dateTime="2026-12-04">4. prosince 2026</time>}
      >
        <p>
          V suchém a horkém roce 2018 sklidili čeští zemědělci 5,46 tuny ozimé pšenice
          z hektaru, druhý nejnižší výnos z let 2012 až 2023. Co s výnosem dělá samotný
          nedostatek vody, změřili téhož roku vědci v Praze-Ruzyni. Parcely odkázané na déšť
          daly 7,03 tuny zrna z hektaru. Tam, kde po odkvětu déšť zachytil přístřešek,
          sklidili 4,12 tuny. Článek dál sleduje evropské sklizně při suchu a vedru,
          pokusy s horkem v různých fázích růstu zrna, vliv oteplování a výhled.{" "}
          <SourceLink id="DATA_CSU_Sklizen_2023">(české sklizně)</SourceLink>{" "}
          <SourceLink id="DOI_10_3390_agronomy12122941">(polní pokus v Ruzyni)</SourceLink>
        </p>
      </PageLead>
      <WheatHeatDroughtArticle />
      <a className="text-link catalog-back-link" href="/dusledky/#tema-horko-sucho-a-vynos-psenice">
        ← Zpět na přehled důsledků
      </a>
    </div>
  );
}
