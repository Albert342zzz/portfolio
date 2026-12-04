/**
 * Content types. All copy and image references live in src/content/*.ts so pages
 * and sections stay pure layout. `alt` is required on every image on purpose: the
 * old site used alt="Image" everywhere. Use alt="" only for purely decorative
 * images whose meaning is already conveyed by adjacent text.
 */

export interface ImageAsset {
  src: string;
  alt: string;
  width: number;
  height: number;
}

/** Inline text with emphasised runs, e.g. ["Based in ", { em: "Yogyakarta" }]. */
export type RichText = ReadonlyArray<string | { em: string }>;

export type ProjectSlug =
  "bank-raya" | "raja-ampat" | "car" | "hope" | "car-intern";

export interface NavItem {
  label: string;
  href: string;
  /** Pages under this item, e.g. the project pages under Works (see lib/nav.ts). */
  childPaths?: readonly string[];
}

export type SocialIcon = "github" | "linkedin" | "whatsapp" | "mail";

export interface SocialLink {
  label: string;
  href: string;
  icon: SocialIcon;
}

export interface SiteConfig {
  name: string;
  role: string;
  /**
   * Home page <title> after the name: the role plus the keywords recruiters
   * search for. Keep the whole title near 60 characters so Google shows it all.
   */
  headline: string;
  /** Default meta description. */
  description: string;
  location: string;
  /** Spoken languages, for structured data (schema.org knowsLanguage). */
  languages: string[];
  /** Structured parts of `location`, for JSON-LD (ISO 3166-1 alpha-2 country). */
  address: { locality: string; countryCode: string };
  /** University, for JSON-LD `alumniOf`. */
  alumniOf: string;
  /** Year the career started; the old copy says "Since 2021". */
  since: number;
  email: string;
  /** For the WhatsApp link only (digits, no +); never displayed. */
  phone: { e164: string };
  /** Canonical origin, used by metadataBase, sitemap and robots. */
  url: string;
  cvUrl: string;
  logo: ImageAsset;
  nav: NavItem[];
  socials: SocialLink[];
}

/** "2024-09". */
export type YearMonth = `${number}-${number}`;

export interface Project {
  slug: ProjectSlug;
  /** Client / company name shown as the card title. */
  title: string;
  roleLabel: string;
  /** Detail page <h1> as on the old site. */
  heading: string;
  subtitle: string;
  /** One-liner for cards and meta descriptions. */
  summary: string;
  description: string;
  /** Missing until the owner supplies one: cards then show a "coming soon" panel. */
  cover?: ImageAsset;
  /** Empty until the owner supplies screenshots: the page then shows a placeholder. */
  gallery: ImageAsset[];
  stack: string[];
  client: string;
  createdBy: string;
  completedOn: string;
  liveUrl?: string;
  featured: boolean;
  /**
   * When the owner worked on it, from the CV. Sets the listing order everywhere
   * (newest first) and the year groups on the works page.
   */
  period: { start: YearMonth; end?: YearMonth };
}

export interface Testimonial {
  quote: string;
  author: string;
  company: string;
  avatar: ImageAsset;
}

export interface Service {
  title: string;
  description: string;
  /** Decorative: the card title already names the service. */
  icon: ImageAsset;
}

export interface SkillGroup {
  label: string;
  /** Decorative: the card title already names the group. */
  icon: ImageAsset;
  items: string[];
}

export interface ProcessStep {
  title: string;
  description: string;
  /** Decorative: the step title already says what it is. */
  icon: ImageAsset;
}

export interface Certification {
  title: string;
  /**
   * "certificate": `issuer` is the organisation that awarded it.
   * "test": a test score; `issuer` only describes the test.
   */
  kind: "certificate" | "test";
  issuer: string;
  /** Decorative: the card title already names the certificate. */
  icon: ImageAsset;
  /** Extra line after the issuer, e.g. a test score. */
  detail?: string;
  /** Where the certificate can be checked (the CV's links). */
  url: string;
}

export interface Stat {
  value: number;
  prefix?: string;
  suffix?: string;
  label: string;
}

export interface PersonalInfoItem {
  label: string;
  value: string;
  href?: string;
}

export interface Client {
  name: string;
  logo: ImageAsset;
  url?: string;
}
