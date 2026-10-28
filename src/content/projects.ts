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
  {
    slug: "car",
    order: 1,
    featured: true,
    title: "Central Asia Raya",
    roleLabel: "Full Stack Developer",
    heading: "Central Asia Raya (Full Stack Developer)",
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
    client: "PT. AJ Central Asia Raya",
    createdBy: "Albert David (i-CARe Team)",
    completedOn: "2022 *Still being updated regularly.",
    liveUrl: "https://icare.car.co.id/",
  },
  {
    slug: "hope",
    order: 2,
    featured: true,
    title: "Hope Indonesia Training Center",
    roleLabel: "Web Developer (Freelance)",
    heading: "Hope Indonesia Training Center (Web Developer)",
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
    completedOn: "2022",
    liveUrl: "https://hopeindonesiatc.com/",
  },
  {
    slug: "car-intern",
    order: 3,
    featured: true,
    title: "Central Asia Raya",
    roleLabel: "Full Stack Developer (Internship)",
    heading: "Central Asia Raya (Full Stack Developer - Internship)",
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
    client: "PT. AJ Central Asia Raya",
    createdBy: "Albert David (i-CARe Team)",
    completedOn: "2021",
    liveUrl: "https://icare.car.co.id/",
  },
];

export const projects: Project[] = [...allProjects].sort(
  (a, b) => a.order - b.order,
);

export const projectSlugs = projects.map((p) => p.slug);

export const featuredProjects = projects.filter((p) => p.featured);

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

/** Previous/next by `order`, wrapping around so every detail page has both. */
export function adjacentProjects(slug: ProjectSlug): {
  prev: Project;
  next: Project;
} {
  const i = projects.findIndex((p) => p.slug === slug);
  if (i === -1) throw new Error(`Unknown project slug: ${slug}`);
  const at = (n: number) => projects[(n + projects.length) % projects.length]!;
  return { prev: at(i - 1), next: at(i + 1) };
}
