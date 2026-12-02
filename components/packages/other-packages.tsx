import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays } from "lucide-react";
import type { TravelPackage } from "@/lib/content/packages";

/**
 * Editorial photo cards for the "other packages" strip on a package page.
 * Same language as the home page package cards: price on the photo, clamped text, whole card links.
 */
export function OtherPackages({ packages }: { packages: TravelPackage[] }) {
  return (
    <ul className="grid gap-x-6 gap-y-12 sm:grid-cols-2">
      {packages.map((p) => (
        <li key={p.slug} className="group relative flex flex-col">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-card)] bg-shallow sm:aspect-[3/2]">
            <div className="absolute inset-0 transition-transform duration-700 ease-[var(--ease-out-soft)] motion-safe:group-hover:scale-[1.04]">
              <Image
                src={p.image}
                alt={p.imageAlt}
                fill
                sizes="(min-width: 1216px) 36rem, (min-width: 640px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-abyss/85 via-abyss/35 to-transparent"
            />
            <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-deep">
              {p.tag}
            </span>
            <p className="absolute bottom-4 left-5 right-5 flex items-end justify-between gap-3 text-white">
              <span>
                <span className="block text-xs text-white/75">From</span>
                <span className="font-display text-[1.75rem] font-semibold leading-none">{p.price}</span>
              </span>
              <span className="flex items-center gap-1.5 text-sm text-white/85">
                <CalendarDays className="size-4" aria-hidden="true" />
                {p.duration}
              </span>
            </p>
          </div>

          <div className="flex flex-1 flex-col pt-5">
            <h3 className="text-[1.35rem] text-deep">
              <Link
                href={`/packages/${p.slug}`}
                className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
              >
                {p.name}
              </Link>
            </h3>
            <p className="mt-2 line-clamp-2 text-muted">{p.summary}</p>
            <span className="mt-auto inline-flex items-center gap-1.5 pt-4 font-semibold text-reef transition-colors group-hover:text-deep">
              View package
              <ArrowRight
                className="size-4 transition-transform duration-300 ease-[var(--ease-out-soft)] motion-safe:group-hover:translate-x-1"
                aria-hidden="true"
              />
            </span>
          </div>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -inset-2 rounded-[1.5rem] ring-lagoon group-has-[a:focus-visible]:ring-3"
          />
        </li>
      ))}
    </ul>
  );
}
