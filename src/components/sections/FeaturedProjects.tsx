import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { homeCopy } from "@/content/copy";
import { featuredProjects } from "@/content/projects";

export function FeaturedProjects() {
  const { works } = homeCopy;

  return (
    <section aria-labelledby="featured-heading" className="py-section">
      <Container>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            id="featured-heading"
            title={works.heading}
            description={works.body}
          />
          <div className="shrink-0">
            <ButtonLink href={works.viewAll.href} variant="secondary">
              {works.viewAll.label}
              <ArrowRight aria-hidden />
            </ButtonLink>
          </div>
        </div>
        <ul className="mt-14 grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
          {featuredProjects.map((project, i) => (
            <li key={project.slug}>
              <Reveal delay={i * 100}>
                <ProjectCard project={project} />
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
