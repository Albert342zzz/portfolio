// Shared helpers for the scroll-triggered client leaves (Reveal, Counter).
// Plain functions rather than hooks: each caller runs them once inside its own
// effect, so there is no state to share and nothing to re-render.

export function prefersReducedMotion(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** True if any part of the element is inside the viewport right now. */
export function isInViewport(el: Element): boolean {
  const rect = el.getBoundingClientRect();
  return rect.top < window.innerHeight && rect.bottom > 0;
}

/**
 * Calls `onEnter` the first time the element scrolls into view, then stops
 * observing. Returns a cleanup function for useEffect.
 */
export function observeOnce(el: Element, onEnter: () => void): () => void {
  const observer = new IntersectionObserver(
    (entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        observer.disconnect();
        onEnter();
      }
    },
    { threshold: 0.1, rootMargin: "0px 0px -10% 0px" },
  );
  observer.observe(el);
  return () => observer.disconnect();
}
