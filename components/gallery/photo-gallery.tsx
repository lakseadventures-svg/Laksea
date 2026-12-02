"use client";

import Image from "next/image";
import type { GalleryPhoto } from "@/lib/content/gallery";
import { useLightbox } from "@/components/ui/lightbox";

/** Masonry-style photo grid; tapping a photo opens the shared swipeable viewer, grown out of the thumbnail. */
export function PhotoGallery({ photos }: { photos: GalleryPhoto[] }) {
  const { open, registerThumb, viewer } = useLightbox(photos);

  return (
    <>
      <ul className="columns-2 gap-3 sm:gap-5 md:columns-3 lg:columns-4 lg:gap-6" role="list">
        {photos.map((photo, i) => (
          <li key={photo.src} className="mb-3 break-inside-avoid sm:mb-5 lg:mb-6">
            <button
              type="button"
              ref={registerThumb(i)}
              onClick={() => open(i)}
              className="group block w-full touch-manipulation overflow-hidden rounded-xl bg-shallow transition-transform duration-150 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-lagoon focus-visible:ring-offset-2 focus-visible:ring-offset-foam sm:rounded-[var(--radius-card)]"
              aria-label={`Open photo: ${photo.alt}`}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                sizes="(min-width: 1024px) 18rem, (min-width: 768px) 33vw, 50vw"
                className="h-auto w-full transition-transform duration-700 ease-[var(--ease-out-soft)] motion-safe:group-hover:scale-[1.04]"
              />
            </button>
          </li>
        ))}
      </ul>
      {viewer}
    </>
  );
}
