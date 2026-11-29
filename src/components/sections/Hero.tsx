import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { WordReveal } from "@/components/ui/WordReveal";
import { homeCopy } from "@/content/copy";

/**
 * Home opener. The eyebrow sits inside the <h1>, so the heading reads as the
 * whole sentence ("Hi, I'm Albert. I'm Experienced as a Full Stack Developer")
 * and carries the name, rather than just the job title.
 */
export function Hero() {
  const { hero } = homeCopy;
  const lastWord = hero.rotatingWords.length - 1;

  return (
    <section
      aria-labelledby="hero-heading"
      className="pt-16 pb-section sm:pt-24"
    >
      <Container>
        <h1 id="hero-heading" className="max-w-5xl">
          <span className="block text-lg font-medium text-ink-muted sm:text-xl">
            {hero.eyebrow}
          </span>
          <span className="mt-4 block text-display font-medium">
            <WordReveal
              words={hero.rotatingWords}
              wordClassName={(i) =>
                i === lastWord
                  ? "font-display font-normal text-accent italic"
                  : undefined
              }
            />
          </span>
        </h1>
        <p className="mt-8 max-w-2xl text-lead text-ink-muted">{hero.body}</p>
        <div className="mt-10 flex flex-wrap gap-3">
          <ButtonLink href={hero.primaryCta.href} size="lg">
            {hero.primaryCta.label}
            <ArrowRight aria-hidden />
          </ButtonLink>
          <ButtonLink
            href={hero.secondaryCta.href}
            size="lg"
            variant="secondary"
          >
            {hero.secondaryCta.label}
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
