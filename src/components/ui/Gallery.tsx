"use client";

import { ChevronLeft, ChevronRight, X } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { ImageAsset } from "@/content/types";
import { Button } from "./Button";
import { Carousel } from "./Carousel";

interface GalleryProps {
  images: readonly ImageAsset[];
  labels: {
    /** Accessible name of the slide list. */
    list: string;
    /** Names the dots; followed by the slide number. */
    goTo: string;
    previous: string;
    next: string;
    close: string;
    enlarge: string;
    viewer: string;
  };
}

/**
 * Screenshot slider whose slides open a full-size lightbox. The lightbox is a
 * native modal <dialog>: focus trap, Escape, inert page and focus return to the
 * slide that opened it all come from the browser. Arrow keys step through the
 * images, and the caption is a live region so the change is announced.
 */
export function Gallery({ images, labels }: GalleryProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  // null while the lightbox is closed; the full-size image only renders when open.
  const [index, setIndex] = useState<number | null>(null);
  const count = images.length;
  const current = index === null ? undefined : images[index];

  const open = (i: number) => {
    setIndex(i);
    dialogRef.current?.showModal();
  };
  const close = () => dialogRef.current?.close();
  const step = useCallback(
    (direction: 1 | -1) =>
      setIndex((i) => (i === null ? i : (i + direction + count) % count)),
    [count],
  );

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") step(-1);
      else if (event.key === "ArrowRight") step(1);
    };
    // Fires for Escape as well as the close button.
    const onClose = () => setIndex(null);
    dialog.addEventListener("keydown", onKeyDown);
    dialog.addEventListener("close", onClose);
    return () => {
      dialog.removeEventListener("keydown", onKeyDown);
      dialog.removeEventListener("close", onClose);
    };
  }, [step]);

  return (
    <>
      <Carousel label={labels.list} goToLabel={labels.goTo} arrows={labels}>
        {images.map((image, i) => (
          <button
            key={image.src}
            type="button"
            aria-label={`${labels.enlarge}: ${image.alt}`}
            onClick={() => open(i)}
            // Never upscaled (the oldest screenshots are narrower than the page),
            // and never taller than 75% of the screen, which only bites for
            // portrait phone screenshots.
            style={{
              maxWidth: `min(${image.width}px, calc(75svh * ${(image.width / image.height).toFixed(4)}))`,
            }}
            className="mx-auto block w-full cursor-zoom-in overflow-hidden rounded-2xl border border-line bg-surface-alt focus-visible:-outline-offset-4"
          >
            <Image
              src={image.src}
              alt=""
              width={image.width}
              height={image.height}
              sizes="(min-width: 1152px) 1088px, 94vw"
              // The first slide is the project page's LCP element.
              {...(i === 0 && { fetchPriority: "high", loading: "eager" })}
              className="h-auto w-full"
            />
          </button>
        ))}
      </Carousel>

      <dialog
        ref={dialogRef}
        aria-label={labels.viewer}
        className="m-0 h-dvh max-h-none w-full max-w-none bg-ink/95 p-0 text-surface"
      >
        <div className="flex h-full flex-col">
          {/* Close comes first so showModal() focuses it. */}
          <div className="flex justify-end p-4 sm:p-6">
            <Button
              variant="secondary"
              size="icon"
              aria-label={labels.close}
              onClick={close}
            >
              <X aria-hidden />
            </Button>
          </div>

          <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 sm:px-20">
            {current && (
              <Image
                key={current.src}
                src={current.src}
                alt={current.alt}
                width={current.width}
                height={current.height}
                sizes="100vw"
                className="h-auto max-h-full w-auto max-w-full rounded-lg object-contain"
              />
            )}
            {count > 1 && (
              <>
                <Button
                  variant="secondary"
                  size="icon"
                  aria-label={labels.previous}
                  onClick={() => step(-1)}
                  className="absolute top-1/2 left-4 -translate-y-1/2"
                >
                  <ChevronLeft aria-hidden />
                </Button>
                <Button
                  variant="secondary"
                  size="icon"
                  aria-label={labels.next}
                  onClick={() => step(1)}
                  className="absolute top-1/2 right-4 -translate-y-1/2"
                >
                  <ChevronRight aria-hidden />
                </Button>
              </>
            )}
          </div>

          <p
            aria-live="polite"
            className="p-4 text-center text-sm text-surface/80 sm:p-6"
          >
            {current && index !== null && (
              <>
                <span className="tabular-nums">
                  {index + 1} / {count}
                </span>
                <span aria-hidden> · </span>
                {current.alt}
              </>
            )}
          </p>
        </div>
      </dialog>
    </>
  );
}
