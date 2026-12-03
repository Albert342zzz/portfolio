import { Download, Play } from "lucide-react";
import Image from "next/image";
import { ButtonAnchor } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { aboutCopy, uiCopy } from "@/content/copy";
import { personalInfo } from "@/content/personal";
import { site } from "@/content/site";
import { cvLink } from "@/lib/cv";
import { newTab, opensInNewTab } from "@/lib/links";

/**
 * Portrait with the name printed over it, beside the personal details and the
 * CV link, as on the old site. The CV is the newest PDF in public/cv/ when
 * there is one (lib/cv.ts explains how to update it), else the Drive file. Its 3D tilt is a small
 * zoom here, and the photo no longer links anywhere.
 */
export function PersonalInfo() {
  const { photo, photoLabel, personalInfo: copy, cv } = aboutCopy;
  const cvFile = cvLink();

  return (
    <section
      aria-labelledby="personal-heading"
      className="pt-14 pb-12 sm:pt-20"
    >
      <Container>
        <div className="mx-auto grid max-w-5xl items-center gap-12 md:grid-cols-[20rem_1fr] lg:gap-20">
          <figure className="group relative w-full max-w-80 overflow-hidden rounded-xl">
            {/* In the first screen on desktop: fetch it early. */}
            <Image
              src={photo.src}
              alt={photo.alt}
              width={photo.width}
              height={photo.height}
              sizes="320px"
              fetchPriority="high"
              loading="eager"
              className="h-auto w-full transition-transform duration-700 ease-out-expo group-hover:scale-[1.04]"
            />
            <figcaption className="absolute inset-x-0 bottom-0 bg-linear-to-t from-ink to-transparent px-6 pt-20 pb-6 text-surface">
              <span className="block text-sm font-light tracking-wider">
                {photoLabel}
              </span>
              <span className="block text-2xl font-bold">{site.name}</span>
            </figcaption>
          </figure>

          <div className="min-w-0">
            <h2 id="personal-heading" className="text-title font-bold">
              {copy.heading}
            </h2>
            <dl className="mt-8 space-y-4 sm:text-lg">
              {personalInfo.map((item) => (
                <div key={item.label} className="flex flex-wrap gap-x-2">
                  <dt className="flex items-center gap-3 text-ink-muted">
                    <Play aria-hidden className="size-3 fill-ink text-ink" />
                    {item.label}:
                  </dt>
                  <dd className="font-medium wrap-anywhere">
                    {item.href ? (
                      <a
                        href={item.href}
                        {...(opensInNewTab(item.href) && newTab)}
                        className="underline decoration-line underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                      >
                        {item.value}
                        {opensInNewTab(item.href) && (
                          <span className="sr-only">
                            {" "}
                            {uiCopy.opensInNewTab}
                          </span>
                        )}
                      </a>
                    ) : (
                      item.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>
            <ButtonAnchor
              href={cvFile.href}
              {...(cvFile.kind === "pdf"
                ? { download: cvFile.fileName }
                : newTab)}
              size="lg"
              aria-describedby="cv-hint"
              className="mt-10"
            >
              <Download aria-hidden />
              {cv.label}
            </ButtonAnchor>
            {/* Visible and announced: what the link does (download or new tab). */}
            <p id="cv-hint" className="mt-3 text-sm text-ink-muted">
              {cvFile.kind === "pdf"
                ? `${cv.pdfHint}, ${cvFile.sizeKb} KB`
                : cv.hint}
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
