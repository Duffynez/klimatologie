import type { Metadata } from "next";
import { HeatingCoolingArticle } from "../../components/HeatingCoolingArticle";
import { PageLead } from "../../components/PageLead";
import { LocalFragmentNavigation } from "../LocalFragmentNavigation";
import { pageMetadata } from "../../lib/pageMetadata";
import { NextSteps } from "../../components/NextSteps";

export const metadata: Metadata = pageMetadata({
  title: "Vytápění a chlazení domů",
  description: "Kolik energie české domácnosti potřebují na topení a chlazení a jak to závisí na počasí. Plyn v teplém a obvyklém únoru, nevytopené a přehřáté byty, Evropa, zateplení a stínění, podíl oteplování a výhled do konce století.",
  path: "/dusledky/vytapeni-a-chlazeni-domu/",
  type: "article",
});

export default function HeatingCoolingPage() {
  return (
    <div className="page-shell" id="clanek-vytapeni-a-chlazeni-domu">
      <LocalFragmentNavigation markerId="clanek-vytapeni-a-chlazeni-domu" />
      <PageLead
        eyebrow="Důsledky / Budovy a doprava"
        title="Vytápění a chlazení domů"
        meta={<time dateTime="2026-12-25">25. prosince 2026</time>} />
      <HeatingCoolingArticle />
      <NextSteps section="dusledky" slug="vytapeni-a-chlazeni-domu" />
      <a className="text-link catalog-back-link" href="/dusledky/#tema-vytapeni-a-chlazeni-domu">
        ← Zpět na přehled důsledků
      </a>
    </div>
  );
}
