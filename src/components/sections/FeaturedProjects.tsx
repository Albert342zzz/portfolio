import { ArrowRight } from "lucide-react";
import { ProjectGrid } from "@/components/sections/ProjectGrid";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { homeCopy } from "@/content/copy";
import { featuredProjects } from "@/content/projects";

/** Heading left, "View All Works" right, then the project cards. */
export function FeaturedProjects() {
  const { works } = homeCopy;

  return (
    <section
      aria-labelledby="featured-heading"
      className="bg-surface-alt py-section"
    >
      <Container>
        <div className="mb-14 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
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
        <ProjectGrid projects={featuredProjects} />
      </Container>
    </section>
  );
}
