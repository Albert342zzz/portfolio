import type { PersonalInfoItem } from "./types";
import { site } from "./site";

// "Personal Information" list from the old About page, in its original order.
export const personalInfo: PersonalInfoItem[] = [
  { label: "Name", value: site.name },
  { label: "Date of Birth", value: "14 September 2000" },
  { label: "Email", value: site.email, href: `mailto:${site.email}` },
  {
    label: "Phone",
    value: site.phone.display,
    href: `https://wa.me/${site.phone.e164}`,
  },
  { label: "Current Location", value: "Jakarta" },
  { label: "Degree", value: "Bachelor of Computer Science (Informatics)" },
  { label: "Education", value: "Atma Jaya Yogyakarta University" },
];
