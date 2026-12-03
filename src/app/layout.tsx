import type { Metadata } from "next";
import { Heebo, PT_Serif } from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import { GoToTop } from "@/components/layout/GoToTop";
import { Header } from "@/components/layout/Header";
import { layoutCopy } from "@/content/copy";
import { site } from "@/content/site";
import { skillGroups } from "@/content/skills";
import { personJsonLd, serializeJsonLd } from "@/lib/jsonld";
import "./globals.css";

// The old site's pair: Heebo for everything, PT Serif for quotes.
// Heebo is a variable font, so every weight from 100 to 900 comes in one file.
const sans = Heebo({
  variable: "--font-heebo",
  subsets: ["latin"],
  display: "swap",
});

const serif = PT_Serif({
  variable: "--font-pt-serif",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

// Site-wide defaults. Pages override title/description/canonical/openGraph via
// lib/metadata.ts; the OG image comes from app/opengraph-image.tsx.
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} · ${site.headline}`,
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
    // data-scroll-behavior: smooth scrolling (globals.css) is for in-page links;
    // this has Next jump straight to the top when the route changes.
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${sans.variable} ${serif.variable}`}
    >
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
