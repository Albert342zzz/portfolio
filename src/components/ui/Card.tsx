import { clsx } from "clsx";
import type { ReactNode } from "react";

interface CardProps {
  /** Pick the element that fits the content: `li` inside a list, `article` for standalone items. */
  as?: "div" | "article" | "li";
  /** `alt` sits on the default page background; use `surface` inside a `bg-surface-alt` section. */
  tone?: "surface" | "alt";
  className?: string;
  children: ReactNode;
}

/** Bordered panel. The hairline border keeps light screenshots from bleeding into the page. */
export function Card({
  as: Tag = "div",
  tone = "alt",
  className,
  children,
}: CardProps) {
  return (
    <Tag
      className={clsx(
        "rounded-2xl border border-line p-6 sm:p-8",
        tone === "alt" ? "bg-surface-alt" : "bg-surface",
        className,
      )}
    >
      {children}
    </Tag>
  );
}
