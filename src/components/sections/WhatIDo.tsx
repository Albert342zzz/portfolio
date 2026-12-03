import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { RichText } from "@/components/ui/RichText";
import { TintCard } from "@/components/ui/TintCard";
import { aboutCopy } from "@/content/copy";
import { processSteps } from "@/content/process";

/**
 * "What I Do & How I Do": how the owner works, as four ordered steps on pastel
 * cards (an <ol>, so screen readers hear the order; the big numbers are
 * decoration). This used to repeat two project cards that home and Works
 * already show; the owner swapped them for the process (Dec 2026).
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
        <ol className="mt-14 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {processSteps.map((step, i) => (
            <li key={step.title}>
              <Reveal delay={i * 100} className="h-full">
                <TintCard index={i} className="group h-full xl:p-8">
                  <div className="flex items-start justify-between gap-4">
                    {/* alt="": the step title below names it. */}
                    <Image
                      src={step.icon.src}
                      alt=""
                      width={step.icon.width}
                      height={step.icon.height}
                      className="size-13 transition-transform duration-500 ease-out-expo group-hover:-translate-y-1 group-hover:-rotate-6"
                    />
                    <span
                      aria-hidden
                      className="text-4xl leading-none font-black text-ink/15"
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="mt-6 text-2xl font-bold">{step.title}</h3>
                  <p className="mt-3 leading-relaxed font-light">
                    {step.description}
                  </p>
                </TintCard>
              </Reveal>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
