import { ProjectGrid } from "@/components/sections/ProjectGrid";
import { Container } from "@/components/ui/Container";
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
    <section
      aria-labelledby="works-heading"
      className="bg-surface-alt pt-14 pb-section sm:pt-24"
    >
      <Container>
        <SectionHeading
          level={1}
          id="works-heading"
          title={worksCopy.heading}
          description={worksCopy.body}
          className="mb-14 lg:ml-[calc(100%/12)]"
        />
        <ProjectGrid projects={projects} headingLevel={2} eagerFirst />
      </Container>
    </section>
  );
}
