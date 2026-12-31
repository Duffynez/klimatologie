import type { Metadata } from "next";

// Společný základ metadat. Vinext 0.0.50 skládá metadata layoutu a stránky po celých klíčích:
// objekt `openGraph`, `twitter` nebo `alternates` ze stránky nahradí stejnojmenný objekt
// z layoutu celý, nic se z něj nedědí. Každá stránka proto dostává úplný objekt z `pageMetadata`.

export const siteUrl = "https://klimatologie.eu";
export const siteName = "Klimatologie.eu";
export const siteSlogan = "Klima, které můžete zkoumat sami.";
export const defaultTitle = `${siteName} | ${siteSlogan}`;
export const defaultDescription = "Český rozcestník k datům, metodám a původním zdrojům o klimatu.";

// Výchozí obrázek náhledu při sdílení, 1200 × 630 px pro kartu summary_large_image.
export const shareImage = {
  url: "/og.jpg",
  width: 1200,
  height: 630,
  type: "image/jpeg",
  alt: "Klimatologie.eu. Klima, které můžete zkoumat sami. Vpravo Země při pohledu z vesmíru.",
};

type PageMetadataInput = {
  /** Titulek bez přípony webu. Když chybí, stránka použije výchozí titulek webu (jen úvodní stránka). */
  title?: string;
  /** Popis stránky. Když chybí, použije se výchozí popis webu (jen úvodní stránka). */
  description?: string;
  /** Kanonická cesta stránky na webu, například "/pozorovani/globalni-teplota/". */
  path: string;
  /** Článek dostane og:type article, rozcestníky a přehledy zůstávají website. */
  type?: "website" | "article";
};

/** Cesta s úvodním i koncovým lomítkem, jak ji vydává statický export. */
export function canonicalPath(path: string) {
  const trimmed = path.replace(/^\/+|\/+$/g, "");
  return trimmed ? `/${trimmed}/` : "/";
}

/**
 * Úplná metadata jedné stránky: titulek, popis, kanonická adresa, Open Graph a karta pro sítě.
 * Náhled při sdílení má stejný název a popis jako stránka sama.
 */
export function pageMetadata({ title, description, path, type = "website" }: PageMetadataInput): Metadata {
  const url = canonicalPath(path);
  const shareTitle = title ?? defaultTitle;
  const shareDescription = description ?? defaultDescription;

  return {
    ...(title ? { title } : {}),
    ...(description ? { description } : {}),
    alternates: { canonical: url },
    openGraph: {
      title: shareTitle,
      description: shareDescription,
      url,
      siteName,
      locale: "cs_CZ",
      type,
      images: [shareImage],
    },
    twitter: {
      card: "summary_large_image",
      title: shareTitle,
      description: shareDescription,
      images: [shareImage],
    },
  };
}
