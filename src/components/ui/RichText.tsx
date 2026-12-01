import { Fragment } from "react";
import type { RichText as RichTextValue } from "@/content/types";

/**
 * Renders content RichText: `{ em }` runs get the old site's purple-red-orange
 * gradient. Plain strings pass through unchanged, so a heading can take either.
 */
export function RichText({ value }: { value: RichTextValue | string }) {
  if (typeof value === "string") return value;

  return value.map((part, i) =>
    typeof part === "string" ? (
      <Fragment key={i}>{part}</Fragment>
    ) : (
      <em key={i} className="text-gradient-horizon not-italic">
        {part.em}
      </em>
    ),
  );
}
