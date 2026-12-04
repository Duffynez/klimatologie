import type { Metadata } from "next";
import { PageLead } from "../../components/PageLead";
import { SourceLink } from "../../components/SourceLink";
import { WheatHeatDroughtArticle } from "../../components/WheatHeatDroughtArticle";
import { LocalFragmentNavigation } from "../LocalFragmentNavigation";

export const metadata: Metadata = {
  title: "Horko, sucho a výnos pšenice",
  description: "Polní pokus v Praze-Ruzyni, kde pšenice bez deště po odkvětu dala o 41 % méně zrna, pokusy s horkem při kvetení a růstu zrna a odhad vlivu oteplování na sklizeň.",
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
          V roce 2018 pěstovali vědci v Praze-Ruzyni ozimou pšenici Rebel na sousedních parcelách
          s různým množstvím vody. Parcely odkázané na déšť daly 7,03 tuny zrna z hektaru. Tam,
          kde po odkvětu déšť zachytil přístřešek, sklidili 4,12 tuny, a se závlahou 8,19 tuny.
          Suchý porost byl v poledne o devět stupňů teplejší než zavlažovaný. Jiné pokusy ukazují,
          že o ztrátě rozhoduje také to, zda horko přijde při kvetení, nebo až při růstu zrna.{" "}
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
