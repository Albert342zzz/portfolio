import type { ImageAsset, SkillGroup } from "./types";

// Groups in the owner's chosen order (Dec 2026): AI, languages and frontend on
// the first row, then backend, database, architecture and tools. Inside each
// group the skill they know best comes first, as in their CV. PostgreSQL and Grok are the owner's own additions
// to the CV list, so they go last in their groups. No percentages: an owner
// decision since the migration.
//
// The icons are drawn for this site in the style of the service icons (dark
// outline, pastel fills); they are not template assets. 64px viewBox, shown at
// 52px.
const icon = (file: string, alt: string): ImageAsset => ({
  src: `/images/skills/${file}`,
  alt,
  width: 64,
  height: 64,
});

export const skillGroups: SkillGroup[] = [
  {
    label: "AI",
    icon: icon("ai.svg", "Chat bubble with sparkles"),
    items: ["Claude Code", "Claude", "ChatGPT", "Gemini", "Grok"],
  },
  {
    label: "Programming Languages",
    icon: icon("languages.svg", "Code window with angle brackets"),
    items: ["Dart", "TypeScript", "JavaScript", "C", "Java"],
  },
  {
    label: "Frontend",
    icon: icon("frontend.svg", "Monitor showing a page layout and a cursor"),
    items: [
      "Flutter",
      "Next.js",
      "React",
      "HTML",
      "CSS",
      "Bootstrap",
      "Vue.js",
      "Angular",
    ],
  },
  {
    label: "Backend",
    icon: icon("backend.svg", "Stack of three servers"),
    items: ["Laravel", "Spring Boot", "REST API", "Prisma ORM"],
  },
  {
    label: "Database",
    icon: icon("database.svg", "Database cylinder"),
    items: ["Microsoft SQL Server", "MySQL", "PostgreSQL"],
  },
  {
    label: "Architecture",
    icon: icon("architecture.svg", "Diagram of one box linked to three"),
    items: ["MVVM", "MVC"],
  },
  {
    label: "Tools",
    icon: icon("tools.svg", "Toolbox"),
    items: ["Git", "GitHub", "GitLab", "Postman"],
  },
];
