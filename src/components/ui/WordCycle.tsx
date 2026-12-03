interface WordCycleProps {
  /**
   * Shown one at a time, in turn. Exactly three: the `word-cycle` keyframes in
   * globals.css give each a third of the cycle.
   */
  items: readonly [string, string, string];
  /** Classes for every item, e.g. the gradient. */
  itemClassName?: string;
}

/** "A, B, and C": how screen readers hear the whole set. */
const list = new Intl.ListFormat("en", { type: "conjunction" });

/**
 * The old hero's rotating words, here whole job titles: one at a time, fading
 * up and out in turn, forever. CSS only (the `animate-word-cycle` keyframes in
 * globals.css), so it stays a Server Component and runs without JS.
 *
 * - Screen readers get every item once, as a list; the moving copy is
 *   aria-hidden.
 * - With reduced motion (or a browser that can't tell) the first item just
 *   stands there.
 * - All items share one grid cell, as tall as the tallest, so a title that
 *   wraps onto two lines on a phone doesn't shift the page.
 * - They pause together on hover. There is deliberately no pause button: the
 *   owner chose that knowing endless motion without one misses WCAG 2.2.2.
 */
export function WordCycle({ items, itemClassName = "" }: WordCycleProps) {
  return (
    <>
      <span className="sr-only">{list.format(items)}</span>
      <span aria-hidden className={`block motion-safe:hidden ${itemClassName}`}>
        {items[0]}
      </span>
      <span
        aria-hidden
        className="group/words hidden justify-items-center motion-safe:grid"
      >
        {items.map((item, i) => (
          <span
            key={item}
            className={`animate-word-cycle text-balance [grid-area:1/1] group-hover/words:[animation-play-state:paused] ${itemClassName}`}
            // A third of the cycle apart, so one leaves as the next arrives.
            style={{
              animationDelay: `calc(var(--word-cycle-duration) * ${i / items.length})`,
            }}
          >
            {item}
          </span>
        ))}
      </span>
    </>
  );
}
