import { site } from "@/content/site";
import { ogSize, renderOgCard } from "@/lib/og";

// Site-wide social card, inherited by every route without its own.
// Rendered to a PNG at build time, so it works in the static export too.
export const alt = `${site.name}, ${site.role} based in ${site.location}`;
export const size = ogSize;
export const contentType = "image/png";
// Required by `output: "export"` for metadata routes; harmless on a Node host.
export const dynamic = "force-static";

export default function Image() {
  return renderOgCard({ eyebrow: site.location, title: site.role });
}
