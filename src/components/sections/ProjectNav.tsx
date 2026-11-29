import { ArrowLeft, ArrowRight } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { projectCopy } from "@/content/copy";
import { adjacentProjects } from "@/content/projects";
import type { Project, ProjectSlug } from "@/content/types";

const linkClass =
  "group flex flex-col gap-2 rounded-2xl border border-line bg-surface p-6 transition-colors hover:border-ink sm:p-8";

function ProjectLabel({ project }: { project: Project }) {
  return (
    <>
      <span className="text-lg font-medium transition-colors group-hover:text-accent">
        {project.title}
      </span>
      <span className="text-sm text-ink-muted">{project.roleLabel}</span>
    </>
  );
}

/**
 * Previous / next project, derived from `order` with wrap-around (the old site
 * had a blank "Next" on one page and no "Previous" on another).
 */
export function ProjectNav({ slug }: { slug: ProjectSlug }) {
  const { prev, next } = adjacentProjects(slug);

  return (
    <nav
      aria-label={projectCopy.navLabel}
      className="border-t border-line bg-surface-alt py-section"
    >
      <Container>
        <ul className="grid gap-4 sm:grid-cols-2">
          <li>
            <Link href={`/works/${prev.slug}`} className={linkClass}>
              <span className="flex items-center gap-2 text-sm font-medium text-ink-muted">
                <ArrowLeft aria-hidden className="size-4" />
                {projectCopy.prev}
              </span>
              <ProjectLabel project={prev} />
            </Link>
          </li>
          <li>
            <Link
              href={`/works/${next.slug}`}
              className={`${linkClass} sm:items-end sm:text-right`}
            >
              <span className="flex items-center gap-2 text-sm font-medium text-ink-muted">
                {projectCopy.next}
                <ArrowRight aria-hidden className="size-4" />
              </span>
              <ProjectLabel project={next} />
            </Link>
          </li>
        </ul>
        <p className="mt-10 text-center">
          <Link
            href="/works"
            className="text-sm font-medium underline decoration-line underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
          >
            {projectCopy.backToAll}
          </Link>
        </p>
      </Container>
    </nav>
  );
}
