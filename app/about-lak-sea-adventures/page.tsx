import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { PageHero } from "@/components/ui/page-hero";
import { Section, SectionHeading } from "@/components/ui/section";
import { ButtonLink } from "@/components/ui/button";
import { JsonLd } from "@/components/ui/json-ld";
import { WhatsAppIcon } from "@/components/icons";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { site, whatsappLink } from "@/lib/site";
import { CountUp } from "@/components/motion/count-up";

const path = "/about-lak-sea-adventures";

export const metadata = pageMetadata({
  title: "About Us | Dive into the Story of Lak Sea Adventure",
  description:
    "Explore our proven, exciting world at Lak Sea Adventure. From humble beginnings to industry leaders, dive into the story of Lak Sea that drives our passion daily.",
  path,
  absoluteTitle: true,
});

const crumbs = [
  { name: "Home", path: "/" },
  { name: "About us", path },
];

const stats = [
  { value: "300+", label: "Students certified" },
  { value: "100%", label: "Student satisfaction rate" },
  { value: "98%", label: "Course completion rate" },
  { value: "15 yrs", label: "Average instructor experience" },
];

const highlights = [
  "Customised dive packages for solo explorers, families and groups",
  "Eco-tours including reef clean-ups and marine awareness dives",
  "0% safety incident rate across all experiences",
];

const nextSteps = [
  {
    href: "/meet-the-lak-sea-adventures-team",
    title: "Meet the team",
    text: "The founders and divemasters you will dive with.",
  },
  {
    href: "/courses",
    title: "View PADI courses",
    text: "From your first breath underwater to Divemaster.",
  },
  {
    href: "/packages",
    title: "View packages",
    text: "Dives and stays on Agatti, planned around you.",
  },
];

const aboutPageJsonLd = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  name: "About Lak Sea Adventures",
  url: `${site.url}${path}`,
  about: { "@id": `${site.url}/#organization` },
};

const inlineLink =
  "font-semibold text-reef underline decoration-reef/40 underline-offset-4 transition-colors hover:text-deep hover:decoration-deep focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lagoon";

