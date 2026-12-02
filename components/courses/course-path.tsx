"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, ViewTransition } from "react";
import { ArrowRight } from "lucide-react";
import type { Course, CourseLevel } from "@/lib/content/courses";

type Filter = "All" | CourseLevel;

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * "The ladder": every course in the order divers take them, as editorial rows
 * separated by hairlines. Step numbers show the real progression; a small level
 * filter narrows the list without renumbering it.
 * Mobile rows are compact (thumbnail + name + price); wider screens add the summary
 * and a price column.
 */
export function CoursePath({ courses }: { courses: Course[] }) {
  const [filter, setFilter] = useState<Filter>("All");
  const levels = Array.from(new Set(courses.map((c) => c.level)));
  const options: Filter[] = ["All", ...levels];
  const visible = courses
    .map((course, i) => ({ course, step: i + 1 }))
    .filter(({ course }) => filter === "All" || course.level === filter);

  return (
    <div>
      <div
        role="group"
        aria-label="Filter courses by level"
        className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0"
      >
        {options.map((opt) => {
          const count = opt === "All" ? courses.length : courses.filter((c) => c.level === opt).length;
          const active = filter === opt;
          return (
            <button
              key={opt}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(opt)}
              className={`inline-flex h-10 shrink-0 touch-manipulation items-center gap-2 rounded-[var(--radius-pill)] border px-4 text-sm font-semibold transition-[background-color,border-color,color,transform] duration-150 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-lagoon active:scale-[0.97] ${
                active
                  ? "border-deep bg-deep text-white"
                  : "border-line bg-white/60 text-deep hover:border-reef hover:text-reef"
              }`}
            >
              {opt}
              <span className={active ? "text-white/70" : "text-muted"}>{count}</span>
            </button>
          );
        })}
      </div>
      <p className="sr-only" aria-live="polite">
        Showing {visible.length} {visible.length === 1 ? "course" : "courses"}
      </p>

      <ol className="mt-8 border-t border-line md:mt-10">
        {visible.map(({ course, step }) => {
          const href = `/courses/${course.slug}`;
          return (
            <li key={course.slug} className="border-b border-line">
              <article className="group relative grid grid-cols-[5.5rem_minmax(0,1fr)] items-center gap-x-4 py-5 sm:grid-cols-[9rem_minmax(0,1fr)] sm:gap-x-6 md:grid-cols-[3.5rem_13rem_minmax(0,1fr)_10.5rem] md:gap-x-8 md:py-8">
                {/* Step numeral, wide screens only (mobile shows it beside the level) */}
                <span
                  aria-hidden="true"
                  className="hidden self-start font-display text-[2.75rem] font-semibold leading-none tabular-nums text-deep/25 transition-colors group-hover:text-reef md:block"
                >
                  {pad(step)}
                </span>

                <div className="relative aspect-square overflow-hidden rounded-xl bg-shallow sm:aspect-[4/3] md:rounded-[var(--radius-card)]">
                  <ViewTransition name={`course-${course.slug}`} share="morph" default="none">
                    <div className="absolute inset-0">
                      <Image
                        src={course.image}
                        alt={course.imageAlt}
                        fill
                        sizes="(min-width: 768px) 208px, (min-width: 640px) 144px, 88px"
                        className="object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-[var(--ease-out-soft)] motion-safe:group-hover:scale-[1.04]"
                      />
                    </div>
                  </ViewTransition>
                </div>

                <div className="min-w-0">
                  <p className="text-sm font-semibold text-reef">
                    <span className="sr-only">Step {step}: </span>
                    <span aria-hidden="true" className="tabular-nums md:hidden">
                      {pad(step)} ·{" "}
                    </span>
                    {course.level}
                  </p>
                  <h3 className="mt-1 text-lg leading-snug text-deep sm:text-xl md:text-2xl">
                    <Link
                      href={href}
                      className="transition-colors after:absolute after:inset-0 after:content-[''] group-hover:text-reef focus-visible:outline-none"
                    >
                      {course.name}
                    </Link>
                  </h3>
                  <p className="mt-2 hidden max-w-xl text-muted sm:line-clamp-2">{course.summary}</p>
                  <p className="mt-1.5 line-clamp-2 text-sm text-muted sm:mt-3">
                    <span className="text-ink">You need:</span> {course.requires}
                  </p>
                  {/* Price line on small screens */}
                  <p className="mt-2 flex flex-wrap items-baseline gap-x-2 text-sm md:hidden">
                    <span className="font-display text-lg font-semibold text-deep">{course.price}</span>
                    <span className="text-muted">{course.duration}</span>
                  </p>
                </div>

                <div className="hidden self-stretch border-l border-line pl-8 md:flex md:flex-col">
                  <p className="font-display text-[1.9rem] font-semibold leading-none text-deep">{course.price}</p>
                  <p className="mt-2 text-sm text-muted">{course.duration}</p>
                  <p className="mt-auto inline-flex items-center gap-1.5 pt-4 text-[0.95rem] font-semibold text-reef transition-colors group-hover:text-deep">
                    View course
                    <ArrowRight
                      className="size-4 motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </p>
                </div>

                {/* Keyboard focus ring for the stretched row link */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-x-2 inset-y-1 rounded-xl ring-lagoon group-has-[a:focus-visible]:ring-3"
                />
              </article>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
