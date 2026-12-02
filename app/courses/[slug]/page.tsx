import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Check, Phone } from "lucide-react";
import { BookingCard } from "@/components/courses/booking-card";
import { CourseCard } from "@/components/courses/course-card";
import { EnquiryForm } from "@/components/enquiry-form";
import { WhatsAppIcon } from "@/components/icons";
import { ButtonLink } from "@/components/ui/button";
import { FaqList } from "@/components/ui/faq-list";
import { JsonLd } from "@/components/ui/json-ld";
import { PageHero } from "@/components/ui/page-hero";
import { Section, SectionHeading } from "@/components/ui/section";
import { defaultCta, defaultWhy, getCourseDetails } from "@/lib/content/course-details";
import { courses, getCourse } from "@/lib/content/courses";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { site, telLink, whatsappLink } from "@/lib/site";

// Only the slugs from generateStaticParams exist; anything else is a real 404.
export function generateStaticParams() {
  return courses.map((c) => ({ slug: c.slug }));
}

function load(slug: string) {
  const course = getCourse(slug);
  const details = getCourseDetails(slug);
  return course && details ? { course, details } : null;
}

/** "3 days (4 open water dives)" → big value "3 days" with a small note "4 open water dives". */
function splitFact(text: string): { value: string; note?: string } {
  const m = text.match(/^(.*?)\s*\((.+)\)$/);
  return m ? { value: m[1], note: m[2] } : { value: text };
}

export async function generateMetadata(props: PageProps<"/courses/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const data = load(slug);
  if (!data) return {};
  return pageMetadata({
    title: data.details.seoTitle,
    description: data.details.seoDescription,
    path: `/courses/${slug}`,
    image: data.course.image,
    absoluteTitle: true,
  });
}

/**
 * Every part of this page depends on the slug, and known slugs are fully
 * prerendered via generateStaticParams. Allow a blocking navigation rather than
 * streaming behind Suspense, so unknown slugs return a real 404 status.
 */
export const dynamicParams = false;

