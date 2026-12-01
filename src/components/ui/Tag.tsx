import type { ReactNode } from "react";

const tones = {
  /** The old site's red badge, for use on white. */
  accent: "bg-accent text-surface",
  /** For use on a TintCard. */
  surface: "bg-surface text-ink",
} as const;

interface TagProps {
  tone?: keyof typeof tones;
  children: ReactNode;
}

/** Small badge for tech/skill names. Render inside a <li> of a tag list. */
export function Tag({ tone = "accent", children }: TagProps) {
  return (
    <span
      className={`inline-flex rounded-md px-3 py-1.5 text-sm font-medium ${tones[tone]}`}
    >
      {children}
    </span>
  );
}
