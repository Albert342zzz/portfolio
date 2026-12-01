import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { notFoundCopy } from "@/content/copy";

// Next adds <meta name="robots" content="noindex"> to 404 responses itself.
// The static export emits this as out/404.html, which GitHub Pages serves.
export const metadata: Metadata = {
  title: notFoundCopy.title,
};

export default function NotFound() {
  return (
    <section aria-labelledby="not-found-heading" className="py-section">
      <Container className="flex flex-col items-center">
        <SectionHeading
          level={1}
          align="center"
          id="not-found-heading"
          eyebrow={notFoundCopy.eyebrow}
          title={notFoundCopy.heading}
          description={notFoundCopy.body}
        />
        <ButtonLink
          href={notFoundCopy.home.href}
          size="xl"
          variant="dark"
          className="mt-10"
        >
          <ArrowLeft aria-hidden />
          {notFoundCopy.home.label}
        </ButtonLink>
      </Container>
    </section>
  );
}
