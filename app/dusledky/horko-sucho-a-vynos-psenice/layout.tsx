import type { ReactNode } from "react";
import { ArticleFrame } from "../../components/ArticleContents";

// Obsah článku (docs/ARCHITECTURE.md, oddíl Obsah článku).
export default function ArticleLayout({ children }: { children: ReactNode }) {
  return <ArticleFrame path="/dusledky/horko-sucho-a-vynos-psenice/">{children}</ArticleFrame>;
}
