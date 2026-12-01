"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useRef } from "react";
import { Button, ButtonAnchor } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import type { NavItem } from "@/content/types";
import { NavLink } from "./NavLink";
import { Wordmark } from "./Wordmark";

interface MobileMenuProps {
  nav: readonly NavItem[];
  email: { href: string; label: string };
  labels: { menu: string; open: string; close: string; nav: string };
}

/**
 * Full-screen menu below the md breakpoint, built on a native modal <dialog>:
 * the browser provides the focus trap, Escape to close, inert background and
 * focus return to the trigger. Scroll lock is the `:modal` rule in globals.css.
 * Without JS the trigger does nothing; the footer repeats the nav as a fallback.
 */
export function MobileMenu({ nav, email, labels }: MobileMenuProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const open = () => dialogRef.current?.showModal();
  const close = () => dialogRef.current?.close();

  // The trigger is hidden from md up; never leave an open modal (and an inert
  // page) behind when the viewport grows past it.
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 48rem)");
    const onChange = (e: MediaQueryListEvent) => {
      if (e.matches) dialogRef.current?.close();
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return (
    <>
      <Button
        variant="ghost"
        size="icon"
        aria-label={labels.open}
        aria-haspopup="dialog"
        onClick={open}
        className="md:hidden"
      >
        <Menu aria-hidden />
      </Button>

      <dialog
        ref={dialogRef}
        aria-label={labels.menu}
        className="m-0 h-dvh max-h-none w-full max-w-none bg-surface p-0 text-ink"
      >
        {/* Same height as the page header, so the wordmark doesn't jump. */}
        <Container className="flex h-20 items-center justify-between gap-6">
          <span aria-hidden>
            <Wordmark />
          </span>
          {/* First focusable element, so showModal() lands focus here. */}
          <Button
            variant="ghost"
            size="icon"
            aria-label={labels.close}
            onClick={close}
          >
            <X aria-hidden />
          </Button>
        </Container>

        <Container className="pt-8 pb-12">
          <nav aria-label={labels.nav}>
            <ul className="flex flex-col">
              {nav.map((item) => (
                <li key={item.href} className="border-b border-line">
                  <NavLink
                    href={item.href}
                    childPaths={item.childPaths}
                    onClick={close}
                    className="block py-5 text-xl font-semibold tracking-widest uppercase decoration-accent decoration-2 underline-offset-8 hover:text-gradient-horizon aria-[current]:text-gradient-horizon aria-[current]:underline"
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
          <ButtonAnchor
            href={email.href}
            variant="outline"
            size="lg"
            className="mt-10 w-full"
          >
            {email.label}
          </ButtonAnchor>
        </Container>
      </dialog>
    </>
  );
}
