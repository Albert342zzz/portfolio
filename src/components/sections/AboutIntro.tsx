import { Container } from "@/components/ui/Container";
import { RichText } from "@/components/ui/RichText";
import { aboutCopy } from "@/content/copy";

/**
 * About opener: the long statement with its gradient phrases. The old page had
 * no visible title, so the <h1> is there for assistive tech only.
 */
export function AboutIntro() {
  return (
    <section aria-labelledby="about-heading" className="pt-8 sm:pt-12">
      <Container>
        <h1 id="about-heading" className="sr-only">
          {aboutCopy.title}
        </h1>
        <p className="mx-auto max-w-5xl text-2xl/normal font-light sm:text-3xl/normal lg:text-4xl/normal">
          <RichText value={aboutCopy.statement} />
        </p>
      </Container>
    </section>
  );
}
