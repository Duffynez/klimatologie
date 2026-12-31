import type { ReactNode } from "react";
import { ArticleFrame } from "../../components/ArticleContents";

// Obsah článku pro všechny články sekce (docs/ARCHITECTURE.md, oddíl Obsah článku).
// Oddíl Podklady k projekci přidává za článek stránka, v indexu nadpisů proto není.
export default async function ArticleLayout({ children, params }: { children: ReactNode; params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <ArticleFrame path={`/projekce/${slug}/`} extra={[{ id: "podklady", title: "Podklady k projekci" }]}>{children}</ArticleFrame>;
}
