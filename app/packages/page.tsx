import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays, Clock, MapPin } from "lucide-react";
import { packages } from "@/lib/content/packages";
import { getPackageDetails, packageBookingMessage } from "@/lib/content/package-details";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { site, whatsappLink } from "@/lib/site";
import { PageHero } from "@/components/ui/page-hero";
import { Section, SectionHeading } from "@/components/ui/section";
import { JsonLd } from "@/components/ui/json-ld";
import { WhatsAppIcon } from "@/components/icons";
import { EnquiryForm } from "@/components/enquiry-form";
import { PackageCompare } from "@/components/packages/package-compare";

export const metadata = pageMetadata({
  title: "Lakshadweep Packages & Prices: Resort, Homestay, Honeymoon",
  description:
    "Lakshadweep holiday packages on Agatti Island: resort stays, local homestays and honeymoon trips, with scuba diving, snorkelling and island tours.",
  path: "/packages",
  absoluteTitle: true,
});

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Packages", path: "/packages" },
];

const itemListJsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Lakshadweep holiday packages",
  itemListElement: packages.map((p, i) => ({
    "@type": "ListItem",
    position: i + 1,
    url: `${site.url}/packages/${p.slug}`,
    name: p.name,
  })),
};

const arrow =
  "size-4 transition-transform duration-300 ease-[var(--ease-out-soft)] motion-safe:group-hover:translate-x-1";

export default function PackagesPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <JsonLd data={itemListJsonLd} />

      <PageHero
        title="Lakshadweep holiday packages"
        intro="Resort, homestay and honeymoon stays on Agatti Island, with lagoon time, snorkelling and scuba diving with a PADI Dive Resort close at hand."
        image="/images/lakshadweep_island_shoreline.jpg"
        imageAlt="Turquoise lagoon and white sand along a Lakshadweep island shoreline"
        crumbs={crumbs}
      />

      {/* The three stays as brochure spreads: a large photo carrying the price, text beside it. */}
      <Section tone="foam" labelledBy="packages-heading">
        <SectionHeading id="packages-heading" title="Choose your island stay" />
        <ol className="space-y-20 md:space-y-28">
          {packages.map((pkg, i) => {
            const d = getPackageDetails(pkg.slug);
            const flip = i % 2 === 1;
            return (
              <li key={pkg.slug} className="group relative grid items-center gap-7 md:grid-cols-12 md:gap-12">
                <div
                  className={`relative aspect-[4/3] overflow-hidden rounded-[var(--radius-card)] bg-shallow md:col-span-7 md:aspect-[5/4] ${
                    flip ? "md:order-2" : ""
                  }`}
                >
                  <div className="absolute inset-0 transition-transform duration-700 ease-[var(--ease-out-soft)] motion-safe:group-hover:scale-[1.04]">
                    <Image
                      src={pkg.image}
                      alt={pkg.imageAlt}
                      fill
                      sizes="(min-width: 1216px) 42rem, (min-width: 768px) 58vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-abyss/85 via-abyss/35 to-transparent"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-deep">
                    {pkg.tag}
                  </span>
                  <p className="absolute bottom-4 left-5 right-5 flex items-end justify-between gap-3 text-white sm:bottom-6 sm:left-7 sm:right-7">
                    <span>
                      <span className="block text-xs text-white/75">From</span>
                      <span className="font-display text-[clamp(1.75rem,4vw,2.5rem)] font-semibold leading-none">
                        {pkg.price}
                      </span>
                      {d && <span className="ml-2 text-sm text-white/80">{d.priceBasis}</span>}
                    </span>
                    <span className="flex shrink-0 items-center gap-1.5 text-sm text-white/85">
                      <CalendarDays className="size-4" aria-hidden="true" />
                      {pkg.duration}
                    </span>
                  </p>
                </div>

                <div className="md:col-span-5">
                  <p className="text-sm font-semibold text-reef">{pkg.tag}</p>
                  <h3 className="mt-2 text-[clamp(1.6rem,3vw,2.3rem)] text-deep">
                    <Link
                      href={`/packages/${pkg.slug}`}
                      className="transition-colors after:absolute after:inset-0 after:content-[''] group-hover:text-reef focus-visible:outline-none"
                    >
                      {pkg.name}
                    </Link>
                  </h3>
                  <p className="mt-3 max-w-prose text-lg text-muted">{pkg.summary}</p>

                  {d && (
                    <ul className="mt-6 space-y-2.5">
                      {d.highlights.map((h) => (
                        <li key={h} className="flex gap-3 text-ink">
                          <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-lagoon" aria-hidden="true" />
                          {h}
                        </li>
                      ))}
                    </ul>
                  )}

                  <dl className="mt-6 flex flex-wrap gap-x-6 gap-y-2 border-t border-line pt-5 text-[0.95rem] text-muted">
                    <div className="flex items-center gap-2">
                      <dt className="sr-only">Location</dt>
                      <MapPin className="size-4 shrink-0 text-reef" aria-hidden="true" />
                      <dd>{pkg.location}</dd>
                    </div>
                    <div className="flex items-center gap-2">
                      <dt className="sr-only">Season</dt>
                      <Clock className="size-4 shrink-0 text-reef" aria-hidden="true" />
                      <dd>{pkg.season}</dd>
                    </div>
                  </dl>

                  <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-reef transition-colors group-hover:text-deep">
                      View package
                      <ArrowRight className={arrow} aria-hidden="true" />
                    </span>
                    <a
                      href={whatsappLink(packageBookingMessage(pkg))}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="relative z-10 inline-flex h-11 touch-manipulation items-center gap-2 rounded-full bg-[#1fae55] px-5 text-[0.95rem] font-semibold text-white transition-[background-color,transform] duration-150 hover:bg-[#178f45] focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-lagoon active:scale-[0.97]"
                    >
                      <WhatsAppIcon className="size-5" />
                      Book on WhatsApp
                      <span className="sr-only">: {pkg.name}</span>
                    </a>
                  </div>
                </div>
                {/* Keyboard focus ring for the stretched link */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-3 rounded-[1.5rem] ring-lagoon group-has-[h3_a:focus-visible]:ring-3"
                />
              </li>
            );
          })}
        </ol>
      </Section>

      <Section tone="white" labelledBy="compare-heading">
        <SectionHeading
          id="compare-heading"
          title="Compare the packages"
          intro="All three run for 3 nights / 4 days between September and May, with airport pick-up and drop at Agatti. Flights to Agatti are not included."
        />
        <PackageCompare packages={packages} />
      </Section>

      {/* Back on the boat: a calm enquiry block. */}
      <Section tone="shallow" labelledBy="custom-heading">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
          <div>
            <SectionHeading
              id="custom-heading"
              title="Want something different?"
              intro="Tell us your dates and what you'd like to do, from a first dive to a full PADI course, and we'll put a trip together around it."
            />
            <div className="max-w-md border-t border-line pt-6">
              <p className="text-muted">New to Lakshadweep? Entry permits, flights, ships and when to go:</p>
              <Link
                href="/trip-planner"
                className="group mt-2 inline-flex min-h-10 items-center gap-1.5 font-semibold text-reef transition-colors hover:text-deep focus-visible:rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lagoon"
              >
                Read the trip planner
                <ArrowRight className={arrow} aria-hidden="true" />
              </Link>
            </div>
          </div>
          <div className="rounded-[var(--radius-card)] bg-white p-6 sm:p-8">
            <EnquiryForm />
          </div>
        </div>
      </Section>
    </>
  );
}
