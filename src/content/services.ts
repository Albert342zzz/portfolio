import type { Service } from "./types";

// "The ways I can help you" cards. Each card gets the old site's pastel
// background by position (ServicesGrid); the old mix of template SVG and PNG
// icons is replaced by one lucide set (see ServiceIcon in types.ts).
export const services: Service[] = [
  {
    title: "Software Engineer",
    icon: "layers",
    description:
      "Whole apps, from the screens down to the API and the database. I've used Flutter and Next.js on the front, Spring Boot and Laravel on the back, with SQL Server, MySQL or PostgreSQL underneath, so I'm happy to own a feature from the first screen to the last bug fix.",
  },
  {
    title: "Web Developer",
    icon: "globe",
    description:
      "Websites and web apps with Next.js, React, Laravel, or plain HTML, CSS and JavaScript. Responsive, quick to load and easy to keep up to date, whether it's a company profile or a full web app like the tax system I built for Raja Ampat.",
  },
  {
    title: "Frontend Developer",
    icon: "monitor",
    description:
      "I turn UI/UX designs into screens that look right and feel smooth on any device, then hook them up to the backend through REST APIs. Flutter, React, Next.js, Angular or Vue: I'll work with whatever your stack is.",
  },
  {
    title: "Mobile App Developer",
    icon: "smartphone",
    description:
      "Cross-platform apps in Flutter, one codebase for Android and iOS. I've worked on banking and insurance apps, including Next.js pages that run inside the app as web views.",
  },
  {
    title: "Miscellaneous",
    icon: "wrench",
    description:
      "Need something else? I can set up a database or a backend, revamp an old project, or pick up a new language or tool when the job calls for it.",
  },
];
