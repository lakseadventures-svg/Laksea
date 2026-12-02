import type { ItineraryDay } from "@/lib/content/package-details";

/** Day-by-day itinerary as a vertical timeline (an ordered sequence). */
export function ItineraryTimeline({ days }: { days: ItineraryDay[] }) {
  return (
    <ol className="relative ml-5 max-w-3xl border-l-2 border-shallow">
      {days.map((day, i) => (
        <li key={day.title} className="relative pb-10 pl-10 last:pb-0">
          <span
            className="absolute -left-[1.3rem] top-0 grid size-10 place-items-center rounded-full bg-deep font-display text-sm font-bold text-white"
            aria-hidden="true"
          >
            {i + 1}
          </span>
          <h3 className="pt-1.5 text-xl text-deep">
            <span className="sr-only">Day {i + 1}: </span>
            {day.title}
          </h3>
          <p className="mt-2 text-muted">{day.body}</p>
        </li>
      ))}
    </ol>
  );
}
