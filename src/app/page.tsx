import {
  ArrowRight,
  Download,
  Globe,
  Layers,
  type LucideIcon,
  Mail,
  Monitor,
  Smartphone,
  Wrench,
} from "lucide-react";
import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { aboutCopy, homeCopy, worksCopy } from "@/content/copy";
import { services } from "@/content/services";
import { site } from "@/content/site";
import type { ServiceIcon } from "@/content/types";

// Phase 3 style guide: a temporary `/` that shows the design system with real
// content so it can be judged before the pages inherit it. Replaced by the real
// home in Phase 7. The section labels here are style-guide scaffolding, not site
// copy, which is why they are inline rather than in src/content/.

export const metadata: Metadata = {
  title: "Design system",
  robots: { index: false, follow: false },
};

const swatches = [
  { token: "ink", className: "bg-ink" },
  { token: "ink-muted", className: "bg-ink-muted" },
  { token: "line", className: "bg-line" },
  { token: "surface", className: "bg-surface" },
  { token: "surface-alt", className: "bg-surface-alt" },
  { token: "accent", className: "bg-accent" },
  { token: "accent-strong", className: "bg-accent-strong" },
  { token: "accent-soft", className: "bg-accent-soft" },
];

const serviceIcons: Record<ServiceIcon, LucideIcon> = {
  layers: Layers,
  globe: Globe,
  monitor: Monitor,
  smartphone: Smartphone,
  wrench: Wrench,
};

export default function DesignSystemPage() {
  return (
    <main className="flex-1">
      <section aria-labelledby="ds-hero" className="py-section">
        <Container>
          <SectionHeading
            level={1}
            id="ds-hero"
            eyebrow={homeCopy.hero.eyebrow}
            title={homeCopy.intro.heading}
            description={homeCopy.hero.body}
          />
          <div className="mt-10 flex flex-wrap gap-3">
            <Button size="lg">
              {homeCopy.hero.primaryCta.label}
              <ArrowRight aria-hidden />
            </Button>
            <Button size="lg" variant="secondary">
              {homeCopy.hero.secondaryCta.label}
            </Button>
          </div>
        </Container>
      </section>

      <section
        aria-labelledby="ds-buttons"
        className="border-y border-line bg-surface-alt py-section"
      >
        <Container>
          <SectionHeading
            id="ds-buttons"
            eyebrow="Buttons"
            title="Variants and sizes"
          />
          <div className="mt-10 flex flex-col gap-6">
            <div className="flex flex-wrap items-center gap-3">
              <Button>
                <Mail aria-hidden />
                {site.email}
              </Button>
              <Button variant="secondary">
                <Download aria-hidden />
                {aboutCopy.cv.label}
              </Button>
              <Button variant="ghost">
                {homeCopy.works.viewAll.label}
                <ArrowRight aria-hidden />
              </Button>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Button disabled>Disabled</Button>
              <Button variant="secondary" disabled>
                Disabled
              </Button>
            </div>
          </div>
        </Container>
      </section>

      <section aria-labelledby="ds-centred" className="py-section">
        <Container>
          <SectionHeading
            id="ds-centred"
            align="center"
            eyebrow="Section heading, centred"
            title={worksCopy.heading}
            description={worksCopy.body}
          />
        </Container>
      </section>

      <section aria-labelledby="ds-cards" className="bg-surface-alt py-section">
        <Container>
          <SectionHeading
            id="ds-cards"
            eyebrow="Cards"
            title={homeCopy.services.heading}
            description={homeCopy.services.body}
          />
          <ul className="mt-12 grid gap-6 md:grid-cols-3">
            {services.slice(0, 3).map((service) => {
              const Icon = serviceIcons[service.icon];
              return (
                <Card as="li" tone="surface" key={service.title}>
                  <Icon
                    aria-hidden
                    className="size-6 text-accent"
                    strokeWidth={1.5}
                  />
                  <h3 className="mt-6 text-lg font-medium">{service.title}</h3>
                  <p className="mt-3 text-sm/relaxed text-ink-muted">
                    {service.description}
                  </p>
                </Card>
              );
            })}
          </ul>
        </Container>
      </section>

      <section aria-labelledby="ds-colour" className="py-section">
        <Container>
          <SectionHeading id="ds-colour" eyebrow="Tokens" title="Colour" />
          <ul className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {swatches.map(({ token, className }) => (
              <li key={token} className="flex flex-col gap-2">
                <span
                  className={`h-20 rounded-xl border border-line ${className}`}
                />
                <code className="text-sm text-ink-muted">{token}</code>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </main>
  );
}
