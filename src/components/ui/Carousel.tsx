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

interface BaseProps {
  /** Accessible name of the slide list. */
  label: string;
  /** Width of each slide, e.g. "w-[85%] md:w-[calc((100%-1.5rem)/2)]". */
  itemClassName: string;
  /** One child per slide; each is wrapped in an <li>. */
  children: ReactNode;
}

/** Previous/next buttons above the track (default). */
interface ArrowProps extends BaseProps {
  controls?: "arrows";
  labels: { previous: string; next: string };
}

/** One dot per slide below the track, as on the old testimonial slider. */
interface DotProps extends BaseProps {
  controls: "dots";
  /** `goTo` is followed by the slide number, e.g. "Show testimonial 2". */
  labels: { goTo: string };
}

type CarouselProps = ArrowProps | DotProps;

/**
 * Horizontal slider on native CSS scroll-snap: swipe, trackpad and wheel work
 * without script, and the controls just scroll the track. No autoplay and no
 * infinite loop, on purpose (WCAG 2.2.2, and they're all a library would add).
 * At either end an arrow is aria-disabled rather than disabled, so a keyboard
 * user's focus isn't thrown away when the button they're on stops working.
 */
export function Carousel(props: CarouselProps) {
  const { label, itemClassName, children } = props;
  const trackRef = useRef<HTMLUListElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);
  const [active, setActive] = useState(0);
  const count = Children.count(children);

  /** Distance between the starts of two neighbouring slides. */
  const slideStep = useCallback(() => {
    const track = trackRef.current;
    const slide = track?.firstElementChild;
    if (!track || !(slide instanceof HTMLElement)) return 0;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    return slide.offsetWidth + gap;
  }, []);

  const update = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const max = track.scrollWidth - track.clientWidth;
    const end = track.scrollLeft >= max - 1;
    setAtStart(track.scrollLeft <= 1);
    setAtEnd(end);
    const step = slideStep();
    if (step > 0) {
      setActive(end ? count - 1 : Math.round(track.scrollLeft / step));
    }
  }, [count, slideStep]);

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
  const scrollToSlide = (index: number) => {
    trackRef.current?.scrollTo({ left: index * slideStep() });
  };

  const step = (direction: 1 | -1) => {
    if ((direction === -1 && atStart) || (direction === 1 && atEnd)) return;
    trackRef.current?.scrollBy({ left: direction * slideStep() });
  };

  const track = (
    <ul
      ref={trackRef}
      aria-label={label}
      onScroll={update}
      className={clsx(
        "flex snap-x snap-mandatory [scrollbar-width:none] gap-6 overflow-x-auto overscroll-x-contain scroll-smooth",
        props.controls !== "dots" && "mt-6",
      )}
    >
      {Children.map(children, (child) => (
        <li className={clsx("shrink-0 snap-start", itemClassName)}>{child}</li>
      ))}
    </ul>
  );

  if (props.controls === "dots") {
    return (
      <div>
        {track}
        {/*
         * 24px buttons (WCAG 2.5.8) around an 8px dot. The current dot is wider
         * as well as darker, so the state isn't carried by colour alone; the
         * paler dots still measure 3.2:1 on white (WCAG 1.4.11).
         */}
        <div className="mt-6 -ml-2 flex">
          {Array.from({ length: count }, (_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`${props.labels.goTo} ${i + 1}`}
              aria-current={i === active ? "true" : undefined}
              onClick={() => scrollToSlide(i)}
              className="group grid h-6 min-w-6 place-items-center rounded-full px-1"
            >
              <span className="h-2 w-2 rounded-full bg-accent/70 transition-[width,background-color] group-hover:bg-accent group-aria-current:w-5 group-aria-current:bg-accent" />
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-end gap-2">
        <Button
          variant="secondary"
          size="icon"
          aria-label={props.labels.previous}
          aria-disabled={atStart}
          onClick={() => step(-1)}
        >
          <ChevronLeft aria-hidden />
        </Button>
        <Button
          variant="secondary"
          size="icon"
          aria-label={props.labels.next}
          aria-disabled={atEnd}
          onClick={() => step(1)}
        >
          <ChevronRight aria-hidden />
        </Button>
      </div>
      {track}
    </div>
  );
}
