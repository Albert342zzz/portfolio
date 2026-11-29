import type { MetadataRoute } from "next";
import { projects } from "@/content/projects";
import { site } from "@/content/site";

// Required by `output: "export"` for metadata routes; harmless on a Node host.
export const dynamic = "force-static";

// The static export runs with trailingSlash (see next.config.ts), and Next adds
// the slash to canonical URLs there; match it so sitemap and canonical agree.
const trailingSlash = process.env.NEXT_STATIC_EXPORT === "1";

// No lastModified: there is no honest per-page date to give, and a build
// timestamp would claim every page changed on every deploy.
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/about",
    "/works",
    ...projects.map((project) => `/works/${project.slug}`),
  ];

  return paths.map((path) => ({
    url: new URL(
      trailingSlash && path !== "/" ? `${path}/` : path,
      site.url,
    ).toString(),
    changeFrequency: "monthly",
    priority: path === "/" ? 1 : 0.7,
  }));
}
