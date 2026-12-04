import type { SiteConfig } from "./types";

export const site: SiteConfig = {
  name: "Albert David",
  role: "Software Engineer",
  headline: "Software Engineer (Flutter & Next.js) · Jakarta",
  description:
    "Albert David is a software engineer based in Jakarta, Indonesia, building web and mobile apps with Flutter, Next.js, React, Spring Boot and Laravel.",
  location: "Jakarta, Indonesia",
  languages: ["Indonesian", "English"],
  address: { locality: "Jakarta", countryCode: "ID" },
  alumniOf: "Atma Jaya Yogyakarta University",
  since: 2021,
  email: "albertdavidmulyadi@gmail.com",
  // Only builds the wa.me link; the number itself is shown nowhere (owner's wish).
  phone: { e164: "6285156924502" },
  // Production origin for metadataBase, canonical URLs, OG images and the
  // sitemap. NEXT_PUBLIC_SITE_URL overrides it (e.g. for a preview host).
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://albertdavid.my.id",
  cvUrl:
    "https://drive.google.com/file/d/107ycOKJjz-hfrmfCM0w1X6Vq2JsosiQJ/view?usp=drive_link",
  logo: {
    src: "/images/logo/wordmark.png",
    alt: "Albert David",
    width: 891,
    height: 63,
  },
  nav: [
    { label: "About Me", href: "/about" },
    { label: "Works", href: "/works" },
    { label: "Contact", href: "/#contact" },
  ],
  socials: [
    {
      label: "WhatsApp",
      href: "https://wa.me/6285156924502",
      icon: "whatsapp",
    },
    {
      label: "Email",
      href: "mailto:albertdavidmulyadi@gmail.com",
      icon: "mail",
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/albert-david-117a30250/",
      icon: "linkedin",
    },
    {
      label: "GitHub",
      href: "https://github.com/Albert342zzz",
      icon: "github",
    },
  ],
};
