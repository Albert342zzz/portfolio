import { clsx } from "clsx";
import type { ReactNode } from "react";

/** The old site's card colours, in its order; a sixth card wraps to the first. */
const tints = [
  "bg-tint-sky",
  "bg-tint-sage",
  "bg-tint-rose",
  "bg-tint-stone",
  "bg-tint-mint",
] as const;

interface TintCardProps {
  /** Position in the list; picks the colour. */
  index: number;
  className?: string;
  children: ReactNode;
}

/** Borderless pastel panel (services on home, skills on about). */
export function TintCard({ index, className, children }: TintCardProps) {
  return (
    <div
      className={clsx(
        "rounded-md p-8 sm:p-10",
        tints[index % tints.length],
        className,
      )}
    >
      {children}
    </div>
  );
}
