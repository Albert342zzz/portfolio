"use client";

import { clsx } from "clsx";
import { ChevronsUp } from "lucide-react";
import { useSyncExternalStore } from "react";
import { ButtonAnchor } from "@/components/ui/Button";

const THRESHOLD = 600;

// Scroll position as an external store: the component re-renders only when the
// boolean flips, not on every scroll event.
const subscribe = (onChange: () => void) => {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
};
const getSnapshot = () => window.scrollY > THRESHOLD;
const getServerSnapshot = () => false;

/**
 * Floating "back to top" control, shown after scrolling past THRESHOLD. It is a
 * link to `#top` (the <body>), not a scripted scrollTo: the browser moves the
 * keyboard focus start point to the top along with the scroll, and the smooth
 * scroll comes from CSS, which globals.css already disables for reduced motion.
 * While hidden it is `inert`, so it can't be tabbed to or read out.
 */
export function GoToTop({ label }: { label: string }) {
  const visible = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );

  return (
    <div
      inert={!visible}
      className={clsx(
        "fixed right-5 bottom-5 z-30 transition duration-300 ease-out-expo sm:right-8 sm:bottom-8",
        !visible && "pointer-events-none translate-y-3 opacity-0",
      )}
    >
      <ButtonAnchor
        href="#top"
        variant="secondary"
        size="icon"
        aria-label={label}
        className="shadow-lg"
      >
        {/* The old site's double chevron in a white circle. */}
        <ChevronsUp aria-hidden />
      </ButtonAnchor>
    </div>
  );
}
