import type { Metadata } from "next";
import { PageLead } from "../../components/PageLead";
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
        meta={<time dateTime="2026-12-25">25. prosince 2026</time>} />
      <WheatHeatDroughtArticle />
      <a className="text-link catalog-back-link" href="/dusledky/#tema-horko-sucho-a-vynos-psenice">
        ← Zpět na přehled důsledků
      </a>
    </div>
  );
}
