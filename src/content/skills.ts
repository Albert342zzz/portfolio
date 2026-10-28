import type { SkillGroup } from "./types";

// Replaces the old 8 self-rated percentage bars (Flutter Dart 85, REST API 85,
// MySQL 80, Java 75, HTML and CSS 75, Vue.js 70, Angular.js 70,
// TypeScript and JavaScript 70) — an intentional content change agreed with the
// owner. Groups are completed with tech already named in the project
// descriptions (Spring Boot, Laravel, SQL Server, Selenium, Appium).
export const skillGroups: SkillGroup[] = [
  { label: "Mobile", items: ["Flutter", "Dart"] },
  { label: "Backend", items: ["Java", "Spring Boot", "Laravel", "REST API"] },
  {
    label: "Frontend",
    items: ["TypeScript", "JavaScript", "Angular", "Vue.js", "HTML", "CSS"],
  },
  { label: "Database", items: ["MySQL", "Microsoft SQL Server"] },
  { label: "Testing", items: ["Selenium", "Appium"] },
];
