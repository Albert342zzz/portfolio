import { clsx } from "clsx";
import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/content/types";

// 1 column below md, 2 from md, 3 from lg; capped by the 72rem container minus gutters and gaps.
const gridSizes =
  "(min-width: 1152px) 341px, (min-width: 1024px) 30vw, (min-width: 768px) 46vw, 92vw";

interface ProjectCardProps {
  project: Project;
  /**
   * `stacked`: cover, then title, role and summary below it.
   * `overlay`: the old site's card — title and role printed over the blank top
   * band every cover has, no summary. Needs a card at least ~320px wide.
   */
  variant?: "stacked" | "overlay";
  /** 2 when the cards sit directly under the page <h1>, 3 under a section <h2>. */
  headingLevel?: 2 | 3;
  /** `sizes` for the cover. The default matches the 1/2/3-column project grid. */
  sizes?: string;
}

/**
 * One project, linking to its page. The whole card is clickable via a stretched
 * link (the ::after of the title link covers the card), so there is still
 * exactly one link per card, and its focus ring outlines the whole card. The
 * role sits inside the link: two cards share the title "Central Asia Raya",
 * and the role is what tells them apart for screen readers.
 */
export function ProjectCard({
  project,
  variant = "stacked",
  headingLevel = 3,
  sizes = gridSizes,
}: ProjectCardProps) {
  const Heading = headingLevel === 2 ? "h2" : "h3";
  const overlay = variant === "overlay";

  return (
    <article
      className={clsx(
        "group relative",
        overlay &&
          "transition-transform duration-300 ease-out-expo hover:-translate-y-1",
      )}
    >
      <div
        className={clsx(
          "overflow-hidden bg-surface-alt",
          overlay ? "rounded-xl" : "rounded-2xl border border-line",
        )}
      >
        <Image
          src={project.cover.src}
          alt={project.cover.alt}
          width={project.cover.width}
          height={project.cover.height}
          sizes={sizes}
          className={clsx(
            "h-auto w-full",
            !overlay &&
              "transition-transform duration-700 ease-out-expo group-hover:scale-[1.03]",
          )}
        />
      </div>
      <Heading
        className={clsx(
          overlay
            ? "absolute inset-x-0 top-0 px-5 pt-4 sm:px-10 sm:pt-7"
            : "mt-6",
        )}
      >
        <Link
          href={`/works/${project.slug}`}
          className={clsx(
            "flex flex-col after:absolute after:inset-0 focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-accent",
            overlay ? "after:rounded-xl" : "gap-1 after:rounded-2xl",
          )}
        >
          <span
            className={clsx(
              overlay
                ? "text-lg font-bold sm:text-2xl"
                : "text-xl font-medium transition-colors group-hover:text-accent",
            )}
          >
            {project.title}
          </span>
          <span
            className={clsx(
              overlay
                ? "text-sm font-semibold sm:text-lg"
                : "text-sm font-normal text-ink-muted",
            )}
          >
            {project.roleLabel}
          </span>
        </Link>
      </Heading>
      {!overlay && (
        <p className="mt-3 text-sm/relaxed text-ink-muted">{project.summary}</p>
      )}
    </article>
  );
}
