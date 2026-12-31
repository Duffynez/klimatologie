"use client";

import { useEffect } from "react";

// Společný vypínač přednačítání pro všechny komponenty Link na webu.
//
// Vinext 0.0.50 přednačítá data cílové stránky (.rsc), jakmile se odkaz objeví v okně nebo
// na něj čtenář najede. Cíl hledá v seznamu statických tras `__VINEXT_LINK_PREFETCH_ROUTES__`
// (node_modules/vinext/dist/shims/link.js, funkce canAutoPrefetchFullAppRoute). Bez seznamu
// nepřednačítá nic. GitHub Pages posílá soubory .rsc jako application/octet-stream, Vinext je
// proto při kliknutí zahodí a načte celou stránku. Přednačtená data se tedy nikdy nepoužijí.
//
// Seznam odstraníme po hydrataci. Přednačítání se rozhoduje až později, v době nečinnosti
// prohlížeče, takže se žádný požadavek neodešle. Podrobnosti a měření: docs/ARCHITECTURE.md,
// oddíl Přednačítání odkazů. Vazbu na Vinext hlídá tests/prefetch.test.mjs.
export function LinkPrefetchOff() {
  useEffect(() => {
    (window as unknown as Record<string, unknown>).__VINEXT_LINK_PREFETCH_ROUTES__ = undefined;
  }, []);

  return null;
}
