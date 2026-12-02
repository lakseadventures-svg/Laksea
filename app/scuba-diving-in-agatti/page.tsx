import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Award, BadgeIndianRupee, Check, Compass, FileCheck, LifeBuoy, Phone, ShieldCheck } from "lucide-react";
import { pageMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { site, whatsappLink, telLink } from "@/lib/site";
import { Section, SectionHeading } from "@/components/ui/section";
import { ButtonLink } from "@/components/ui/button";
import { FaqList } from "@/components/ui/faq-list";
import { JsonLd } from "@/components/ui/json-ld";
import { WhatsAppIcon } from "@/components/icons";
import { HomeHero } from "@/components/home/home-hero";
import type { Testimonial } from "@/components/home/testimonials";
import { getCourse } from "@/lib/content/courses";

const path = "/scuba-diving-in-agatti";
const heroImage = "/images/scuba-diving-in-agatti-hero.jpg";

export const metadata = pageMetadata({
  title: "Scuba Diving in Agatti Island: Price, Dive Sites & Courses",
  description:
    "Scuba diving in Agatti Island from ₹3,500 per person: beginner dives, fun dives for certified divers and PADI courses on the reefs of Agatti, Lakshadweep.",
  path,
  image: heroImage,
  absoluteTitle: true,
});

const bookMessage = "Hi Lak Sea Adventures! I want to book Scuba Diving in Agatti. Please share details.";

const stats = [
  { value: "500+", label: "PADI certifications" },
  { value: "15+", label: "Pristine dive sites" },
  { value: "100%", label: "Safety record" },
  { value: "5-Star", label: "PADI Dive Resort" },
];

const introPoints = [
  "20–35 m crystal-clear visibility",
  "Living coral atolls and drop-offs",
  "Sea turtles, rays and reef fish",
  "Calm, beginner-friendly training",
  "One-on-one certified divemaster support",
  "Complimentary 4K underwater photos",
];

const marineLife = [
  {
    tag: "Pristine habitat",
    title: "Vibrant coral formations",
    text: "Vast fields of healthy table corals, massive brain coral structures, swaying gorgonian sea fans and natural underwater arches bathed in sunlight.",
    image: "/images/lakshadweep_underwater_vibrant_corals.jpg",
    alt: "Living coral reef formations in Agatti",
  },
  {
    tag: "Frequent sightings",
    title: "Hawksbill and green sea turtles",
    text: "Agatti's calm lagoons are prime grazing grounds for resident sea turtles. Watch them glide over seagrass meadows and rest along coral ledges.",
    image: "/images/scuba_diver_turtle_lakshadweep.jpg",
    alt: "Diver alongside a sea turtle in Agatti",
  },
  {
    tag: "Colourful life",
    title: "Tropical reef fish",
    text: "Clownfish peeking from anemones, parrotfish grazing on corals, schools of blue tangs, bannerfish and lionfish.",
    image: "/images/package/1.jpg",
    alt: "Tropical reef fish in Agatti",
  },
  {
    tag: "Deep channels",
    title: "Eagle rays and pelagic life",
    text: "At the outer lagoon drop-offs, spotted eagle rays fly past, blue-spotted stingrays rest on white sand channels, and harmless juvenile reef sharks patrol.",
    image: "/images/package/2.jpg",
    alt: "Rays and pelagic marine life near Agatti",
  },
  {
    tag: "High clarity",
    title: "20–35 m lagoon visibility",
    text: "Agatti is known for exceptional water clarity, which makes underwater navigation and exploration deeply rewarding.",
    image: "/images/lakshadweep_island_shoreline.jpg",
    alt: "Clear lagoon water off the Agatti shoreline",
  },
  {
    tag: "Complimentary",
    title: "Free 4K photos and videos",
    text: "Our instructors carry professional underwater cameras on every dive, and your photos and videos are sent straight to your phone.",
    image: "/images/agatti-scuba-diving-beginners.jpg",
    alt: "Beginner diver photographed underwater in Agatti",
  },
];

type Program = {
  badge: string;
  title: string;
  price: string;
  unit: string;
  image: string;
  alt: string;
  specs: [string, string][];
  book: { label: string; message: string };
  second: { label: string; href: string };
};

const openWater = getCourse("padi-open-water-diver-course-agatti-atoll-and-bangaram-atoll")!;
const advanced = getCourse("padi-advanced-open-water-diver-course-lakshadweep-agatti-island")!;
/** "2–3 days (5 adventure dives)" → "2–3 days" for the compact spec rows. */
const shortDuration = (d: string) => d.replace(/\s*\(.*\)\s*$/, "");

const programs: Program[] = [
  {
    badge: "Most popular",
    title: "Discover Scuba Diving (beginners)",
    price: "₹3,500",
    unit: "per person",
    image: "/images/agatti-scuba-diving-beginners.jpg",
    alt: "Discover Scuba Diving in Agatti for beginners",
    specs: [
      ["Duration", "2–3 hours"],
      ["Swimming", "Not required"],
      ["Ratio", "1-on-1 instructor"],
      ["Max depth", "Up to 12 m"],
      ["Photos and videos", "Free 4K media"],
      ["Gear", "Full scuba set"],
    ],
    book: {
      label: "Book on WhatsApp",
      message: "Hi Lak Sea Adventures! I want to book the Discover Scuba Diving (Beginner) package in Agatti.",
    },
    second: { label: "Call for availability", href: telLink },
  },
  {
    badge: "Lifetime licence",
    title: "PADI Open Water Diver course",
    price: openWater.price,
    unit: "per course",
    image: "/images/package/2.jpg",
    alt: "PADI Open Water Diver course in Agatti",
    specs: [
      ["Duration", shortDuration(openWater.duration)],
      ["Certification", "PADI, recognised worldwide"],
      ["Theory", "eLearning and exams"],
      ["Dives", "Confined + 4 ocean dives"],
      ["Max depth", "Up to 18 m"],
      ["Licence", "PADI eCard"],
    ],
    book: {
      label: "Book this course",
      message: "Hi Lak Sea Adventures! I want to enrol in the PADI Open Water Diver Course in Agatti.",
    },
    second: { label: "View course", href: "/courses/padi-open-water-diver-course-agatti-atoll-and-bangaram-atoll" },
  },
  {
    badge: "For certified divers",
    title: "Certified diver reef expeditions",
    price: "₹6,500",
    unit: "for 2 dives",
    image: "/images/package/1.jpg",
    alt: "Certified divers on a fun dive in Agatti",
    specs: [
      ["Style", "Boat dive safari"],
      ["Sites", "Drop-offs and channels"],
      ["Guide", "PADI Divemaster led"],
      ["Included", "Tanks, weights, boat"],
      ["Dive types", "Drift and coral walls"],
      ["Savings", "Multi-dive discount"],
    ],
    book: {
      label: "Book dives",
      message: "Hi Lak Sea Adventures! I am a certified diver interested in Fun Dives in Agatti.",
    },
    second: { label: "Call about custom safaris", href: telLink },
  },
  {
    badge: "Advanced skills",
    title: "PADI Advanced Open Water course",
    price: advanced.price,
    unit: "per course",
    image: "/images/package/4.jpg",
    alt: "PADI Advanced Open Water Diver course in Agatti",
    specs: [
      ["Duration", shortDuration(advanced.duration)],
      ["Dives", "5 adventure dives"],
      ["Core dives", "Deep and navigation"],
      ["Max depth", "Extend to 30 m"],
      ["Electives", "Night, drift, boat"],
      ["Includes", "PADI eCard"],
    ],
    book: {
      label: "Book this course",
      message: "Hi Lak Sea Adventures! I want to join the Advanced Open Water Diver course in Agatti.",
    },
    second: { label: "View course", href: "/courses/padi-advanced-open-water-diver-course-lakshadweep-agatti-island" },
  },
];

const steps = [
  {
    title: "Equipment fitting and safety briefing",
    text: "We fit you with a comfortable mask, fins and BCD, and explain breathing and simple hand signals in plain words.",
  },
  {
    title: "Shallow lagoon practice",
    text: "Stand in waist-deep, crystal-clear lagoon water and practise breathing underwater until you feel relaxed.",
  },
  {
    title: "Guided one-on-one ocean dive",
    text: "Your instructor stays by your side, manages your depth and guides you across coral gardens and schools of fish.",
  },
  {
    title: "4K photos and videos to your phone",
    text: "Back at our beachfront dive center, relax with a drink and receive your high-definition photos and videos.",
  },
];

const reasons = [
  {
    Icon: Award,
    title: "PADI certified instructors",
    text: "Led by PADI instructors and native island divemasters with decades of combined experience in Lakshadweep's atolls.",
  },
  {
    Icon: LifeBuoy,
    title: "Brand-new, serviced gear",
    text: "Top international brands (Scubapro, Mares, Aqualung), serviced every season and sanitised after each dive.",
  },
  {
    Icon: ShieldCheck,
    title: "100% safety record",
    text: "Emergency oxygen kits, life jackets, satellite communication and first-response trained divemasters on every boat trip.",
  },
  {
    Icon: Compass,
    title: "Daily dive site selection",
    text: "We check tides, swell, currents and visibility every day to pick the calmest, clearest sites across Agatti, Bangaram and Thinnakara.",
  },
  {
    Icon: FileCheck,
    title: "Permit and travel support",
    text: "From Lakshadweep entry permits (e-Permit) to flight advice, boat transfers and island stays, we help from start to finish.",
  },
  {
    Icon: BadgeIndianRupee,
    title: "Transparent pricing",
    text: "No hidden fees or surprise surcharges on arrival. Instructor guidance, boat transfers, gear and photos are all clearly stated.",
  },
];

const season = [
  { value: "Oct–May", label: "Prime season" },
  { value: "20–35 m", label: "Water clarity" },
  { value: "28–30 °C", label: "Water temperature" },
  { value: "5–30 m", label: "Depth range" },
];

const testimonials: Testimonial[] = [
  {
    name: "Gv Sen",
    image: "/images/man1.png",
    quote:
      "It was our first time diving on the eve of our anniversary, and my wife was too scared to attempt it. However, Jamal, Jamna, Anand, and their entire team made the experience effortless for us! Their professionalism as PADI instructors was exceptional. They even displayed a customised anniversary placard underwater for us!",
  },
  {
    name: "Vandana Tewari",
    image: "/images/woman1.png",
    quote:
      "Excellent team! Brand-new equipment and a smooth diving experience. Jamal, the dive instructor, inspires total confidence, and Anand was a true professional. The underwater photographer took breathtaking 4K photos of us with turtles and corals. A day well spent diving off Agatti Island.",
  },
  {
    name: "Priya Chetty",
    image: "/images/woman2.png",
    quote:
      "Agatti's water clarity is completely unreal, like an aquarium! The instructors guided us through the lagoon step-by-step. Even as a non-swimmer, I never felt nervous once. Seeing the living coral reefs in Lakshadweep was the best decision of our entire vacation.",
  },
];

const faqs = [
  {
    q: "Is scuba diving available in Agatti Island?",
    a: "Yes, scuba diving is available in Agatti Island. Visitors can explore the surrounding underwater environment, including coral formations and tropical marine life, with professional diving guidance from Lak Sea Adventures.",
  },
  {
    q: "Is scuba diving in Agatti suitable for beginners and non-swimmers?",
    a: "Yes, beginner-friendly scuba diving experiences are available in Agatti. First-time divers receive basic instructions, equipment guidance, shallow lagoon practice, and professional one-on-one supervision before and during the dive. Swimming skills are not mandatory for introductory lagoon dives.",
  },
  {
    q: "What can I see while scuba diving in Agatti?",
    a: "Depending on the diving location and sea conditions, you may see colourful reef fish, living coral formations, sea turtles, eagle rays, stingrays, moray eels, and other tropical marine life in visibility ranging from 20 to 35 metres.",
  },
  {
    q: "How much does scuba diving in Agatti cost?",
    a: "Introductory beginner dives typically start from ₹3,500 per person including all gear, one-on-one instructor support, and free 4K underwater photos and video. PADI Open Water certification courses are priced around ₹31,000. Contact Lak Sea Adventures on WhatsApp for group packages and seasonal rates.",
  },
  {
    q: "Do I need previous scuba diving experience in Agatti?",
    a: "No. Previous diving experience is not required for suitable beginner programs. Professional instructors explain the basics, teach breathing techniques, and guide beginners throughout the entire experience.",
  },
  {
    q: "What is the best time for scuba diving in Agatti?",
    a: "The best time is from October to May, when sea conditions are calm, skies are sunny, and underwater visibility is at its best (often 20 to 35 metres). Diving operations pause during the heavy monsoon swells from June to September.",
  },
  {
    q: "How long does a scuba diving experience program in Agatti take?",
    a: "The total activity typically takes around 1.5 to 2.5 hours. This includes the pre-dive briefing, equipment fitting, shallow water practice, boat transfer to the reef, and approximately 30 to 45 minutes of underwater diving.",
  },
  {
    q: "Is scuba diving in Agatti safe?",
    a: "Scuba diving can be enjoyed safely when participants follow professional instructions and appropriate safety procedures. Lak Sea Adventures maintains a 100% safety record by monitoring weather, sea conditions, dive locations and diver readiness before every dive.",
  },
];

const webPageJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": `${site.url}${path}`,
  name: "Scuba Diving in Agatti Island",
  headline: "Scuba Diving in Agatti | Complete Experience Guide & PADI Adventures",
  description:
    "Discover the incredible underwater beauty of Lakshadweep with Lak Sea Adventures. Beginner-friendly and certified scuba diving in Agatti Island.",
  image: `${site.url}${heroImage}`,
  publisher: { "@id": `${site.url}/#organization` },
};

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Scuba diving in Agatti", path },
];

