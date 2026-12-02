import { clsx } from "clsx";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Tag } from "@/components/ui/Tag";
import { TintCard } from "@/components/ui/TintCard";
import { Wave } from "@/components/ui/Wave";
import { aboutCopy } from "@/content/copy";
import { skillGroups } from "@/content/skills";

/**
 * Skills as grouped tags on pastel cards, deliberately without percentages
 * (owner's decision, confirmed again for the restyle). Opens with the wave and
 * sits on grey, which ShowcaseBand continues, like Intro does on home.
 */
export function SkillGroups() {
  // Rows of three on large screens; a short last row splits its width evenly.
  const lastRowStart = skillGroups.length - (skillGroups.length % 3);
  const lastRowSpan = {
    1: "lg:col-span-6",
    2: "lg:col-span-3",
  }[skillGroups.length % 3];

  return (
    <section aria-labelledby="skills-heading">
      <Wave className="text-surface-alt" />
      <div className="bg-surface-alt pt-6 pb-16 sm:pb-20">
        <Container>
          <h2 id="skills-heading" className="text-center text-title font-bold">
            {aboutCopy.skills.heading}
          </h2>
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-6">
            {skillGroups.map((group, i) => (
              <li
                key={group.label}
                className={clsx(
                  i < lastRowStart ? "lg:col-span-2" : lastRowSpan,
                )}
              >
                <Reveal delay={(i % 3) * 100} className="h-full">
                  <TintCard index={i} className="h-full">
                    <h3 className="text-2xl font-bold">{group.label}</h3>
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {group.items.map((item) => (
                        <li key={item}>
                          <Tag tone="surface">{item}</Tag>
                        </li>
                      ))}
                    </ul>
                  </TintCard>
                </Reveal>
              </li>
            ))}
          </ul>
        </Container>
      </div>
    </section>
  );
}