export default function AboutPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <JsonLd data={aboutPageJsonLd} />
      <PageHero
        title="About us"
        intro="Our story: a PADI Dive Resort on Agatti Island, founded by Lakshadweep's first lady Dive Master and her instructor husband."
        image="/images/title-1.jpg"
        crumbs={crumbs}
      />

      {/* Surface: the founders' story as an editorial split */}
      <Section tone="foam" labelledBy="story-heading">
        <div className="grid items-start gap-10 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] md:gap-12 lg:gap-20">
          <figure className="md:sticky md:top-28">
            <div className="overflow-hidden rounded-[var(--radius-card)] bg-shallow">
              <Image
                src="/images/blog/12.webp"
                alt="Founders Jaman Bader and Jamludheen on the bow of the Lak Sea dive boat over turquoise water"
                width={1786}
                height={2400}
                sizes="(min-width: 1216px) 32rem, (min-width: 768px) 42vw, 100vw"
                className="aspect-[4/5] w-full object-cover object-[50%_62%]"
              />
            </div>
            <figcaption className="mt-4 text-sm text-muted">
              Jaman Bader and Jamludheen, the founders, heading out from Agatti.
            </figcaption>
          </figure>

          <div className="max-w-2xl md:pt-4">
            <h2 id="story-heading" className="reveal-heading text-[clamp(1.9rem,3.6vw,2.9rem)] text-deep">
              Dive into the story of Lak Sea Adventures
            </h2>
            <div className="mt-7 space-y-5 text-lg leading-relaxed text-ink/90">
              <p className="text-xl leading-relaxed text-deep">
                Lak Sea Adventures is a Lakshadweep-based PADI Dive Resort founded by Lakshadweep&apos;s first lady Dive
                Master and her instructor husband.
              </p>
              <p>
                With 13 years of experience in the field, they offer expert guidance, PADI certification and local
                knowledge to create unforgettable diving experiences. As a PADI Dive Resort, they adhere to the highest
                standards of safety and quality.
              </p>
              <p>
                Their team provides a range of services, including scuba diving, dive training and PADI courses,
                catering to divers of all levels. From beginner courses like{" "}
                <Link href="/courses/padi-open-water-diver-course-agatti-atoll-and-bangaram-atoll" className={inlineLink}>
                  Open Water Diver
                </Link>{" "}
                to advanced certifications, they offer a variety of training programs. Customised packages are also
                available, tailored to suit individual needs and preferences.
              </p>
              <p>
                Lakshadweep&apos;s stunning coral reefs and diverse marine life make it an ideal destination for diving
                enthusiasts. Lak Sea Adventures&apos; passion for the ocean is evident in every dive, and they&apos;re
                dedicated to sharing the beauty of Lakshadweep&apos;s underwater world with their guests. With their
                expertise and commitment to safety, Lak Sea Adventures provides a unique and memorable experience for
                those looking to explore the ocean&apos;s depths.
              </p>
              <p>
                Whether you&apos;re a seasoned diver or just starting out, Lak Sea Adventures is the perfect partner for
                your Lakshadweep diving adventure.
              </p>
            </div>
            <p className="mt-8 border-t border-line pt-6 text-muted">
              Founded by Jamludheen and Jaman Bader.{" "}
              <Link href="/meet-the-lak-sea-adventures-team" className={inlineLink}>
                Meet the whole team
              </Link>
            </p>
          </div>
        </div>
      </Section>

      {/* Open water: the page's one deep band */}
      <Section tone="deep" labelledBy="achievements-heading">
        <SectionHeading
          id="achievements-heading"
          light
          title="Our achievements"
          intro="Since launch, Lak Sea Adventures has introduced thousands to the underwater world. Our certified instructors, safe practices and tailored experiences make us a top choice for ocean explorers of all ages."
        />
        <dl className="grid grid-cols-2 gap-y-10 border-t border-white/15 pt-10 lg:grid-cols-4">
          {stats.map((s, i) => (
            <div
              key={s.label}
              className={`flex flex-col-reverse gap-3 pr-3 ${i % 2 === 1 ? "border-l border-white/15 pl-5 sm:pl-8" : ""} ${
                i > 0 ? "lg:border-l lg:border-white/15 lg:pl-8" : ""
              }`}
            >
              <dt className="text-[0.95rem] text-white/70">{s.label}</dt>
              <dd className="font-display text-[clamp(2.25rem,5vw,3.5rem)] font-semibold leading-none text-white">
                <CountUp value={s.value} />
              </dd>
            </div>
          ))}
        </dl>
      </Section>

      {/* Reef: guided dives, as a clean list */}
      <Section tone="foam" labelledBy="guided-heading">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="max-w-xl">
            <h2 id="guided-heading" className="reveal-heading text-[clamp(1.9rem,3.6vw,2.9rem)] text-deep">
              Guided dives for travellers and first-timers
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-ink/90">
              In addition to our certified training programs, Lak Sea Adventures proudly offers guided dive experiences
              for travellers and first-timers. With over{" "}
              <strong className="font-semibold text-deep">8,000 successful recreational dives</strong> completed, our
              commitment to marine conservation, safety and guest satisfaction remains unmatched.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href={whatsappLink("Hi Lak Sea! I'd like to plan a guided dive.")} variant="whatsapp" size="lg">
                <WhatsAppIcon className="size-5" />
                Plan a dive on WhatsApp
              </ButtonLink>
              <ButtonLink href="/scuba-diving-in-agatti" variant="outline" size="lg">
                Scuba diving in Agatti
              </ButtonLink>
            </div>
          </div>
          <ul className="self-center border-t border-line" role="list">
            {highlights.map((h) => (
              <li key={h} className="flex gap-4 border-b border-line py-6 text-lg text-ink/90">
                <Check className="mt-1 size-5 shrink-0 text-reef" aria-hidden="true" />
                {h}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* Back on the boat: a calm close */}
      <section aria-labelledby="next-heading" className="bg-white py-16 md:py-20">
        <div className="container-page">
          <h2 id="next-heading" className="text-[clamp(1.5rem,2.6vw,2rem)] text-deep">
            Where to next
          </h2>
          <ul className="mt-6 grid border-t border-line md:grid-cols-3 md:gap-6 md:border-t-0" role="list">
            {nextSteps.map((s) => (
              <li key={s.href} className="border-b border-line md:border-b-0 md:border-t">
                <Link
                  href={s.href}
                  className="group flex h-full touch-manipulation items-start justify-between gap-4 rounded-b-xl py-5 transition-[background-color,transform] duration-150 hover:bg-mist/60 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lagoon md:px-3 md:py-6"
                >
                  <span>
                    <span className="block font-display text-xl font-semibold text-deep">{s.title}</span>
                    <span className="mt-1 block text-muted">{s.text}</span>
                  </span>
                  <ArrowRight
                    className="mt-1.5 size-5 shrink-0 text-reef transition-transform duration-300 ease-[var(--ease-out-soft)] motion-safe:group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
