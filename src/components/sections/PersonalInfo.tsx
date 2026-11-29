import { Download } from "lucide-react";
import { ButtonAnchor } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { aboutCopy } from "@/content/copy";
import { personalInfo } from "@/content/personal";
import { site } from "@/content/site";

/** Personal details as a <dl>, plus the CV link (a Google Drive file). */
export function PersonalInfo() {
  const { personalInfo: copy, cv } = aboutCopy;

  return (
    <section
      aria-labelledby="personal-heading"
      className="border-t border-line py-section"
    >
      <Container className="grid gap-12 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
        <div>
          <h2 id="personal-heading" className="text-title font-medium">
            {copy.heading}
          </h2>
          <ButtonAnchor
            href={site.cvUrl}
            size="lg"
            aria-describedby="cv-hint"
            className="mt-8"
          >
            <Download aria-hidden />
            {cv.label}
          </ButtonAnchor>
          {/* Visible and announced: the link leaves the site for Google Drive. */}
          <p id="cv-hint" className="mt-3 text-sm text-ink-muted">
            {cv.hint}
          </p>
        </div>
        <dl className="grid border-t border-line sm:grid-cols-2 sm:gap-x-10">
          {personalInfo.map((item) => (
            <div key={item.label} className="border-b border-line py-4">
              <dt className="text-sm text-ink-muted">{item.label}</dt>
              <dd className="mt-1 font-medium">
                {item.href ? (
                  <a
                    href={item.href}
                    className="underline decoration-line underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                  >
                    {item.value}
                  </a>
                ) : (
                  item.value
                )}
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
