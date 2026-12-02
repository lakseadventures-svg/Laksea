import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { site, whatsappLink } from "@/lib/site";
import { courses } from "@/lib/content/courses";
import { packages } from "@/lib/content/packages";
import { PageHero } from "@/components/ui/page-hero";
import { Section, SectionHeading } from "@/components/ui/section";
import { ButtonLink } from "@/components/ui/button";
import { FaqList } from "@/components/ui/faq-list";
import { JsonLd } from "@/components/ui/json-ld";
import { WhatsAppIcon } from "@/components/icons";

/*
  Price guide for "scuba diving lakshadweep price / cost / price per person" searches.
  Every number on this page comes from the site's own data (courses.ts, packages.ts and the
  Agatti programme list), so prices change in one place. Keep the opening answer short and
  factual: it is the passage search engines and AI answers are most likely to quote.
*/

const path = "/scuba-diving-lakshadweep-price";
const updated = "2 December 2026";

export const metadata = pageMetadata({
  title: "Scuba Diving in Lakshadweep Price (2026): Per Person Cost",
  description:
    "Scuba diving in Lakshadweep costs from ₹3,500 per person for a beginner dive on Agatti Island, gear and photos included. PADI course prices, age limits and more.",
  path,
  absoluteTitle: true,
});

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Scuba diving price", path },
];

const openWater = courses.find((c) => c.slug.startsWith("padi-open-water"))!;

/** Try-dives and fun dives, from the Agatti programme list. */
const dives = [
  {
    name: "Discover Scuba Diving (first dive, no experience)",
    price: "₹3,500",
    unit: "per person",
    detail: "Guided beginner dive to up to 12 m with a PADI instructor beside you. All gear and underwater photos and video included.",
    href: "/scuba-diving-in-agatti",
  },
  {
    name: "Fun dives for certified divers",
    price: "₹6,500",
    unit: "for 2 dives",
    detail: "Guided reef dives around Agatti for divers who already hold a certification.",
    href: "/scuba-diving-in-agatti",
  },
];

const included = [
  "All scuba equipment, fitted and checked before the dive",
  "Safety briefing and a PADI instructor with you underwater",
  "Underwater photos and video of your dive (beginner dives)",
];

const ages = [
  { age: "8+", what: "PADI Bubblemaker lagoon programme for children" },
  { age: "10+", what: "PADI Junior Open Water Diver certification (12 m limit for ages 10–11)" },
  { age: "15+", what: "Full PADI Open Water Diver certification (18 m limit)" },
];

const faqs = [
  {
    q: "What is the scuba diving price in Lakshadweep per person?",
    a: "A beginner scuba dive (Discover Scuba Diving) on Agatti Island with Lak Sea Adventures costs ₹3,500 per person, including all gear, an instructor beside you and underwater photos and video. Certified divers pay ₹6,500 for two guided fun dives.",
  },
  {
    q: "How much does the PADI Open Water course cost in Lakshadweep?",
    a: `The PADI Open Water Diver course costs ${openWater.price} and takes ${openWater.duration}. It certifies you to dive to 18 metres anywhere in the world.`,
  },
  {
    q: "What is the age limit for scuba diving in Lakshadweep?",
    a: "Children aged 8 and above can try the PADI Bubblemaker lagoon programme. From age 10, children can earn the PADI Junior Open Water certification, which upgrades to the full Open Water certification at 15.",
  },
  {
    q: "Can non-swimmers do scuba diving in Lakshadweep?",
    a: "Yes. The Discover Scuba Diving programme is designed for non-swimmers, and an instructor stays with you the whole time underwater. Certification courses need basic swimming skills.",
  },
  {
    q: "When is the best time for scuba diving in Lakshadweep?",
    a: "October to May, when the sea is calm and visibility is often 20 to 35 metres. Dives are generally paused from June to September because of monsoon swells.",
  },
  {
    q: "Is the price the same in Agatti and other islands?",
    a: "These are Lak Sea Adventures prices for diving from Agatti Island, where the airport is. Prices at other islands and operators differ, so confirm the island before you compare.",
  },
];

