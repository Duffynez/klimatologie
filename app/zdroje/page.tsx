import type { Metadata } from "next";
import { PageLead } from "../components/PageLead";
import { SourceLibrary } from "../components/SourceLibrary";
import { siteSection } from "../data/sections";
import { sources } from "../data/sources";
import { pageMetadata } from "../lib/pageMetadata";

export const metadata: Metadata = pageMetadata({
  title: "Zdroje",
  description: "Katalog studií, měření a datových souborů, o které se opírají články webu, s odkazy na původní práce a veřejná data.",
  path: "/zdroje/",
});

// Při příchodu z citace (/zdroje/#ID) knihovna ukáže jen citovaný zdroj. Tento krátký skript vloží styl,
// který seznam skryje dřív, než se stránka oživí, aby se pod čtenářem nepřekreslil. Knihovna styl po
// načtení zase odstraní (SourceLibrary.tsx). Styl je samostatný prvek, React ho při oživení neporovnává.
const markArrival = 'if(location.hash.length>1){var s=document.createElement("style");s.id="source-arrival";s.textContent=".source-library__browse{display:none}";document.head.appendChild(s)}';

export default function SourcesPage() {
  const { name, question, description } = siteSection("zdroje");
  const count = String(sources.length).replace(/\B(?=(\d{3})+$)/g, "\u00a0");

  return (
    <div className="page-shell">
      <PageLead eyebrow={name} title={question}>
        <p className="page-lead__description">{description} V{"\u00a0"}knihovně je {count} zdrojů.</p>
      </PageLead>
      <script dangerouslySetInnerHTML={{ __html: markArrival }} />
      <SourceLibrary sources={sources} />
    </div>
  );
}
