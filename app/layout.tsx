import type { Metadata, Viewport } from "next";
import "katex/dist/katex-swap.min.css";
import "./globals.css";
import { LinkPrefetchOff } from "./components/LinkPrefetchOff";
import { SiteFooter } from "./components/SiteFooter";
import { SiteHeader } from "./components/SiteHeader";
import { WideContent } from "./components/WideContent";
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

// Barva lišty prohlížeče odpovídá pozadí stránky (--paper) ve světlé i tmavé sadě v app/globals.css.
export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f6f6f1" },
    { media: "(prefers-color-scheme: dark)", color: "#121c1d" },
  ],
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
        <WideContent />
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
