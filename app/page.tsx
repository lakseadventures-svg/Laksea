import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Mail, Phone, Play, Ship, Sailboat, Waves, Fish } from "lucide-react";
import { pageMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { site, whatsappLink, telLink, mailLink } from "@/lib/site";
import { courses } from "@/lib/content/courses";
import { packages } from "@/lib/content/packages";
import { Section, SectionHeading } from "@/components/ui/section";
import { ButtonLink } from "@/components/ui/button";
import { FaqList } from "@/components/ui/faq-list";
import { JsonLd } from "@/components/ui/json-ld";
import { EnquiryForm } from "@/components/enquiry-form";
import { WhatsAppIcon } from "@/components/icons";
import { HomeHero } from "@/components/home/home-hero";
import { CourseList } from "@/components/home/course-list";
import { PackageShowcase } from "@/components/home/package-showcase";
import { getPackageDetails, packageBookingMessage } from "@/lib/content/package-details";
import { PhotoBand } from "@/components/home/photo-band";
import { BlogTeaser } from "@/components/home/blog-teaser";
import { Testimonials, type Testimonial } from "@/components/home/testimonials";

export const metadata = pageMetadata({
  title: "Scuba Diving in Lakshadweep | Agatti PADI Dive Centre",
  description:
    "Scuba diving in Lakshadweep from ₹3,500 per person on Agatti Island. Beginner dives for non-swimmers, PADI courses and island packages with a PADI Dive Resort.",
  path: "/",
  absoluteTitle: true,
});

const highlights = [
  "PADI Dive Center",
  "Certified instructors and safety first",
  "Complete dive packages",
  "A seamless experience, from arrival to your last dive",
];

const services = [
  {
    title: "Scuba adventure",
    Icon: Fish,
    text: "Learn the basics of scuba diving in the crystal-clear waters of Lakshadweep, then dive into an unforgettable underwater experience with two guided dives led by certified experts. Perfect for beginners and thrill-seekers alike.",
  },
  {
    title: "Snorkel escape",
    Icon: Waves,
    text: "Glide across turquoise lagoons and discover vibrant coral gardens just below the surface. Our guided snorkelling trips are a fun, easy way for all ages to explore the island's marine life, with no diving experience needed.",
  },
  {
    title: "Kayak through paradise",
    Icon: Sailboat,
    text: "Paddle through Lakshadweep's calm turquoise lagoons at your own pace. Whether you're a beginner or a seasoned paddler, our guided and solo kayaking trips are a peaceful escape along the island's coast.",
  },
  {
    title: "Shore diving",
    Icon: Ship,
    text: "Step right from the beach into Lakshadweep's underwater world. Shore dives give easy access to coral reefs and marine life: a relaxed, scenic dive without a boat for beginners and certified divers.",
  },
];

const reasons = [
  {
    title: "Certified and experienced instructors",
    text: (
      <>
        Our <Link href="/meet-the-lak-sea-adventures-team" className="underline underline-offset-4 hover:text-white">team</Link>{" "}
        includes highly trained, PADI-certified dive professionals with years of local and international experience.
      </>
    ),
  },
  {
    title: "Unmatched dive locations",
    text: "Untouched coral reefs teeming with marine life, mysterious shipwrecks and underwater ecosystems unique to Lakshadweep, including Agatti Island and the surrounding atolls.",
  },
  {
    title: "Top-notch safety and equipment",
    text: "Every Lakshadweep scuba experience is set up for safety and comfort, whatever your experience level.",
  },
  {
    title: "Personalised dive experiences",
    text: "Beginner or pro, every dive is tailored to your skill and interests.",
  },
  {
    title: "Underwater photography and video",
    text: "Capture the moment with our professional underwater photo and video add-ons.",
  },
  {
    title: "Local expertise and hospitality",
    text: "Local guides show you hidden dive spots and make your trip authentic and unique.",
  },
];

const testimonials: Testimonial[] = [
  {
    name: "Gv Sen",
    image: "/images/man1.png",
    quote:
      "It was our first time diving on the eve of our anniversary, and my wife was too scared to attempt it. However, Jamal, Jamna, Anand, and their entire team made the experience effortless for us, as if it were just another dive! Their professionalism and expertise as PADI-certified instructors were truly exceptional. They even went the extra mile by displaying a placard underwater to celebrate our anniversary.",
  },
  {
    name: "Vandana Tewari",
    image: "/images/woman1.png",
    quote:
      "Excellent team! Brand new equipment and a smooth diving experience. Jamal, the dive instructor, is a leader who evokes confidence, and Anand, the Dive Master, was a true professional. The underwater photographer, Abhinav, knew his craft well and took some amazing photos and videos of us and the marine life! All in all, a day well spent diving off Agatti.",
  },
  {
    name: "Priya Chetty",
    image: "/images/woman2.png",
    quote:
      "We took a kayaking trip for two people and two guides from Salim. Salim was very friendly and gave us a wonderful kayaking experience just outside Sea Shells resort. My seven-year-old son had a memorable experience as it was his first time kayaking. The kayaks are well maintained too. I highly recommend Salim for water sports in Lakshadweep!",
  },
];

const faqs = [
  {
    q: "How do I learn to scuba dive?",
    a: "The PADI Open Water Diver course is flexible and performance based, which means your PADI dive shop can offer a wide variety of schedules, organised according to how fast you progress.",
  },
  {
    q: "How long does it take to get certified?",
    a: "Our PADI Open Water Diver course usually takes 3–4 days and can be tailored to your schedule. Because it is performance based, you move on as soon as you are comfortable with each skill.",
  },
  {
    q: "How much do scuba lessons cost?",
    a: "Introductory beginner dives start from ₹3,500 per person, including all gear, one-on-one instructor support and underwater photos and video. The PADI Open Water Diver course is ₹31,000. Message us on WhatsApp for group packages and seasonal rates.",
  },
  {
    q: "What gear will I need to scuba dive?",
    a: "You don't need to bring any. We provide a full scuba set and fit your mask, fins and BCD before the dive, explaining how everything works.",
  },
  {
    q: "Do I have to be a good swimmer to scuba dive?",
    a: "For certification courses, some swimming ability is required: you need basic swim skills, be comfortable in the water, and be able to float and tread water for 10 minutes using any method you like. For introductory lagoon dives, swimming is not required.",
  },
  {
    q: "Where can I scuba dive?",
    a: "Around Agatti Island and the nearby atolls. We check tides, swell, currents and visibility every day and pick the calmest, clearest sites across Agatti, Bangaram and Thinnakara.",
  },
];

// Extra local-business details from the legacy page, merged into the site-wide organisation node.
const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": ["TravelAgency", "SportsActivityLocation"],
  "@id": `${site.url}/#organization`,
  name: site.name,
  url: `${site.url}/`,
  description:
    "Discover the best scuba diving in Lakshadweep's pristine waters. Expert guides and thrilling underwater adventures.",
  geo: { "@type": "GeoCoordinates", latitude: 10.8533, longitude: 72.1939 },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    opens: "00:00",
    closes: "23:59",
  },
  priceRange: "$$",
};

