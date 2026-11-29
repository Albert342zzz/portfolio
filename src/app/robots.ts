import type { MetadataRoute } from "next";
import { site } from "@/content/site";

// Required by `output: "export"` for metadata routes; harmless on a Node host.
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: new URL("/sitemap.xml", site.url).toString(),
  };
}
