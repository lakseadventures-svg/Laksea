"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { ArrowRight, BedDouble, CalendarDays, Check, ChevronLeft, ChevronRight, Compass, MapPin, Plus, UtensilsCrossed, X } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons";
import { buttonClass } from "@/components/ui/button";
import { whatsappLink } from "@/lib/site";
import { withViewTransition } from "@/lib/view-transition";

export type ShowcasePackage = {
  slug: string;
  name: string;
  tag: string;
  summary: string;
  lead: string;
  price: string;
  priceBasis: string;
  duration: string;
  season: string;
  location: string;
  stay: string;
  meals: string;
  image: string;
  imageAlt: string;
  highlights: string[];
  bookingMessage: string;
};

/** Left edge of the scroller lines up with the page container; the right edge bleeds off-screen. */
const GUTTER = "max(1.25rem, calc((100vw - 76rem) / 2 + 2rem))";

/**
 * Apple-style package carousel.
 * - Native scroll-snap: real momentum on trackpads and touch, interruptible at any instant.
 * - The row bleeds off the right edge so the next card peeks in, inviting a swipe.
 * - Each card's "+" opens a quick look that grows out of the card and shrinks back into it.
 */
export function PackageShowcase({ packages }: { packages: ShowcasePackage[] }) {
  const scroller = useRef<HTMLUListElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  const updateEdges = useCallback(() => {
    const el = scroller.current;
    if (!el) return;
    // "End" = the last card is fully in view (snap points stop short of the raw scroll max).
    const last = el.lastElementChild?.getBoundingClientRect();
    const box = el.getBoundingClientRect();
    setEdges({ start: el.scrollLeft < 8, end: !last || last.right <= box.right + 2 });
  }, []);

  useEffect(() => {
    const el = scroller.current;
    if (!el) return;
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(updateEdges);
    };
    updateEdges();
    el.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [updateEdges]);

  const page = (dir: 1 | -1) => {
    const el = scroller.current;
    const card = el?.querySelector("li");
    if (!el || !card) return;
    const step = card.getBoundingClientRect().width + 20; // card + gap
    el.scrollBy({ left: dir * step, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  };

  // ── Quick look ────────────────────────────────────────────────────────────
  const dialogRef = useRef<HTMLDialogElement>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const [active, setActive] = useState<number | null>(null);

  const nameCard = (i: number | null, on: boolean) => {
    const el = i === null ? null : cardRefs.current[i];
    if (el) el.style.viewTransitionName = on ? "package-quick-look" : "";
  };

  const open = (i: number) => {
    nameCard(i, true);
    void withViewTransition(() => {
      nameCard(i, false); // the sheet takes the name in the new state
      setActive(i);
      dialogRef.current?.showModal();
    });
  };

  const close = useCallback(() => {
    const i = active;
    void withViewTransition(() => {
      dialogRef.current?.close();
      setActive(null);
      nameCard(i, true);
    }).then(() => {
      nameCard(i, false);
      if (i !== null) cardRefs.current[i]?.querySelector<HTMLButtonElement>("[data-quick-look]")?.focus();
    });
  }, [active]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const onCancel = (e: Event) => {
      e.preventDefault(); // Esc closes through the animated path
      close();
    };
    dialog.addEventListener("cancel", onCancel);
    return () => dialog.removeEventListener("cancel", onCancel);
  }, [close]);

  const current = active === null ? null : packages[active];
  const arrow =
    "grid size-11 touch-manipulation place-items-center rounded-full border border-line bg-white text-deep transition-[background-color,border-color,opacity,transform] duration-200 hover:border-deep hover:bg-deep hover:text-white active:scale-90 disabled:pointer-events-none disabled:opacity-35";

  return (
    <div>
      <div className="container-page -mt-4 mb-8 flex items-center justify-end gap-2">
        <button type="button" onClick={() => page(-1)} disabled={edges.start} aria-controls="package-showcase" className={arrow}>
          <ChevronLeft className="size-5" aria-hidden="true" />
          <span className="sr-only">Previous packages</span>
        </button>
        <button type="button" onClick={() => page(1)} disabled={edges.end} aria-controls="package-showcase" className={arrow}>
          <ChevronRight className="size-5" aria-hidden="true" />
          <span className="sr-only">More packages</span>
        </button>
      </div>

      <ul
        ref={scroller}
        id="package-showcase"
        aria-label="Holiday packages"
        className="flex snap-x snap-mandatory gap-5 overflow-x-auto overscroll-x-contain pb-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        style={{ paddingInline: GUTTER, scrollPaddingInline: GUTTER } as CSSProperties}
      >
        {packages.map((p, i) => (
          <li
            key={p.slug}
            ref={(el) => {
              cardRefs.current[i] = el;
            }}
            className="group relative h-[30rem] w-[82vw] max-w-[24rem] shrink-0 snap-start overflow-hidden rounded-[1.75rem] bg-abyss shadow-[0_1px_2px_rgb(6_27_49/0.08)] transition-[box-shadow,transform] duration-500 ease-[var(--ease-out-soft)] hover:shadow-[0_30px_60px_-28px_rgb(6_27_49/0.55)] active:scale-[0.985] sm:h-[32rem] sm:w-[22rem] lg:w-[24rem]"
          >
            <Image
              src={p.image}
              alt={p.imageAlt}
              fill
              sizes="(min-width: 1024px) 24rem, (min-width: 640px) 22rem, 82vw"
              className="object-cover transition-transform duration-[1200ms] ease-[var(--ease-out-soft)] group-hover:scale-[1.04]"
            />
            {/* Top scrim for the headline, bottom scrim for the price. */}
            <div aria-hidden="true" className="absolute inset-x-0 top-0 h-[65%] bg-gradient-to-b from-abyss/90 via-abyss/45 to-transparent" />
            <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-abyss/85 via-abyss/30 to-transparent" />

            <div className="absolute inset-x-0 top-0 p-6 text-white [text-shadow:0_1px_12px_rgb(6_27_49/0.45)] sm:p-7">
              <p className="text-sm font-semibold text-white/75">{p.tag}</p>
              <h3 className="mt-1.5 text-[1.85rem] leading-[1.08] text-white">
                <Link href={`/packages/${p.slug}`} className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none">
                  {p.name}
                </Link>
              </h3>
              <p className="mt-2.5 line-clamp-2 max-w-[19rem] text-[0.98rem] leading-snug text-white/85">{p.summary}</p>
            </div>

            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 text-white sm:p-7">
              <p>
                <span className="block text-xs text-white/70">From</span>
                <span className="font-display text-[1.6rem] font-semibold leading-none">{p.price}</span>
                <span className="mt-1.5 flex items-center gap-1.5 text-sm text-white/80">
                  <CalendarDays className="size-4" aria-hidden="true" />
                  {p.duration}
                </span>
              </p>
              <button
                type="button"
                data-quick-look
                onClick={() => open(i)}
                aria-haspopup="dialog"
                className="relative z-10 grid size-12 shrink-0 touch-manipulation place-items-center rounded-full bg-white text-deep shadow-lg transition-transform duration-200 hover:scale-105 active:scale-90"
              >
                <Plus className="size-6 transition-transform duration-300 group-hover:rotate-90" aria-hidden="true" />
                <span className="sr-only">Quick look: {p.name}</span>
              </button>
            </div>

            {/* Keyboard focus ring for the stretched card link */}
            <span aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-[1.75rem] ring-inset ring-lagoon group-has-[a:focus-visible]:ring-4" />
          </li>
        ))}

        {/* Closing card: a tailored trip, so the row always has somewhere to go. */}
        <li className="group relative flex h-[30rem] w-[82vw] max-w-[24rem] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-deep via-abyss to-abyss p-6 text-white active:scale-[0.985] sm:h-[32rem] sm:w-[22rem] sm:p-7 lg:w-[24rem]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-lagoon/25 blur-3xl transition-transform duration-700 group-hover:scale-110"
          />
          <div className="relative">
            <Compass className="size-9 text-lagoon" aria-hidden="true" />
            <h3 className="mt-5 text-[1.85rem] leading-[1.08] text-white">
              <Link href="/trip-planner" className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none">
                Design your own trip
              </Link>
            </h3>
            <p className="mt-3 max-w-[19rem] text-white/80">
              Choose your dates, stay and dives. We&apos;ll shape a plan around you, permit help included.
            </p>
          </div>
          <span className="relative inline-flex items-center gap-2 font-semibold text-lagoon">
            Open the trip planner
            <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
          </span>
          <span aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-[1.75rem] ring-inset ring-lagoon group-has-[a:focus-visible]:ring-4" />
        </li>
      </ul>

      {/* Quick look sheet: bottom sheet on phones, centred panel on larger screens. */}
      <dialog
        ref={dialogRef}
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
        aria-labelledby="quick-look-title"
        className="quick-look m-0 mt-auto max-h-[92dvh] w-full max-w-none overflow-hidden rounded-t-[1.75rem] bg-white p-0 text-ink backdrop:bg-abyss/55 sm:m-auto sm:max-w-4xl sm:rounded-[1.75rem]"
      >
        {current && (
          <div className="grid max-h-[92dvh] overflow-y-auto sm:grid-cols-[2fr_3fr]" style={{ viewTransitionName: "package-quick-look" }}>
            <div className="relative h-56 sm:h-auto sm:min-h-[34rem]">
              <Image src={current.image} alt={current.imageAlt} fill sizes="(min-width: 640px) 22rem, 100vw" className="object-cover" />
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-abyss/60 to-transparent sm:bg-gradient-to-r sm:from-transparent sm:to-transparent" />
            </div>

            <div className="relative p-6 sm:p-9">
              <button
                type="button"
                onClick={close}
                autoFocus
                className="absolute right-4 top-4 grid size-10 touch-manipulation place-items-center rounded-full bg-mist text-deep transition-[background-color,transform] duration-150 hover:bg-shallow active:scale-90"
              >
                <X className="size-5" aria-hidden="true" />
                <span className="sr-only">Close quick look</span>
              </button>

              <p className="text-sm font-semibold text-reef">{current.tag}</p>
              <h2 id="quick-look-title" className="mt-1 pr-10 text-[clamp(1.6rem,3vw,2.2rem)] text-deep">
                {current.name}
              </h2>
              <p className="mt-2 flex items-center gap-1.5 text-sm text-muted">
                <MapPin className="size-4 shrink-0 text-reef" aria-hidden="true" />
                {current.location} · {current.season}
              </p>
              <p className="mt-4 text-muted">{current.lead}</p>

              <ul className="mt-5 space-y-2.5">
                {current.highlights.slice(0, 4).map((h) => (
                  <li key={h} className="flex gap-3">
                    <Check className="mt-0.5 size-5 shrink-0 text-reef" aria-hidden="true" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>

              <dl className="mt-6 grid grid-cols-1 divide-y divide-line border-y border-line text-sm sm:grid-cols-3 sm:divide-x sm:divide-y-0">
                {[
                  { Icon: CalendarDays, label: "Duration", value: current.duration },
                  { Icon: BedDouble, label: "Stay", value: current.stay },
                  { Icon: UtensilsCrossed, label: "Meals", value: current.meals },
                ].map(({ Icon, label, value }) => (
                  <div key={label} className="flex gap-3 py-3 sm:block sm:px-4 sm:first:pl-0">
                    <dt className="flex items-center gap-1.5 text-muted">
                      <Icon className="size-4 text-reef" aria-hidden="true" />
                      {label}
                    </dt>
                    <dd className="font-medium text-deep sm:mt-1">{value}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-6 flex flex-wrap items-end justify-between gap-4">
                <p>
                  <span className="block text-xs text-muted">From</span>
                  <span className="font-display text-[2rem] font-semibold leading-none text-deep">{current.price}</span>
                  <span className="ml-1.5 text-sm text-muted">{current.priceBasis}</span>
                </p>
                <div className="flex flex-wrap gap-2">
                  <a
                    href={whatsappLink(current.bookingMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={buttonClass("whatsapp", "md")}
                  >
                    <WhatsAppIcon className="size-[1.1rem]" />
                    Book on WhatsApp
                  </a>
                  <Link href={`/packages/${current.slug}`} className={buttonClass("outline", "md")}>
                    Full details
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
