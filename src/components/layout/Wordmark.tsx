import type { CSSProperties } from "react";
import { site } from "@/content/site";

/** text-gradient-horizon's stops (globals.css); each is ≥ 4.75:1 on white. */
const horizon = ["#833ab4", "#e11d1d", "#c9480f"] as const;

/**
 * The horizon gradient's colour at t (0–1), so each letter can take its own
 * slice of it. (background-clip: text on the whole word would not follow
 * letters that move on their own.) Mixed between neighbouring stops, as the
 * gradient itself is; every mix measures ≥ 4.75:1 on white too.
 */
function horizonAt(t: number): string {
  const scaled = t * (horizon.length - 1);
  const i = Math.min(Math.floor(scaled), horizon.length - 2);
  const share = Math.round((scaled - i) * 100);
  return `color-mix(in srgb, ${horizon[i + 1]} ${share}%, ${horizon[i]})`;
}

const letterClass =
  "inline-block transition-colors duration-300 group-hover/brand:text-(--hover) group-focus-visible/brand:text-(--hover) motion-safe:group-hover/brand:animate-letter-hop motion-safe:group-focus-visible/brand:animate-letter-hop";

/**
 * "ALBERT DAVID." set as live text rather than the old wordmark PNG, but in
 * its look: heavy, widely tracked capitals. Sharp at any density and no image
 * request. The full stop takes the gradient's last colour, so the mark has a
 * touch of colour even where nothing hovers (phones).
 *
 * Inside a `group/brand` link (the header), hovering or focusing it plays a
 * wave: the letters hop one after another while the nav's horizon gradient
 * sweeps across them, left to right. With reduced motion only the colour
 * changes. Screen readers get the name once; the split letters are hidden.
 */
export function Wordmark() {
  const letters = [...site.name.replace(/ /g, " "), "."];
  const last = letters.length - 1;

  return (
    <span className="text-base font-extrabold tracking-[0.4em] whitespace-nowrap uppercase sm:text-lg">
      <span className="sr-only">{site.name}</span>
      <span aria-hidden>
        {letters.map((letter, i) => (
          <span
            key={i}
            className={letterClass}
            style={
              {
                "--hover": horizonAt(i / last),
                ...(i === last && { color: horizon[horizon.length - 1] }),
                transitionDelay: `${i * 30}ms`,
                animationDelay: `${i * 35}ms`,
              } as CSSProperties
            }
          >
            {letter}
          </span>
        ))}
      </span>
    </span>
  );
}
