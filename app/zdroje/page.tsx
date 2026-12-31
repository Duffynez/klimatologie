import type { Metadata } from "next";
import { PageLead } from "../components/PageLead";
import { SourceLibrary } from "../components/SourceLibrary";
import { sources } from "../data/sources";
import { pageMetadata } from "../lib/pageMetadata";

export const metadata: Metadata = pageMetadata({
  title: "Zdroje",
  description: "Katalog studií, měření a datových souborů, o které se opírají články webu, s odkazy na původní práce a veřejná data.",
  path: "/zdroje/",
});

export default function SourcesPage() {
  return (
    <div className="page-shell">
      <PageLead eyebrow="Databáze pramenů" title="Zdroje, které lze dohledat a otevřít." />
      <SourceLibrary sources={sources} />
    </div>
  );
}
