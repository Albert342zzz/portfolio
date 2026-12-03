import Link from "next/link";
import { ButtonAnchor } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { layoutCopy } from "@/content/copy";
import { site } from "@/content/site";
import { navItems } from "@/lib/nav";
import { MobileMenu } from "./MobileMenu";
import { NavLink } from "./NavLink";
import { Wordmark } from "./Wordmark";

/**
 * Site header, as on the old site: transparent, scrolls away with the page (the
 * old one was `no-sticky` on every page), wordmark left, uppercase nav and an
 * outlined "Email Me" right. Hover and the current page take the horizon
 * gradient; the current page is also underlined, so it isn't marked by colour
 * alone. Server-rendered; only the nav links and mobile menu ship JS.
 */
export function Header() {
  const email = { href: `mailto:${site.email}`, label: layoutCopy.emailCta };

  return (
    <header>
      <Container className="flex h-20 items-center justify-between gap-6 md:h-24">
        <Link href="/" className="group/brand -mx-2 rounded-md px-2 py-1">
          <Wordmark />
        </Link>

        <div className="flex items-center gap-2 md:gap-8">
          <nav aria-label={layoutCopy.mainNav} className="hidden md:block">
            <ul className="flex items-center gap-8">
              {navItems.map((item) => (
                <li key={item.href}>
                  <NavLink
                    href={item.href}
                    childPaths={item.childPaths}
                    className="text-sm font-semibold tracking-widest uppercase decoration-accent decoration-2 underline-offset-8 hover:text-gradient-horizon aria-[current]:text-gradient-horizon aria-[current]:underline"
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
          {/* Wrapper carries the breakpoint so `hidden` never fights the button's own `inline-flex`. */}
          <div className="hidden sm:block">
            <ButtonAnchor href={email.href} variant="outline">
              {email.label}
            </ButtonAnchor>
          </div>
          <MobileMenu
            nav={navItems}
            email={email}
            labels={{
              menu: layoutCopy.menu,
              open: layoutCopy.openMenu,
              close: layoutCopy.closeMenu,
              nav: layoutCopy.mainNav,
            }}
          />
        </div>
      </Container>
    </header>
  );
}
