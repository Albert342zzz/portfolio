import { Fragment } from "react";
import type { RichText as RichTextValue } from "@/content/types";

const emphasisClasses = {
  /** PT Serif italic in the accent colour. */
  serif: "font-serif text-accent italic",
  /** The old site's purple-red-orange gradient text. Large bold text only. */
  gradient: "text-gradient-horizon not-italic",
} as const;

interface RichTextProps {
  value: RichTextValue | string;
  emphasis?: keyof typeof emphasisClasses;
}

/**
 * Renders content RichText: `{ em }` runs are where the old site used gradient
 * text. Plain strings pass through unchanged, so a heading can take either.
 */
export function RichText({ value, emphasis = "serif" }: RichTextProps) {
  if (typeof value === "string") return value;

  return value.map((part, i) =>
    typeof part === "string" ? (
      <Fragment key={i}>{part}</Fragment>
    ) : (
      <em key={i} className={emphasisClasses[emphasis]}>
        {part.em}
      </em>
    ),
  );
}
