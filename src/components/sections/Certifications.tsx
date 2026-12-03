import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { certifications } from "@/content/certifications";
import { aboutCopy, uiCopy } from "@/content/copy";
import { newTab } from "@/lib/links";

/**
 * Certificates from the CV, right under the personal details (where education
 * already is). Each card is one link to the certificate, opening in a new tab.
 */
export function Certifications() {
  const { certifications: copy } = aboutCopy;

  return (
    <section
      aria-labelledby="certifications-heading"
      className="pb-16 sm:pb-20"
    >
      <Container>
        <div className="mx-auto max-w-5xl">
          <h2 id="certifications-heading" className="text-title font-bold">
            {copy.heading}
          </h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {certifications.map((cert, i) => (
              <li key={cert.url}>
                <Reveal delay={(i % 2) * 100} className="h-full">
                  <a
                    href={cert.url}
                    {...newTab}
                    className="group flex h-full items-start gap-4 rounded-xl border border-line p-5 transition duration-300 ease-out-expo hover:-translate-y-0.5 hover:border-accent hover:shadow-md sm:p-6"
                  >
                    {/* alt="": the title right beside it names the certificate. */}
                    <Image
                      src={cert.icon.src}
                      alt=""
                      width={cert.icon.width}
                      height={cert.icon.height}
                      className="size-12 shrink-0 transition-transform duration-500 ease-out-expo group-hover:-translate-y-0.5 group-hover:-rotate-6"
                    />
                    <span className="min-w-0">
                      <span className="block font-bold">{cert.title}</span>
                      <span className="mt-1 block text-sm text-ink-muted">
                        {cert.issuer}
                        {cert.detail && ` · ${cert.detail}`}
                      </span>
                      <span className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-accent group-hover:text-accent-strong">
                        {copy.view}
                        <ArrowUpRight
                          aria-hidden
                          className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        />
                      </span>
                      <span className="sr-only"> {uiCopy.opensInNewTab}</span>
                    </span>
                  </a>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
