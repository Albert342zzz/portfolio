import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProjectGallery } from "@/components/sections/ProjectGallery";
import { ProjectMeta } from "@/components/sections/ProjectMeta";
import { ProjectNav } from "@/components/sections/ProjectNav";
import { Container } from "@/components/ui/Container";
import { projectCopy } from "@/content/copy";
import { getProject, projectSlugs } from "@/content/projects";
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
        <Container className="pt-12 sm:pt-16">
          <Link
            href="/works"
            className="inline-flex items-center gap-2 text-sm font-medium text-ink-muted transition-colors hover:text-ink"
          >
            <ArrowLeft aria-hidden className="size-4" />
            {projectCopy.backToAll}
          </Link>

          <header className="mt-10 max-w-3xl">
            <h1 id="project-heading" className="text-title font-medium">
              {project.heading}
            </h1>
            <p className="mt-4 text-lead text-ink-muted">{project.subtitle}</p>
          </header>

          {/* The cover is this page's LCP element: fetch it first (Next 16 guidance over `preload`). */}
          <div className="mt-12 overflow-hidden rounded-2xl border border-line bg-surface-alt">
            <Image
              src={project.cover.src}
              alt={project.cover.alt}
              width={project.cover.width}
              height={project.cover.height}
              sizes="(min-width: 1152px) 1088px, 100vw"
              fetchPriority="high"
              loading="eager"
              className="h-auto w-full"
            />
          </div>

          <div className="grid gap-12 py-section lg:grid-cols-[1fr_24rem] lg:gap-20">
            <section aria-labelledby="about-project-heading">
              <h2
                id="about-project-heading"
                className="text-2xl font-medium tracking-tight"
              >
                {projectCopy.about}
              </h2>
              <p className="mt-5 text-lg/relaxed text-ink-muted">
                {project.description}
              </p>
            </section>
            <ProjectMeta project={project} />
          </div>
        </Container>

        <div className="border-t border-line">
          <ProjectGallery images={project.gallery} />
        </div>
      </article>

      <ProjectNav slug={project.slug} />
    </>
  );
}
