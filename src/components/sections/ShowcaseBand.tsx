import { Wave } from "@/components/ui/Wave";
import { homeCopy } from "@/content/copy";

/**
 * The "#developer #programmer" band (home and about). The old site set these
 * over a stock photo of a stranger; here the band is dark and lit with the hero
 * gradient's colours (.showcase-band in globals.css), widening to full bleed as
 * it scrolls in on the grey the section above ends with. The closing wave is a
 * full-width sibling, not part of the band: it doesn't widen along, and it
 * overlaps the band's fractional bottom edge, which would show as a dark line.
 * No heading: the tags are a visual beat, not a section. They were dead `#`
 * links on the old site; here they are plain text.
 */
export function ShowcaseBand() {
  return (
    <div className="relative bg-surface-alt">
      <div className="showcase-band flex min-h-[clamp(20rem,70vh,38rem)] items-center justify-center px-5 pb-[clamp(2.5rem,7vw,7rem)]">
        <p className="flex flex-wrap justify-center gap-x-[0.8em] gap-y-2 text-center text-display font-bold text-surface">
          {homeCopy.showcaseTags.map((tag) => (
            <span
              key={tag}
              className="underline decoration-[0.06em] underline-offset-[0.14em]"
            >
              {tag}
            </span>
          ))}
        </p>
      </div>
      <Wave className="absolute inset-x-0 bottom-0 text-surface" />
    </div>
  );
}
