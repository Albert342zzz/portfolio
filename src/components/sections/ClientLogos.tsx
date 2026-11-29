import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { homeCopy } from "@/content/copy";
import { clients } from "@/content/clients";

/**
 * Client logos (home and about): heading, then the logos spread across one
 * light grey panel, as on the old site. Logos are exempt from the text-contrast
 * rule (WCAG 1.4.3 "logotypes"), and each carries its name as alt text.
 */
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
        <ul className="mt-10 flex flex-wrap items-center justify-evenly gap-x-8 gap-y-10 rounded-xl bg-surface-alt px-6 py-10 sm:py-12">
          {clients.map((client) => {
            const logo = (
              <Image
                src={client.logo.src}
                alt={client.logo.alt}
                width={client.logo.width}
                height={client.logo.height}
                sizes="256px"
                className="h-auto w-52 max-w-full sm:w-64"
              />
            );
            return (
              <li key={client.name}>
                {client.url ? (
                  <a href={client.url} className="block rounded-md">
                    {logo}
                  </a>
                ) : (
                  logo
                )}
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
