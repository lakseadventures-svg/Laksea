import Image from "next/image";
import Link from "next/link";
import { ViewTransition } from "react";
import { ArrowRight, Clock } from "lucide-react";
import type { Course } from "@/lib/content/courses";
import { whatsappLink } from "@/lib/site";
import { WhatsAppIcon } from "@/components/icons";

/**
 * Comparison-style list of courses: one row per course with price, duration and actions.
 * On phones each row is compact (thumbnail beside the text) so seven courses don't become
 * seven screen-tall cards.
 */
export function CourseList({ courses }: { courses: Course[] }) {
  return (
    <ul className="divide-y divide-line overflow-hidden rounded-[var(--radius-card)] border border-line bg-white">
      {courses.map((c) => {
        const href = `/courses/${c.slug}`;
        return (
          <li
            key={c.slug}
            className="group relative grid grid-cols-[5.5rem_1fr] gap-x-4 gap-y-3 p-4 transition-colors duration-300 hover:bg-mist/60 sm:grid-cols-[9rem_1fr] sm:gap-x-5 sm:p-5 md:p-6 lg:grid-cols-[9rem_1fr_11rem_auto] lg:items-center lg:gap-8"
          >
            <div className="relative row-span-2 aspect-square overflow-hidden rounded-xl bg-shallow sm:row-span-1 lg:aspect-[4/3]">
              <ViewTransition name={`course-${c.slug}`} share="morph" default="none">
                <div className="absolute inset-0">
                  <Image
                    src={c.image}
                    alt={c.imageAlt}
                    fill
                    sizes="(min-width: 640px) 9rem, 5.5rem"
                    className="object-cover transition-transform duration-700 ease-[var(--ease-out-soft)] group-hover:scale-[1.05]"
                  />
                </div>
              </ViewTransition>
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold text-reef sm:text-sm">{c.level}</p>
              <h3 className="mt-0.5 text-[1.1rem] text-deep sm:mt-1 sm:text-xl md:text-[1.35rem]">
                <Link href={href} className="hover:text-reef">
                  {c.name}
                </Link>
              </h3>
              <p className="mt-1.5 line-clamp-2 text-sm text-muted sm:mt-2 sm:text-[0.98rem]">{c.summary}</p>
            </div>
            <dl className="col-start-2 flex flex-wrap items-baseline gap-x-4 gap-y-1 lg:col-start-auto lg:block">
              <div>
                <dt className="sr-only">Price</dt>
                <dd className="font-display text-xl font-semibold text-deep sm:text-2xl">{c.price}</dd>
              </div>
              <div className="lg:mt-1">
                <dt className="sr-only">Duration</dt>
                <dd className="flex items-center gap-1.5 text-sm text-muted">
                  <Clock className="size-4 shrink-0" aria-hidden="true" />
                  {c.duration}
                </dd>
              </div>
            </dl>
            <div className="col-span-2 flex gap-2 sm:col-span-1 sm:col-start-2 lg:col-start-auto lg:flex-col lg:items-stretch">
              <Link
                href={href}
                className="inline-flex h-10 flex-1 touch-manipulation items-center justify-center gap-1.5 rounded-full border border-deep/20 px-4 text-sm font-semibold text-deep transition-[background-color,color,border-color,transform] duration-200 hover:border-deep hover:bg-deep hover:text-white active:scale-[0.97] sm:flex-none"
              >
                View course
                <ArrowRight className="size-4" aria-hidden="true" />
                <span className="sr-only">: {c.name}</span>
              </Link>
              <a
                href={whatsappLink(`Hi Lak Sea! I'd like to book the ${c.name} course (${c.price}). Please share available dates.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 flex-1 touch-manipulation items-center justify-center gap-1.5 rounded-full bg-[#1fae55] px-4 text-sm font-semibold text-white transition-[background-color,transform] duration-200 hover:bg-[#178f45] active:scale-[0.97] sm:flex-none"
              >
                <WhatsAppIcon className="size-4" />
                Book on WhatsApp
                <span className="sr-only">: {c.name}</span>
              </a>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
