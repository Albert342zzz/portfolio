import { ArrowUpRight, ImageIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import type { Project } from "@/content/types";

// ProjectGrid: two columns from md, capped by the 72rem container minus gutters and gap.
const sizes = "(min-width: 1152px) 528px, (min-width: 768px) 46vw, 92vw";

interface ProjectCardProps {
  project: Project;
  /** 2 when the cards sit directly under the page <h1>, 3 under a section <h2>. */
  headingLevel?: 2 | 3;
  /** Fetch the cover early: only for a card that is in the first screen. */
  eager?: boolean;
  /** Shown in place of a missing cover. */
  placeholderLabel: string;
  /** Extra line under the cover, e.g. the period on the works timeline. */
  footer?: ReactNode;
}

/**
 * The old site's project card: title and role printed over the blank top band
 * every cover has. That band scales with the card, so the text does too, via
 * container queries rather than the viewport. The whole card is clickable via a
 * stretched link (the ::after of the title link covers the card), so there is
 * still exactly one link per card, and its focus ring outlines the whole card.
 *
 * The title sits on the cover by sharing its grid cell, not by absolute
 * positioning: a positioned heading would become the ::after's containing
 * block and shrink the click area to the title text. Nothing between the link
 * and the <article> may be positioned.
 * The role sits inside the link: two cards share the title "Central Asia Raya",
 * and the role is what tells them apart for screen readers.
 */
export function ProjectCard({
  project,
  headingLevel = 3,
  eager = false,
  placeholderLabel,
  footer,
}: ProjectCardProps) {
  const Heading = headingLevel === 2 ? "h2" : "h3";

  return (
    <article className="group @container relative grid transition-transform duration-300 ease-out-expo hover:-translate-y-1">
      <div className="overflow-hidden rounded-xl bg-surface-alt [grid-area:1/1]">
        {project.cover ? (
          <Image
            src={project.cover.src}
            alt={project.cover.alt}
            width={project.cover.width}
            height={project.cover.height}
            sizes={sizes}
            {...(eager && { fetchPriority: "high", loading: "eager" })}
            className="h-auto w-full"
          />
        ) : (
          // Same shape as the real covers, with the label below the title band.
          <div className="flex aspect-[1502/1080] flex-col items-center justify-end gap-2 bg-tint-sky/60 pb-[18%] text-ink">
            <ImageIcon aria-hidden className="size-6 @md:size-8" />
            <p className="text-sm font-medium @md:text-base">
              {placeholderLabel}
            </p>
          </div>
        )}
      </div>
      <Heading className="self-start px-4 pt-3 [grid-area:1/1] @xs:px-5 @xs:pt-4 @md:px-10 @md:pt-7">
        <Link
          href={`/works/${project.slug}`}
          className="flex flex-col after:absolute after:inset-0 after:rounded-xl focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-accent"
        >
          <span className="text-base/tight font-bold @xs:text-lg/tight @md:text-2xl/tight">
            {project.title}
          </span>
          <span className="text-xs/normal font-semibold @xs:text-sm/normal @md:text-lg/normal">
            {project.roleLabel}
          </span>
        </Link>
      </Heading>
      {footer}
      {/* The old hover badge. Also on keyboard focus; decoration, the link says it all. */}
      <span
        aria-hidden
        className="pointer-events-none absolute top-6 right-6 hidden size-10 -translate-y-2 place-items-center rounded-full bg-ink text-surface opacity-0 transition duration-300 ease-out-expo group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:translate-y-0 group-hover:opacity-100 @md:grid"
      >
        <ArrowUpRight className="size-5" />
      </span>
    </article>
  );
}
