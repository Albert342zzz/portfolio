import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Tag } from "@/components/ui/Tag";
import { aboutCopy } from "@/content/copy";
import { skillGroups } from "@/content/skills";

/**
 * Skills as grouped tags, deliberately without percentages (owner's decision).
 * No inner scroll container: the old 470px scrolling box is gone.
 */
export function SkillGroups() {
  return (
    <section
      aria-labelledby="skills-heading"
      className="bg-surface-alt py-section"
    >
      <Container>
        <h2 id="skills-heading" className="text-title font-medium">
          {aboutCopy.skills.heading}
        </h2>
        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, i) => (
            <li key={group.label}>
              <Reveal delay={(i % 3) * 100} className="h-full">
                <Card tone="surface" className="h-full">
                  <h3 className="text-sm font-medium tracking-widest text-ink-muted uppercase">
                    {group.label}
                  </h3>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <li key={item}>
                        <Tag>{item}</Tag>
                      </li>
                    ))}
                  </ul>
                </Card>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
