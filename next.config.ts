import type { NextConfig } from "next";

// Deploy target is deliberately undecided. `npm run build` targets any Node host
// (Vercel etc.) with full next/image optimisation; `npm run build:static` emits a
// plain `out/` folder for GitHub Pages / S3. Keep the site free of server-only
// features (redirects, rewrites, headers, request-reading route handlers) so both
// keep working.
const isStaticExport = process.env.NEXT_STATIC_EXPORT === "1";

const nextConfig: NextConfig = {
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  ...(isStaticExport && {
    output: "export",
    images: { unoptimized: true },
    trailingSlash: true, // GitHub Pages serves /works/car/index.html
    // basePath: "/repo-name", // only for a GitHub *project* page (user.github.io/repo-name)
  }),
};

export default nextConfig;
