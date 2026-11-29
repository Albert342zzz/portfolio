import { site } from "@/content/site";

/**
 * "ALBERT DAVID." set as live text rather than the old wordmark PNG, but in
 * its look: heavy, widely tracked capitals. Sharp at any density and no image
 * request. The full stop is decoration, hidden from assistive tech.
 */
export function Wordmark() {
  return (
    <span className="text-base font-extrabold tracking-[0.4em] whitespace-nowrap uppercase sm:text-lg">
      {site.name}
      <span aria-hidden>.</span>
    </span>
  );
}
