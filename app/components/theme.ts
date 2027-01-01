// Volba vzhledu: podle systému, světlý, tmavý.
//
// Tmavou sadu barev zapíná jediný blok @media v app/globals.css. Aby se pravidla nemusela psát
// dvakrát, skript volbu čtenáře provede změnou podmínky toho bloku: „screen“ ho zapne vždy,
// „not all“ nikdy. Bez volby a bez JavaScriptu platí nastavení zařízení.
// Podrobnosti: docs/ARCHITECTURE.md, oddíl Tmavý režim.

export type Theme = "system" | "light" | "dark";

export const themeKey = "klimatologie.vzhled";
export const darkQuery = "screen and (prefers-color-scheme: dark)";
export const themeEvent = "klimatologie:vzhled";

/**
 * Přepne podmínku tmavého bloku. Funkce se do stránky zapisuje také jako text (themeScript),
 * proto nesmí používat nic mimo své parametry.
 */
export function applyTheme(theme: string | null, query: string) {
  const forced = theme === "dark" || theme === "light" ? theme : "";
  const condition = forced === "dark" ? "screen" : forced === "light" ? "not all" : query;
  for (const sheet of document.styleSheets) {
    let rules: CSSRuleList;
    try {
      rules = sheet.cssRules;
    } catch {
      continue;
    }
    for (const rule of rules) {
      if (!(rule instanceof CSSMediaRule)) continue;
      const marked = rule as CSSMediaRule & { darkSet?: boolean };
      if (marked.darkSet || rule.media.mediaText.includes("prefers-color-scheme: dark")) {
        marked.darkSet = true;
        rule.media.mediaText = condition;
      }
    }
  }
  // Barva lišty prohlížeče: při ruční volbě platí jen značka zvoleného vzhledu.
  for (const meta of document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]')) {
    const own = meta.dataset.theme ?? (meta.media.includes("dark") ? "dark" : "light");
    meta.dataset.theme = own;
    meta.media = forced ? (own === forced ? "all" : "not all") : `(prefers-color-scheme: ${own})`;
  }
}

// Skript na začátku <body>: uloženou volbu použije dřív, než se stránka vykreslí.
export const themeScript = `(${applyTheme.toString()})((() => { try { return localStorage.getItem(${JSON.stringify(themeKey)}); } catch { return null; } })(), ${JSON.stringify(darkQuery)});`;
