import type { Metadata } from "next";
import { DirectoryLead } from "../components/PageLead";
import { TopicCatalog } from "../components/TopicCatalog";
import { measurementMethods, methodCategories } from "../data/methods";
import { pageMetadata } from "../lib/pageMetadata";

export const metadata: Metadata = pageMetadata({
  title: "Metody měření a zpracování dat",
  description: "Přehled měření, laboratorních analýz, přírodních archivů a metod zpracování klimatických dat.",
  path: "/metody/",
});

export default function MethodsPage() {
  return (
    <div className="page-shell">
      <DirectoryLead section="metody" />

      <TopicCatalog basePath="/metody" categories={methodCategories} topics={measurementMethods} />
    </div>
  );
}