export default async function CoursePage({ params }: PageProps<"/courses/[slug]">) {
  const { slug } = await params;
  const data = load(slug);
  if (!data) notFound();
  const { course, details } = data;

  const path = `/courses/${course.slug}`;
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Courses", path: "/courses" },
    { name: course.name, path },
  ];
  const why = details.why ?? defaultWhy;
  const cta = details.cta ?? defaultCta;
  const related = details.related.map(getCourse).filter((c) => c !== undefined);
  const bookHref = whatsappLink(details.whatsappMessage);

  const courseJsonLd = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: course.name,
    description: details.seoDescription,
    url: `${site.url}${path}`,
    image: `${site.url}${course.image}`,
    provider: {
      "@type": "Organization",
      "@id": `${site.url}/#organization`,
      name: site.name,
      sameAs: site.url,
    },
    offers: {
      "@type": "Offer",
      category: "Paid",
      price: String(course.priceInr),
      priceCurrency: "INR",
      availability: "https://schema.org/InStock",
      url: `${site.url}${path}`,
    },
    hasCourseInstance: {
      "@type": "CourseInstance",
      courseMode: "Onsite",
      courseWorkload: details.workload,
      location: {
        "@type": "Place",
        name: course.location,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Agatti",
          addressRegion: "Lakshadweep",
          addressCountry: "IN",
        },
      },
    },
  };

  const facts: { label: string; value: string; note?: string }[] = [
    { label: "Price", value: course.price, note: "per person" },
    { label: "Duration", ...splitFact(course.duration) },
    { label: "Season", value: course.season },
    { label: "Location", value: course.location },
  ];

  return (
    <>
      <PageHero
        title={details.heroTitle}
        intro={<p>{details.heroIntro}</p>}
        image={course.image}
        imageAlt={course.imageAlt}
        crumbs={crumbs}
        transitionName={`course-${course.slug}`}
      >
        <ButtonLink href={bookHref} variant="sun" size="lg">
          <WhatsAppIcon className="size-5" />
          Book on WhatsApp
        </ButtonLink>
        <ButtonLink href="#syllabus" variant="ghost-light" size="lg">
          See the course plan
        </ButtonLink>
      </PageHero>

      {/* Surface: key facts on hairlines, then (small screens) the booking block */}
      <div className="bg-foam">
        <div className="container-page pt-10 md:pt-14">
          <dl className="grid grid-cols-2 border-y border-line lg:grid-cols-4">
            {facts.map((f, i) => (
              <div
                key={f.label}
                className={`py-5 md:py-6 ${i % 2 === 1 ? "border-l border-line pl-5" : "pr-5"} ${
                  i >= 2 ? "border-t border-line lg:border-t-0" : ""
                } lg:px-8 lg:first:pl-0 ${i > 0 ? "lg:border-l lg:border-line" : ""}`}
              >
                <dt className="text-sm text-muted">{f.label}</dt>
                <dd className="mt-1.5">
                  <span className="block font-display text-[1.35rem] font-semibold leading-tight text-deep md:text-[1.75rem]">
                    {f.value}
                  </span>
                  {f.note && <span className="mt-1 block text-sm text-muted">{f.note}</span>}
                </dd>
              </div>
            ))}
          </dl>
          <BookingCard
            variant="inline"
            course={course}
            priceNote={details.priceNote}
            message={details.whatsappMessage}
            className="mt-8 lg:hidden"
          />
        </div>
      </div>

      {/* Reef: overview text and highlights beside the photos */}
      <Section tone="foam" labelledBy="overview-title" className="pt-16! md:pt-24!">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-16">
          <div>
            <h2 id="overview-title" className="text-[clamp(1.9rem,3.6vw,2.9rem)] text-deep">
              {details.introTitle}
            </h2>
            <div className="mt-5 max-w-prose space-y-4 text-lg text-muted">
              {details.intro.map((p) => (
                <p key={p.slice(0, 32)}>{p}</p>
              ))}
            </div>
            <ul className="mt-8 grid max-w-prose gap-4">
              {details.highlights.map((h) => (
                <li key={h.term ?? h.text} className="flex gap-3">
                  <Check className="mt-1 size-5 shrink-0 text-lagoon" aria-hidden="true" />
                  <span>
                    {h.term && <strong className="font-semibold text-deep">{h.term}. </strong>}
                    <span className={h.term ? "text-muted" : "text-ink"}>{h.text}</span>
                  </span>
                </li>
              ))}
            </ul>
            {/* Rows on phones (label · value), three columns of big numbers from sm up */}
            <dl className="mt-10 border-t border-line sm:grid sm:grid-cols-3">
              {details.stats.map((s, i) => (
                <div
                  key={s.label}
                  className={`flex items-baseline justify-between gap-4 border-b border-line py-3 sm:flex-col-reverse sm:items-start sm:justify-end sm:gap-1 sm:border-b-0 sm:pb-0 sm:pt-5 ${
                    i > 0 ? "sm:border-l sm:pl-6" : "sm:pr-6"
                  }`}
                >
                  <dt className="text-sm text-muted">{s.label}</dt>
                  <dd className="text-right font-display text-xl font-semibold leading-tight text-deep sm:text-left md:text-[2rem]">
                    {s.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-1 lg:self-start">
            {details.gallery.map((img, i) => (
              <figure key={img.src} className={i === 1 ? "lg:ml-16" : "lg:mr-16"}>
                <div className="relative aspect-[4/5] overflow-hidden rounded-[var(--radius-card)] bg-shallow sm:aspect-[16/10]">
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="(min-width: 1024px) 420px, 50vw"
                    className="object-cover"
                  />
                </div>
                {img.caption && (
                  <figcaption className="mt-2 text-sm text-muted">
                    <span className="font-semibold text-deep">{img.caption}</span>
                    {img.note && <> · {img.note}</>}
                  </figcaption>
                )}
              </figure>
            ))}
          </div>
        </div>

        {details.audience && (
          <div className="mt-20 border-t border-line pt-16 md:mt-24">
            <h2 id="audience-title" className="text-[clamp(1.6rem,3vw,2.25rem)] text-deep">
              Who this course is for
            </h2>
            <dl className="mt-8 grid gap-x-12 sm:grid-cols-2">
              {details.audience.map((a) => (
                <div key={a.term} className="border-t border-line py-5">
                  <dt className="text-lg font-semibold text-deep">{a.term}</dt>
                  <dd className="mt-1 text-muted">{a.text}</dd>
                </div>
              ))}
            </dl>
          </div>
        )}
      </Section>

      {/* The dive plan: syllabus as a descending line, with the sticky booking panel on large screens */}
      <Section tone="white" id="syllabus" labelledBy="syllabus-title" className="scroll-mt-16">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-16">
          <div>
            <SectionHeading id="syllabus-title" title={details.syllabusTitle} intro={details.syllabusIntro} />
            <ol>
              {details.syllabus.map((step, i) => {
                const last = i === details.syllabus.length - 1;
                return (
                  <li
                    key={step.title}
                    className={`relative grid grid-cols-[2.75rem_minmax(0,1fr)] gap-x-5 md:grid-cols-[3.5rem_minmax(0,1fr)] md:gap-x-8 ${
                      last ? "" : "pb-10 md:pb-12"
                    }`}
                  >
                    {!last && (
                      <span
                        aria-hidden="true"
                        className="absolute bottom-0 left-[1.375rem] top-12 w-px bg-gradient-to-b from-lagoon/70 to-line md:left-[1.75rem] md:top-15"
                      />
                    )}
                    <span
                      aria-hidden="true"
                      className={`relative grid size-11 place-items-center rounded-full font-display text-base font-semibold tabular-nums md:size-14 md:text-lg ${
                        last ? "bg-deep text-white" : "border border-line bg-white text-deep"
                      }`}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div className="pt-1.5 md:pt-3">
                      <p className="text-sm font-semibold text-reef">{step.label}</p>
                      <h3 className="mt-0.5 text-xl text-deep md:text-2xl">{step.title}</h3>
                      {step.text && <p className="mt-2 max-w-prose text-muted">{step.text}</p>}
                      {step.parts && (
                        <dl className="mt-4 max-w-prose divide-y divide-line border-y border-line">
                          {step.parts.map((part) => (
                            <div key={part.term} className="grid gap-x-6 gap-y-0.5 py-3 sm:grid-cols-[9rem_minmax(0,1fr)]">
                              <dt className="text-sm font-semibold text-deep sm:pt-0.5">{part.term}</dt>
                              <dd className="text-muted">{part.text}</dd>
                            </div>
                          ))}
                        </dl>
                      )}
                    </div>
                  </li>
                );
              })}
            </ol>

            <div className="mt-16 grid gap-10 border-t border-line pt-12 md:grid-cols-2 md:gap-12">
              <div>
                <h3 className="text-2xl text-deep">{details.includedTitle ?? "What's included"}</h3>
                <ul className="mt-5 grid gap-3">
                  {details.included.map((item) => (
                    <li key={item} className="flex gap-3">
                      <Check className="mt-1 size-5 shrink-0 text-lagoon" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-2xl text-deep">Before you start</h3>
                <ul className="mt-5 grid gap-3">
                  {details.prerequisites.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-reef" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="hidden lg:sticky lg:top-28 lg:block lg:self-start">
            <BookingCard course={course} priceNote={details.priceNote} message={details.whatsappMessage} />
          </div>
        </div>
      </Section>

      {/* Open water: the page's single deep band */}
      <Section tone="deep" labelledBy="why-title">
        <SectionHeading id="why-title" title={why.title} intro={why.intro} light />
        <dl
          className={`grid gap-x-10 gap-y-8 sm:grid-cols-2 ${why.items.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}
        >
          {why.items.map((item) => (
            <div key={item.title} className="border-t border-white/15 pt-5">
              <dt className="text-lg font-semibold text-white">{item.title}</dt>
              <dd className="mt-2 text-white/70">{item.text}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section tone="white" labelledBy="faq-title">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
          <SectionHeading
            id="faq-title"
            title="Frequently asked questions"
            intro={`Common questions about the ${course.name} course, certification and diving in Lakshadweep.`}
          />
          <FaqList faqs={details.faqs} />
        </div>
      </Section>

      {related.length > 0 && (
        <Section tone="white" labelledBy="related-title" className="pt-0! md:pt-0!">
          <div className="border-t border-line pt-16 md:pt-20">
            <SectionHeading id="related-title" title="Related courses" />
            <ul className="-mx-5 flex snap-x snap-mandatory scroll-px-5 gap-5 overflow-x-auto px-5 py-2 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-x-6 sm:gap-y-12 sm:overflow-visible sm:px-0 lg:grid-cols-3">
              {related.map((c) => (
                <li key={c.slug} className="w-[78%] shrink-0 snap-start sm:w-auto">
                  <CourseCard course={c} />
                </li>
              ))}
            </ul>
          </div>
        </Section>
      )}

      {/* Back on the boat: a calm, light enquiry block */}
      <Section tone="shallow" id="book" labelledBy="book-title">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:items-start lg:gap-12">
          <div>
            <SectionHeading id="book-title" title={cta.title} intro={cta.text} />
            <div className="-mt-4 grid gap-3 sm:flex sm:flex-wrap">
              <ButtonLink href={bookHref} variant="sun" size="lg">
                <WhatsAppIcon className="size-5" />
                Book on WhatsApp
              </ButtonLink>
              <ButtonLink href={telLink} variant="outline" size="lg">
                <Phone className="size-4" aria-hidden="true" />
                Call {site.phoneDisplay}
              </ButtonLink>
            </div>
          </div>
          <div className="rounded-[var(--radius-card)] border border-line bg-white p-6 md:p-8">
            <h3 className="mb-5 text-xl text-deep">Send an enquiry</h3>
            <EnquiryForm defaultInterest={course.name} />
          </div>
        </div>
      </Section>

      <JsonLd data={courseJsonLd} />
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
    </>
  );
}
