import { clsx } from "clsx";
import Image from "next/image";
import { Carousel } from "@/components/ui/Carousel";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { homeCopy } from "@/content/copy";
import { testimonials } from "@/content/testimonials";

const shapes = {
  circle: "rounded-full",
  dot: "scale-50 rounded-full",
  "arch-t": "rounded-t-full",
  "arch-b": "rounded-b-full",
  "arch-l": "rounded-l-full",
  "arch-r": "rounded-r-full",
  "leaf-tl": "rounded-tl-full",
  "leaf-tr": "rounded-tr-full",
  "leaf-bl": "rounded-bl-full",
  "leaf-br": "rounded-br-full",
} as const;

const fills = {
  blue: "bg-pop-blue",
  sky: "bg-pop-sky",
  yellow: "bg-pop-yellow",
  orange: "bg-pop-orange",
  ink: "bg-ink",
  stone: "bg-tint-stone",
} as const;

interface Tile {
  col: number;
  row: number;
  shape: keyof typeof shapes;
  /** A colour, or the index of the testimonial whose photo fills the shape. */
  fill: keyof typeof fills | number;
}

// 6 × 5 grid; empty cells are intentional.
const tiles: Tile[] = [
  { col: 2, row: 1, shape: "arch-l", fill: "blue" },
  { col: 3, row: 1, shape: "arch-t", fill: 0 },
  { col: 4, row: 1, shape: "arch-r", fill: "sky" },
  { col: 6, row: 1, shape: "leaf-tl", fill: "orange" },
  { col: 1, row: 2, shape: "arch-b", fill: "ink" },
  { col: 2, row: 2, shape: "dot", fill: "sky" },
  { col: 3, row: 2, shape: "leaf-tr", fill: "orange" },
  { col: 4, row: 2, shape: "circle", fill: 1 },
  { col: 5, row: 2, shape: "arch-t", fill: "stone" },
  { col: 6, row: 2, shape: "dot", fill: "yellow" },
  { col: 1, row: 3, shape: "leaf-bl", fill: "yellow" },
  { col: 2, row: 3, shape: "arch-b", fill: 2 },
  { col: 3, row: 3, shape: "arch-t", fill: "blue" },
  { col: 5, row: 3, shape: "arch-l", fill: "ink" },
  { col: 6, row: 3, shape: "arch-t", fill: 3 },
  { col: 1, row: 4, shape: "circle", fill: "orange" },
  { col: 2, row: 4, shape: "arch-t", fill: "stone" },
  { col: 3, row: 4, shape: "leaf-tl", fill: "yellow" },
  { col: 4, row: 4, shape: "arch-r", fill: "blue" },
  { col: 5, row: 4, shape: "leaf-br", fill: "orange" },
  { col: 6, row: 4, shape: "dot", fill: "ink" },
  { col: 2, row: 5, shape: "circle", fill: 4 },
  { col: 3, row: 5, shape: "arch-b", fill: "yellow" },
  { col: 4, row: 5, shape: "dot", fill: "ink" },
  { col: 5, row: 5, shape: "arch-t", fill: "sky" },
];

/**
 * Geometric collage beside the quotes, after the old site's illustration. That
 * one was a template graphic of stock faces; this one uses the photos of the
 * five colleagues quoted. Decorative: the same photos and names are in the
 * carousel, so the whole collage is hidden from assistive tech.
 */
function Mosaic() {
  return (
    <div
      aria-hidden
      className="hidden aspect-6/5 w-full grid-cols-6 grid-rows-5 lg:grid"
    >
      {tiles.map((tile) => {
        const person =
          typeof tile.fill === "number" ? testimonials[tile.fill] : undefined;
        return (
          <div
            key={`${tile.col}-${tile.row}`}
            style={{ gridColumn: tile.col, gridRow: tile.row }}
            className={clsx(
              "relative overflow-hidden",
              shapes[tile.shape],
              typeof tile.fill === "string" && fills[tile.fill],
            )}
          >
            {person && (
              <Image
                src={person.avatar.src}
                alt=""
                fill
                sizes="96px"
                className="object-cover"
              />
            )}
          </div>
        );
      })}
    </div>
  );
}

/**
 * Five colleague quotes, one at a time with dots below, beside the collage.
 * Each figure is rendered on the server and handed to the Carousel leaf as
 * children, so the quotes never enter the JS bundle.
 */
export function Testimonials() {
  const { testimonials: copy } = homeCopy;

  return (
    <section aria-labelledby="testimonials-heading" className="py-section">
      <Container className="grid grid-cols-1 items-center gap-16 lg:grid-cols-[minmax(0,26rem)_minmax(0,34rem)] lg:justify-around">
        <div>
          <SectionHeading id="testimonials-heading" title={copy.heading} />
          <div className="mt-10">
            <Carousel
              controls="dots"
              label={copy.listLabel}
              labels={{ goTo: copy.goTo }}
              itemClassName="w-full"
            >
              {testimonials.map((t) => (
                <figure key={t.author}>
                  <blockquote className="font-serif text-xl/relaxed">
                    <p>{t.quote}</p>
                  </blockquote>
                  <figcaption className="mt-6 flex items-center gap-3">
                    {/* alt="": the name is printed right beside the photo. */}
                    <Image
                      src={t.avatar.src}
                      alt=""
                      width={t.avatar.width}
                      height={t.avatar.height}
                      sizes="40px"
                      className="size-10 rounded-full object-cover"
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
        </div>
        <Mosaic />
      </Container>
    </section>
  );
}
