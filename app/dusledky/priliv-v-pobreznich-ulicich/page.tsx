import type { Metadata } from "next";
import { HighTideFloodingArticle } from "../../components/HighTideFloodingArticle";
import { PageLead } from "../../components/PageLead";
import { LocalFragmentNavigation } from "../LocalFragmentNavigation";
import { pageMetadata } from "../../lib/pageMetadata";
import { NextSteps } from "../../components/NextSteps";

export const metadata: Metadata = pageMetadata({
  title: "Příliv v pobřežních ulicích",
  description: "Jak často zaplavuje ulice obyčejný příliv a proč těch dnů přibývá. Benátky od roku 1983, čidla na silnicích Severní Karolíny, doprava, obchody a domy, bariéry, podíl člověka a výhled do roku 2100.",
  path: "/dusledky/priliv-v-pobreznich-ulicich/",
  type: "article",
});

export default function HighTideFloodingPage() {
  return (
    <div className="page-shell" id="clanek-priliv-v-pobreznich-ulicich">
      <LocalFragmentNavigation markerId="clanek-priliv-v-pobreznich-ulicich" />
      <PageLead
        eyebrow="Důsledky / Záplavy"
        title="Příliv v pobřežních ulicích"
        meta={<time dateTime="2026-12-25">25. prosince 2026</time>} />
      <HighTideFloodingArticle />
      <NextSteps section="dusledky" slug="priliv-v-pobreznich-ulicich" />
      <a className="text-link catalog-back-link" href="/dusledky/#tema-priliv-v-pobreznich-ulicich">
        ← Zpět na přehled důsledků
      </a>
    </div>
  );
}
