import { ProjectGrid } from "@/components/sections/ProjectGrid";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { RichText } from "@/components/ui/RichText";
import { aboutCopy } from "@/content/copy";
import { featuredProjects } from "@/content/projects";

/**
 * "What I Do & How I Do". The old page showed two stock photos of strangers
 * here; the two project cards keep that layout with the owner's own work, so
 * only projects that already have a cover qualify, never a placeholder.
 */
export function WhatIDo() {
  const { whatIDo } = aboutCopy;

  return (
    <section aria-labelledby="what-i-do-heading" className="pb-section">
      <Container>
        <h2
          id="what-i-do-heading"
          className="max-w-[8em] text-display font-bold text-wrap uppercase"
        >
          <RichText value={whatIDo.heading} />
        </h2>
        <Reveal>
          <p className="mt-6 max-w-3xl text-lead lg:ml-[calc(100%/12)]">
            {whatIDo.body}
          </p>
        </Reveal>
        <div className="mt-14">
          <ProjectGrid
            projects={featuredProjects.filter((p) => p.cover).slice(0, 2)}
          />
        </div>
      </Container>
    </section>
  );
}
