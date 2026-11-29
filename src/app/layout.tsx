import type { Metadata } from "next";
import { Geist, Instrument_Serif } from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import { GoToTop } from "@/components/layout/GoToTop";
import { Header } from "@/components/layout/Header";
import { layoutCopy } from "@/content/copy";
import { site } from "@/content/site";
import { skillGroups } from "@/content/skills";
import { personJsonLd, serializeJsonLd } from "@/lib/jsonld";
import "./globals.css";

const sans = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
  display: "swap",
});

const display = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

// Site-wide defaults. Pages override title/description/canonical/openGraph via
// lib/metadata.ts; the OG image comes from app/opengraph-image.tsx.
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} · ${site.role}`,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  keywords: [site.role, ...skillGroups.flatMap((group) => group.items)],
  authors: [{ name: site.name, url: "/" }],
  creator: site.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: site.name,
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${sans.variable} ${display.variable}`}>
      {/* id="top" is the GoToTop link target. */}
      <body id="top" className="flex min-h-dvh flex-col">
        <a
          href="#main"
          className="sr-only rounded-full bg-ink px-5 py-3 text-sm font-medium text-surface focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50"
        >
          {layoutCopy.skipToContent}
        </a>
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <GoToTop label={layoutCopy.backToTop} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(personJsonLd()) }}
        />
      </body>
    </html>
  );
}
