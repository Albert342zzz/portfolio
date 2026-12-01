import { ClientLogoList } from "@/components/sections/ClientLogoList";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { homeCopy } from "@/content/copy";

/** Home: heading, then the client logos across one light grey panel. */
export function ClientLogos() {
  const { clients: copy } = homeCopy;

  return (
    <section aria-labelledby="clients-heading" className="pb-section">
      <Container>
        <SectionHeading
          id="clients-heading"
          title={copy.heading}
          description={copy.body}
          className="lg:ml-[calc(100%/12)]"
        />
        <ClientLogoList className="mt-10 rounded-xl bg-surface-alt px-6 py-10 sm:py-12" />
      </Container>
    </section>
  );
}
