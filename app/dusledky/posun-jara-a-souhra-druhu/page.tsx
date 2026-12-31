import type { Metadata } from "next";
import { PageLead } from "../../components/PageLead";
import { SpringTimingArticle } from "../../components/SpringTimingArticle";
import { LocalFragmentNavigation } from "../LocalFragmentNavigation";
import { pageMetadata } from "../../lib/pageMetadata";
import { NextSteps } from "../../components/NextSteps";

export const metadata: Metadata = pageMetadata({
  title: "Posun jara a souhra druhů",
  description: "Co se stane, když se jaro stromů, housenek, ptáků a květů posune různě. Česko v roce 2018, lužní les na Dyji od roku 1961, sýkory v Hoge Veluwe, srnčata a opylovači, co škodu zmenší, podíl oteplování a výhled do konce století.",
  path: "/dusledky/posun-jara-a-souhra-druhu/",
  type: "article",
});

export default function SpringTimingPage() {
  return (
    <div className="page-shell" id="clanek-posun-jara-a-souhra-druhu">
      <LocalFragmentNavigation markerId="clanek-posun-jara-a-souhra-druhu" />
      <PageLead
        eyebrow="Důsledky / Na souši"
        title="Posun jara a souhra druhů"
        meta={<time dateTime="2026-12-25">25. prosince 2026</time>} />
      <SpringTimingArticle />
      <NextSteps section="dusledky" slug="posun-jara-a-souhra-druhu" />
      <a className="text-link catalog-back-link" href="/dusledky/#tema-posun-jara-a-souhra-druhu">
        ← Zpět na přehled důsledků
      </a>
    </div>
  );
}
