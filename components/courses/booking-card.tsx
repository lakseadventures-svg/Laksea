import { Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons";
import { ButtonLink } from "@/components/ui/button";
import type { Course } from "@/lib/content/courses";
import { permitNote } from "@/lib/content/course-details";
import { site, telLink, whatsappLink } from "@/lib/site";

/**
 * Price and booking panel for a course detail page.
 * - `panel`: the sticky aside beside the course plan (large screens).
 * - `inline`: an unboxed block under the key facts (small screens), so the
 *   booking actions sit near the top instead of after the whole syllabus.
 */
export function BookingCard({
  course,
  priceNote,
  message,
  variant = "panel",
  className = "",
}: {
  course: Course;
  priceNote?: string;
  message: string;
  variant?: "panel" | "inline";
  className?: string;
}) {
  const actions = (
    <>
      <ButtonLink href={whatsappLink(message)} variant="sun" size="lg" className="w-full">
        <WhatsAppIcon className="size-5" />
        Book on WhatsApp
      </ButtonLink>
      <ButtonLink href={telLink} variant="outline" size="lg" className="w-full">
        <Phone className="size-4" aria-hidden="true" />
        Call {site.phoneDisplay}
      </ButtonLink>
    </>
  );

  const permit = (
    <p className="text-sm text-muted">
      <strong className="font-semibold text-deep">Island entry permits. </strong>
      {permitNote}
    </p>
  );

  if (variant === "inline") {
    return (
      <aside aria-labelledby="booking-inline-title" className={className}>
        <h2 id="booking-inline-title" className="sr-only">
          Book the {course.name} course
        </h2>
        {priceNote && <p className="max-w-xl text-muted">{priceNote}</p>}
        <div className="mt-5 grid gap-3 sm:grid-cols-2">{actions}</div>
        <div className="mt-5 max-w-xl">{permit}</div>
      </aside>
    );
  }

  return (
    <aside
      aria-labelledby="booking-card-title"
      className={`rounded-[var(--radius-card)] border border-line bg-white p-7 shadow-[0_24px_60px_-40px_rgb(6_27_49/0.35)] ${className}`}
    >
      <h2 id="booking-card-title" className="text-lg text-deep">
        {course.name}
      </h2>
      <p className="mt-3 flex items-baseline gap-2">
        <span className="font-display text-4xl font-semibold text-deep">{course.price}</span>
        <span className="text-muted">per person</span>
      </p>
      {priceNote && <p className="mt-1 text-sm text-muted">{priceNote}</p>}

      <dl className="mt-5 divide-y divide-line border-y border-line text-sm">
        {[
          ["Duration", course.duration],
          ["Season", course.season],
          ["Location", course.location],
        ].map(([k, v]) => (
          <div key={k} className="flex justify-between gap-4 py-2.5">
            <dt className="text-muted">{k}</dt>
            <dd className="text-right font-semibold text-deep">{v}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-6 grid gap-3">{actions}</div>

      <div className="mt-6 border-t border-line pt-5">{permit}</div>
    </aside>
  );
}
