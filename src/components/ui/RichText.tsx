import { Fragment } from "react";
import type { RichText as RichTextValue } from "@/content/types";

/**
 * Renders content RichText. `{ em }` runs are where the old site used gradient
 * text; here they get the display serif in the accent colour. Plain strings pass
 * through unchanged, so a heading can take either.
 */
export function RichText({ value }: { value: RichTextValue | string }) {
  if (typeof value === "string") return value;

  return value.map((part, i) =>
    typeof part === "string" ? (
      <Fragment key={i}>{part}</Fragment>
    ) : (
      <em key={i} className="font-display font-normal text-accent italic">
        {part.em}
      </em>
    ),
  );
}
