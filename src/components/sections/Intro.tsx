import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { RichText } from "@/components/ui/RichText";
import { homeCopy } from "@/content/copy";

/** "Full Stack Developer, Based in Yogyakarta…" statement beside the bio. */
export function Intro() {
  const { intro } = homeCopy;

  return (
    <section
      aria-labelledby="intro-heading"
      className="border-t border-line py-section"
    >
      <Container className="grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
        <h2 id="intro-heading" className="text-title font-medium">
          <RichText value={intro.heading} />
        </h2>
        <Reveal>
          <p className="text-lg/relaxed text-ink-muted lg:pt-2">{intro.body}</p>
        </Reveal>
      </Container>
    </section>
  );
}
