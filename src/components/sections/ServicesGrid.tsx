import { serviceIcons } from "@/components/icons";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { homeCopy } from "@/content/copy";
import { services } from "@/content/services";

/** The five service cards, one surface colour and one icon set (lucide). */
export function ServicesGrid() {
  const { services: copy } = homeCopy;

  return (
    <section
      aria-labelledby="services-heading"
      className="border-t border-line bg-surface-alt py-section"
    >
      <Container>
        <SectionHeading
          id="services-heading"
          title={copy.heading}
          description={copy.body}
        />
        <ul className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => {
            const Icon = serviceIcons[service.icon];
            return (
              <li key={service.title}>
                <Reveal delay={(i % 3) * 100} className="h-full">
                  <Card tone="surface" className="h-full">
                    <Icon
                      aria-hidden
                      strokeWidth={1.5}
                      className="size-7 text-accent"
                    />
                    <h3 className="mt-6 text-lg font-medium">
                      {service.title}
                    </h3>
                    <p className="mt-3 text-sm/relaxed text-ink-muted">
                      {service.description}
                    </p>
                  </Card>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
