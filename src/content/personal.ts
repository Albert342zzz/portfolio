import type { PersonalInfoItem } from "./types";
import { site } from "./site";

/*
 * "Personal Information" on the About page. Started as the old site's list;
 * the owner since dropped the date of birth and the university (the intro and
 * the structured data still name it), shows WhatsApp as a link instead of the
 * phone number, and added availability and languages for recruiters abroad.
 */
export const personalInfo: PersonalInfoItem[] = [
  { label: "Name", value: site.name },
  { label: "Email", value: site.email, href: `mailto:${site.email}` },
  {
    label: "WhatsApp",
    value: "Chat on WhatsApp",
    href: `https://wa.me/${site.phone.e164}`,
  },
  { label: "Current Location", value: "Jakarta, Indonesia" },
  { label: "Availability", value: "Open to remote & relocation" },
  { label: "Languages", value: site.languages.join(", ") },
  { label: "Degree", value: "Bachelor of Computer Science (Informatics)" },
];
