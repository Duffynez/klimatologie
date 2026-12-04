import type { Metadata } from "next";
import { KrnovFloodArticle } from "../../components/KrnovFloodArticle";
import { PageLead } from "../../components/PageLead";
import { SourceLink } from "../../components/SourceLink";
import { LocalFragmentNavigation } from "../LocalFragmentNavigation";

export const metadata: Metadata = {
  title: "Rozliv povodně v Krnově",
  description: "Kam v září 2024 dosáhly Opava a Opavice, kolik městských bytů voda zaplavila a co lze o vlivu oteplování zjistit ze srážek a průtoků.",
};

export default function KrnovFloodPage() {
  return (
    <div className="page-shell" id="clanek-povoden-v-krnove">
      <LocalFragmentNavigation markerId="clanek-povoden-v-krnove" />
      <PageLead
        eyebrow="Důsledky / Záplavy"
        title="Rozliv povodně v Krnově"
        meta={<time dateTime="2026-12-03">3. prosince 2026</time>}
      >
        <p>
          V září 2024 zaplavily Opava a Opavice v Krnově i centrum města. Ze 103 bytových domů
          ve vlastnictví města se voda dostala do 81. V některých zasáhla společné prostory,
          jinde lidé museli opustit byt. Správci domů po povodni napočítali 58 přímo zatopených
          bytů. Jejich záznamy ukazují, co se stalo za dveřmi domů, které na mapě leží uvnitř
          stejné záplavy.{" "}
          <SourceLink id="DOC_Krnov_Mestske_Domy_2024">(Krnovské listy, strana 2)</SourceLink>
        </p>
      </PageLead>
      <KrnovFloodArticle />
      <a className="text-link catalog-back-link" href="/dusledky/#tema-povoden-v-krnove">
        ← Zpět na přehled důsledků
      </a>
    </div>
  );
}
