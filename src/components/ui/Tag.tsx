import type { ReactNode } from "react";

/** Small pill for tech/skill names. Render inside a <li> of a tag list. */
export function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex rounded-full bg-accent-soft px-3 py-1 text-xs font-medium text-accent-strong">
      {children}
    </span>
  );
}
