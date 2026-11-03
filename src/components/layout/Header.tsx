import Link from "next/link";
import { ButtonAnchor } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { layoutCopy } from "@/content/copy";
import { site } from "@/content/site";
import { MobileMenu } from "./MobileMenu";
import { NavLink } from "./NavLink";
import { Wordmark } from "./Wordmark";

/** Sticky site header. Server-rendered; only the nav links and mobile menu ship JS. */
export function Header() {
  const email = { href: `mailto:${site.email}`, label: layoutCopy.emailCta };

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-surface/90 backdrop-blur-md">
      <Container className="flex h-16 items-center justify-between gap-6">
        <Link href="/" className="-mx-2 rounded-md px-2 py-1">
          <Wordmark />
        </Link>

        <nav aria-label={layoutCopy.mainNav} className="hidden md:block">
          <ul className="flex items-center gap-8">
            {site.nav.map((item) => (
              <li key={item.href}>
                <NavLink
                  href={item.href}
                  className="text-sm font-medium text-ink-muted decoration-accent decoration-2 underline-offset-8 transition-colors hover:text-ink aria-[current=page]:text-ink aria-[current=page]:underline"
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          {/* Wrapper carries the breakpoint so `hidden` never fights the button's own `inline-flex`. */}
          <div className="hidden sm:block">
            <ButtonAnchor href={email.href}>{email.label}</ButtonAnchor>
          </div>
          <MobileMenu
            nav={site.nav}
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
