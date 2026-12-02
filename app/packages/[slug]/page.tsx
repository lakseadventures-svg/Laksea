import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Check, Minus } from "lucide-react";
import { getPackage, packages } from "@/lib/content/packages";
import { getPackageDetails, packageBookingMessage } from "@/lib/content/package-details";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { site, whatsappLink } from "@/lib/site";
import { PageHero } from "@/components/ui/page-hero";
import { Section, SectionHeading } from "@/components/ui/section";
import { ButtonLink } from "@/components/ui/button";
import { JsonLd } from "@/components/ui/json-ld";
import { FaqList } from "@/components/ui/faq-list";
import { WhatsAppIcon } from "@/components/icons";
import { EnquiryForm } from "@/components/enquiry-form";
import { PackageGallery } from "@/components/packages/package-gallery";
import { ItineraryTimeline } from "@/components/packages/itinerary-timeline";
import { OtherPackages } from "@/components/packages/other-packages";

// Only the slugs from generateStaticParams exist; anything else is a real 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return packages.map((p) => ({ slug: p.slug }));
}

function load(slug: string) {
  const pkg = getPackage(slug);
  const details = getPackageDetails(slug);
  return pkg && details ? { pkg, d: details } : null;
}

export async function generateMetadata(props: PageProps<"/packages/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const data = load(slug);
  if (!data) return {};
  return pageMetadata({
    title: data.d.metaTitle,
    description: data.d.metaDescription,
    path: `/packages/${slug}`,
    image: data.pkg.image,
    absoluteTitle: true,
  });
}