export default function PricePage() {
  const courseRows = courses.map((c) => ({ name: c.name, price: c.price, duration: c.duration, href: `/courses/${c.slug}` }));

  const priceListJsonLd = {
    "@context": "https://schema.org",
    "@type": "OfferCatalog",
    name: "Scuba diving prices at Lak Sea Adventures, Agatti Island, Lakshadweep",
    url: `${site.url}${path}`,
    itemListElement: [
      ...dives.map((d) => ({
        "@type": "Offer",
        name: d.name,
        price: d.price.replace(/[₹,]/g, ""),
        priceCurrency: "INR",
        url: `${site.url}${d.href}`,
      })),
      ...courses.map((c) => ({
        "@type": "Offer",
        name: c.name,
        price: String(c.priceInr),
        priceCurrency: "INR",
        url: `${site.url}/courses/${c.slug}`,
      })),
    ],
  };

  return (
    <>
      <PageHero
        title="Scuba diving in Lakshadweep: price and cost"
        intro={<p>What a dive, a course or a dive holiday on Agatti Island costs, and what&apos;s included.</p>}
        image="/images/agatti-underwater-diving.jpg"
        crumbs={crumbs}
      >
        <ButtonLink href={whatsappLink("Hi Lak Sea! I'd like to check dive dates and prices.")} variant="sun" size="lg">
          <WhatsAppIcon className="size-5" />
          Check dates on WhatsApp
        </ButtonLink>
      </PageHero>

      {/* Answer first: the short, quotable summary. */}
      <Section tone="white" labelledBy="answer-title">
        <div className="max-w-3xl">
          <h2 id="answer-title" className="text-[clamp(1.6rem,3vw,2.2rem)] text-deep">
            How much does scuba diving cost in Lakshadweep?
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-ink">
            <strong>A beginner scuba dive on Agatti Island costs ₹3,500 per person</strong> with Lak Sea Adventures,
            including all equipment, a PADI instructor beside you and underwater photos and video. No swimming or
            diving experience is needed. Certified divers pay <strong>₹6,500 for two fun dives</strong>, and the{" "}
            <strong>PADI Open Water course costs {openWater.price}</strong>. The diving season runs from October to May.
          </p>
          <p className="mt-4 text-sm text-muted">
            Prices from Lak Sea Adventures, a PADI Dive Resort on Agatti Island. Last updated {updated}.
          </p>
        </div>
      </Section>

      <Section labelledBy="dives-title">
        <SectionHeading id="dives-title" title="Dive prices" intro="Single dives for beginners and certified divers." />
        <ul className="divide-y divide-line border-y border-line">
          {dives.map((d) => (
            <li key={d.name} className="grid gap-2 py-6 sm:grid-cols-[1fr_auto] sm:items-baseline sm:gap-8">
              <div>
                <h3 className="text-xl text-deep">
                  <Link href={d.href} className="hover:text-reef">
                    {d.name}
                  </Link>
                </h3>
                <p className="mt-1.5 max-w-2xl text-muted">{d.detail}</p>
              </div>
              <p className="sm:text-right">
                <span className="font-display text-2xl font-semibold text-deep">{d.price}</span>{" "}
                <span className="text-sm text-muted">{d.unit}</span>
              </p>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="white" labelledBy="courses-title">
        <SectionHeading
          id="courses-title"
          title="PADI course prices"
          intro="Internationally recognised certifications, from your first course to professional level."
        />
        <div className="overflow-x-auto">
          <table className="w-full min-w-[32rem] border-collapse text-left">
            <caption className="sr-only">PADI course prices at Lak Sea Adventures</caption>
            <thead>
              <tr className="border-b border-deep/20 text-sm text-muted">
                <th scope="col" className="py-3 pr-4 font-semibold">Course</th>
                <th scope="col" className="py-3 pr-4 font-semibold">Duration</th>
                <th scope="col" className="py-3 text-right font-semibold">Price</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {courseRows.map((r) => (
                <tr key={r.href} className="transition-colors hover:bg-mist/60">
                  <th scope="row" className="py-4 pr-4 font-semibold text-deep">
                    <Link href={r.href} className="hover:text-reef">
                      {r.name}
                    </Link>
                  </th>
                  <td className="py-4 pr-4 text-muted">{r.duration}</td>
                  <td className="py-4 text-right font-display text-lg font-semibold text-deep">{r.price}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section labelledBy="packages-title">
        <SectionHeading
          id="packages-title"
          title="Lakshadweep package prices"
          intro="Stays on Agatti with diving and island time built in. Flights to Agatti are not included."
        />
        <ul className="grid gap-x-8 gap-y-6 sm:grid-cols-3">
          {packages.map((p) => (
            <li key={p.slug} className="border-t border-line pt-5">
              <p className="text-sm font-semibold text-reef">{p.tag}</p>
              <h3 className="mt-1 text-xl text-deep">
                <Link href={`/packages/${p.slug}`} className="hover:text-reef">
                  {p.name}
                </Link>
              </h3>
              <p className="mt-2 text-muted">
                <span className="font-display text-xl font-semibold text-deep">{p.price}</span> · {p.duration}
              </p>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="white" labelledBy="included-title">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 id="included-title" className="text-[clamp(1.6rem,3vw,2.2rem)] text-deep">
              What&apos;s included in the price?
            </h2>
            <ul className="mt-6 space-y-3">
              {included.map((i) => (
                <li key={i} className="flex gap-3">
                  <Check className="mt-0.5 size-5 shrink-0 text-reef" aria-hidden="true" />
                  {i}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-muted">
              Not included: flights to Agatti and your Lakshadweep entry permit.{" "}
              <Link href="/trip-planner" className="font-semibold text-reef hover:text-deep">
                How to plan the trip
              </Link>
            </p>
          </div>
          <div>
            <h2 className="text-[clamp(1.6rem,3vw,2.2rem)] text-deep">Age limits for scuba diving</h2>
            <dl className="mt-6 divide-y divide-line border-y border-line">
              {ages.map((a) => (
                <div key={a.age} className="flex items-baseline gap-5 py-4">
                  <dt className="w-14 shrink-0 font-display text-2xl font-semibold text-deep">{a.age}</dt>
                  <dd className="text-muted">{a.what}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Section>

      <Section labelledBy="faq-title">
        <SectionHeading id="faq-title" title="Scuba diving price: common questions" />
        <div className="max-w-3xl">
          <FaqList faqs={faqs} />
        </div>
      </Section>

      <Section tone="shallow" labelledBy="book-title">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div className="max-w-xl">
            <h2 id="book-title" className="text-[clamp(1.6rem,3vw,2.2rem)] text-deep">
              Ready to dive Agatti?
            </h2>
            <p className="mt-3 text-muted">Tell us your dates and experience, and we&apos;ll confirm availability and the best option for you.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href={whatsappLink("Hi Lak Sea! I'd like to book a dive in Agatti.")} variant="whatsapp" size="lg">
              <WhatsAppIcon className="size-5" />
              Book on WhatsApp
            </ButtonLink>
            <ButtonLink href="/courses" variant="outline" size="lg">
              Compare courses
              <ArrowRight className="size-4" aria-hidden="true" />
            </ButtonLink>
          </div>
        </div>
      </Section>

      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <JsonLd data={priceListJsonLd} />
    </>
  );
}
