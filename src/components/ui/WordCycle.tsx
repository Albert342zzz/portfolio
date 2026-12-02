interface WordCycleProps {
  /** The two words shown in turn; together they are the phrase screen readers hear. */
  words: readonly [string, string];
  /** Classes for every word, e.g. the gradient. */
  wordClassName?: string;
}

/**
 * The old hero's rotating words: one word at a time, fading up and out in
 * turn, forever. CSS only (the `animate-word-cycle` keyframes in globals.css),
 * so it stays a Server Component and runs without JS.
 *
 * - Screen readers get the plain phrase once; the moving copy is aria-hidden.
 * - With reduced motion (or a browser that can't tell) the phrase just sits
 *   there, on as many lines as it needs.
 * - Both words pause together on hover. There is deliberately no pause button:
 *   the owner chose that knowing endless motion without one misses WCAG 2.2.2.
 */
export function WordCycle({ words, wordClassName = "" }: WordCycleProps) {
  return (
    <>
      <span className="motion-safe:sr-only">{words.join(" ")}</span>
      {/* One grid cell for both words: as wide as the longer one, one line high. */}
      <span
        aria-hidden
        className="group/words hidden justify-items-center whitespace-nowrap motion-safe:grid"
      >
        {words.map((word, i) => (
          <span
            key={word}
            className={`animate-word-cycle [grid-area:1/1] group-hover/words:[animation-play-state:paused] ${wordClassName}`}
            // Half the cycle apart, so one leaves as the other arrives.
            style={{
              animationDelay: `calc(var(--word-cycle-duration) * ${i / 2})`,
            }}
          >
            {word}
          </span>
        ))}
      </span>
    </>
  );
}
