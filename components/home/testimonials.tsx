import Image from "next/image";

export type Testimonial = { name: string; image: string; quote: string };

function Guest({ t, size = "sm" }: { t: Testimonial; size?: "sm" | "md" }) {
  return (
    <figcaption className="flex items-center gap-3">
      <Image
        src={t.image}
        alt=""
        width={48}
        height={48}
        sizes="48px"
        className={`rounded-full bg-shallow object-cover ${size === "md" ? "size-12" : "size-10"}`}
      />
      <span>
        <span className="block font-semibold text-deep">{t.name}</span>
        <span className="text-sm text-muted">Guest review</span>
      </span>
    </figcaption>
  );
}

/**
 * Guest reviews as an editorial spread rather than a row of identical boxes:
 * the first review is a large pull-quote, the others sit beside it as quieter quotes.
 */
export function Testimonials({ items }: { items: Testimonial[] }) {
  const [lead, ...rest] = items;
  if (!lead) return null;

  return (
    <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
      <figure className="relative">
        <svg viewBox="0 0 32 24" aria-hidden="true" className="h-8 w-11 text-lagoon">
          <path
            fill="currentColor"
            d="M0 24V14.4C0 6.1 4.2 1.3 12.6 0l1.2 3.4C9.2 4.6 7 7.2 6.8 11.2H12V24H0Zm18 0V14.4C18 6.1 22.2 1.3 30.6 0l1.2 3.4c-4.6 1.2-6.8 3.8-7 7.8H30V24H18Z"
          />
        </svg>
        <blockquote className="mt-6 font-display text-[clamp(1.35rem,2.2vw,1.85rem)] font-medium leading-[1.4] tracking-[-0.01em] text-deep">
          <p>{lead.quote}</p>
        </blockquote>
        <div className="mt-8">
          <Guest t={lead} size="md" />
        </div>
      </figure>

      <div className="flex flex-col divide-y divide-line border-t border-line lg:border-l lg:border-t-0 lg:pl-12">
        {rest.map((t) => (
          <figure key={t.name} className="py-8 first:pt-8 lg:first:pt-0 last:pb-0">
            <blockquote className="text-[1.02rem] leading-relaxed text-ink">
              <p>{t.quote}</p>
            </blockquote>
            <div className="mt-5">
              <Guest t={t} />
            </div>
          </figure>
        ))}
      </div>
    </div>
  );
}
