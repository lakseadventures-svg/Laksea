import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays } from "lucide-react";
import type { Course } from "@/lib/content/courses";

/**
 * Editorial, photo-led course card (same language as the home package cards):
 * the photo carries the price, text below is clamped so cards in a row align,
 * and the whole card is one stretched link.
 */
export function CourseCard({ course, headingLevel = "h3" }: { course: Course; headingLevel?: "h2" | "h3" }) {
  const Heading = headingLevel;
  return (
    <article className="group relative flex h-full flex-col">
      <div className="relative aspect-[4/5] overflow-hidden rounded-[var(--radius-card)] bg-shallow sm:aspect-[5/6]">
        <Image
          src={course.image}
          alt={course.imageAlt}
          fill
          sizes="(min-width: 1024px) 24rem, (min-width: 640px) 50vw, 78vw"
          className="object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-[var(--ease-out-soft)] motion-safe:group-hover:scale-[1.04]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-abyss/85 via-abyss/35 to-transparent"
        />
        <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-deep">
          {course.level}
        </span>
        <p className="absolute bottom-4 left-5 right-5 flex items-end justify-between gap-3 text-white">
          <span className="font-display text-[1.75rem] font-semibold leading-none">{course.price}</span>
          <span className="flex min-w-0 items-center gap-1.5 text-right text-sm text-white/85">
            <CalendarDays className="size-4 shrink-0" aria-hidden="true" />
            <span className="line-clamp-1">{course.duration}</span>
          </span>
        </p>
      </div>

      <div className="flex flex-1 flex-col pt-5">
        <Heading className="text-[1.3rem] text-deep">
          <Link
            href={`/courses/${course.slug}`}
            className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
          >
            {course.name}
          </Link>
        </Heading>
        <p className="mt-2 line-clamp-2 text-muted">{course.summary}</p>
        <span className="mt-auto inline-flex items-center gap-1.5 pt-4 font-semibold text-reef transition-colors group-hover:text-deep">
          View course
          <ArrowRight
            className="size-4 motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-[var(--ease-out-soft)] motion-safe:group-hover:translate-x-1"
            aria-hidden="true"
          />
        </span>
      </div>
      {/* Keyboard focus ring for the stretched card link */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -inset-2 rounded-[1.5rem] ring-lagoon group-has-[a:focus-visible]:ring-3"
      />
    </article>
  );
}
