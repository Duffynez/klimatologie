import type { Metadata } from "next";
import "katex/dist/katex-swap.min.css";
import "./globals.css";
import { LinkPrefetchOff } from "./components/LinkPrefetchOff";
import { SiteFooter } from "./components/SiteFooter";
import { SiteHeader } from "./components/SiteHeader";
import { defaultDescription, defaultTitle, shareImage, siteName, siteSlogan, siteUrl } from "./lib/pageMetadata";

// Výchozí metadata. Stránky je nahrazují úplným objektem z `pageMetadata` (app/lib/pageMetadata.ts).
// Kanonická adresa ani og:url tu záměrně nejsou: zdědila by je stránka 404 a každá stránka bez vlastních metadat.
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: defaultTitle,
    template: `%s | ${siteName}`,
  },
  description: defaultDescription,
  openGraph: {
    title: siteName,
    description: siteSlogan,
    siteName,
    locale: "cs_CZ",
    type: "website",
    images: [shareImage],
  },
  twitter: {
    card: "summary_large_image",
    title: siteName,
    description: siteSlogan,
    images: [shareImage],
  },
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="cs">
      <body>
        <a className="skip-link" href="#obsah">Přeskočit na obsah</a>
        <SiteHeader />
        <main id="obsah" tabIndex={-1}>{children}</main>
        <SiteFooter />
        <LinkPrefetchOff />
        <script
          type="module"
          defer
          src="https://static.cloudflareinsights.com/beacon.min.js"
          data-cf-beacon='{"token":"5e5e8b07ed9f445d82e999e0de1c8f65"}'
        />
      </body>
    </html>
  );
}
