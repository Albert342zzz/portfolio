"use client";

import { clsx } from "clsx";
import { ChevronLeft, ChevronRight } from "lucide-react";
import {
  Children,
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { Button } from "./Button";

interface CarouselProps {
  /** Accessible name of the slide list. */
  label: string;
  /** Names the dots; followed by the slide number, e.g. "Show testimonial 2". */
  goToLabel: string;
  /** Pass labels to add previous/next buttons over the track's edges (from sm up). */
  arrows?: { previous: string; next: string };
  /** One child per slide; each is wrapped in an <li> as wide as the track. */
  children: ReactNode;
}

/**
 * One-slide-at-a-time slider on native CSS scroll-snap: swipe, trackpad and
 * wheel work without script, and the controls just scroll the track. No
 * autoplay and no infinite loop, on purpose (WCAG 2.2.2, and they're all a
 * library would add). At either end an arrow is aria-disabled rather than
 * disabled, so a keyboard user's focus isn't thrown away when the button
 * they're on stops working.
 */
export function Carousel({
  label,
  goToLabel,
  arrows,
  children,
}: CarouselProps) {
  const trackRef = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);
  const count = Children.count(children);

  /** Distance between the starts of two neighbouring slides. */
  const slideStep = useCallback(() => {
    const track = trackRef.current;
    if (!track) return 0;
    return (
      track.clientWidth + (parseFloat(getComputedStyle(track).columnGap) || 0)
    );
  }, []);

  const update = useCallback(() => {
    const track = trackRef.current;
    const step = slideStep();
    if (track && step > 0) setActive(Math.round(track.scrollLeft / step));
  }, [slideStep]);

  // ResizeObserver also fires once on observe, which sets the initial state.
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const observer = new ResizeObserver(update);
    observer.observe(track);
    return () => observer.disconnect();
  }, [update]);

  // No `behavior`: the track's CSS scroll-behavior applies, which globals.css
  // switches off for reduced motion.
  const goTo = (index: number) => {
    if (index < 0 || index >= count) return;
    trackRef.current?.scrollTo({ left: index * slideStep() });
  };

  return (
    <div>
      <div className="relative">
        <ul
          ref={trackRef}
          aria-label={label}
          onScroll={update}
          className="flex snap-x snap-mandatory [scrollbar-width:none] gap-6 overflow-x-auto overscroll-x-contain scroll-smooth"
        >
          {Children.map(children, (child) => (
            <li className="w-full shrink-0 snap-start">{child}</li>
          ))}
        </ul>
        {arrows && (
          // Wrappers carry position and breakpoint, so neither fights the
          // button's own utilities. Phones swipe or use the dots.
          <>
            <div className="absolute top-1/2 left-3 hidden -translate-y-1/2 sm:block">
              <Button
                variant="secondary"
                size="icon"
                aria-label={arrows.previous}
                aria-disabled={active === 0}
                onClick={() => goTo(active - 1)}
                className="shadow-md"
              >
                <ChevronLeft aria-hidden />
              </Button>
            </div>
            <div className="absolute top-1/2 right-3 hidden -translate-y-1/2 sm:block">
              <Button
                variant="secondary"
                size="icon"
                aria-label={arrows.next}
                aria-disabled={active === count - 1}
                onClick={() => goTo(active + 1)}
                className="shadow-md"
              >
                <ChevronRight aria-hidden />
              </Button>
            </div>
          </>
        )}
      </div>
      {/*
       * 24px buttons (WCAG 2.5.8) around an 8px dot. The current dot is wider
       * as well as darker, so the state isn't carried by colour alone; the
       * paler dots still measure 3.2:1 on white (WCAG 1.4.11).
       */}
      <div className={clsx("mt-6 flex", arrows ? "justify-center" : "-ml-2")}>
        {Array.from({ length: count }, (_, i) => (
          <button
            key={i}
            type="button"
            aria-label={`${goToLabel} ${i + 1}`}
            aria-current={i === active ? "true" : undefined}
            onClick={() => goTo(i)}
            className="group grid h-6 min-w-6 place-items-center rounded-full px-1"
          >
            <span className="h-2 w-2 rounded-full bg-accent/70 transition-[width,background-color] group-hover:bg-accent group-aria-current:w-5 group-aria-current:bg-accent" />
          </button>
        ))}
      </div>
    </div>
  );
}
