import type { Stat } from "./types";

// Values copied verbatim from the old site (home + about show the same three).
// They are likely stale — "Since 2021" makes it 5+ years as of 2026. Confirm
// with the owner before changing; see docs/SOURCE-REFERENCE.md.
export const stats: Stat[] = [
  { value: 2, suffix: "+", label: "Years of experience" },
  { value: 98, suffix: "%", label: "Of works completed" },
  { value: 2, label: "Companies I work with" },
];
