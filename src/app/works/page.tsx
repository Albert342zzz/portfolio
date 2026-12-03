import { ProjectTimeline } from "@/components/sections/ProjectTimeline";
import { Container } from "@/components/ui/Container";
import { JsonLd } from "@/components/ui/JsonLd";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { worksCopy } from "@/content/copy";
import { projects } from "@/content/projects";
import { worksJsonLd } from "@/lib/jsonld";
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
        <ProjectTimeline projects={projects} />
        <JsonLd data={worksJsonLd()} />
      </Container>
    </section>
  );
}
