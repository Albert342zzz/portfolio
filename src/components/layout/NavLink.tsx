"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

interface NavLinkProps {
  href: string;
  className?: string;
  onClick?: () => void;
  children: ReactNode;
}

// The static export uses trailingSlash, so "/works/" and "/works" are the same page.
const normalise = (path: string) =>
  path.length > 1 ? path.replace(/\/+$/, "") : path;

/**
 * Nav link that marks the current page with aria-current="page"; style it with
 * the `aria-[current=page]:` variant. Exact match only: prefix matching would
 * disagree with the prerendered 404 on static hosts and cause hydration
 * mismatches. In-page anchors ("/#contact") are never "the current page".
 * Static routes resolve usePathname at build time, so the attribute is in the
 * HTML even without JS.
 */
export function NavLink({ href, className, onClick, children }: NavLinkProps) {
  const pathname = usePathname();
  const isCurrent =
    !href.includes("#") && normalise(pathname) === normalise(href);

  return (
    <Link
      href={href}
      aria-current={isCurrent ? "page" : undefined}
      onClick={onClick}
      className={className}
    >
      {children}
    </Link>
  );
}
