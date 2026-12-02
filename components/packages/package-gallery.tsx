"use client";

import Image from "next/image";
import { useLightbox, type LightboxPhoto } from "@/components/ui/lightbox";

/*
 * Editorial mosaic. A repeating set of seven tiles fills three rows of a four-column grid
 * (and six rows of the two-column mobile grid) with no gaps:
 *   large 2x2 · tall 1x2 · square · square · wide 2x1 · square · square
 */
const pattern = [
  { cls: "col-span-2 row-span-2", sizes: "(min-width: 768px) 50vw, 100vw" },
  { cls: "row-span-2", sizes: "(min-width: 768px) 25vw, 50vw" },
  { cls: "", sizes: "(min-width: 768px) 25vw, 50vw" },
  { cls: "", sizes: "(min-width: 768px) 25vw, 50vw" },
  { cls: "col-span-2", sizes: "(min-width: 768px) 50vw, 100vw" },
  { cls: "", sizes: "(min-width: 768px) 25vw, 50vw" },
  { cls: "", sizes: "(min-width: 768px) 25vw, 50vw" },
];

/** Tile shape for photo `i` of `n`, widening the last tile when a set would end with a gap. */
function tile(i: number, n: number) {
  const slot = i % pattern.length;
  const isLast = i === n - 1;
  if (isLast && slot === 0) return { cls: "col-span-2 row-span-2 md:col-span-4", sizes: "100vw" };
  if (isLast && slot === 4) return { cls: "col-span-2 md:col-span-4", sizes: "100vw" };
  if (isLast && slot === 5) return { cls: "col-span-2", sizes: "(min-width: 768px) 50vw, 100vw" };
  return pattern[slot];
}

/** Package photo mosaic; tapping a photo opens the shared swipeable viewer, grown out of the thumbnail. */
export function PackageGallery({ photos }: { photos: LightboxPhoto[] }) {
  const { open, registerThumb, viewer } = useLightbox(photos);

  return (
    <>
      <ul className="grid grid-flow-dense auto-rows-[8.5rem] grid-cols-2 gap-2 sm:auto-rows-[11rem] sm:gap-3 md:grid-cols-4 lg:auto-rows-[13rem]">
        {photos.map((p, i) => {
          const t = tile(i, photos.length);
          return (
            <li key={p.src} className={t.cls}>
              <button
                type="button"
                ref={registerThumb(i)}
                onClick={() => open(i)}
                aria-label={`Open photo ${i + 1} of ${photos.length}: ${p.alt}`}
                className="group relative block size-full touch-manipulation overflow-hidden rounded-[var(--radius-card)] bg-white/10 transition-transform duration-150 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-lagoon active:scale-[0.98]"
              >
                <span className="absolute inset-0 transition-transform duration-700 ease-[var(--ease-out-soft)] motion-safe:group-hover:scale-[1.04]">
                  <Image src={p.src} alt="" fill sizes={t.sizes} className="object-cover" />
                </span>
              </button>
            </li>
          );
        })}
      </ul>
      {viewer}
    </>
  );
}
