import type { Metadata } from "next";
import { PageLead } from "../../components/PageLead";
import { WheatHeatDroughtArticle } from "../../components/WheatHeatDroughtArticle";
import { LocalFragmentNavigation } from "../LocalFragmentNavigation";
import { pageMetadata } from "../../lib/pageMetadata";
import { NextSteps } from "../../components/NextSteps";

export const metadata: Metadata = pageMetadata({
  title: "Horko, sucho a výnos pšenice",
  description: "Pokus se suchem a závlahou v Praze-Ruzyni, české výnosy pšenice 1961 až 2026 podle počasí května a června, horko při kvetení, rozdíly mezi půdami, ochrana, podíl změny klimatu a výhled.",
  path: "/dusledky/horko-sucho-a-vynos-psenice/",
  type: "article",
});

export default function WheatHeatDroughtPage() {
  return (
    <div className="page-shell" id="clanek-horko-sucho-psenice">
      <LocalFragmentNavigation markerId="clanek-horko-sucho-psenice" />
      <PageLead
        eyebrow="Důsledky / Úroda"
        title="Horko, sucho a výnos pšenice"
        meta={<time dateTime="2026-12-26">26. prosince 2026</time>} />
      <WheatHeatDroughtArticle />
      <NextSteps section="dusledky" slug="horko-sucho-a-vynos-psenice" />
      <a className="text-link catalog-back-link" href="/dusledky/#tema-horko-sucho-a-vynos-psenice">
        ← Zpět na přehled důsledků
      </a>
    </div>
  );
}
