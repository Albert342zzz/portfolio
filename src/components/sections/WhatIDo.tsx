import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { RichText } from "@/components/ui/RichText";
import { aboutCopy } from "@/content/copy";

/**
 * "What I Do & How I Do" and "I Do It for Them", side by side. Text only: the
 * two images the old page used here were template stock photos of strangers.
 */
export function WhatIDo() {
  const blocks = [
    { id: "what-i-do-heading", ...aboutCopy.whatIDo },
    { id: "for-them-heading", ...aboutCopy.forThem },
  ];

  return (
    <div className="border-t border-line py-section">
      <Container className="grid gap-16 lg:grid-cols-2 lg:gap-20">
        {blocks.map((block, i) => (
          <Reveal key={block.id} delay={i * 100}>
            <section aria-labelledby={block.id}>
              <h2 id={block.id} className="text-title font-medium">
                <RichText value={block.heading} />
              </h2>
              <p className="mt-6 text-lg/relaxed text-ink-muted">
                {block.body}
              </p>
            </section>
          </Reveal>
        ))}
      </Container>
    </div>
  );
}
