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
     * The old site cycled these two words endlessly; WordReveal now brings them
     * in once, in order (endless motion would need a pause control, WCAG 2.2.2).
     */
    rotatingWords: ["Full Stack", "Developer"],
    body: "With a solid background in both front-end and back-end development, I have successfully delivered numerous web and mobile applications tailored to meet diverse business needs. My expertise in various programming languages and frameworks ensures that I can build scalable, efficient, and user-friendly solutions.",
    primaryCta: { label: "View my Works", href: "/works" },
    secondaryCta: { label: "Contact Me", href: "/#contact" },
  },
  intro: {
    heading: [
      "Full Stack Developer, Based in ",
      { em: "Yogyakarta, Indonesia. Since 2021." },
    ] satisfies RichText,
    body: "A graduate of Informatics in 2022. Who successfully obtained a prestigious scholarship in collaboration with an insurance company and has continued to work as a Fullstack Developer to date. Proficient in utilizing cutting-edge technologies to optimize processes and enhance overall efficiency. I have high motivation and enthusiasm at work, am proactive, detail-oriented, responsible, a fast learner, and capable of working well independently or in a team.",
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
    "About Albert David: Informatics graduate and full stack developer in Yogyakarta, Indonesia. Skills, background, and the companies he has worked with.",
  statement: [
    "A ",
    { em: "2022" },
    " graduate of ",
    { em: "Informatics" },
    " who earned a prestigious scholarship through an ",
    { em: "Insurance Company" },
    " partnership. Currently working as a ",
    { em: "Fullstack Developer" },
    ", leveraging advanced technologies to optimize processes and boost efficiency. ",
    { em: "Highly motivated" },
    ", ",
    { em: "enthusiastic" },
    ", ",
    { em: "proactive" },
    ", ",
    { em: "detail-oriented" },
    ", ",
    { em: "responsible" },
    ", ",
    { em: "a quick learner" },
    ", and able to work effectively both ",
    { em: "independently" },
    " and in ",
    { em: "teams." },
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
  cv: { label: "Download CV", hint: "Opens in Google Drive" },
  skills: { heading: "Skills" },
  whatIDo: {
    heading: ["What I Do ", { em: "&" }, " How I Do"] satisfies RichText,
    body: "I specialize in creating innovative and user-friendly web and mobile applications tailored to meet your business needs. Our process begins with understanding your vision through detailed consultations, followed by a collaborative development approach to ensure every feature aligns perfectly with your goals. Utilizing the latest technologies and best practices, I deliver high-quality solutions that drive results and enhance user experience.",
  },
  forThem: {
    heading: ["I Do It for ", { em: "Them" }] satisfies RichText,
    body: "Throughout my career, I have had the privilege of working with several esteemed companies where I gained invaluable experience and honed my skills. I have contributed to innovative projects at Central Asia Raya (Intern), collaborated on advanced web development at Hope Indonesia Training Center, and improved customer experience at Central Asia Raya. These diverse roles have provided me with a strong foundation and have prepared me to tackle new challenges in the tech industry.",
  },
} as const;

export const worksCopy = {
  title: "Works",
  metaDescription:
    "Selected projects by Albert David: the i-CARe web and mobile apps for Central Asia Raya and a company profile site for Hope Indonesia Training Center.",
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
} as const;

/** Labels for the interactive ui/ leaves (Carousel, Gallery lightbox). */
export const uiCopy = {
  previous: "Previous",
  next: "Next",
  close: "Close",
  /** Prefixed to an image's alt on the button that opens it full size. */
  enlarge: "View full size",
  imageViewer: "Image viewer",
} as const;
