import type { CSSProperties } from "react";
import { homeCopy } from "@/content/copy";

/**
 * The "#developer #programmer" band. The old site set these over a stock photo
 * of a stranger with a skrollr width animation; here it is type alone, with an
 * optional scroll-linked drift (.showcase-drift in globals.css). Lines alternate
 * direction via --drift. No heading: the tags are a visual beat, not a section.
 */
export function ShowcaseBand() {
  return (
    <div className="overflow-hidden border-y border-line bg-surface-alt py-16 sm:py-24">
      {homeCopy.showcaseTags.map((tag, i) => {
        const even = i % 2 === 0;
        return (
          <p
            key={tag}
            style={{ "--drift": even ? "8%" : "-8%" } as CSSProperties}
            className={`showcase-drift px-5 text-mega font-medium whitespace-nowrap sm:px-8 ${
              even
                ? "text-ink"
                : "text-right font-display font-normal text-accent italic"
            }`}
          >
            {tag}
          </p>
        );
      })}
    </div>
  );
}
