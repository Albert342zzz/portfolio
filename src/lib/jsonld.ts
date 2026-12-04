import { certifications } from "@/content/certifications";
import { clients } from "@/content/clients";
import { aboutCopy, worksCopy } from "@/content/copy";
import { projects } from "@/content/projects";
import { site } from "@/content/site";
import { skillGroups } from "@/content/skills";
import type { Project } from "@/content/types";

/*
 * schema.org structured data. The root layout renders the site-wide graph
 * (WebSite + Person); pages add their own nodes (ProfilePage, CollectionPage,
 * CreativeWork, BreadcrumbList) and point back at the Person by @id, so search
 * engines read one connected graph. Everything is derived from src/content, so
 * it never drifts from what the page shows.
 */

const absolute = (path: string) => new URL(path, site.url).toString();
const personId = absolute("/#person");
const websiteId = absolute("/#website");

/** The project with no end date is the current job. */
function currentEmployer() {
  const current = projects.find((project) => !project.period.end);
  if (!current) return undefined;
  const url = clients.find((client) => client.name === current.client)?.url;
  return {
    "@type": "Organization",
    name: current.client,
    ...(url && { url }),
  };
}

function person() {
  const employer = currentEmployer();
  return {
    "@type": "Person",
    "@id": personId,
    name: site.name,
    jobTitle: site.role,
    description: site.description,
    url: absolute("/"),
    image: absolute(aboutCopy.photo.src),
    email: `mailto:${site.email}`,
    // No telephone: the owner keeps the number off the pages (WhatsApp link only).
    address: {
      "@type": "PostalAddress",
      addressLocality: site.address.locality,
      addressCountry: site.address.countryCode,
    },
    ...(employer && { worksFor: employer }),
    alumniOf: { "@type": "CollegeOrUniversity", name: site.alumniOf },
    knowsAbout: skillGroups.flatMap((group) => group.items),
    knowsLanguage: site.languages,
    hasCredential: certifications.map((cert) => ({
      "@type": "EducationalOccupationalCredential",
      name: cert.detail ? `${cert.title} (${cert.detail})` : cert.title,
      credentialCategory: cert.kind,
      url: cert.url,
      ...(cert.kind === "certificate" && {
        recognizedBy: { "@type": "Organization", name: cert.issuer },
      }),
    })),
    // Profiles only; WhatsApp and mail are contact points, not identities.
    sameAs: site.socials
      .filter(
        (social) => social.icon === "linkedin" || social.icon === "github",
      )
      .map((social) => social.href),
  };
}

/** Root layout, every page: the site and its owner. */
export function siteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: absolute("/"),
        name: site.name,
        description: site.description,
        inLanguage: "en",
        publisher: { "@id": personId },
      },
      person(),
    ],
  };
}

/** Home › … trail; the home crumb is added here. */
function breadcrumb(trail: { name: string; path: string }[]) {
  const items = [{ name: site.name, path: "/" }, ...trail];
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absolute(item.path),
    })),
  };
}

/**
 * About: a ProfilePage about the owner. The Person is repeated in full (same
 * @id) so the page validates on its own in Google's Rich Results Test.
 */
export function aboutJsonLd() {
  const path = "/about";
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfilePage",
        url: absolute(path),
        name: `${aboutCopy.title} · ${site.name}`,
        isPartOf: { "@id": websiteId },
        mainEntity: person(),
      },
      breadcrumb([{ name: aboutCopy.title, path }]),
    ],
  };
}

const projectPath = (project: Project) => `/works/${project.slug}`;

/** Works: the list of projects, in page order. */
export function worksJsonLd() {
  const path = "/works";
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        url: absolute(path),
        name: `${worksCopy.title} · ${site.name}`,
        description: worksCopy.metaDescription,
        isPartOf: { "@id": websiteId },
        author: { "@id": personId },
        mainEntity: {
          "@type": "ItemList",
          itemListElement: projects.map((project, i) => ({
            "@type": "ListItem",
            position: i + 1,
            url: absolute(projectPath(project)),
            name: project.title,
          })),
        },
      },
      breadcrumb([{ name: worksCopy.title, path }]),
    ],
  };
}

/** One project: the work itself, who made it, for whom, and when. */
export function projectJsonLd(project: Project) {
  const path = projectPath(project);
  const { start, end } = project.period;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        "@id": absolute(`${path}#work`),
        url: absolute(path),
        name: project.heading,
        headline: project.subtitle,
        description: project.summary,
        ...(project.cover && { image: absolute(project.cover.src) }),
        creator: { "@id": personId },
        // The client the owner worked for; schema.org's "on whose behalf".
        sourceOrganization: { "@type": "Organization", name: project.client },
        // ISO 8601 interval; an open end ("..") means it is still going.
        temporalCoverage: `${start}/${end ?? ".."}`,
        keywords: project.stack.join(", "),
        inLanguage: "en",
        isPartOf: { "@id": websiteId },
        ...(project.liveUrl && { sameAs: project.liveUrl }),
      },
      breadcrumb([
        { name: worksCopy.title, path: "/works" },
        { name: project.title, path },
      ]),
    ],
  };
}

/**
 * JSON for a <script type="application/ld+json">. Escapes "<" so no value can
 * close the script tag early (the XSS guard recommended in Next's JSON-LD guide).
 */
export function serializeJsonLd(data: object): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
