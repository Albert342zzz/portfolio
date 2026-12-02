import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TintCard } from "@/components/ui/TintCard";
import { homeCopy } from "@/content/copy";
import { services } from "@/content/services";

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
          {services.map((service, i) => (
            <li key={service.title}>
              <Reveal delay={(i % 3) * 100}>
                <TintCard index={i}>
                  {/* alt="": the title right below names the service. */}
                  <Image
                    src={service.icon.src}
                    alt=""
                    width={service.icon.width}
                    height={service.icon.height}
                    className="size-13"
                  />
                  <h3 className="mt-6 text-2xl font-bold">{service.title}</h3>
                  <p className="mt-3 leading-relaxed font-light">
                    {service.description}
                  </p>
                </TintCard>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