export default function ScubaDivingInAgatti() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <JsonLd data={webPageJsonLd} />

      <HomeHero
        kicker={
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-2 text-sm text-white/70">
              <li>
                <Link href="/" className="hover:text-white">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-white">
                Scuba diving in Agatti
              </li>
            </ol>
          </nav>
        }
        title="Scuba diving in Agatti Island"
        intro="Crystal-clear turquoise lagoons, pristine coral reefs and tropical marine life, for complete beginners and certified divers alike."
        image={heroImage}
        imageAlt="Divers over a coral reef with a sea turtle and blue tangs off Agatti Island"
        video="/videos/hero-720"
        actions={
          <>
            <ButtonLink href={whatsappLink(bookMessage)} variant="sun" size="lg">
              <WhatsAppIcon className="size-5" />
              Book on WhatsApp
            </ButtonLink>
            <ButtonLink href={telLink} variant="ghost-light" size="lg">
              <Phone className="size-4" aria-hidden="true" />
              Call {site.phoneDisplay}
            </ButtonLink>
          </>
        }
        facts={stats}
      />

      {/* Surface: intro with a large editorial photo */}
      <Section labelledBy="intro-title" className="pt-14! md:pt-20!">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
          <div>
            <h2 id="intro-title" className="text-[clamp(1.9rem,3.6vw,2.9rem)] text-deep">
              Agatti Island&apos;s underwater world
            </h2>
            <p className="mt-5 max-w-2xl text-lg text-muted">
              Agatti Island is surrounded by vast turquoise lagoons and tropical waters, an exceptional place for
              underwater exploration. Beneath the surface are living coral gardens, tropical marine life and tranquil
              blue depths.
            </p>
            <p className="mt-4 max-w-2xl text-muted">
              At Lak Sea Adventures we turn first-time curiosity into unforgettable ocean adventures. With dedicated
              one-on-one dive instructors, quality international gear and calm lagoon waters, your dive is comfortable,
              easy and safe.
            </p>
            <ul className="mt-8 grid gap-x-6 gap-y-3 sm:grid-cols-2">
              {introPoints.map((p) => (
                <li key={p} className="flex gap-3">
                  <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-lagoon/15 text-reef">
                    <Check className="size-4" aria-hidden="true" />
                  </span>
                  <span className="font-medium text-deep">{p}</span>
                </li>
              ))}
            </ul>
            <ButtonLink
              href={whatsappLink("Hi Lak Sea Adventures! Tell me more about scuba diving in Agatti.")}
              variant="whatsapp"
              className="mt-9"
            >
              <WhatsAppIcon className="size-[1.1rem]" />
              Chat with our divemaster
            </ButtonLink>
          </div>
          <figure>
            <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-card)] bg-shallow lg:aspect-[5/6]">
              <Image
                src="/images/agatti-island-aerial.jpg"
                alt="Aerial view of Agatti Island's coral atoll and turquoise lagoon"
                fill
                sizes="(min-width: 1024px) 36rem, 100vw"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-3 text-sm text-muted">Agatti&apos;s turquoise lagoon and living fringing reef.</figcaption>
          </figure>
        </div>
      </Section>

      {/* Reef: marine life. Compact rows on phones, photo-led grid from sm up. */}
      <Section tone="white" labelledBy="marine-title">
        <SectionHeading
          id="marine-title"
          title="What can you see while diving in Agatti?"
          intro="The marine ecosystem around Agatti Island is among the richest and best preserved in the Indian Ocean. Here is what waits beneath the surface."
        />
        <ul className="grid gap-y-6 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-14 lg:grid-cols-3">
          {marineLife.map((m) => (
            <li
              key={m.title}
              className="group grid grid-cols-[6.5rem_1fr] items-start gap-x-4 border-b border-line pb-6 last:border-b-0 last:pb-0 sm:block sm:border-b-0 sm:pb-0"
            >
              <div className="relative aspect-square overflow-hidden rounded-xl bg-shallow sm:aspect-[4/3] sm:rounded-[var(--radius-card)]">
                <Image
                  src={m.image}
                  alt={m.alt}
                  fill
                  sizes="(min-width: 1024px) 24rem, (min-width: 640px) 50vw, 6.5rem"
                  className="object-cover"
                />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold text-reef sm:mt-5 sm:text-sm sm:font-medium">{m.tag}</p>
                <h3 className="mt-0.5 text-[1.05rem] leading-snug text-deep sm:mt-1 sm:text-xl">{m.title}</h3>
                <p className="mt-1.5 line-clamp-3 text-sm text-muted sm:mt-2 sm:line-clamp-none sm:text-base">{m.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      {/* Programs: photo-led cards (same language as the home page package cards) */}
      <Section labelledBy="programs-title" id="programs">
        <SectionHeading
          id="programs-title"
          title="Choose your Agatti diving adventure"
          intro="From your very first breath underwater to internationally recognised PADI courses, pick the program that suits your experience."
        />
        <ul className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-5 px-5 pb-2 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-x-6 sm:gap-y-14 sm:overflow-visible sm:px-0 sm:pb-0 xl:grid-cols-4 [&::-webkit-scrollbar]:hidden">
          {programs.map((p) => (
            <li key={p.title} className="group relative flex w-[82%] shrink-0 snap-start flex-col sm:w-auto">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[var(--radius-card)] bg-shallow sm:aspect-[5/6]">
                <Image
                  src={p.image}
                  alt={p.alt}
                  fill
                  sizes="(min-width: 1280px) 18rem, (min-width: 640px) 50vw, 82vw"
                  className="object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-[var(--ease-out-soft)] motion-safe:group-hover:scale-[1.04]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-abyss/85 via-abyss/35 to-transparent"
                />
                <span className="absolute top-4 left-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-deep">
                  {p.badge}
                </span>
                <p className="absolute right-5 bottom-4 left-5 text-white">
                  <span className="font-display text-[1.75rem] leading-none font-semibold">{p.price}</span>
                  <span className="ml-2 text-sm text-white/80">{p.unit}</span>
                </p>
              </div>
              <div className="flex flex-1 flex-col pt-5">
                <h3 className="text-[1.25rem] text-deep">{p.title}</h3>
                <dl className="mt-4 divide-y divide-line border-y border-line text-sm">
                  {p.specs.map(([k, v]) => (
                    <div key={k} className="flex items-baseline justify-between gap-4 py-2">
                      <dt className="text-muted">{k}</dt>
                      <dd className="text-right font-semibold text-deep">{v}</dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-auto flex flex-col gap-2 pt-5">
                  <a
                    href={whatsappLink(p.book.message)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 touch-manipulation items-center justify-center gap-2 rounded-full bg-[#1fae55] px-4 text-sm font-semibold text-white transition-[background-color,transform] duration-150 hover:bg-[#178f45] focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-lagoon active:scale-[0.97]"
                  >
                    <WhatsAppIcon className="size-4" />
                    {p.book.label}
                    <span className="sr-only">: {p.title} on WhatsApp</span>
                  </a>
                  <ProgramSecondary href={p.second.href} label={p.second.label} title={p.title} />
                </div>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      {/* First dive steps: an editorial photo beside a hairline numbered list */}
      <Section tone="white" labelledBy="steps-title">
        <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          <div>
            <SectionHeading
              id="steps-title"
              title="First time diving? Here's how easy it is"
              intro="You don't need scuba experience or even swimming skills for introductory lagoon dives. We go step by step so you feel safe and confident."
            />
            <div className="relative -mt-2 hidden aspect-[4/3] overflow-hidden rounded-[var(--radius-card)] bg-shallow lg:block">
              <Image
                src="/images/agatti-scuba-diving-beginners.jpg"
                alt="Instructor guiding a first-time diver over white sand and coral in Agatti's lagoon"
                fill
                sizes="(min-width: 1024px) 34rem, 100vw"
                className="object-cover"
              />
            </div>
          </div>
          <ol className="divide-y divide-line border-y border-line lg:self-center">
            {steps.map((s, i) => (
              <li key={s.title} className="grid grid-cols-[3rem_1fr] gap-x-4 py-6 sm:grid-cols-[4.5rem_1fr] sm:py-8">
                <span className="font-display text-3xl leading-none font-semibold text-reef/80 tabular-nums sm:text-4xl">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="text-lg text-deep sm:text-xl">{s.title}</h3>
                  <p className="mt-2 max-w-prose text-muted">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      {/* Open water: the page's one deep band */}
      <Section tone="deep" labelledBy="why-title">
        <div className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <h2 id="why-title" className="text-[clamp(1.9rem,3.6vw,2.9rem)] text-white">
              Why choose Lak Sea Adventures?
            </h2>
            <p className="mt-5 max-w-xl text-lg text-white/75">
              As a PADI Dive Resort on Agatti, we combine a passion for marine conservation with world-class
              instructional safety.
            </p>
          </div>
          <ul className="grid gap-x-10 gap-y-9 sm:grid-cols-2">
            {reasons.map(({ Icon, title, text }) => (
              <li key={title} className="border-l-2 border-lagoon/60 pl-5">
                <Icon className="size-6 text-lagoon" strokeWidth={1.7} aria-hidden="true" />
                <h3 className="mt-3 text-lg text-white">{title}</h3>
                <p className="mt-2 text-[0.98rem] text-white/70">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* Season: photo-led block with hairline stats */}
      <Section labelledBy="season-title">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-card)] bg-shallow lg:order-2 lg:aspect-square">
            <Image
              src="/images/lakshadweep_island_shoreline.jpg"
              alt="Calm turquoise water and white sand along a Lakshadweep island shoreline"
              fill
              sizes="(min-width: 1024px) 34rem, 100vw"
              className="object-cover"
            />
          </div>
          <div>
            <h2 id="season-title" className="text-[clamp(1.9rem,3.6vw,2.9rem)] text-deep">
              When is the best time for scuba diving in Agatti?
            </h2>
            <p className="mt-5 max-w-2xl text-lg text-muted">
              The prime diving season on Agatti Island runs from October to May. During these months the Arabian Sea is
              calm, the weather is sunny and underwater visibility peaks at up to 35 metres. Heavy monsoon swells pause
              diving from June to September for your safety.
            </p>
            <dl className="mt-9 grid grid-cols-2 gap-x-6 gap-y-7 border-t border-line pt-7">
              {season.map((s) => (
                <div key={s.label} className="flex flex-col-reverse">
                  <dt className="mt-1 text-sm text-muted">{s.label}</dt>
                  <dd className="font-display text-2xl font-semibold text-deep md:text-3xl">{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Section>

      {/* Reviews: open quotes, swipeable on phones */}
      <Section tone="white" labelledBy="reviews-title">
        <SectionHeading
          id="reviews-title"
          title="What divers say about us"
          intro="Reviews from travellers who went scuba diving in Agatti with our team."
        />
        <ul className="-mx-5 flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-px-5 px-5 pb-2 [scrollbar-width:none] lg:mx-0 lg:grid lg:grid-cols-3 lg:gap-10 lg:overflow-visible lg:px-0 lg:pb-0 [&::-webkit-scrollbar]:hidden">
          {testimonials.map((t) => (
            <li key={t.name} className="w-[85%] shrink-0 snap-start sm:w-[60%] lg:w-auto">
              <figure className="flex h-full flex-col border-t-2 border-lagoon pt-6">
                <blockquote className="flex-1 text-[1.02rem] leading-relaxed text-ink">
                  <p>&ldquo;{t.quote}&rdquo;</p>
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3">
                  <Image
                    src={t.image}
                    alt=""
                    width={44}
                    height={44}
                    sizes="44px"
                    className="size-11 rounded-full bg-shallow object-cover"
                  />
                  <span className="font-semibold text-deep">{t.name}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </Section>

      {/* FAQ */}
      <Section labelledBy="faq-title">
        <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
          <div>
            <h2 id="faq-title" className="text-[clamp(1.9rem,3.6vw,2.9rem)] text-deep">
              Frequently asked questions
            </h2>
            <p className="mt-4 text-lg text-muted">
              Everything you need to know about scuba diving in Agatti Island, Lakshadweep.
            </p>
          </div>
          <FaqList faqs={faqs} />
        </div>
      </Section>

      {/* Back on the boat: calm, light booking block */}
      <Section tone="white" labelledBy="ready-title">
        <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div className="relative aspect-[16/10] overflow-hidden rounded-[var(--radius-card)] bg-shallow">
            <Image
              src="/images/hp1-cta-bg.jpg"
              alt="Divers with an instructor swimming over a coral reef in Lakshadweep"
              fill
              sizes="(min-width: 1024px) 40rem, 100vw"
              className="object-cover"
            />
          </div>
          <div>
            <p className="text-lg text-reef">Slot confirmation, permit advice and island diving packages</p>
            <h2 id="ready-title" className="mt-3 text-[clamp(1.9rem,3.6vw,2.9rem)] text-deep">
              Ready to dive into Agatti Island?
            </h2>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href={whatsappLink(bookMessage)} variant="sun" size="lg">
                <WhatsAppIcon className="size-5" />
                Book on WhatsApp
              </ButtonLink>
              <ButtonLink href={telLink} variant="outline" size="lg">
                <Phone className="size-4" aria-hidden="true" />
                Call {site.phoneDisplay}
              </ButtonLink>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}

/** Secondary program action: a page link or a phone call, styled as an outline pill. */
function ProgramSecondary({ href, label, title }: { href: string; label: string; title: string }) {
  const cls =
    "inline-flex h-11 touch-manipulation items-center justify-center gap-1.5 rounded-full border border-deep/20 px-4 text-sm font-semibold text-deep transition-[background-color,color,border-color,transform] duration-150 hover:border-deep hover:bg-deep hover:text-white focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-lagoon active:scale-[0.97]";
  if (href.startsWith("tel:")) {
    return (
      <a href={href} className={cls}>
        <Phone className="size-4" aria-hidden="true" />
        {label}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {label}
      <ArrowRight className="size-4" aria-hidden="true" />
      <span className="sr-only">: {title}</span>
    </Link>
  );
}
