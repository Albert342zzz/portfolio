import { ProjectGrid } from "@/components/sections/ProjectGrid";
import type { Project } from "@/content/types";

interface ProjectTimelineProps {
  /** Already newest first (content/projects.ts sorts them). */
  projects: readonly Project[];
}

/** Consecutive projects with the same start year, keeping their order. */
function groupByStartYear(projects: readonly Project[]) {
  const groups: { year: string; projects: Project[] }[] = [];
  for (const project of projects) {
    const year = project.period.start.slice(0, 4);
    const last = groups.at(-1);
    if (last?.year === year) last.projects.push(project);
    else groups.push({ year, projects: [project] });
  }
  return groups;
}

/*
 * The dot that marks a year on the line: 16px, centred on the 2px border. On
 * phones it sits on the year, from lg on the cards column (the year has left
 * the line by then). Written out twice because Tailwind only generates class
 * names that appear whole in the source.
 */
const dotPhone =
  "before:absolute before:top-5 before:-left-[9px] before:size-4 before:-translate-y-1/2 before:rounded-full before:bg-accent before:ring-4 before:ring-surface-alt lg:before:hidden";
const dotWide =
  "lg:before:absolute lg:before:top-6 lg:before:-left-[9px] lg:before:size-4 lg:before:-translate-y-1/2 lg:before:rounded-full lg:before:bg-accent lg:before:ring-4 lg:before:ring-surface-alt";

/**
 * Works page: the projects on a vertical line, grouped under the year each one
 * started (from the CV), newest at the top. Each year is an <h2>, so the cards
 * below it use <h3>. On phones the year sits on the line above its cards; from
 * lg it moves into a column to the left of the line.
 */
export function ProjectTimeline({ projects }: ProjectTimelineProps) {
  const groups = groupByStartYear(projects);

  return (
    <ol>
      {groups.map((group, gi) => {
        const last = gi === groups.length - 1;
        return (
          <li key={group.year} className="lg:grid lg:grid-cols-[8rem_1fr]">
            <h2
              className={`relative ml-2 border-l-2 border-line pb-6 pl-6 text-4xl/10 font-bold sm:pl-10 lg:ml-0 lg:border-0 lg:pr-10 lg:pb-0 lg:pl-0 lg:text-right lg:text-5xl/12 ${dotPhone}`}
            >
              <span className="text-gradient-spectrum">{group.year}</span>
            </h2>
            <div
              className={`relative ml-2 border-l-2 border-line pl-6 sm:pl-10 lg:ml-0 lg:pl-12 ${last ? "pb-2" : "pb-16 lg:pb-20"} ${dotWide}`}
            >
              <ProjectGrid
                projects={group.projects}
                headingLevel={3}
                eagerFirst={gi === 0}
                align="start"
                showPeriod
              />
            </div>
          </li>
        );
      })}
    </ol>
  );
}
