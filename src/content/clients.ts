import type { Client } from "./types";

// In the owner's chosen order: Bank Raya, Central Asia Raya, Raja Ampat, Hope.
// Logo files are named after the client in kebab-case
// (`public/images/clients/<client>.png`), trimmed to the mark and transparent,
// so they sit on any background. Company names follow the projects' `client`
// field; "PT" has no full stop (Indonesian spelling rules write initialisms
// without one).
export const clients: Client[] = [
  {
    name: "PT Bank Raya Indonesia Tbk",
    logo: {
      src: "/images/clients/bank-raya.png",
      alt: "Bank Raya, BRI group",
      width: 600,
      height: 329,
    },
    url: "https://bankraya.co.id/",
  },
  {
    name: "PT AJ Central Asia Raya",
    logo: {
      src: "/images/clients/central-asia-raya.png",
      alt: "PT AJ Central Asia Raya",
      width: 300,
      height: 121,
    },
    url: "https://www.car.co.id/",
  },
  {
    name: "Badan Pengelola Pajak dan Retribusi Daerah Kabupaten Raja Ampat",
    logo: {
      src: "/images/clients/raja-ampat.png",
      alt: "Coat of arms of Raja Ampat Regency",
      width: 345,
      height: 440,
    },
    url: "https://rajaampatkab.go.id/",
  },
  {
    name: "Hope Indonesia Training Center",
    logo: {
      src: "/images/clients/hope-indonesia.png",
      alt: "Hope Indonesia Training Center",
      width: 600,
      height: 453,
    },
    url: "https://hopeindonesiatc.com/",
  },
];
