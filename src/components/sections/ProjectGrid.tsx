import { ProjectCard } from "@/components/ui/ProjectCard";
import { Reveal } from "@/components/ui/Reveal";
import type { Project } from "@/content/types";

interface ProjectGridProps {
  projects: readonly Project[];
  headingLevel?: 2 | 3;
  /** The first card is in the first screen (the works page). */
  eagerFirst?: boolean;
}

/** Two-up project cards, an odd last one centred, as on the old site. */
export function ProjectGrid({
  projects,
  headingLevel,
  eagerFirst = false,
}: ProjectGridProps) {
  return (
    <ul className="flex flex-wrap justify-center gap-8">
      {projects.map((project, i) => (
        <li key={project.slug} className="w-full md:w-[calc(50%-1rem)]">
          <Reveal delay={(i % 2) * 100}>
            <ProjectCard
              project={project}
              headingLevel={headingLevel}
              eager={eagerFirst && i === 0}
            />
          </Reveal>
        </li>
      ))}
    </ul>
  );
}
