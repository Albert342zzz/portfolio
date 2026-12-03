import { ArrowDownCircle, ArrowRight } from "lucide-react";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { WordCycle } from "@/components/ui/WordCycle";
import { homeCopy } from "@/content/copy";

/**
 * Soft shapes scattered behind the hero, after the old site's background. Drawn
 * with CSS rather than the template's SVG; purely decorative.
 */
function HeroShapes() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    >
      <div className="absolute top-[12%] -left-16 size-36 rounded-full border-[6px] border-pop-yellow/40" />
      <div className="absolute top-[14%] left-[38%] size-36 rounded-full bg-surface-alt" />
      <div className="absolute top-[48%] right-[22%] hidden h-36 w-18 rounded-r-full bg-tint-sky/70 md:block" />
      <div className="absolute top-[64%] right-0 hidden size-36 rounded-bl-full bg-pop-pink/80 sm:block" />
      <div className="absolute right-[18%] bottom-[10%] hidden size-14 rounded-full bg-tint-stone md:block" />
      <div className="absolute bottom-0 left-[30%] size-24 rounded-tr-full bg-surface-alt" />
    </div>
  );
}

/**
 * Home opener. The eyebrow sits inside the <h1>, so the heading reads as the
 * whole sentence ("Hi, I'm Albert. I'm Experienced as a Software Engineer,
 * Full Stack Developer, and Frontend Developer") and carries the name, rather
 * than just the job titles.
 */
export function Hero() {
  const { hero } = homeCopy;

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative isolate overflow-hidden"
    >
      <HeroShapes />
      {/*
       * Fills the first screen below the 6rem header from md up. Padding and
       * gaps shrink with the screen's height (svh: browser toolbars showing),
       * so the buttons are on screen at first load on short laptops and phones.
       */}
      <Container className="flex flex-col items-center py-[clamp(1.5rem,8svh,5rem)] text-center md:min-h-[calc(100svh-6rem)] md:justify-center">
        <h1 id="hero-heading">
          <span className="block text-xl font-bold tracking-wider sm:text-2xl">
            {hero.eyebrow}
          </span>
          <span className="mt-4 block text-hero font-black uppercase">
            <WordCycle
              items={hero.roles}
              itemClassName="text-gradient-spectrum"
            />
          </span>
        </h1>
        <p className="mt-[clamp(1rem,3.5svh,2rem)] max-w-2xl text-base/relaxed sm:text-lead">
          {hero.body}
        </p>
        {/* Both on one row from 360px, so phones don't spend a second row on them. */}
        <div className="mt-[clamp(1.5rem,5svh,3rem)] flex flex-wrap items-center justify-center gap-x-3 gap-y-3 sm:gap-x-8">
          <ButtonLink
            href={hero.primaryCta.href}
            size="lg"
            variant="dark"
            className="sm:h-16 sm:px-10"
          >
            {hero.primaryCta.label}
            <ArrowRight aria-hidden />
          </ButtonLink>
          <Link
            href={hero.secondaryCta.href}
            className="inline-flex min-h-11 items-center gap-2 rounded-md font-medium underline underline-offset-4 hover:text-accent"
          >
            <ArrowDownCircle aria-hidden className="size-5" />
            {hero.secondaryCta.label}
          </Link>
        </div>
      </Container>
    </section>
  );
}
