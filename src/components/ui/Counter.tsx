"use client";

import { useEffect, useRef } from "react";
import { isInViewport, observeOnce, prefersReducedMotion } from "@/lib/motion";

interface CounterProps {
  value: number;
  prefix?: string;
  suffix?: string;
  /** Animation length in ms. */
  duration?: number;
}

const easeOutCubic = (t: number) => 1 - (1 - t) ** 3;

/**
 * A number that counts up from 0 the first time it scrolls into view.
 *
 * The final value is server-rendered, so it is correct without JS. Like Reveal,
 * it only resets to 0 when it starts below the fold and motion is allowed.
 * Frames write the existing text node directly instead of setting state: no
 * re-render per frame, and React keeps its reference to the node. Screen readers
 * get the final value from the sr-only copy and never hear the ticking digits.
 */
export function Counter({
  value,
  prefix = "",
  suffix = "",
  duration = 1600,
}: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const format = (n: number) => `${prefix}${n}${suffix}`;
  const final = format(value);

  useEffect(() => {
    const text = ref.current?.firstChild;
    const el = ref.current;
    if (!el || !(text instanceof Text)) return;
    if (prefersReducedMotion() || isInViewport(el)) return;

    const show = (n: number) => {
      text.data = `${prefix}${n}${suffix}`;
    };
    let frame = 0;
    show(0);
    const stopObserving = observeOnce(el, () => {
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.min((now - start) / duration, 1);
        show(Math.round(value * easeOutCubic(t)));
        if (t < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    });

    return () => {
      stopObserving();
      cancelAnimationFrame(frame);
      show(value);
    };
  }, [value, prefix, suffix, duration]);

  return (
    <>
      <span ref={ref} aria-hidden className="tabular-nums">
        {final}
      </span>
      <span className="sr-only">{final}</span>
    </>
  );
}
