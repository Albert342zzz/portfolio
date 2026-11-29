import { notFound } from "next/navigation";
import { getProject, projectSlugs } from "@/content/projects";
import { site } from "@/content/site";
import { ogSize, renderOgCard } from "@/lib/og";

// One social card per project, prerendered for every slug.
export const alt = `Project overview card from ${site.name}'s portfolio`;
export const size = ogSize;
export const contentType = "image/png";
// Required by `output: "export"` for metadata routes; harmless on a Node host.
export const dynamic = "force-static";

export function generateStaticParams() {
  return projectSlugs.map((slug) => ({ slug }));
}

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  return renderOgCard({
    eyebrow: project.roleLabel,
    title: project.title,
    subtitle: project.subtitle,
  });
}