export default async function PackagePage(props: PageProps<"/packages/[slug]">) {
  const { slug } = await props.params;
  const data = load(slug);
  if (!data) notFound();
  const { pkg, d } = data;

  const path = `/packages/${pkg.slug}`;
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Packages", path: "/packages" },
    { name: pkg.name, path },
  ];
  const bookHref = whatsappLink(packageBookingMessage(pkg));
  const others = packages.filter((p) => p.slug !== pkg.slug);

  const tripJsonLd = {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    name: pkg.name,
    description: d.intro,
    url: `${site.url}${path}`,
    image: d.gallery.slice(0, 4).map((g) => `${site.url}${g.src}`),
    touristType: pkg.tag,
    provider: { "@id": `${site.url}/#organization` },
    itinerary: {
      "@type": "Place",
      name: d.locationDetail,
      address: { "@type": "PostalAddress", addressRegion: "Lakshadweep", addressCountry: "IN" },
    },
    offers: {
      "@type": "Offer",
      price: String(d.priceValue),
      priceCurrency: "INR",
      description: `${pkg.price} ${d.priceBasis}, ${pkg.duration}`,
      availability: "https://schema.org/InStock",
      url: `${site.url}${path}`,
      seller: { "@id": `${site.url}/#organization` },
    },
  };

  const facts: [string, string][] = [
    ["Duration", pkg.duration],
    ["Stay", d.stay],
    ["Meals", d.meals],
    ["Best season", d.bestSeason],
    ["Location", d.locationDetail],
  ];

  return (
    <>
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <JsonLd data={tripJsonLd} />

      <PageHero title={d.heading} intro={d.lead} image={pkg.image} imageAlt={pkg.imageAlt} crumbs={crumbs}>
        <ButtonLink href={bookHref} variant="whatsapp" size="lg">
          <WhatsAppIcon className="size-5" />
          Book on WhatsApp
        </ButtonLink>
        <ButtonLink href="#included" variant="ghost-light" size="lg">
          See what&apos;s included
        </ButtonLink>
      </PageHero>

      <Section tone="foam" labelledBy="overview-heading">
        {/* DOM order puts the price right after the intro on mobile; on large screens it moves to a sticky column. */}
        <div className="grid lg:grid-cols-[1fr_21rem] lg:gap-x-16">
          <div className="lg:col-start-1 lg:row-start-1">
            <h2 id="overview-heading" className="text-[clamp(1.9rem,3.6vw,2.9rem)] text-deep">
              Package overview
            </h2>
            <p className="mt-5 max-w-prose text-lg leading-relaxed text-ink">{d.intro}</p>
          </div>

          <aside
            aria-label="Price and booking"
            className="mt-10 border-y border-line py-7 lg:sticky lg:top-28 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mt-0 lg:self-start lg:rounded-[var(--radius-card)] lg:border lg:bg-white lg:p-7"
          >
            <p className="text-sm text-muted">Starting from</p>
            <p className="mt-1 flex flex-wrap items-baseline gap-x-2">
              <span className="font-display text-[2.5rem] font-semibold leading-none text-deep">{pkg.price}</span>
              <span className="text-muted">{d.priceBasis}</span>
            </p>
            <p className="mt-3 text-[0.95rem] text-muted">
              {pkg.duration} · {pkg.location}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 lg:flex-col lg:items-stretch">
              <ButtonLink href={bookHref} variant="whatsapp">
                <WhatsAppIcon className="size-5" />
                Book on WhatsApp
              </ButtonLink>
              <a
                href="#book"
                className="inline-flex min-h-10 items-center justify-center text-[0.95rem] font-semibold text-reef underline-offset-4 transition-colors hover:text-deep hover:underline focus-visible:rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lagoon"
              >
                Or send an enquiry
              </a>
            </div>
          </aside>

          <div className="mt-12 lg:col-start-1 lg:row-start-2">
            <dl className="divide-y divide-line border-y border-line">
              {facts.map(([k, v]) => (
                <div key={k} className="grid gap-1 py-4 sm:grid-cols-[10rem_1fr] sm:gap-6">
                  <dt className="font-semibold text-deep">{k}</dt>
                  <dd className="text-muted">{v}</dd>
                </div>
              ))}
            </dl>

            <h3 className="mt-12 text-2xl text-deep">Highlights</h3>
            <ul className="mt-5 grid gap-5 sm:grid-cols-3">
              {d.highlights.map((h) => (
                <li key={h} className="border-l-2 border-lagoon pl-4 text-ink">
                  {h}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {d.itinerary && d.itinerary.length > 0 && (
        <Section tone="white" labelledBy="itinerary-heading">
          <SectionHeading id="itinerary-heading" title="Day-by-day itinerary" />
          <ItineraryTimeline days={d.itinerary} />
        </Section>
      )}

      <Section tone="white" id="included" labelledBy="included-heading" className="scroll-mt-20">
        <SectionHeading id="included-heading" title="What's included" />
        <div className="grid gap-12 md:grid-cols-2 md:gap-16">
          <div>
            <h3 className="border-b border-deep/15 pb-3 text-xl text-deep">Included</h3>
            <ul className="divide-y divide-line">
              {d.inclusions.map((item) => (
                <li key={item} className="flex gap-4 py-4 text-ink">
                  <Check className="mt-0.5 size-5 shrink-0 text-reef" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="border-b border-deep/15 pb-3 text-xl text-deep">Not included</h3>
            <ul className="divide-y divide-line">
              {d.exclusions.map((item) => (
                <li key={item} className="flex gap-4 py-4 text-muted">
                  <Minus className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {d.faqs && d.faqs.length > 0 && (
        <Section tone="foam" labelledBy="faq-heading">
          <SectionHeading id="faq-heading" title="Frequently asked questions" />
          <FaqList faqs={d.faqs} />
        </Section>
      )}

      {/* Open water: the page's one deep band, given to the photographs. */}
      <Section tone="deep" labelledBy="gallery-heading">
        <SectionHeading id="gallery-heading" light title="Photo gallery" intro="Select a photo to see it larger." />
        <PackageGallery photos={d.gallery} />
      </Section>

      <Section tone="white" labelledBy="others-heading">
        <SectionHeading id="others-heading" title="Other packages" />
        <OtherPackages packages={others} />
      </Section>

      {/* Back on the boat: a calm booking block to finish. */}
      <Section tone="shallow" id="book" labelledBy="book-heading" className="scroll-mt-20">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
          <div>
            <SectionHeading
              id="book-heading"
              title="Book this package"
              intro="Send us your dates and group size. We'll confirm availability and help with entry permits and travel to Agatti."
            />
            <p className="max-w-md border-t border-line pt-6 text-muted">
              Prefer to call?{" "}
              <a
                href={`tel:${site.phone}`}
                className="font-semibold text-reef underline underline-offset-4 transition-colors hover:text-deep"
              >
                {site.phoneDisplay}
              </a>
            </p>
          </div>
          <div className="rounded-[var(--radius-card)] bg-white p-6 sm:p-8">
            <EnquiryForm defaultInterest={pkg.name} />
          </div>
        </div>
      </Section>
    </>
  );
}
