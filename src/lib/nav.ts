import { projectSlugs } from "@/content/projects";
import { site } from "@/content/site";
import type { NavItem } from "@/content/types";

/**
 * The main nav with each item's child pages filled in, so "Works" stays marked
 * on the project pages. The paths are listed rather than prefix-matched: an
 * unknown /works/… URL is the 404 page, and must not mark anything. Server-side
 * only; the client NavLink gets the plain list as a prop.
 */
export const navItems: readonly NavItem[] = site.nav.map((item) =>
  item.href === "/works"
    ? { ...item, childPaths: projectSlugs.map((slug) => `/works/${slug}`) }
    : item,
);
