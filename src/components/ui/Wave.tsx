import { clsx } from "clsx";

interface WaveProps {
  /** Set the fill with a text colour, e.g. `text-surface-alt`. */
  className?: string;
}

/**
 * Wavy section edge, as on the old site. The filled part is at the bottom, so
 * put it at the top of the section whose colour it takes. Decorative only.
 */
export function Wave({ className }: WaveProps) {
  return (
    <svg
      aria-hidden
      focusable="false"
      viewBox="0 0 1440 120"
      preserveAspectRatio="none"
      className={clsx(
        // -mb-px tucks the next block over the SVG's edge, hiding the subpixel seam.
        "-mb-px block h-[clamp(2.5rem,7vw,7rem)] w-full fill-current",
        className,
      )}
    >
      <path d="M0 48C220-6 420 14 620 64s380 54 580 6c100-24 180-18 240-4v54H0Z" />
    </svg>
  );
}
