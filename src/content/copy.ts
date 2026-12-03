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
    /**
     * Shown one at a time, in turn, as on the old site (ui/WordCycle). Exactly
     * three: the keyframes split the cycle in thirds. Software Engineer first,
     * as it's the title used everywhere else (site.role).
     */
    roles: ["Software Engineer", "Full Stack Developer", "Frontend Developer"],
    body: "I build web and mobile apps that feel simple to use, from the interface down to the APIs behind it. Over the past four years I've shipped products for banking, insurance and local government, working side by side with design, backend and QA teams.",
    primaryCta: { label: "View my Works", href: "/works" },
    secondaryCta: { label: "Contact Me", href: "/#contact" },
  },
  intro: {
    heading: [
      "Software Engineer since 2021. ",
      { em: "Based in Jakarta." },
    ] satisfies RichText,
    body: "I studied Informatics at Atma Jaya Yogyakarta University on a scholarship and graduated in 2022. Since then I've been building web and mobile apps, and what I enjoy most is turning a design into something people actually use, then making sure it holds up once it's live. I'm proactive, I care about the small details, I pick up new things fast, and I'm just as happy working solo as in a team.",
  },
  /** Text over the old parallax band (home and about). */
  showcaseTags: ["#developer", "#programmer"],
  /**
   * The two decorative rows above and below showcaseTags, drifting in opposite
   * directions as the band scrolls past: the stack, then the kind of work.
   */
  showcaseRows: [
    ["#flutter", "#nextjs", "#typescript", "#dart", "#react", "#laravel"],
    ["#mobile", "#web", "#frontend", "#restapi", "#banking", "#govtech"],
  ],
  testimonials: {
    heading: "What People Say About Me",
    /** Accessible name of the carousel list. */
    listLabel: "Testimonials",
    /** Dot buttons: "Show testimonial 1", "Show testimonial 2", … */
    goTo: "Show testimonial",
  },
  works: {
    heading: "Latest Creative Works, and Selected Projects",
    body: "A mix of what I've built at work and on the side: banking and insurance apps, a regional tax system and a company website. Open any of them to see the screens and the part I played.",
    viewAll: { label: "View All Works", href: "/works" },
  },
  services: {
    heading: "The ways I can help you",
    body: "Need a web app, a mobile app, or a website that's easy to keep up to date? I can help from the first chat about what you need to the day it goes live, and I'm still around when something needs fixing.",
  },
  clients: {
    heading: "I value our relationships",
    body: "I like working with people for the long run. I keep you in the loop, I'm upfront when something's off, and I'm easy to reach when you need a hand.",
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
  cv: {
    label: "Download CV",
    /** Under the button when the CV is the Google Drive link (lib/cv.ts). */
    hint: "Opens Google Drive in a new tab",
    /** Under the button when it downloads the PDF from this site; then the size. */
    pdfHint: "PDF",
  },
  certifications: {
    heading: "Certifications",
    /** Link text on each card; the card title names the certificate. */
    view: "View certificate",
  },
  skills: {
    heading: "Skills",
    /** Explains why the tags differ in size (they follow the CV's order). */
    note: "In each group, the one I know best comes first.",
  },
  whatIDo: {
    heading: ["What I Do ", { em: "&" }, " How I Do"] satisfies RichText,
    body: "Most of what I build goes through the same four steps, whether it's a banking feature or a company website.",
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
