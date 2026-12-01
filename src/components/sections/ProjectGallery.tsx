import { Gallery } from "@/components/ui/Gallery";
import { projectCopy, uiCopy } from "@/content/copy";
import type { ImageAsset } from "@/content/types";

/** Gives the interactive Gallery leaf its labels. */
export function ProjectGallery({ images }: { images: readonly ImageAsset[] }) {
  return (
    <Gallery
      images={images}
      labels={{
        list: projectCopy.galleryLabel,
        goTo: projectCopy.goTo,
        previous: uiCopy.previous,
        next: uiCopy.next,
        close: uiCopy.close,
        enlarge: uiCopy.enlarge,
        viewer: uiCopy.imageViewer,
      }}
    />
  );
}
