import { serviceIcons } from "@/components/icons";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { homeCopy } from "@/content/copy";
import { services } from "@/content/services";

/** The old site's card colours, in its order; a sixth card would wrap to the first. */
const tints = [
  "bg-tint-sky",
  "bg-tint-sage",
  "bg-tint-rose",
  "bg-tint-stone",
  "bg-tint-mint",
] as const;

/** The five service cards, each on its own pastel, as on the old site. */
export function ServicesGrid() {
  const { services: copy } = homeCopy;

  return (
    <section aria-labelledby="services-heading" className="py-section">
      <Container>
        <SectionHeading
          id="services-heading"
          title={copy.heading}
          description={copy.body}
          className="lg:ml-[calc(100%/12)]"
        />
        <ul className="mt-14 grid items-start gap-8 md:grid-cols-2 lg:grid-cols-3 lg:gap-12">
          {services.map((service, i) => {
            const Icon = serviceIcons[service.icon];
            return (
              <li key={service.title}>
                <Reveal delay={(i % 3) * 100}>
                  <div
                    className={`rounded-md p-8 sm:p-10 ${tints[i % tints.length]}`}
                  >
                    <Icon aria-hidden strokeWidth={1.5} className="size-12" />
                    <h3 className="mt-6 text-2xl font-bold">{service.title}</h3>
                    <p className="mt-3 leading-relaxed font-light">
                      {service.description}
                    </p>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
