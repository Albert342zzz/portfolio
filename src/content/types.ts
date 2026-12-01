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

export type ProjectSlug = "car" | "hope" | "car-intern";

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
  /** Default meta description. */
  description: string;
  location: string;
  /** Structured parts of `location`, for JSON-LD (ISO 3166-1 alpha-2 country). */
  address: { locality: string; countryCode: string };
  /** University, for JSON-LD `alumniOf`. */
  alumniOf: string;
  /** Year the career started; the old copy says "Since 2021". */
  since: number;
  email: string;
  phone: { display: string; international: string; e164: string };
  /** Canonical origin, used by metadataBase, sitemap and robots. */
  url: string;
  cvUrl: string;
  logo: ImageAsset;
  nav: NavItem[];
  socials: SocialLink[];
}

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
  cover: ImageAsset;
  gallery: ImageAsset[];
  stack: string[];
  client: string;
  createdBy: string;
  completedOn: string;
  liveUrl?: string;
  featured: boolean;
  /** Listing order (1 = first) and the basis for prev/next navigation. */
  order: number;
}

export interface Testimonial {
  quote: string;
  author: string;
  company: string;
  avatar: ImageAsset;
}

export type ServiceIcon =
  "layers" | "globe" | "monitor" | "smartphone" | "wrench";

export interface Service {
  title: string;
  description: string;
  icon: ServiceIcon;
}

export interface SkillGroup {
  label: string;
  items: string[];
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
