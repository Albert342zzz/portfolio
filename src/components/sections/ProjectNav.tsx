import { ChevronLeft, ChevronRight, LayoutGrid } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { projectCopy } from "@/content/copy";
import { adjacentProjects } from "@/content/projects";
import type { Project, ProjectSlug } from "@/content/types";

const linkClass =
  "flex min-h-11 items-center gap-3 rounded-md transition-colors hover:text-accent";

/** Title and role: two projects share a title, so the role is always included. */
function ProjectName({ project }: { project: Project }) {
  return (
    <span className="hidden text-sm text-ink-muted md:block">
      {project.title}, {project.roleLabel}
    </span>
  );
}

/**
 * The old bar: previous, grid icon to all works, next. Derived from `order`
 * with wrap-around (the old site had a blank "Next" on one page and no
 * "Previous" on another), and the project's name is new. Below md there is no
 * room for the names, so there they go to assistive tech only, via aria-label.
 */
export function ProjectNav({ slug }: { slug: ProjectSlug }) {
  const { prev, next } = adjacentProjects(slug);
  const nameOf = (label: string, project: Project) =>
    `${label}: ${project.title}, ${project.roleLabel}`;

  return (
    <nav
      aria-label={projectCopy.navLabel}
      className="mb-16 border-y border-line py-5"
    >
      <Container>
        <ul className="grid grid-cols-[1fr_auto_1fr] items-center gap-4">
          <li>
            <Link
              href={`/works/${prev.slug}`}
              aria-label={nameOf(projectCopy.prev, prev)}
              className={linkClass}
            >
              <ChevronLeft aria-hidden className="size-6 shrink-0" />
              <span>
                <span className="block font-medium">{projectCopy.prev}</span>
                <ProjectName project={prev} />
              </span>
            </Link>
          </li>
          <li>
            <Link
              href="/works"
              aria-label={projectCopy.backToAll}
              className="grid size-11 place-items-center rounded-md transition-colors hover:text-accent"
            >
              <LayoutGrid aria-hidden className="size-6" />
            </Link>
          </li>
          <li>
            <Link
              href={`/works/${next.slug}`}
              aria-label={nameOf(projectCopy.next, next)}
              className={`${linkClass} justify-end text-right`}
            >
              <span>
                <span className="block font-medium">{projectCopy.next}</span>
                <ProjectName project={next} />
              </span>
              <ChevronRight aria-hidden className="size-6 shrink-0" />
            </Link>
          </li>
        </ul>
      </Container>
    </nav>
  );
}
