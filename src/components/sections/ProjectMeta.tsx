import { Tag } from "@/components/ui/Tag";
import { projectCopy } from "@/content/copy";
import type { Project } from "@/content/types";

/** Created by / completed on / skills / client, stacked, as on the old site. */
export function ProjectMeta({ project }: { project: Project }) {
  const rows = [
    { label: projectCopy.createdBy, value: project.createdBy },
    { label: projectCopy.completedOn, value: project.completedOn },
    {
      label: projectCopy.skills,
      value: (
        <ul className="mt-1 flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <li key={tech}>
              <Tag>{tech}</Tag>
            </li>
          ))}
        </ul>
      ),
    },
    { label: projectCopy.client, value: project.client },
  ];

  return (
    <dl className="divide-y divide-line">
      {rows.map((row) => (
        <div key={row.label} className="py-4 first:pt-0">
          <dt className="text-lg font-bold">{row.label}</dt>
          <dd className="mt-1 text-ink-muted">{row.value}</dd>
        </div>
      ))}
    </dl>
  );
}
