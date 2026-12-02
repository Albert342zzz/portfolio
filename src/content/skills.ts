import type { SkillGroup } from "./types";

// Replaces the old 8 self-rated percentage bars (Flutter Dart 85, REST API 85,
// MySQL 80, Java 75, HTML and CSS 75, Vue.js 70, Angular.js 70,
// TypeScript and JavaScript 70) — an intentional content change agreed with the
// owner. Groups are completed with tech named in the project descriptions
// (Spring Boot, Laravel, SQL Server, Selenium, Appium) and in the owner's CV
// (React, Next.js, PostgreSQL, the AI tools).
export const skillGroups: SkillGroup[] = [
  { label: "Mobile", items: ["Flutter", "Dart"] },
  { label: "Backend", items: ["Java", "Spring Boot", "Laravel", "REST API"] },
  {
    label: "Frontend",
    items: [
      "TypeScript",
      "JavaScript",
      "React",
      "Next.js",
      "Angular",
      "Vue.js",
      "HTML",
      "CSS",
    ],
  },
  {
    label: "Database",
    items: ["PostgreSQL", "MySQL", "Microsoft SQL Server"],
  },
  { label: "Testing", items: ["Selenium", "Appium"] },
  {
    label: "AI",
    items: ["Claude", "Claude Code", "ChatGPT", "Gemini", "Grok"],
  },
];
