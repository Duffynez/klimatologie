import type { Metadata } from "next";
import { PageLead } from "../../components/PageLead";
import { SpruceDroughtArticle } from "../../components/SpruceDroughtArticle";
import { LocalFragmentNavigation } from "../LocalFragmentNavigation";
import { pageMetadata } from "../../lib/pageMetadata";
import { NextSteps } from "../../components/NextSteps";

export const metadata: Metadata = pageMetadata({
  title: "Sucho a odumírání smrků",
  description: "Odumírání smrků po suchých a teplých letech. Česká kůrovcová kalamita 2018–2021 v evidenci těžby, starší kalamity, pokusy se suchem, rozdíly mezi porosty, Evropa, smíšené lesy, podíl oteplování a výhled do konce století.",
  path: "/dusledky/sucho-a-odumirani-smrku/",
  type: "article",
});

export default function SpruceDroughtPage() {
  return (
    <div className="page-shell" id="clanek-sucho-a-odumirani-smrku">
      <LocalFragmentNavigation markerId="clanek-sucho-a-odumirani-smrku" />
      <PageLead
        eyebrow="Důsledky / Na souši"
        title="Sucho a odumírání smrků"
        meta={<time dateTime="2026-12-25">25. prosince 2026</time>} />
      <SpruceDroughtArticle />
      <NextSteps section="dusledky" slug="sucho-a-odumirani-smrku" />
      <a className="text-link catalog-back-link" href="/dusledky/#tema-sucho-a-odumirani-smrku">
        ← Zpět na přehled důsledků
      </a>
    </div>
  );
}
