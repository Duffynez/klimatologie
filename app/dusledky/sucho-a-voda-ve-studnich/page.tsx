import type { Metadata } from "next";
import { DroughtWellsArticle } from "../../components/DroughtWellsArticle";
import { PageLead } from "../../components/PageLead";
import { LocalFragmentNavigation } from "../LocalFragmentNavigation";
import { pageMetadata } from "../../lib/pageMetadata";
import { NextSteps } from "../../components/NextSteps";

export const metadata: Metadata = pageMetadata({
  title: "Sucho a voda ve studních",
  description: "Kdy sucho vyprázdní studnu a kdo přijde o vodu první. Česká měření z let 1971–2026, Německo, Skotsko, Kalifornie a Etiopie, účinek vodovodu a menšího čerpání, podíl oteplování a výhled.",
  path: "/dusledky/sucho-a-voda-ve-studnich/",
  type: "article",
});

export default function DroughtWellsPage() {
  return (
    <div className="page-shell" id="clanek-sucho-a-voda-ve-studnich">
      <LocalFragmentNavigation markerId="clanek-sucho-a-voda-ve-studnich" />
      <PageLead
        eyebrow="Důsledky / Voda v české krajině"
        title="Sucho a voda ve studních"
        meta={<time dateTime="2026-12-25">25. prosince 2026</time>} />
      <DroughtWellsArticle />
      <NextSteps section="dusledky" slug="sucho-a-voda-ve-studnich" />
      <a className="text-link catalog-back-link" href="/dusledky/#tema-sucho-a-voda-ve-studnich">
        ← Zpět na přehled důsledků
      </a>
    </div>
  );
}
