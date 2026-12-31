import type { Metadata } from "next";
import { PageLead } from "../../components/PageLead";
import { SeaIceAnimalsArticle } from "../../components/SeaIceAnimalsArticle";
import { LocalFragmentNavigation } from "../LocalFragmentNavigation";
import { pageMetadata } from "../../lib/pageMetadata";
import { NextSteps } from "../../components/NextSteps";

export const metadata: Metadata = pageMetadata({
  title: "Lední medvědi a další zvířata bez mořského ledu",
  description: "Jak úbytek mořského ledu zasahuje lední medvědy, tuleně, mrože a tučňáky. Vážení medvědů u Hudsonova zálivu, rozdíly mezi pěti arktickými oblastmi, ochrana mláďat, podíl člověka na ztrátě ledu a výhled.",
  path: "/dusledky/zvirata-bez-morskeho-ledu/",
  type: "article",
});

export default function SeaIceAnimalsPage() {
  return (
    <div className="page-shell" id="clanek-zvirata-bez-morskeho-ledu">
      <LocalFragmentNavigation markerId="clanek-zvirata-bez-morskeho-ledu" />
      <PageLead
        eyebrow="Důsledky / Moře a mořský led"
        title="Lední medvědi a další zvířata bez mořského ledu"
        meta={<time dateTime="2026-12-25">25. prosince 2026</time>} />
      <SeaIceAnimalsArticle />
      <NextSteps section="dusledky" slug="zvirata-bez-morskeho-ledu" />
      <a className="text-link catalog-back-link" href="/dusledky/#tema-zvirata-bez-morskeho-ledu">
        ← Zpět na přehled důsledků
      </a>
    </div>
  );
}
