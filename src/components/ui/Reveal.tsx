"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { isInViewport, observeOnce, prefersReducedMotion } from "@/lib/motion";

interface RevealProps {
  /** Stagger offset in ms, for items revealed together in a row or grid. */
  delay?: number;
  className?: string;
  children: ReactNode;
}

/**
 * Fades its content up the first time it scrolls into view.
 *
 * The server HTML is always fully visible: the element is only hidden (via
 * data-reveal="hidden", styled in globals.css) after hydration, and only when it
 * starts below the fold. So content is readable without JS, nothing above the
 * fold flashes, and reduced-motion users never see it hidden at all.
 */
export function Reveal({ delay = 0, className, children }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion() || isInViewport(el)) return;
    el.dataset.reveal = "hidden";
    return observeOnce(el, () => {
      el.dataset.reveal = "shown";
    });
  }, []);

  return (
    <div
      ref={ref}
      className={className}
      style={
        delay
          ? ({ "--reveal-delay": `${delay}ms` } as CSSProperties)
          : undefined
      }
    >
      {children}
    </div>
  );
}
