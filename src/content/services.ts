import type { ImageAsset, Service } from "./types";

// "The ways I can help you" cards. Each card gets the old site's pastel
// background by position (ServicesGrid). The icons are the old site's own
// (owner's decision, Dec 2026): the first two are SVGs from the Canvas
// template's SEO demo, the other three PNGs from the old asset/ folder, scaled
// from 512px down to 128px (2.5x their 52px display size).
const icon = (file: string, alt: string): ImageAsset => ({
  src: `/images/services/${file}`,
  alt,
  width: 128,
  height: 128,
});
export const services: Service[] = [
  {
    title: "Software Engineer",
    icon: icon("software-engineer.svg", "Desktop monitor and phone"),
    description:
      "Whole apps, from the screens down to the API and the database. I've used Flutter and Next.js on the front, Spring Boot and Laravel on the back, with SQL Server, MySQL or PostgreSQL underneath, so I'm happy to own a feature from the first screen to the last bug fix.",
  },
  {
    title: "Web Developer",
    icon: icon("web-developer.svg", "Rocket launching from a laptop"),
    description:
      "Websites and web apps with Next.js, React, Laravel, or plain HTML, CSS and JavaScript. Responsive, quick to load and easy to keep up to date, whether it's a company profile or a full web app like the tax system I built for Raja Ampat.",
  },
  {
    title: "Frontend Developer",
    icon: icon(
      "frontend-developer.png",
      "Browser window with a video and layout blocks",
    ),
    description:
      "I turn UI/UX designs into screens that look right and feel smooth on any device, then hook them up to the backend through REST APIs. Flutter, React, Next.js, Angular or Vue: I'll work with whatever your stack is.",
  },
  {
    title: "Mobile App Developer",
    icon: icon("mobile-app-developer.png", "Phone showing code, with a gear"),
    description:
      "Cross-platform apps in Flutter, one codebase for Android and iOS. I've worked on banking and insurance apps, including Next.js pages that run inside the app as web views.",
  },
  {
    title: "Miscellaneous",
    icon: icon(
      "miscellaneous.png",
      "Three connected blocks around a code symbol",
    ),
    description:
      "Need something else? I can set up a database or a backend, revamp an old project, or pick up a new language or tool when the job calls for it.",
  },
];
