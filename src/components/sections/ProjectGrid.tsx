import { clsx } from "clsx";
import { PeriodRange } from "@/components/ui/PeriodRange";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { Reveal } from "@/components/ui/Reveal";
import { projectCopy } from "@/content/copy";
import type { Project } from "@/content/types";

interface ProjectGridProps {
  projects: readonly Project[];
  headingLevel?: 2 | 3;
  /** The first card is in the first screen (the works page). */
  eagerFirst?: boolean;
  /** "center" puts an odd last card in the middle; "start" keeps it left. */
  align?: "center" | "start";
  /** Show each project's period from the CV under its card. */
  showPeriod?: boolean;
}

/** Two-up project cards, an odd last one centred, as on the old site. */
export function ProjectGrid({
  projects,
  headingLevel,
  eagerFirst = false,
  align = "center",
  showPeriod = false,
}: ProjectGridProps) {
  return (
    <ul
      className={clsx(
        "flex flex-wrap gap-8",
        align === "center" && "justify-center",
      )}
    >
      {projects.map((project, i) => (
        <li key={project.slug} className="w-full md:w-[calc(50%-1rem)]">
          <Reveal delay={(i % 2) * 100}>
            <ProjectCard
              project={project}
              headingLevel={headingLevel}
              eager={eagerFirst && i === 0}
              placeholderLabel={projectCopy.comingSoon}
              footer={
                showPeriod && (
                  <PeriodRange
                    start={project.period.start}
                    end={project.period.end}
                    presentLabel={projectCopy.present}
                    className="mt-3 text-sm font-medium text-ink-muted"
                  />
                )
              }
            />
          </Reveal>
        </li>
      ))}
    </ul>
  );
}
