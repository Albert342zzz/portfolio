import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { homeCopy } from "@/content/copy";
import { featuredProjects } from "@/content/projects";

// Two columns from md, capped by the 72rem container minus gutters and the gap.
const cardSizes = "(min-width: 1152px) 528px, (min-width: 768px) 46vw, 92vw";

/** Two-up project cards, an odd last one centred, as on the old site. */
export function FeaturedProjects() {
  const { works } = homeCopy;

  return (
    <section
      aria-labelledby="featured-heading"
      className="bg-surface-alt py-section"
    >
      <Container>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            id="featured-heading"
            title={works.heading}
            description={works.body}
            className="lg:ml-[calc(100%/12)]"
          />
          <div className="shrink-0">
            <ButtonLink href={works.viewAll.href} variant="outline">
              {works.viewAll.label}
              <ArrowRight aria-hidden />
            </ButtonLink>
          </div>
        </div>
        <ul className="mt-14 flex flex-wrap justify-center gap-8">
          {featuredProjects.map((project, i) => (
            <li key={project.slug} className="w-full md:w-[calc(50%-1rem)]">
              <Reveal delay={(i % 2) * 100}>
                <ProjectCard
                  project={project}
                  variant="overlay"
                  sizes={cardSizes}
                />
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
