import { clsx } from "clsx";
import type { ReactNode } from "react";

interface ContainerProps {
  as?: "div" | "section" | "header" | "footer" | "main" | "nav";
  /** `page` is the site-wide content width; `narrow` is for reading-length prose. */
  size?: "page" | "narrow";
  className?: string;
  children: ReactNode;
}

/** Horizontal page frame: centred, max width, side gutters. No vertical spacing. */
export function Container({
  as: Tag = "div",
  size = "page",
  className,
  children,
}: ContainerProps) {
  return (
    <Tag
      className={clsx(
        "mx-auto w-full px-5 sm:px-8",
        size === "page" ? "max-w-page" : "max-w-3xl",
        className,
      )}
    >
      {children}
    </Tag>
  );
}
