import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/content/types";

// 1 column below md, 2 from md, 3 from lg; capped by the 72rem container minus gutters and gaps.
const gridSizes =
  "(min-width: 1152px) 341px, (min-width: 1024px) 30vw, (min-width: 768px) 46vw, 92vw";

interface ProjectCardProps {
  project: Project;
  /** 2 when the cards sit directly under the page <h1>, 3 under a section <h2>. */
  headingLevel?: 2 | 3;
  /** `sizes` for the cover. The default matches the 1/2/3-column project grid. */
  sizes?: string;
}

/**
 * Cover, title and summary for one project. The whole card is clickable via a
 * stretched link (the ::after of the title link covers the card), so there is
 * still exactly one link per card, and its focus ring outlines the whole card.
 * The role sits inside the link: two cards share the title "Central Asia Raya",
 * and the role is what tells them apart for screen readers.
 */
export function ProjectCard({
  project,
  headingLevel = 3,
  sizes = gridSizes,
}: ProjectCardProps) {
  const Heading = headingLevel === 2 ? "h2" : "h3";

  return (
    <article className="group relative">
      <div className="overflow-hidden rounded-2xl border border-line bg-surface-alt">
        <Image
          src={project.cover.src}
          alt={project.cover.alt}
          width={project.cover.width}
          height={project.cover.height}
          sizes={sizes}
          className="h-auto w-full transition-transform duration-700 ease-out-expo group-hover:scale-[1.03]"
        />
      </div>
      <Heading className="mt-6">
        <Link
          href={`/works/${project.slug}`}
          className="flex flex-col gap-1 after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-accent"
        >
          <span className="text-xl font-medium transition-colors group-hover:text-accent">
            {project.title}
          </span>
          <span className="text-sm font-normal text-ink-muted">
            {project.roleLabel}
          </span>
        </Link>
      </Heading>
      <p className="mt-3 text-sm/relaxed text-ink-muted">{project.summary}</p>
    </article>
  );
}
