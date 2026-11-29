import { Container } from "@/components/ui/Container";
import { Gallery } from "@/components/ui/Gallery";
import { projectCopy, uiCopy } from "@/content/copy";
import type { ImageAsset } from "@/content/types";

/** Screenshot gallery section. The interactive part is the Gallery leaf. */
export function ProjectGallery({ images }: { images: readonly ImageAsset[] }) {
  return (
    <section aria-labelledby="gallery-heading" className="py-section">
      <Container>
        <h2 id="gallery-heading" className="text-title font-medium">
          {projectCopy.gallery}
        </h2>
        <div className="mt-6">
          <Gallery
            images={images}
            labels={{
              list: projectCopy.galleryLabel,
              previous: uiCopy.previous,
              next: uiCopy.next,
              close: uiCopy.close,
              enlarge: uiCopy.enlarge,
              viewer: uiCopy.imageViewer,
            }}
          />
        </div>
      </Container>
    </section>
  );
}
