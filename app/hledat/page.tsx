import type { Metadata } from "next";
import { PageLead } from "../components/PageLead";
import { SiteSearch } from "../components/SiteSearch";
import styles from "../components/SiteSearch.module.css";
import { buildSearchEntries } from "./searchIndex";
import { pageMetadata } from "../lib/pageMetadata";

export const metadata: Metadata = pageMetadata({
  title: "Hledat",
  description: "Hledání v názvech, popisech a oddílech článků o pozorováních, metodách, mechanismech, projekcích a důsledcích a v milnících historie.",
  path: "/hledat/",
});

export default function SearchPage() {
  return (
    <div className={"page-shell " + styles.page}>
      <PageLead eyebrow="Celý web" title="Hledat v článcích a v historii" />
      <noscript>
        <p className={styles.noscript}>
          Hledání vyžaduje JavaScript. Bez něj můžete pokračovat do jedné ze sekcí uvedených níže.
        </p>
      </noscript>
      <SiteSearch entries={buildSearchEntries()} />
    </div>
  );
}
