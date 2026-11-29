import type { Client } from "./types";

export const clients: Client[] = [
  {
    name: "PT. AJ Central Asia Raya",
    logo: {
      src: "/images/clients/central-asia-raya.png",
      alt: "PT. AJ Central Asia Raya",
      width: 300,
      height: 121,
    },
    backdrop: "light",
  },
  {
    name: "Hope Indonesia Training Center",
    logo: {
      src: "/images/clients/hope-indonesia.png",
      alt: "Hope Indonesia Training Center",
      width: 600,
      height: 487,
    },
    // Transparent PNG with yellow lettering: unreadable on a white surface.
    backdrop: "dark",
    url: "https://hopeindonesiatc.com/",
  },
];
