import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { RichText } from "@/components/ui/RichText";
import { Wave } from "@/components/ui/Wave";
import { homeCopy } from "@/content/copy";

/**
 * "Full Stack Developer, Based in Yogyakarta…" and the bio, centred on the grey
 * band that opens with a wave. ShowcaseBand follows on the same grey.
 */
export function Intro() {
  const { intro } = homeCopy;

  return (
    <section aria-labelledby="intro-heading" className="mt-12 sm:mt-20">
      <Wave className="text-surface-alt" />
      <div className="bg-surface-alt pt-6 pb-16 sm:pb-20">
        <Container size="narrow" className="text-center">
          <h2 id="intro-heading" className="text-title font-bold">
            <RichText value={intro.heading} emphasis="gradient" />
          </h2>
          <Reveal>
            <p className="mt-6 text-lead font-light text-ink-muted">
              {intro.body}
            </p>
          </Reveal>
        </Container>
      </div>
    </section>
  );
}
