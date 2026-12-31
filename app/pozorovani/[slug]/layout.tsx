import type { ReactNode } from "react";
import { ArticleFrame } from "../../components/ArticleContents";

// Obsah článku pro všechny články sekce (docs/ARCHITECTURE.md, oddíl Obsah článku).
export default async function ArticleLayout({ children, params }: { children: ReactNode; params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <ArticleFrame path={`/pozorovani/${slug}/`}>{children}</ArticleFrame>;
}
