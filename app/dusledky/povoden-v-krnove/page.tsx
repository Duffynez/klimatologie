import type { Metadata } from "next";
import { PageLead } from "../../components/PageLead";
import { pageMetadata } from "../../lib/pageMetadata";

const target = "/dusledky/povodne/";

// Kanonická adresa i og:url míří na cílový článek, stránka sama se neindexuje.
export const metadata: Metadata = {
  ...pageMetadata({
    title: "Povodeň v Krnově v září 2024",
    description: "Krnovská povodeň ze září 2024 je součástí článku Povodně a jejich následky.",
    path: target,
    type: "article",
  }),
  robots: { index: false, follow: true },
};

// Původní adresa samostatného článku o Krnově. Kotvy jeho oddílů v novém článku zůstaly,
// proto je při přesměrování zachováme.
export default function KrnovFloodRedirectPage() {
  const script = `location.replace(${JSON.stringify(target)} + (location.hash || "#krnov"));`;
  return (
    <div className="page-shell">
      <meta httpEquiv="refresh" content={`0; url=${target}#krnov`} />
      <script dangerouslySetInnerHTML={{ __html: script }} />
      <PageLead eyebrow="Důsledky / Záplavy" title="Povodně a jejich následky" />
      <div className="article-layout">
        <div className="article-prose">
          <p>
            Povodeň v Krnově v září 2024 je nyní oddílem širšího článku.{" "}
            <a className="text-link" href={`${target}#krnov`}>Přejít na oddíl „Krnov v září 2024“</a>
          </p>
        </div>
      </div>
    </div>
  );
}
