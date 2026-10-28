# Albert David — Portfolio

Personal portfolio of Albert David, full stack developer based in Yogyakarta, Indonesia.

Built with Next.js 16 (App Router), React 19, TypeScript and Tailwind CSS v4. Fully static — every page is prerendered at build time, with no server-side code.

> Work in progress: the content and assets are migrated; the redesigned UI is being built. See [`docs/MIGRATION-PLAN.md`](docs/MIGRATION-PLAN.md).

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
| `npm run typecheck`    | Type-check with `tsc`                                                   |
| `npm run lint`         | Lint with ESLint, including the full `jsx-a11y` recommended rules       |
| `npm run format`       | Format with Prettier and sort Tailwind classes                          |

## Project structure

```
src/
  app/        routes, layout, global styles and design tokens (globals.css)
  content/    all site copy and image metadata, typed — edit text here, not in JSX
public/
  images/     photos, project screenshots, logos
docs/         migration plan and notes from the previous site
```

To add a project, add an entry to `src/content/projects.ts`.

## Deploying

Set `NEXT_PUBLIC_SITE_URL` to the production origin (for example `https://example.com`) so canonical URLs, Open Graph images and the sitemap point at the right host.

- **Vercel or any Node host:** `npm run build`.
- **GitHub Pages or another static host:** `npm run build:static` and publish `out/`. For a project page served under a sub-path (`username.github.io/repo-name`), uncomment `basePath` in `next.config.ts`.
