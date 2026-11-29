import { clsx } from "clsx";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { homeCopy } from "@/content/copy";
import { clients } from "@/content/clients";

/**
 * Client logos (home and about). Each tile takes the backdrop its logo needs,
 * from content: the Hope logo is yellow on transparent and needs a dark tile.
 */
export function ClientLogos() {
  const { clients: copy } = homeCopy;

  return (
    <section aria-labelledby="clients-heading" className="py-section">
      <Container className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-20">
        <SectionHeading
          id="clients-heading"
          title={copy.heading}
          description={copy.body}
        />
        <ul className="grid gap-4 sm:grid-cols-2">
          {clients.map((client) => {
            const logo = (
              <Image
                src={client.logo.src}
                alt={client.logo.alt}
                width={client.logo.width}
                height={client.logo.height}
                sizes="200px"
                className="h-20 w-auto max-w-full object-contain"
              />
            );
            return (
              <li
                key={client.name}
                className={clsx(
                  "flex aspect-3/2 items-center justify-center rounded-2xl border p-8",
                  client.backdrop === "dark"
                    ? "border-ink bg-ink"
                    : "border-line bg-surface-alt",
                )}
              >
                {client.url ? (
                  <a href={client.url} className="rounded-md">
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
