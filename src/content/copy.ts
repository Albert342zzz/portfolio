import type { RichText } from "./types";

/**
 * Page prose from the old Blade views, so no page needs to reach back into the
 * Laravel project. Emphasised runs ({ em }) are where the old site used
 * gradient text; render them with the accent colour or the display font.
 *
 * Copy edits applied during migration are listed in docs/SOURCE-REFERENCE.md.
 */

/** Shared chrome: header and footer. */
export const layoutCopy = {
  emailCta: "Email Me",
  backToTop: "Back to top",
  skipToContent: "Skip to content",
  /** Accessible names for the two <nav> landmarks and the mobile menu dialog. */
  mainNav: "Main",
  footerNav: "Footer",
  menu: "Menu",
  openMenu: "Open menu",
  closeMenu: "Close menu",
  footer: {
    /** Visually hidden heading of the footer (the /#contact target). */
    heading: "Contact",
    /** Accessible name of the social icon list. */
    socials: "Social",
    /** Rendered as "© {build year} {site.name}. {rights}" */
    rights: "All rights reserved.",
  },
} as const;

/** app/not-found.tsx: unknown URLs and notFound() calls. New copy; the old site had no 404 page. */
export const notFoundCopy = {
  title: "Page not found",
  eyebrow: "404",
  heading: ["This page ", { em: "doesn't exist." }] satisfies RichText,
  body: "The link may be broken, or the page may have moved.",
  home: { label: "Back to home", href: "/" },
} as const;

export const homeCopy = {
  hero: {
    eyebrow: "Hi, I'm Albert. I'm Experienced as a",
    /** Shown one at a time, in turn, as on the old site (ui/WordCycle). */
    rotatingWords: ["Software", "Engineer"],
    body: "For the past four years I've been building web and mobile apps, mostly with Flutter and Next.js, for banking, insurance and local government. I like screens that are easy to use, and I work closely with backend and QA so features actually ship and keep working.",
    primaryCta: { label: "View my Works", href: "/works" },
    secondaryCta: { label: "Contact Me", href: "/#contact" },
  },
  intro: {
    heading: [
      "Software Engineer since 2021. ",
      { em: "Based in Jakarta." },
    ] satisfies RichText,
    body: "I studied Informatics at Atma Jaya Yogyakarta University on a scholarship backed by an insurance company and graduated in 2022. Right now I'm at Bank Raya, building savings features like Saku Bisnis and Uang Saku for the Raya app. I'm proactive, I care about the small details, I pick up new things fast, and I'm just as happy working solo as in a team.",
  },
  /** Text over the old parallax band (home and about). */
  showcaseTags: ["#developer", "#programmer"],
  testimonials: {
    heading: "What People Say About Me",
    /** Accessible name of the carousel list. */
    listLabel: "Testimonials",
    /** Dot buttons: "Show testimonial 1", "Show testimonial 2", … */
    goTo: "Show testimonial",
  },
  works: {
    heading: "Latest Creative Works, and Selected Projects",
    body: "Explore my most recent and impactful projects where creativity meets functionality. From cutting-edge web applications to seamless mobile experiences, each project showcases my commitment to innovation and excellence in digital solutions.",
    viewAll: { label: "View All Works", href: "/works" },
  },
  services: {
    heading: "The ways I can help you",
    body: "Whether you need a robust web application or a sleek mobile solution, I can turn your ideas into reality with custom development and expert design. From initial consultation to final deployment, I provide end-to-end services that ensure your project is tailored to your specific needs and goals.",
  },
  clients: {
    heading: "I value our relationships",
    body: "I prioritize building strong, long-lasting relationships with our clients, ensuring open communication, trust, and collaboration. Your success is our success, and I am committed to supporting you every step of the way.",
  },
} as const;

export const aboutCopy = {
  /** Page <h1> and nav label; the old About page had no visible title. */
  title: "About Me",
  metaDescription:
    "About Albert David: Informatics graduate and software engineer in Jakarta, Indonesia. Skills, background, and the companies he has worked with.",
  statement: [
    "A ",
    { em: "2022" },
    " ",
    { em: "Informatics" },
    " graduate who studied on an ",
    { em: "insurance company" },
    " scholarship, now a ",
    { em: "Software Engineer" },
    " in Jakarta with ",
    { em: "4+ years" },
    " of building web and mobile apps. ",
    { em: "Proactive" },
    ", ",
    { em: "detail-oriented" },
    ", ",
    { em: "quick to learn" },
    ", and just as good ",
    { em: "on my own" },
    " as ",
    { em: "in a team." },
  ] satisfies RichText,
  photo: {
    src: "/images/me.jpg",
    alt: "Portrait of Albert David in a black suit and tie",
    width: 1200,
    height: 1800,
  },
  /** Printed over the photo, above the name. */
  photoLabel: "Me:",
  personalInfo: { heading: "Personal Information" },
  cv: { label: "Download CV", hint: "Opens Google Drive in a new tab" },
  skills: {
    heading: "Skills",
    /** Explains why the tags differ in size (they follow the CV's order). */
    note: "In each group, the one I know best comes first.",
  },
  whatIDo: {
    heading: ["What I Do ", { em: "&" }, " How I Do"] satisfies RichText,
    body: "I build web and mobile apps that are easy to use and hold up once they're live. I start by making sure I really get what you need, then turn the designs into screens, connect them to the APIs, and keep testing and fixing with QA until it's solid.",
  },
  forThem: {
    heading: ["I Do It for ", { em: "Them" }] satisfies RichText,
    body: "So far I've worked with four companies. I started as an intern at Central Asia Raya, came back after graduating, and built the i-CARe insurance apps for web and mobile. On the side I made a company profile site for Hope Indonesia Training Center and a tax web app for the Raja Ampat regional tax office. Now I'm at Bank Raya, working on the Raya digital banking app. Each one taught me something new.",
  },
} as const;

export const worksCopy = {
  title: "Works",
  metaDescription:
    "Selected projects by Albert David: the Raya digital banking app for Bank Raya, a regional tax web app for Raja Ampat, the i-CARe web and mobile apps for Central Asia Raya, and a company profile site for Hope Indonesia Training Center.",
  heading: [
    "Latest Creative ",
    { em: "Works" },
    " & Selected ",
    { em: "Projects" },
  ] satisfies RichText,
  body: homeCopy.works.body,
} as const;

/** Labels on the project detail page. */
export const projectCopy = {
  about: "About this Project",
  visit: "Visit this Project",
  createdBy: "Created by",
  completedOn: "Completed on",
  skills: "Skills",
  client: "Client",
  prev: "Previous Project",
  next: "Next Project",
  backToAll: "All Works",
  /** Accessible name of the prev/next nav at the foot of a project page. */
  navLabel: "More projects",
  /** Accessible name of the screenshot slider. */
  galleryLabel: "Project screenshots",
  /** Dot buttons: "Show screenshot 1", "Show screenshot 2", … */
  goTo: "Show screenshot",
  /** Stands in for a missing cover or screenshots. */
  comingSoon: "Screenshots coming soon",
  /** End of a period that is still going: "Sep 2024 – Present". */
  present: "Present",
} as const;

/** Labels for the interactive ui/ leaves (Carousel, Gallery lightbox). */
export const uiCopy = {
  previous: "Previous",
  next: "Next",
  close: "Close",
  /** Prefixed to an image's alt on the button that opens it full size. */
  enlarge: "View full size",
  imageViewer: "Image viewer",
  /** Read after the name of a link that opens a new tab; not shown. */
  opensInNewTab: "(opens in a new tab)",
} as const;
