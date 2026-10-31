import { site } from "@/content/site";

/**
 * "ALBERT DAVID." set as live text rather than the old wordmark PNG: sharp at
 * any density, no image request, and it takes the accent colour. The full stop
 * is decoration, hidden from assistive tech.
 */
export function Wordmark() {
  return (
    <span className="text-sm font-semibold tracking-[0.25em] whitespace-nowrap uppercase">
      {site.name}
      <span aria-hidden className="text-accent">
        .
      </span>
    </span>
  );
}
