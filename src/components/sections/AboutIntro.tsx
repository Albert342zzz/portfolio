import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { RichText } from "@/components/ui/RichText";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { aboutCopy } from "@/content/copy";
import { site } from "@/content/site";

/**
 * About opener: page heading, the long statement (its { em } runs are where the
 * old page used gradient text) and the portrait. The photo is a formal 2:3
 * portrait on saturated blue, so it is cropped to 4:5 from the top and kept
 * card-sized rather than used as a backdrop.
 */
export function AboutIntro() {
  const { photo } = aboutCopy;

  return (
    <section aria-labelledby="about-heading" className="py-section">
      <Container className="grid gap-12 lg:grid-cols-[1fr_22rem] lg:gap-20">
        <div>
          <SectionHeading
            level={1}
            id="about-heading"
            eyebrow={site.role}
            title={aboutCopy.title}
          />
          <p className="mt-10 text-2xl/snug font-medium tracking-tight sm:text-3xl/snug">
            <RichText value={aboutCopy.statement} />
          </p>
        </div>
        <div className="max-w-sm overflow-hidden rounded-2xl border border-line bg-surface-alt lg:max-w-none lg:self-start">
          {/* Likely LCP on small screens: fetch it early. */}
          <Image
            src={photo.src}
            alt={photo.alt}
            width={photo.width}
            height={photo.height}
            sizes="(min-width: 1024px) 352px, (min-width: 640px) 384px, 100vw"
            fetchPriority="high"
            loading="eager"
            className="aspect-4/5 h-auto w-full object-cover object-top"
          />
        </div>
      </Container>
    </section>
  );
}
