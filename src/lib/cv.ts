import { readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { site } from "@/content/site";

/**
 * Where the "Download CV" button points. Read at build time (and on every
 * request in dev), so updating the CV needs no code change:
 *
 *   1. Put the new PDF in `public/cv/`, with the date in its name, e.g.
 *      `albert-david-cv-2026-12.pdf`. A new name each time also stops browsers
 *      and CDNs from serving the old file.
 *   2. Delete the old PDF (or keep it; the newest name wins).
 *   3. Build and deploy as usual.
 *
 * The newest PDF is the last one by file name, which is why the date goes in
 * it (YYYY-MM sorts correctly). It downloads as "Albert-David-CV.pdf" whatever
 * the file is called. With no PDF in the folder the button falls back to
 * `site.cvUrl` (Google Drive), so it never points at a missing file.
 *
 * Server only: it reads the file system. Import it from Server Components.
 */
export type CvLink =
  | { kind: "pdf"; href: string; fileName: string; sizeKb: number }
  | { kind: "external"; href: string };

const folder = "cv";

export function cvLink(): CvLink {
  const dir = join(process.cwd(), "public", folder);
  let pdfs: string[] = [];
  try {
    pdfs = readdirSync(dir)
      .filter((name) => name.toLowerCase().endsWith(".pdf"))
      .sort();
  } catch {
    // No public/cv folder yet: use the Drive link.
  }
  const newest = pdfs.at(-1);
  if (!newest) return { kind: "external", href: site.cvUrl };

  return {
    kind: "pdf",
    href: `/${folder}/${encodeURIComponent(newest)}`,
    fileName: `${site.name.replace(/\s+/g, "-")}-CV.pdf`,
    sizeKb: Math.max(1, Math.round(statSync(join(dir, newest)).size / 1024)),
  };
}
