import { ImageIcon } from "lucide-react";
import { Gallery } from "@/components/ui/Gallery";
import { projectCopy, uiCopy } from "@/content/copy";
import type { ImageAsset } from "@/content/types";

/**
 * Gives the interactive Gallery leaf its labels. A project without
 * screenshots yet gets a quiet placeholder panel in the slider's place.
 */
export function ProjectGallery({ images }: { images: readonly ImageAsset[] }) {
  if (images.length === 0) {
    return (
      <div className="mx-auto grid aspect-video max-w-5xl place-content-center justify-items-center gap-3 rounded-xl bg-surface-alt text-ink-muted sm:aspect-[16/7]">
        <ImageIcon aria-hidden className="size-8" />
        <p className="font-medium">{projectCopy.comingSoon}</p>
      </div>
    );
  }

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
