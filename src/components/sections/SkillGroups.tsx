import { clsx } from "clsx";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { TintCard } from "@/components/ui/TintCard";
import { Wave } from "@/components/ui/Wave";
import { aboutCopy } from "@/content/copy";
import { skillGroups } from "@/content/skills";

/*
 * Spans on the 12-column xl grid, by card position: three cards on the first
 * row (AI, languages, frontend), four on the second (backend, database,
 * architecture, tools). Below xl the four would be too narrow for "Microsoft
 * SQL Server", so cards stay two to a row. A group beyond those gets a third.
 */
const spans = [
  "xl:col-span-4",
  "xl:col-span-4",
  "xl:col-span-4",
  "xl:col-span-3",
  "xl:col-span-3",
  "xl:col-span-3",
  "xl:col-span-3",
];

/**
 * Skills from the CV as a bento of pastel cards, one per group, in the
 * owner's chosen order, the best-known skill first in each. Each card leads with a coloured icon, as
 * the service cards do. All tags look alike (the owner chose not to single out
 * the top one); the order and the note under the heading say it.
 *
 * Each card opens with Reveal; once it does, its tags pop in one after
 * another (CSS keyframes, staggered by rank). Without JS, above the fold, or
 * with reduced motion, Reveal never hides the card, so the tags simply show.
 * Opens with the wave and sits on grey, which ShowcaseBand continues.
 */
export function SkillGroups() {
  const { skills } = aboutCopy;

  return (
    <section aria-labelledby="skills-heading">
      <Wave className="text-surface-alt" />
      <div className="bg-surface-alt pt-6 pb-16 sm:pb-20">
        <Container>
          <h2 id="skills-heading" className="text-center text-title font-bold">
            {skills.heading}
          </h2>
          <p className="mt-3 text-center text-ink-muted">{skills.note}</p>
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-12">
            {skillGroups.map((group, gi) => (
              <li
                key={group.label}
                className={clsx(
                  spans[gi] ?? "xl:col-span-4",
                  // An odd last card fills the two-column row on tablets.
                  gi === skillGroups.length - 1 &&
                    skillGroups.length % 2 === 1 &&
                    "sm:col-span-2",
                )}
              >
                <Reveal delay={(gi < 3 ? gi : gi - 3) * 100} className="h-full">
                  <TintCard index={gi} className="group h-full xl:p-7">
                    {/* alt="": the title right below names the group. */}
                    <Image
                      src={group.icon.src}
                      alt=""
                      width={group.icon.width}
                      height={group.icon.height}
                      className="size-13 transition-transform duration-500 ease-out-expo group-hover:-translate-y-1 group-hover:-rotate-6"
                    />
                    <h3 className="mt-6 text-2xl font-bold">{group.label}</h3>
                    <ol className="mt-6 flex flex-wrap items-center gap-2.5">
                      {group.items.map((item, i) => (
                        <li
                          key={item}
                          className="in-data-[reveal=hidden]:opacity-0 in-data-[reveal=shown]:animate-chip-in"
                          style={{
                            animationDelay: `calc(var(--reveal-delay, 0ms) + ${200 + i * 70}ms)`,
                          }}
                        >
                          <span className="inline-flex rounded-full bg-surface px-3.5 py-1.5 font-medium whitespace-nowrap text-ink shadow-sm transition-[translate,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-md">
                            {item}
                          </span>
                        </li>
                      ))}
                    </ol>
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
