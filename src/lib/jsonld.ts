import { aboutCopy } from "@/content/copy";
import { site } from "@/content/site";
import { skillGroups } from "@/content/skills";

/** schema.org Person for the site owner, rendered once in the root layout. */
export function personJsonLd() {
  const absolute = (path: string) => new URL(path, site.url).toString();

  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    jobTitle: site.role,
    description: site.description,
    url: absolute("/"),
    image: absolute(aboutCopy.photo.src),
    email: `mailto:${site.email}`,
    telephone: `+${site.phone.e164}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: site.address.locality,
      addressCountry: site.address.countryCode,
    },
    alumniOf: { "@type": "CollegeOrUniversity", name: site.alumniOf },
    knowsAbout: skillGroups.flatMap((group) => group.items),
    // Profiles only; WhatsApp and mail are contact points, not identities.
    sameAs: site.socials
      .filter(
        (social) => social.icon === "linkedin" || social.icon === "github",
      )
      .map((social) => social.href),
  };
}

/**
 * JSON for a <script type="application/ld+json">. Escapes "<" so no value can
 * close the script tag early (the XSS guard recommended in Next's JSON-LD guide).
 */
export function serializeJsonLd(data: object): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
