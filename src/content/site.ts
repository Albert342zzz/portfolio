import type { SiteConfig } from "./types";

export const site: SiteConfig = {
  name: "Albert David",
  role: "Full Stack Developer",
  description:
    "Albert David is a full stack developer based in Yogyakarta, Indonesia, building web and mobile applications with Flutter, Java Spring Boot, Laravel and Angular.",
  location: "Yogyakarta, Indonesia",
  address: { locality: "Yogyakarta", countryCode: "ID" },
  alumniOf: "Atma Jaya Yogyakarta University",
  since: 2021,
  email: "albertdavidmulyadi@gmail.com",
  phone: {
    display: "0851-5692-4502",
    international: "+62-851-5692-4502",
    e164: "6285156924502",
  },
  // No production domain yet. Set NEXT_PUBLIC_SITE_URL at deploy time so
  // metadataBase, canonical URLs, OG images and the sitemap point at the real host.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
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
