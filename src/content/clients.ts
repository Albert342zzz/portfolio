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
  },
  {
    name: "Hope Indonesia Training Center",
    // Transparent PNG with yellow lettering: low contrast on a white surface.
    // Needs a dark or tinted backdrop in ClientLogos.
    logo: {
      src: "/images/clients/hope-indonesia.png",
      alt: "Hope Indonesia Training Center",
      width: 600,
      height: 487,
    },
    url: "https://hopeindonesiatc.com/",
  },
];
