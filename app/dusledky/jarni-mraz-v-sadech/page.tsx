import type { Metadata } from "next";
import { PageLead } from "../../components/PageLead";
import { SpringFrostHarvestArticle } from "../../components/SpringFrostHarvestArticle";
import { LocalFragmentNavigation } from "../LocalFragmentNavigation";

export const metadata: Metadata = {
  title: "Jarní mráz a úroda",
  description: "Česká sklizeň ovoce a hroznů po mrazech v dubnu 2024, Štýrsko 2016, mráz v kvetoucí pšenici, francouzská cukrovka, účinek ochrany sadů, vývoj pozdních mrazů od roku 1959, vliv oteplování a výhled.",
};

export default function SpringFrostHarvestPage() {
  return (
    <div className="page-shell" id="clanek-jarni-mraz">
      <LocalFragmentNavigation markerId="clanek-jarni-mraz" />
      <PageLead
        eyebrow="Důsledky / Úroda"
        title="Jarní mráz a úroda"
        meta={<time dateTime="2026-12-25">25. prosince 2026</time>} />
      <SpringFrostHarvestArticle />
      <a className="text-link catalog-back-link" href="/dusledky/#tema-jarni-mraz-v-sadech">
        ← Zpět na přehled důsledků
      </a>
    </div>
  );
}
