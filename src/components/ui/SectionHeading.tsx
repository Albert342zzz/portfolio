import { clsx } from "clsx";
import type { RichText as RichTextValue } from "@/content/types";
import { RichText } from "./RichText";

interface SectionHeadingProps {
  title: RichTextValue | string;
  eyebrow?: string;
  description?: string;
  /** 1 only for the page's single <h1>; sections use 2. */
  level?: 1 | 2;
  align?: "start" | "center";
  /** Put on the heading so the section can point `aria-labelledby` at it. */
  id?: string;
  className?: string;
}

/** Eyebrow + heading + optional intro paragraph, the opener of every section. */
export function SectionHeading({
  title,
  eyebrow,
  description,
  level = 2,
  align = "start",
  id,
  className,
}: SectionHeadingProps) {
  const Heading = level === 1 ? "h1" : "h2";

  return (
    <div
      className={clsx(
        "flex max-w-3xl flex-col gap-4",
        align === "center" && "mx-auto items-center text-center",
        className,
      )}
    >
      {eyebrow && (
        <p className="text-sm font-medium tracking-widest text-ink-muted uppercase">
          {eyebrow}
        </p>
      )}
      <Heading
        id={id}
        className={clsx(
          "font-medium",
          level === 1 ? "text-display" : "text-title",
        )}
      >
        <RichText value={title} />
      </Heading>
      {description && (
        <p className="max-w-2xl text-lead text-ink-muted">{description}</p>
      )}
    </div>
  );
}
