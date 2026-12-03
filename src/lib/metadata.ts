import type { Metadata } from "next";
import { site } from "@/content/site";

interface PageMetadataInput {
  /** Omit on the home page to use the root layout's default title. */
  title?: string;
  description: string;
  /** Route path, e.g. "/works/car". Resolved against metadataBase. */
  path: string;
}

/**
 * Per-page metadata with a canonical URL and a full Open Graph block. Next
 * merges metadata shallowly, so a page that sets `openGraph` at all replaces
 * the layout's whole object; building it here keeps siteName/locale/type on
 * every page. OG images come from the opengraph-image files, not from here.
 */
export function pageMetadata({
  title,
  description,
  path,
}: PageMetadataInput): Metadata {
  const fullTitle = title
    ? `${title} · ${site.name}`
    : `${site.name} · ${site.headline}`;

  return {
    // Leave the key out entirely without a title: `title: undefined` would
    // erase the layout's default instead of inheriting it.
    ...(title && { title }),
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "en_US",
      siteName: site.name,
      url: path,
      title: fullTitle,
      description,
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
    },
  };
}
