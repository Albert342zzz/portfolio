import { Fragment } from "react";

interface WordRevealProps {
  words: readonly string[];
  /** Classes for each word, e.g. to give one word the accent. */
  wordClassName?: (index: number) => string | undefined;
}

/**
 * Words that rise in one after another, once, on page load. CSS only (the
 * `animate-word-in` keyframes in globals.css), so it stays a Server Component
 * and works without JS. Plays once rather than cycling forever: endless motion
 * longer than 5s would need a pause control (WCAG 2.2.2). The text is ordinary
 * inline text, so screen readers and copy-paste see the plain phrase.
 */
export function WordReveal({ words, wordClassName }: WordRevealProps) {
  return words.map((word, i) => (
    <Fragment key={word}>
      {i > 0 && " "}
      <span
        className={`inline-block animate-word-in ${wordClassName?.(i) ?? ""}`}
        style={{ animationDelay: `${150 + i * 140}ms` }}
      >
        {word}
      </span>
    </Fragment>
  ));
}
