import { clsx } from "clsx";
import { Wave } from "@/components/ui/Wave";
import { homeCopy } from "@/content/copy";

/*
 * Each row repeats its tags so it stays wider than the screen however far it
 * has drifted (±12% of its own width, see .showcase-row in globals.css).
 */
const repeats = 3;

/**
 * The "#developer #programmer" band (home and about). The old site set these
 * over a stock photo of a stranger; here the band is dark and lit with the hero
 * gradient's colours (.showcase-band in globals.css), widening to full bleed as
 * it scrolls in on the grey the section above ends with. The closing wave is a
 * full-width sibling, not part of the band: it doesn't widen along, and it
 * overlaps the band's fractional bottom edge, which would show as a dark line.
 * No heading: the tags are a visual beat, not a section. They were dead `#`
 * links on the old site; here they are plain text.
 *
 * Above and below, two rows of outlined tags drift in opposite directions as
 * the band scrolls past. They are decoration (aria-hidden, repeated), driven by
 * the reader's own scrolling, so nothing moves on its own; with reduced motion
 * or without scroll-driven animations they simply stand still. The band clips
 * them with overflow: clip, not hidden: hidden would make it a scroll
 * container, and the rows' view() timeline would then never move.
 */
export function ShowcaseBand() {
  const [above, below] = homeCopy.showcaseRows;

  return (
    <div className="relative bg-surface-alt">
      <div className="showcase-band flex min-h-[clamp(20rem,70vh,38rem)] flex-col items-center justify-center gap-[clamp(2rem,4vw,3rem)] overflow-clip pb-[clamp(2.5rem,7vw,7rem)]">
        {above && <TagRow tags={above} direction="left" />}
        <p className="flex flex-wrap justify-center gap-x-[0.8em] gap-y-2 px-5 text-center text-display font-bold text-surface">
          {homeCopy.showcaseTags.map((tag) => (
            <span
              key={tag}
              className="underline decoration-[0.06em] underline-offset-[0.14em]"
            >
              {tag}
            </span>
          ))}
        </p>
        {below && <TagRow tags={below} direction="right" />}
      </div>
      <Wave className="absolute inset-x-0 bottom-0 text-surface" />
    </div>
  );
}

function TagRow({
  tags,
  direction,
}: {
  tags: readonly string[];
  direction: "left" | "right";
}) {
  return (
    // A flex item wider than the band, centred, so it overflows both sides.
    <div
      aria-hidden
      className={clsx(
        "showcase-row flex w-max shrink-0 gap-x-[0.9em] text-[clamp(1.5rem,1rem+2.4vw,3rem)] leading-none font-bold whitespace-nowrap select-none",
        direction === "right" && "showcase-row-reverse",
      )}
    >
      {Array.from({ length: repeats }, (_, r) =>
        tags.map((tag) => <span key={`${r}-${tag}`}>{tag}</span>),
      )}
    </div>
  );
}
