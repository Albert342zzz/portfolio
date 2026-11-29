import { Quote } from "lucide-react";
import Image from "next/image";
import { Carousel } from "@/components/ui/Carousel";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { homeCopy, uiCopy } from "@/content/copy";
import { testimonials } from "@/content/testimonials";

/**
 * Five colleague quotes in a scroll-snap carousel. Each figure is rendered on
 * the server and handed to the Carousel leaf as children, so the quotes never
 * enter the JS bundle.
 */
export function Testimonials() {
  const { testimonials: copy } = homeCopy;

  return (
    <section
      aria-labelledby="testimonials-heading"
      className="bg-surface-alt py-section"
    >
      <Container>
        <SectionHeading id="testimonials-heading" title={copy.heading} />
        <div className="mt-8">
          <Carousel
            label={copy.listLabel}
            labels={{ previous: uiCopy.previous, next: uiCopy.next }}
            itemClassName="w-[88%] md:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-3rem)/3)]"
          >
            {testimonials.map((t) => (
              <figure
                key={t.author}
                className="flex h-full flex-col rounded-2xl border border-line bg-surface p-6 sm:p-8"
              >
                <Quote aria-hidden className="size-6 text-accent" />
                <blockquote className="mt-5 flex-1 text-base/relaxed">
                  <p>{t.quote}</p>
                </blockquote>
                <figcaption className="mt-8 flex items-center gap-4">
                  {/* alt="": the name is printed right beside the photo. */}
                  <Image
                    src={t.avatar.src}
                    alt=""
                    width={t.avatar.width}
                    height={t.avatar.height}
                    sizes="48px"
                    className="size-12 rounded-full object-cover"
                  />
                  <span>
                    <span className="block font-medium">{t.author}</span>
                    <span className="block text-sm text-ink-muted">
                      {t.company}
                    </span>
                  </span>
                </figcaption>
              </figure>
            ))}
          </Carousel>
        </div>
      </Container>
    </section>
  );
}
