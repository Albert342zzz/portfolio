import { Container } from "@/components/ui/Container";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { worksCopy } from "@/content/copy";
import { projects } from "@/content/projects";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: worksCopy.title,
  description: worksCopy.metaDescription,
  path: "/works",
});

export default function WorksPage() {
  return (
    <section aria-labelledby="works-heading" className="py-section">
      <Container>
        <SectionHeading
          level={1}
          id="works-heading"
          eyebrow={worksCopy.title}
          title={worksCopy.heading}
          description={worksCopy.body}
        />
        <ul className="mt-16 grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, i) => (
            <li key={project.slug}>
              <Reveal delay={i * 100}>
                <ProjectCard project={project} headingLevel={2} />
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
