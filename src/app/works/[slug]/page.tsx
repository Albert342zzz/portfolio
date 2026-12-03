import { ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectGallery } from "@/components/sections/ProjectGallery";
import { ProjectMeta } from "@/components/sections/ProjectMeta";
import { ProjectNav } from "@/components/sections/ProjectNav";
import { Container } from "@/components/ui/Container";
import { JsonLd } from "@/components/ui/JsonLd";
import { projectCopy, uiCopy } from "@/content/copy";
import { getProject, projectSlugs } from "@/content/projects";
import { projectJsonLd } from "@/lib/jsonld";
import { newTab } from "@/lib/links";
import { pageMetadata } from "@/lib/metadata";

export function generateStaticParams() {
  return projectSlugs.map((slug) => ({ slug }));
}

// Required for `output: "export"`; unknown slugs render not-found.tsx.
export const dynamicParams = false;

export async function generateMetadata({
  params,
}: PageProps<"/works/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return pageMetadata({
    title: `${project.title} — ${project.roleLabel}`,
    description: project.summary,
    path: `/works/${project.slug}`,
  });
}

export default async function ProjectPage({
  params,
}: PageProps<"/works/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  return (
    <>
      <article aria-labelledby="project-heading">
        <header className="border-b border-line py-12 text-center sm:py-16">
          <Container>
            <h1
              id="project-heading"
              className="mx-auto max-w-4xl text-title font-bold"
            >
              {project.heading}
            </h1>
            <p className="mx-auto mt-3 max-w-2xl text-lead text-ink-muted">
              {project.subtitle}
            </p>
          </Container>
        </header>

        <Container className="pt-12 sm:pt-16">
          <ProjectGallery images={project.gallery} />

          {/* The description comes first in the source; from lg the meta sits left of it. */}
          <div className="grid gap-12 pt-14 pb-section lg:grid-cols-[20rem_1fr] lg:gap-20">
            <section
              aria-labelledby="about-project-heading"
              className="lg:order-last"
            >
              <h2 id="about-project-heading" className="text-3xl font-bold">
                {projectCopy.about}
              </h2>
              <p className="mt-5 text-lg/relaxed">{project.description}</p>
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  {...newTab}
                  className="group mt-8 inline-flex items-center gap-2.5 rounded-md text-lg font-medium text-accent transition-colors hover:text-accent-strong"
                >
                  {projectCopy.visit}
                  <span className="sr-only"> {uiCopy.opensInNewTab}</span>
                  <span className="grid size-7 place-items-center rounded-full bg-accent text-surface transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:bg-accent-strong">
                    <ArrowUpRight aria-hidden className="size-4" />
                  </span>
                </a>
              )}
            </section>
            <ProjectMeta project={project} />
          </div>
        </Container>
      </article>

      <ProjectNav slug={project.slug} />
      <JsonLd data={projectJsonLd(project)} />
    </>
  );
}
