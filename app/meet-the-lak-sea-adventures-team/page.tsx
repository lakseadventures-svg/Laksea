import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BadgeCheck } from "lucide-react";
import { PageHero } from "@/components/ui/page-hero";
import { Section, SectionHeading } from "@/components/ui/section";
import { ButtonLink } from "@/components/ui/button";
import { JsonLd } from "@/components/ui/json-ld";
import { WhatsAppIcon } from "@/components/icons";
import { team } from "@/lib/content/team";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { site, whatsappLink } from "@/lib/site";

const path = "/meet-the-lak-sea-adventures-team";

export const metadata = pageMetadata({
  title: "Meet Our Lakshadweep Scuba Diving Team | Laksea Adventures",
  description:
    "Meet the PADI-certified scuba diving team at Lak Sea Adventures in Lakshadweep: the instructors and divemasters who keep every dive safe and fun.",
  path,
  absoluteTitle: true,
});

const crumbs = [
  { name: "Home", path: "/" },
  { name: "About us", path: "/about-lak-sea-adventures" },
  { name: "Our team", path },
];

const peopleJsonLd = {
  "@context": "https://schema.org",
  "@graph": team.map((m) => ({
    "@type": "Person",
    name: m.name,
    jobTitle: m.role,
    description: m.bio,
    image: `${site.url}${encodeURI(m.image.src)}`,
    worksFor: { "@id": `${site.url}/#organization` },
    ...(m.story ? { url: `${site.url}${m.story.href}` } : {}),
  })),
};

const founders = team.filter((m) => m.founder);
const crew = team.filter((m) => !m.founder);

const photoHover =
  "object-cover object-top transition-transform duration-700 ease-[var(--ease-out-soft)] motion-safe:group-hover:scale-[1.04]";

export default function TeamPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <JsonLd data={peopleJsonLd} />
      <PageHero
        title="Meet the Lak Sea Adventures team"
        intro="PADI certified professionals ensuring safe, expert-led diving experiences."
        image="/images/title.jpg"
        crumbs={crumbs}
      />

      {/* Founders: two tall portraits side by side */}
      <Section tone="foam" labelledBy="founders-heading">
        <SectionHeading
          id="founders-heading"
          title="The founders"
          intro="Lak Sea Adventures was founded by a husband-and-wife diving team from Lakshadweep."
        />
        <ul className="grid gap-x-10 gap-y-16 md:grid-cols-2 lg:gap-x-16" role="list">
          {founders.map((m, i) => (
            <li key={m.name}>
              <article aria-labelledby={`founder-${i}`} className="group flex h-full flex-col">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[var(--radius-card)] bg-shallow">
                  <Image
                    src={m.image.src}
                    alt={m.image.alt}
                    fill
                    sizes="(min-width: 1216px) 34rem, (min-width: 768px) 45vw, 100vw"
                    className={photoHover}
                  />
                </div>
                <div className="flex flex-1 flex-col pt-6">
                  <h3 id={`founder-${i}`} className="text-[clamp(1.6rem,2.6vw,2.1rem)] text-deep">
                    {m.name}
                  </h3>
                  <p className="mt-1 font-semibold text-reef">{m.role}</p>
                  {m.badge && (
                    <p className="mt-4 inline-flex items-center gap-2 self-start rounded-full bg-white/80 py-1.5 pl-2 pr-3.5 text-sm font-medium leading-snug text-deep ring-1 ring-reef/20">
                      <BadgeCheck className="size-4 shrink-0 text-reef" aria-hidden="true" />
                      {m.badge}
                    </p>
                  )}
                  <p className="mt-4 max-w-prose text-lg leading-relaxed text-ink/90">{m.bio}</p>
                  {m.story && (
                    <Link
                      href={m.story.href}
                      className="group/link mt-auto inline-flex min-h-10 touch-manipulation items-center gap-2 self-start pt-5 font-semibold text-reef transition-colors hover:text-deep focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lagoon"
                    >
                      {m.story.label}
                      <span className="sr-only">: {m.name}</span>
                      <ArrowRight
                        className="size-4 transition-transform duration-300 ease-[var(--ease-out-soft)] motion-safe:group-hover/link:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                  )}
                </div>
              </article>
            </li>
          ))}
        </ul>
      </Section>

      {/* Divemasters: compact rows on phones, portrait cards from md up */}
      <Section tone="white" labelledBy="divemasters-heading">
        <SectionHeading
          id="divemasters-heading"
          title="Our divemasters"
          intro="The people beside you in the water, from your first breath underwater to your deepest reef dive."
        />
        <ul className="grid gap-y-8 md:grid-cols-3 md:gap-x-8 md:gap-y-12" role="list">
          {crew.map((m) => (
            <li
              key={m.name}
              className="group grid grid-cols-[7.5rem_minmax(0,1fr)] items-start gap-5 border-b border-line pb-8 last:border-b-0 last:pb-0 md:flex md:flex-col md:gap-0 md:border-b-0 md:pb-0"
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl bg-shallow md:rounded-[var(--radius-card)]">
                <Image
                  src={m.image.src}
                  alt={m.image.alt}
                  fill
                  sizes="(min-width: 1216px) 22rem, (min-width: 768px) 30vw, 7.5rem"
                  className={photoHover}
                />
              </div>
              <div className="md:pt-5">
                <h3 className="text-xl text-deep md:text-2xl">{m.name}</h3>
                <p className="mt-0.5 text-[0.95rem] font-semibold text-reef">{m.role}</p>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-muted md:mt-3 md:text-base">{m.bio}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      {/* Back on the boat */}
      <section aria-labelledby="dive-with-us-heading" className="border-t border-line bg-white pb-20 pt-16 md:pb-24">
        <div className="container-page flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div className="max-w-xl">
            <h2 id="dive-with-us-heading" className="text-[clamp(1.6rem,3vw,2.25rem)] text-deep">
              Dive with our team
            </h2>
            <p className="mt-3 text-lg text-muted">
              Tell us your dates and experience level and we&apos;ll match you with the right course or dive.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href={whatsappLink("Hi Lak Sea! I'd like to dive with your team.")} variant="whatsapp" size="lg">
              <WhatsAppIcon className="size-5" />
              Chat on WhatsApp
            </ButtonLink>
            <ButtonLink href="/courses" variant="outline" size="lg">
              View PADI courses
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
