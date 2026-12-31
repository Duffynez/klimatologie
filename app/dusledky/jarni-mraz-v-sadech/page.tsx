import type { Metadata } from "next";
import { PageLead } from "../../components/PageLead";
import { SpringFrostHarvestArticle } from "../../components/SpringFrostHarvestArticle";
import { LocalFragmentNavigation } from "../LocalFragmentNavigation";
import { pageMetadata } from "../../lib/pageMetadata";
import { NextSteps } from "../../components/NextSteps";

export const metadata: Metadata = pageMetadata({
  title: "Jarní mráz a úroda",
  description: "Po mrazech v dubnu 2024 sklidily české sady 35 % obvyklého množství ovoce. Kdy mráz úrodu zničí, které plodiny jej snesou, co pomáhá, jak se mrazy po rozkvětu vyvíjejí od roku 1961 a jaký je podíl oteplování a výhled.",
  path: "/dusledky/jarni-mraz-v-sadech/",
  type: "article",
});

export default function SpringFrostHarvestPage() {
  return (
    <div className="page-shell" id="clanek-jarni-mraz">
      <LocalFragmentNavigation markerId="clanek-jarni-mraz" />
      <PageLead
        eyebrow="Důsledky / Úroda"
        title="Jarní mráz a úroda"
        meta={<time dateTime="2026-12-25">25. prosince 2026</time>} />
      <SpringFrostHarvestArticle />
      <NextSteps section="dusledky" slug="jarni-mraz-v-sadech" />
      <a className="text-link catalog-back-link" href="/dusledky/#tema-jarni-mraz-v-sadech">
        ← Zpět na přehled důsledků
      </a>
    </div>
  );
}