export default function Home() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }])} />
      <JsonLd data={localBusinessJsonLd} />

      <HomeHero
        kicker="Professional scuba experience in Lakshadweep"
        title="Scuba diving in Lakshadweep, from Agatti Island"
        intro="Explore the vibrant underwater world of Lakshadweep on a guided 3-hour scuba adventure with two dives in the crystal-clear waters of the Arabian Sea."
        image="/images/hp1-cta-bg.jpg"
        imageAlt="Divers with an instructor swimming over a coral reef in Lakshadweep"
        video="/videos/hero-720"
        actions={
          <>
            <ButtonLink
              href={whatsappLink("Hi! I'm interested in scuba diving packages. Please share more details.")}
              variant="sun"
              size="lg"
            >
              <WhatsAppIcon className="size-5" />
              Book on WhatsApp
            </ButtonLink>
            <ButtonLink href="/packages" variant="ghost-light" size="lg">
              See tour packages
            </ButtonLink>
          </>
        }
        facts={[
          { value: "PADI", label: "Dive Resort on Agatti Island" },
          { value: "2 dives", label: "On our guided 3-hour trip" },
          { value: `${courses.length}`, label: "PADI and specialty courses" },
          { value: "Sep–May", label: "Diving season" },
        ]}
      />

      {/* Intro */}
      <Section labelledBy="intro-title" className="pt-14! md:pt-20!">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
          <div>
            <h2 id="intro-title" className="text-[clamp(1.9rem,3.6vw,2.9rem)] text-deep">
              Dive into Lakshadweep&apos;s clear lagoons, your gateway to vibrant reefs
            </h2>
            <p className="mt-5 text-lg text-muted">
              Discover Lakshadweep&apos;s reefs with expert-guided scuba diving. Set among crystal-clear lagoons and
              coral atolls, our dive center gives you easy access to some of India&apos;s most spectacular underwater
              places.
            </p>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {highlights.map((h) => (
                <li key={h} className="flex gap-3">
                  <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-lagoon/15 text-reef">
                    <Check className="size-4" aria-hidden="true" />
                  </span>
                  <span className="font-medium text-deep">{h}</span>
                </li>
              ))}
            </ul>
            <ButtonLink href="/packages" variant="deep" className="mt-9">
              Discover our packages
              <ArrowRight className="size-4" aria-hidden="true" />
            </ButtonLink>
          </div>
          <div className="relative mx-auto aspect-square w-full max-w-xl">
            <Image
              src="/images/right-scuba-img-1.png"
              alt="Divers beneath a school of fish, friends sitting on a jetty in dive gear, and a scuba set at sunset"
              fill
              sizes="(min-width: 1024px) 36rem, 100vw"
              className="object-contain"
            />
          </div>
        </div>
      </Section>

      {/* Courses */}
      <Section tone="white" labelledBy="courses-title" id="courses">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-2">
          <SectionHeading
            id="courses-title"
            title="Our scuba diving courses"
            intro="From beginner to professional, our PADI certified courses take your diving to the next level."
          />
          <Link
            href="/courses"
            className="mb-12 inline-flex items-center gap-1.5 font-semibold text-reef hover:text-deep hover:underline hover:underline-offset-4"
          >
            All courses
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
        <CourseList courses={courses} />
      </Section>

      <PhotoBand
        id="breathe-title"
        image="/images/agatti-underwater-diving.jpg"
        lead="Find the treasures of the underwater world"
        title="Ever wondered what it's like to breathe underwater? Discover scuba diving today."
      >
        <ButtonLink href="/packages" variant="sun" size="lg">
          View tours
        </ButtonLink>
        <ButtonLink href="/courses/padi-open-water-diver-course-agatti-atoll-and-bangaram-atoll" variant="ghost-light" size="lg">
          Learn to dive
        </ButtonLink>
      </PhotoBand>

      {/* Services */}
      <Section labelledBy="services-title">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              id="services-title"
              title="Dive into a world of possibilities"
              intro="From beginner-friendly dives to expert-led underwater tours, we provide everything you need for a safe, exciting and unforgettable time in the waters of Lakshadweep."
            />
          </div>
          <ul className="grid gap-x-10 gap-y-10 sm:grid-cols-2">
            {services.map(({ title, text, Icon }) => (
              <li key={title} className="border-t-2 border-lagoon pt-6">
                <Icon className="size-8 text-reef" strokeWidth={1.6} aria-hidden="true" />
                <h3 className="mt-4 text-[1.35rem] text-deep">{title}</h3>
                <p className="mt-2 text-muted">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* Packages */}
      {/* Full-bleed section (not <Section>) so the carousel can run off the right edge. */}
      <section aria-labelledby="packages-title" id="packages" className="overflow-hidden bg-white py-20 md:py-28">
        <div className="container-page flex flex-wrap items-end justify-between gap-x-10 gap-y-2">
          <SectionHeading
            id="packages-title"
            title="Premium scuba and island packages"
            intro="Carefully curated packages for every type of traveller. Guided by certified professionals, explore untouched reefs and crystal lagoons."
          />
          <Link
            href="/packages"
            className="mb-12 inline-flex items-center gap-1.5 font-semibold text-reef hover:text-deep hover:underline hover:underline-offset-4"
          >
            Explore all packages
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
        <PackageShowcase
          packages={packages.map((p) => {
            const d = getPackageDetails(p.slug);
            return {
              ...p,
              lead: d?.lead ?? p.summary,
              priceBasis: d?.priceBasis ?? "per person",
              stay: d?.stay ?? "",
              meals: d?.meals ?? "",
              highlights: d?.highlights ?? [],
              bookingMessage: packageBookingMessage(p),
            };
          })}
        />
      </section>

      {/* Equipment */}
      <Section tone="foam" labelledBy="equipment-title">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <a
            href="https://www.youtube.com/watch?v=6SPDGp4k2g4"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative block aspect-[3/2] overflow-hidden rounded-[var(--radius-card)] bg-deep"
          >
            <Image
              src="/images/giant-stride.png"
              alt="Diver doing a backward roll entry off a dive boat"
              fill
              sizes="(min-width: 1024px) 36rem, 100vw"
              className="object-cover"
            />
            <span className="absolute inset-0 bg-abyss/25 transition-colors group-hover:bg-abyss/40" aria-hidden="true" />
            <span className="absolute bottom-5 left-5 inline-flex items-center gap-3 rounded-full bg-white py-2 pl-2 pr-5 font-semibold text-deep">
              <span className="grid size-10 place-items-center rounded-full bg-sun text-white">
                <Play className="size-4 fill-current" aria-hidden="true" />
              </span>
              Watch on YouTube
            </span>
          </a>
          <div>
            <h2 id="equipment-title" className="text-[clamp(1.9rem,3.6vw,2.9rem)] text-deep">
              We have the latest modern equipment
            </h2>
            <p className="mt-5 text-xl font-medium text-reef">
              Explore the ocean like never before: scuba and snorkel with Lak Sea Adventures.
            </p>
            <p className="mt-4 text-lg text-muted">
              There&apos;s nothing quite like your first breath underwater. It may feel unfamiliar at first, but within a
              few minutes most people discover how natural, and surprisingly easy, scuba diving can be.
            </p>
            <ButtonLink href="/contact-lak-sea-adventures" variant="outline" className="mt-8">
              Contact us
            </ButtonLink>
          </div>
        </div>
      </Section>

      {/* Why us */}
      <Section tone="deep" labelledBy="why-title">
        <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div>
            <h2 id="why-title" className="text-[clamp(1.9rem,3.6vw,2.9rem)] text-white">
              Why we are the best in scuba diving
            </h2>
            <p className="mt-5 text-lg text-white/80">
              Experience the ultimate underwater journey with Lak Sea Adventures. As a leading choice for scuba diving in
              Lakshadweep, we offer unparalleled access to pristine coral reefs and exotic marine life.
            </p>
            <p className="mt-4 text-white/70">
              Our PADI-certified instructors keep you safe while delivering a Lakshadweep scuba experience you&apos;ll
              remember for a lifetime. Whether it&apos;s your first time or you&apos;re a seasoned diver, our packages are
              tailored to give you the right mix of adventure and comfort.
            </p>
            <Link
              href="/top-scuba-diving-center-lakshadweep"
              className="mt-8 inline-flex items-center gap-2 font-semibold text-lagoon hover:underline hover:underline-offset-4"
            >
              Read our guide to choosing a dive centre in Lakshadweep
              <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
            </Link>
          </div>
          <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {reasons.map((r) => (
              <div key={r.title} className="border-l-2 border-lagoon/60 pl-5">
                <dt className="font-display text-lg font-semibold text-white">{r.title}</dt>
                <dd className="mt-2 text-[0.98rem] text-white/70">{r.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      {/* Testimonials */}
      <Section labelledBy="reviews-title">
        <SectionHeading
          id="reviews-title"
          title="What our guests say"
          intro="Reviews from travellers who went scuba diving, snorkelling and kayaking with our team in Lakshadweep."
        />
        <Testimonials items={testimonials} />
      </Section>

      {/* FAQ */}
      <Section tone="white" labelledBy="faq-title">
        <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
          <div>
            <h2 id="faq-title" className="text-[clamp(1.9rem,3.6vw,2.9rem)] text-deep">
              Frequently asked questions
            </h2>
            <p className="mt-4 text-lg text-muted">
              Something else on your mind? Message us and a dive instructor will reply.
            </p>
            <ButtonLink href={whatsappLink("Hi Lak Sea! I have a question about scuba diving.")} variant="whatsapp" className="mt-6">
              <WhatsAppIcon className="size-[1.1rem]" />
              Ask on WhatsApp
            </ButtonLink>
          </div>
          <FaqList faqs={faqs} />
        </div>
      </Section>

      {/* Blog */}
      <Section tone="shallow" labelledBy="blog-title">
        <SectionHeading
          id="blog-title"
          title="From our blog"
          intro="Stories from the reef, dive guides and island travel tips from our team on Agatti."
        />
        <BlogTeaser
          slugs={[
            "first-female-padi-scuba-diving-instructor-lakshadweep",
            "top-scuba-diving-center-lakshadweep",
            "lakshadweep-scuba-diving",
          ]}
        />
      </Section>

      {/* Enquiry */}
      <Section labelledBy="enquiry-title" id="enquiry">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            <h2 id="enquiry-title" className="text-[clamp(1.9rem,3.6vw,2.9rem)] text-deep">
              Plan your dive
            </h2>
            <p className="mt-4 text-lg text-muted">
              Have a question or ready to book your dive? Fill in the form and it opens WhatsApp with your details, so we
              can reply quickly.
            </p>
            <ul className="mt-8 space-y-4">
              <li>
                <a href={telLink} className="inline-flex items-center gap-3 font-semibold text-deep hover:text-reef">
                  <span className="grid size-10 place-items-center rounded-full bg-shallow text-reef">
                    <Phone className="size-4" aria-hidden="true" />
                  </span>
                  {site.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={mailLink} className="inline-flex items-center gap-3 break-all font-semibold text-deep hover:text-reef">
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-shallow text-reef">
                    <Mail className="size-4" aria-hidden="true" />
                  </span>
                  {site.email}
                </a>
              </li>
            </ul>
          </div>
          <div className="rounded-[var(--radius-card)] border border-line bg-white p-6 md:p-8">
            <EnquiryForm />
          </div>
        </div>
      </Section>
    </>
  );
}
