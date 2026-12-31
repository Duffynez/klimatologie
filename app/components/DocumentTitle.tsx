"use client";

import { useEffect } from "react";

// Nastaví titulek záložky tam, kde ho nelze zadat přes export `metadata`,
// tedy na stránce app/not-found.tsx. Při odchodu titulek nevrací: nová stránka si
// nastaví vlastní a návrat k původnímu by ho přepsal.
export function DocumentTitle({ title }: { title: string }) {
  useEffect(() => {
    document.title = title;
  }, [title]);
  return null;
}
