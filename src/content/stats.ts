import type { Stat } from "./types";

// Values copied verbatim from the old site (home + about show the same three).
// They are likely stale — "Since 2021" makes it 5+ years as of 2026. Confirm
// with the owner before changing; see docs/SOURCE-REFERENCE.md. Labels are
// lower case as on the old site, written out rather than CSS-lowercased so "I"
// keeps its capital.
export const stats: Stat[] = [
  { value: 2, suffix: "+", label: "years of experience" },
  { value: 98, suffix: "%", label: "of works completed" },
  { value: 2, label: "companies I work with" },
];
