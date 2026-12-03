# Albert David — Portfolio

Personal portfolio of Albert David, full stack developer based in Yogyakarta, Indonesia.

Built with Next.js 16 (App Router), React 19, TypeScript and Tailwind CSS v4. Fully static: every page is prerendered at build time, with no server-side code. No animation, carousel or lightbox libraries; motion is CSS plus one IntersectionObserver, sliders use CSS scroll-snap, and dialogs are native `<dialog>`.

## Getting started

Requires Node.js 20.9 or later.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Scripts

| Script                 | What it does                                                            |
| ---------------------- | ----------------------------------------------------------------------- |
| `npm run dev`          | Start the dev server                                                    |
| `npm run build`        | Production build for a Node host (e.g. Vercel), with image optimisation |
| `npm run build:static` | Static export to `out/` for any static host (e.g. GitHub Pages)         |
| `npm start`            | Serve the output of `npm run build`                                     |
| `npm run typecheck`    | Generate route types, then type-check with `tsc`                        |
| `npm run lint`         | Lint with ESLint, including the full `jsx-a11y` recommended rules       |
| `npm run format`       | Format with Prettier and sort Tailwind classes                          |

Before merging, `typecheck`, `lint`, `build` and `build:static` should all pass.

## Project structure

```
src/
  app/                 routes, layout, metadata routes (OG images, sitemap, robots),
                       global styles and design tokens (globals.css)
  components/
    layout/            header, mobile menu, footer, back-to-top
    sections/          page sections (Server Components)
    ui/                primitives; the few client components live here
    icons/             inline brand marks + icon maps
  content/             all site copy and image metadata, typed
  lib/                 metadata, JSON-LD, OG card and motion helpers
public/
  images/              photos, project screenshots, logos
docs/                  migration plan and notes from the previous site
```

## Editing content

All text and image references live in `src/content/` — never in JSX.

- **Add a project:** add an entry to `src/content/projects.ts` (screenshots in `public/images/projects/<slug>/`, and add the slug to `ProjectSlug` in `types.ts`). The works page, detail page, prev/next links, OG card and sitemap all follow automatically.
- **Images** need a real `alt`, plus the file's `width` and `height`.
- **Colours, type scale and spacing** are tokens in the `@theme` block of `src/app/globals.css`. The contrast ratios of the colour pairs are noted there; keep text at 4.5:1 or above if you retune them.

## Deploying

The production origin `https://albertdavid.my.id` is the default in `src/content/site.ts`; canonical URLs, Open Graph images, JSON-LD and the sitemap use it. Set `NEXT_PUBLIC_SITE_URL` only to override it, for example on a preview host.

- **Vercel or any Node host:** `npm run build`.
- **GitHub Pages or another static host:** `npm run build:static` and publish `out/`. For a project page served under a sub-path (`username.github.io/repo-name`), uncomment `basePath` in `next.config.ts`.

On a static host, two things work differently:

- Images are served at their original size (no on-the-fly resizing). The screenshots are already ≤1600 px, so this is acceptable.
- The generated social cards are written as `out/opengraph-image` and `out/works/<slug>/opengraph-image` — valid PNGs, but **without a file extension**. Hosts that pick the `Content-Type` from the extension (GitHub Pages does) will serve them as `application/octet-stream`, and some link previews may not show the image. If that matters, serve those paths as `image/png` via your host's header rules, or deploy to a Node host.
