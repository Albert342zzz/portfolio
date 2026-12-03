import type { Stat } from "./types";

// Updated by the owner from their CV (Dec 2026): the four companies are
// Central Asia Raya, Hope Indonesia Training Center, the Raja Ampat regional
// tax office and Bank Raya. The old "98% of works completed" said nothing
// concrete, so it became the two platforms. Labels are lower case as on the old
// site, written out rather than CSS-lowercased so "I" keeps its capital.
export const stats: Stat[] = [
  { value: 4, suffix: "+", label: "years of experience" },
  { value: 4, label: "companies I've worked with" },
  { value: 2, label: "platforms: web & mobile" },
];
