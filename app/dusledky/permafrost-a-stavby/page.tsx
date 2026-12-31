import type { Metadata } from "next";
import { PageLead } from "../../components/PageLead";
import { PermafrostBuildingsArticle } from "../../components/PermafrostBuildingsArticle";
import { LocalFragmentNavigation } from "../LocalFragmentNavigation";
import { pageMetadata } from "../../lib/pageMetadata";
import { NextSteps } from "../../components/NextSteps";

export const metadata: Metadata = pageMetadata({
  title: "Stavby na rozmrzající půdě",
  description: "Proč se na tajícím permafrostu naklánějí domy a praskají potrubí a silnice. Prohlídka domů a mapa propadů v Point Lay, Špicberky, Alpy a ruská města, co stavbu ochrání, podíl oteplování a výhled do poloviny století.",
  path: "/dusledky/permafrost-a-stavby/",
  type: "article",
});

export default function PermafrostBuildingsPage() {
  return (
    <div className="page-shell" id="clanek-permafrost-a-stavby">
      <LocalFragmentNavigation markerId="clanek-permafrost-a-stavby" />
      <PageLead
        eyebrow="Důsledky / Budovy a doprava"
        title="Stavby na rozmrzající půdě"
        meta={<time dateTime="2026-12-25">25. prosince 2026</time>} />
      <PermafrostBuildingsArticle />
      <NextSteps section="dusledky" slug="permafrost-a-stavby" />
      <a className="text-link catalog-back-link" href="/dusledky/#tema-permafrost-a-stavby">
        ← Zpět na přehled důsledků
      </a>
    </div>
  );
}
