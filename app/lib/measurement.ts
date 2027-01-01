// Měření vlastních událostí: kliknutí na zdroj, otevření zdroje nebo dat a hledání bez výsledku.
//
// Cloudflare Web Analytics počítá jen zobrazení stránek, vlastní události ani dotazy v adrese
// nezaznamenává. Události se proto posílají samostatně jako požadavek na obrázek 1 × 1 px
// na adresu `eventEndpoint`. Dokud je adresa prázdná, neposílá se nic.
//
// S událostí neodchází žádný údaj o čtenáři: žádný identifikátor, cookie, velikost obrazovky
// ani odkazující stránka. Posílá se jen název události a adresa stránky webu, na které vznikla.
// Čtenář se zapnutým Do Not Track nebo Global Privacy Control se neměří vůbec.

/**
 * Adresa pro příjem událostí ve tvaru `https://KOD.goatcounter.com/count`.
 * Prázdná hodnota měření vypíná.
 */
export const eventEndpoint = "https://klimatologie.goatcounter.com/count";

export type MeasuredEvent = {
  /** Název události, například `citace/DOI_10_1029_2010GL045777`. */
  name: string;
};

const dataExtensions = /\.(csv|tsv|txt|json|geojson|py|mjs|md|dat|nc|tif|gz|zip|xlsx|raw|inv|dly|pdf|vtt|\d{4}|\d{2}c)$/i;

/** Nejdelší zaznamenaný dotaz. Delší text se neposílá, nebývá to hledaný pojem. */
export const longestMeasuredQuery = 60;

/**
 * Událost pro kliknutí na odkaz, nebo `null`, když se odkaz neměří.
 * `href` je adresa odkazu, `pagePath` cesta stránky, `sourceId` ID karty zdroje, ve které odkaz leží.
 */
export function linkEvent(href: string, pagePath: string, sourceId?: string): MeasuredEvent | null {
  let url: URL;
  try {
    url = new URL(href, "https://klimatologie.eu" + pagePath);
  } catch {
    return null;
  }
  const internal = url.origin === "https://klimatologie.eu";

  // Odkaz z textu na kartu zdroje.
  if (internal && url.pathname === "/zdroje/" && url.hash.length > 1 && pagePath !== "/zdroje/") {
    return { name: "citace/" + decodeURIComponent(url.hash.slice(1)) };
  }
  // Otevření studie, dat nebo archivní kopie z karty zdroje.
  if (sourceId && !internal) return { name: "zdroj-otevren/" + sourceId };
  // Soubor s daty, skriptem nebo podklady.
  if (internal && /^\/(data|media)\//.test(url.pathname) && dataExtensions.test(url.pathname)) {
    return { name: "data" + url.pathname };
  }
  return null;
}

/**
 * Událost pro hledání bez výsledku, nebo `null`, když se dotaz nemá zaznamenat.
 * Dotaz se zmenší na malá písmena a zbaví nadbytečných mezer. Text, který vypadá jako
 * osobní údaj (e-mail, dlouhé číslo), se neposílá.
 */
export function emptySearchEvent(query: string, where: "web" | "zdroje"): MeasuredEvent | null {
  const text = query.normalize("NFC").toLowerCase().replace(/\s+/g, " ").trim();
  if (text.length < 3 || text.length > longestMeasuredQuery) return null;
  if (/@/.test(text) || /\d{6,}/.test(text.replace(/[\s.\-/]/g, ""))) return null;
  return { name: `hledani-bez-vysledku/${where}/${text}` };
}

/** Adresa požadavku, kterým se událost odešle. */
export function eventRequestUrl(endpoint: string, event: MeasuredEvent, pagePath: string) {
  const params = new URLSearchParams({ p: event.name, e: "true", t: pagePath });
  return `${endpoint}?${params.toString()}`;
}
