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
  labels: { previous: string; next: string };
  /** Width of each slide, e.g. "w-[85%] md:w-[calc((100%-1.5rem)/2)]". */
  itemClassName: string;
  /** One child per slide; each is wrapped in an <li>. */
  children: ReactNode;
}

/**
 * Horizontal slider on native CSS scroll-snap: swipe, trackpad and wheel work
 * without script, and the buttons just call scrollBy. No autoplay and no
 * infinite loop, on purpose (WCAG 2.2.2, and they're all a library would add).
 * At either end the button is aria-disabled rather than disabled, so a keyboard
 * user's focus isn't thrown away when the button they're on stops working.
 */
export function Carousel({
  label,
  labels,
  itemClassName,
  children,
}: CarouselProps) {
  const trackRef = useRef<HTMLUListElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const updateEdges = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const max = track.scrollWidth - track.clientWidth;
    setAtStart(track.scrollLeft <= 1);
    setAtEnd(track.scrollLeft >= max - 1);
  }, []);

  // ResizeObserver also fires once on observe, which sets the initial state.
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const observer = new ResizeObserver(updateEdges);
    observer.observe(track);
    return () => observer.disconnect();
  }, [updateEdges]);

  const step = (direction: 1 | -1) => {
    const track = trackRef.current;
    const slide = track?.firstElementChild;
    if (!track || !(slide instanceof HTMLElement)) return;
    if ((direction === -1 && atStart) || (direction === 1 && atEnd)) return;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    // No `behavior`: the track's CSS scroll-behavior applies, which
    // globals.css switches off for reduced motion.
    track.scrollBy({ left: direction * (slide.offsetWidth + gap) });
  };

  return (
    <div>
      <div className="flex justify-end gap-2">
        <Button
          variant="secondary"
          size="icon"
          aria-label={labels.previous}
          aria-disabled={atStart}
          onClick={() => step(-1)}
        >
          <ChevronLeft aria-hidden />
        </Button>
        <Button
          variant="secondary"
          size="icon"
          aria-label={labels.next}
          aria-disabled={atEnd}
          onClick={() => step(1)}
        >
          <ChevronRight aria-hidden />
        </Button>
      </div>
      <ul
        ref={trackRef}
        aria-label={label}
        onScroll={updateEdges}
        className="mt-6 flex snap-x snap-mandatory [scrollbar-width:none] gap-6 overflow-x-auto overscroll-x-contain scroll-smooth"
      >
        {Children.map(children, (child) => (
          <li className={clsx("shrink-0 snap-start", itemClassName)}>
            {child}
          </li>
        ))}
      </ul>
    </div>
  );
}
