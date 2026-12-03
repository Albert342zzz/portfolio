import type { ImageAsset, Project, ProjectSlug } from "./types";

const shot = (
  slug: ProjectSlug,
  file: string,
  width: number,
  height: number,
  alt: string,
): ImageAsset => ({
  src: `/images/projects/${slug}/${file}`,
  alt,
  width,
  height,
});

const cover = (slug: ProjectSlug, alt: string): ImageAsset => ({
  src: `/images/projects/covers/${slug}.jpg`,
  alt,
  width: 1502,
  height: 1080,
});

const allProjects: Project[] = [
  // From the owner's CV (Dec 2026). Their covers are composed from the owner's
  // screenshots in the style of the older ones (pastel ground, empty top band
  // for the card title). Raya's shots are phone screens, so its gallery is
  // portrait.
  {
    slug: "bank-raya",
    period: { start: "2024-09" },
    featured: true,
    title: "Bank Raya",
    roleLabel: "Frontend Developer",
    heading: "Bank Raya (Frontend Developer)",
    subtitle: "Raya App: Digital Banking for Everyday Needs",
    summary:
      "Savings features like Saku Bisnis and Uang Saku for the Raya digital banking app, built in Flutter with Next.js web views.",
    description:
      "At Bank Raya I work on Raya, the bank's digital banking app. Most of my time goes into the savings features, like Saku Bisnis and Uang Saku, which are built around the different things people save for day to day. I build the screens in Flutter, plus some web views in Next.js and React that run inside the app, and hook them up to the backend APIs. I also sort out what each API needs with the backend engineers and outside vendors, and test and fix things together with QA until they're stable.",
    cover: cover(
      "bank-raya",
      "Three Raya app screens side by side: splash, personal home and Saku Bisnis home",
    ),
    gallery: [
      shot(
        "bank-raya",
        "raya-app-splash.jpg",
        718,
        1540,
        "Raya app splash and sign-in screen",
      ),
      shot(
        "bank-raya",
        "raya-app-personal.jpg",
        718,
        1540,
        "Raya app home for a personal account, with the main Saku balance",
      ),
      shot(
        "bank-raya",
        "raya-app-business.jpg",
        718,
        1540,
        "Raya app home for a business account, with the Saku Bisnis balance and QRIS sign-up",
      ),
    ],
    stack: ["Flutter", "Dart", "Next.js", "React", "REST API"],
    client: "PT Bank Raya Indonesia Tbk",
    createdBy: "Albert David",
    completedOn: "2024 *Still being updated regularly.",
    liveUrl:
      "https://play.google.com/store/apps/details?id=id.co.bankraya.apps",
  },
  {
    slug: "raja-ampat",
    period: { start: "2024-10", end: "2025-04" },
    featured: true,
    title: "Raja Ampat Regional Tax Agency",
    roleLabel: "Frontend Engineer (Freelance)",
    heading: "Raja Ampat Regional Tax Agency (Frontend Engineer)",
    subtitle: "Regional Tax Management Web Application",
    summary:
      "Freelance frontend work on a web app for managing regional taxes and levies in Raja Ampat, built with Laravel.",
    description:
      "As a freelancer, I worked on the frontend of a web app that the Raja Ampat regional tax agency uses to manage local taxes and levies. It's built with Laravel, HTML, CSS and JavaScript. I made clean, modern screens that stay consistent across the whole app and work on any screen size, and I worked with the client and the backend developers to pin down the requirements and connect the pages to the REST APIs.",
    cover: cover("raja-ampat", "Raja Ampat regional tax web app login screen"),
    gallery: [
      shot(
        "raja-ampat",
        "elastax-web-login.jpg",
        1600,
        717,
        "Raja Ampat regional tax web app login screen",
      ),
      shot(
        "raja-ampat",
        "elastax-web-ad-tax.jpg",
        1280,
        636,
        "Raja Ampat regional tax web app, advertising tax assessment list",
      ),
    ],
    stack: ["Laravel", "HTML", "CSS", "JavaScript", "REST API"],
    client: "Badan Pengelola Pajak dan Retribusi Daerah Kabupaten Raja Ampat",
    createdBy: "Albert David",
    completedOn: "2025",
    liveUrl: "https://simpatda.rajaampatkab.go.id/login",
  },
  {
    slug: "car",
    period: { start: "2022-09", end: "2024-08" },
    featured: true,
    title: "Central Asia Raya",
    roleLabel: "Software Engineer",
    heading: "Central Asia Raya (Software Engineer)",
    subtitle:
      "i-CARe App: Web and Mobile Application for Admin and Customer Service",
    summary:
      "i-CARe web and mobile app for insurance agents and customer service, built with Flutter, Spring Boot and SQL Server.",
    description:
      "We, along with our team, developed the i-CARe application for both web and mobile platforms, catering to insurance agent (admin) and customer service needs. This project was built using SQL (Microsoft SQL Server) for database management, Java (Spring Boot framework) for backend development, and Dart (Flutter framework) for frontend implementation. Features I contributed include menu creation, CRUDS implementation, fingerprint login, document generation, and virtual meetings with customers through the application.",
    cover: cover(
      "car",
      "i-CARe web app showing the Pengkinian Data (policy data update) screen",
    ),
    gallery: [
      shot("car", "icare-web-home.jpg", 1600, 746, "i-CARe web app home page"),
      shot(
        "car",
        "icare-web-information.jpg",
        1600,
        747,
        "i-CARe web app information page",
      ),
      shot(
        "car",
        "icare-web-question.jpg",
        1600,
        746,
        "i-CARe web app questions page",
      ),
      shot(
        "car",
        "icare-web-vmmanagement.jpg",
        1600,
        746,
        "i-CARe web app virtual meeting management screen",
      ),
      shot(
        "car",
        "icare-app-login.jpg",
        1361,
        653,
        "i-CARe mobile app login screen",
      ),
      shot(
        "car",
        "icare-app-menu.jpg",
        1366,
        651,
        "i-CARe mobile app main menu",
      ),
      shot(
        "car",
        "icare-app-vc.jpg",
        1366,
        649,
        "i-CARe mobile app video call with a customer",
      ),
      shot(
        "car",
        "icare-app-camera.jpg",
        1363,
        650,
        "i-CARe mobile app camera capture screen",
      ),
    ],
    stack: ["Flutter", "Spring Boot", "Java", "SQL", "REST API"],
    client: "PT AJ Central Asia Raya",
    createdBy: "Albert David (i-CARe Team)",
    completedOn: "2024",
    liveUrl: "https://play.google.com/store/apps/details?id=co.icare.car",
  },
  {
    slug: "hope",
    period: { start: "2023-03", end: "2023-05" },
    featured: true,
    title: "Hope Indonesia Training Center",
    roleLabel: "Frontend Engineer (Freelance)",
    heading: "Hope Indonesia Training Center (Frontend Engineer)",
    subtitle: "Company Web Profile: Hope Indonesia Training Center",
    summary:
      "Freelance company profile website for Hope Indonesia Training Center, built with Laravel.",
    description:
      "As a freelancer, I developed a company profile website for Hope Indonesia Training Center. This project was built using Laravel for the backend and HTML, CSS, and JS for the frontend. Essentially, the website serves as a platform to promote and professionally introduce Hope Indonesia Training Center. Features I implemented include menu navigation, trainer information display, product details, company contact information, and direct email functionality from the website.",
    cover: cover(
      "hope",
      "Hope Indonesia Training Center website hero: “Bringing Hope, Bringing Possibility”",
    ),
    gallery: [
      shot(
        "hope",
        "hope-web-home.jpg",
        1600,
        747,
        "Hope Indonesia Training Center website home page",
      ),
      shot(
        "hope",
        "hope-web-home2.jpg",
        1600,
        747,
        "Hope Indonesia Training Center home page, lower section",
      ),
      shot(
        "hope",
        "hope-web-company.jpg",
        1600,
        746,
        "Hope Indonesia Training Center company profile page",
      ),
      shot(
        "hope",
        "hope-web-contact.jpg",
        1600,
        743,
        "Hope Indonesia Training Center contact page",
      ),
      shot(
        "hope",
        "hope-web-gallery.jpg",
        1600,
        747,
        "Hope Indonesia Training Center photo gallery page",
      ),
    ],
    stack: ["HTML", "CSS", "JavaScript", "Laravel"],
    client: "Hope Indonesia Training Center",
    createdBy: "Albert David",
    completedOn: "2023",
    liveUrl: "https://hopeindonesiatc.com/",
  },
  {
    slug: "car-intern",
    period: { start: "2021-07", end: "2021-12" },
    featured: true,
    title: "Central Asia Raya",
    roleLabel: "Software Engineer (Internship)",
    heading: "Central Asia Raya (Software Engineer - Internship)",
    subtitle: "i-CARe App: Web Application for Admin and Customer Service",
    summary:
      "Internship on the i-CARe web app with Angular and Spring Boot, plus automated testing with Selenium and Appium.",
    description:
      "During my internship, I developed the i-CARe application for the web, aimed at insurance agents (admin) and customer service. The project utilized SQL (Microsoft SQL Server) for database management, Java (Spring Boot framework) for the backend, and Angular for the frontend. Features I created include admin menus, customer menus, and CRUD operations. Additionally, to gain a deeper understanding of the project, I was tasked with creating an automated testing program for the i-CARe application using Java (Selenium and Appium Framework).",
    cover: cover("car-intern", "i-CARe web app login screen"),
    gallery: [
      shot(
        "car-intern",
        "icare-web-product1.jpg",
        854,
        543,
        "i-CARe web app product management page",
      ),
      shot(
        "car-intern",
        "icare-web-complaint1.jpg",
        857,
        544,
        "i-CARe web app customer complaints page",
      ),
      shot(
        "car-intern",
        "icare-uat-menu1.jpg",
        854,
        543,
        "i-CARe menu screen in the UAT environment",
      ),
      shot(
        "car-intern",
        "icare-uat-notification1.jpg",
        853,
        546,
        "i-CARe notifications screen in the UAT environment",
      ),
    ],
    stack: ["Angular", "Spring Boot", "Java", "SQL", "REST API"],
    client: "PT AJ Central Asia Raya",
    createdBy: "Albert David (i-CARe Team)",
    completedOn: "2021",
    liveUrl: "https://icare.car.co.id/",
  },
];

const startYear = (p: Project) => Number(p.period.start.slice(0, 4));
/** "YYYY-MM" strings sort as dates; no end means still going, so newest. */
const endKey = (p: Project) => p.period.end ?? "9999-12";

/**
 * Newest first, the order the works timeline needs: by start year, then within
 * a year whatever ran latest (so a current job leads), then latest start.
 */
export const projects: Project[] = [...allProjects].sort(
  (a, b) =>
    startYear(b) - startYear(a) ||
    endKey(b).localeCompare(endKey(a)) ||
    b.period.start.localeCompare(a.period.start),
);

export const projectSlugs = projects.map((p) => p.slug);

export const featuredProjects = projects.filter((p) => p.featured);

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

/** Previous/next in listing order, wrapping around so every detail page has both. */
export function adjacentProjects(slug: ProjectSlug): {
  prev: Project;
  next: Project;
} {
  const i = projects.findIndex((p) => p.slug === slug);
  if (i === -1) throw new Error(`Unknown project slug: ${slug}`);
  const at = (n: number) => projects[(n + projects.length) % projects.length]!;
  return { prev: at(i - 1), next: at(i + 1) };
}
