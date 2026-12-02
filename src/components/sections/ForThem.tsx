import { ClientLogoList } from "@/components/sections/ClientLogoList";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { RichText } from "@/components/ui/RichText";
import { aboutCopy } from "@/content/copy";

/** About closer: "I Do It for Them" and the client logos, centred on grey. */
export function ForThem() {
  const { forThem } = aboutCopy;

  return (
    <section
      aria-labelledby="for-them-heading"
      className="bg-surface-alt py-section text-center"
    >
      <Container size="narrow">
        <h2 id="for-them-heading" className="text-display font-bold uppercase">
          <RichText value={forThem.heading} />
        </h2>
        <Reveal>
          <p className="mt-6 text-lg/relaxed">{forThem.body}</p>
        </Reveal>
      </Container>
      {/* Page width, not the narrow prose column: the logos sit in one row, at
          the same size as on home. */}
      <Container>
        <ClientLogoList className="mt-12" />
      </Container>
    </section>
  );
}
