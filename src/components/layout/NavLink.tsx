"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

interface NavLinkProps {
  href: string;
  /** Pages under this link; on those it is marked as the current section. */
  childPaths?: readonly string[];
  className?: string;
  onClick?: () => void;
  children: ReactNode;
}

// The static export uses trailingSlash, so "/works/" and "/works" are the same page.
const normalise = (path: string) =>
  path.length > 1 ? path.replace(/\/+$/, "") : path;

/**
 * Nav link that sets aria-current: "page" on its own page, "true" on a page
 * listed in `childPaths`; style both with the `aria-[current]:` variant. Only
 * exact paths match: prefix matching would disagree with the prerendered 404 on
 * static hosts and cause hydration mismatches. In-page anchors ("/#contact")
 * are never current. Static routes resolve usePathname at build time, so the
 * attribute is in the HTML even without JS.
 */
export function NavLink({
  href,
  childPaths,
  className,
  onClick,
  children,
}: NavLinkProps) {
  const path = normalise(usePathname());
  const isPage = !href.includes("#") && path === normalise(href);
  const isSection = childPaths?.includes(path) ?? false;

  return (
    <Link
      href={href}
      aria-current={isPage ? "page" : isSection ? "true" : undefined}
      onClick={onClick}
      className={className}
    >
      {children}
    </Link>
  );
}
