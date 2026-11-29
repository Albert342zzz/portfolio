import { ArrowUpRight } from "lucide-react";
import { ButtonAnchor } from "@/components/ui/Button";
import { Tag } from "@/components/ui/Tag";
import { projectCopy } from "@/content/copy";
import type { Project } from "@/content/types";

/** Client / created by / completed on / skills, plus the live-site link. */
export function ProjectMeta({ project }: { project: Project }) {
  const rows = [
    { label: projectCopy.client, value: project.client },
    { label: projectCopy.createdBy, value: project.createdBy },
    { label: projectCopy.completedOn, value: project.completedOn },
  ];

  return (
    <div>
      <dl className="divide-y divide-line border-y border-line text-sm">
        {rows.map((row) => (
          <div key={row.label} className="grid grid-cols-[8rem_1fr] gap-4 py-4">
            <dt className="text-ink-muted">{row.label}</dt>
            <dd>{row.value}</dd>
          </div>
        ))}
        <div className="grid grid-cols-[8rem_1fr] gap-4 py-4">
          <dt className="text-ink-muted">{projectCopy.skills}</dt>
          <dd>
            <ul className="flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <li key={tech}>
                  <Tag>{tech}</Tag>
                </li>
              ))}
            </ul>
          </dd>
        </div>
      </dl>
      {project.liveUrl && (
        <ButtonAnchor
          href={project.liveUrl}
          variant="secondary"
          className="mt-8"
        >
          {projectCopy.visit}
          <ArrowUpRight aria-hidden />
        </ButtonAnchor>
      )}
    </div>
  );
}
