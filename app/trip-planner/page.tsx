import Image from "next/image";
import { AlertTriangle, Check, Plane, Ship } from "lucide-react";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { whatsappLink } from "@/lib/site";
import { PageHero } from "@/components/ui/page-hero";
import { Section, SectionHeading } from "@/components/ui/section";
import { ButtonLink } from "@/components/ui/button";
import { JsonLd } from "@/components/ui/json-ld";
import { WhatsAppIcon } from "@/components/icons";
import { TripPlannerForm } from "@/components/trip-planner/trip-planner-form";

export const metadata = pageMetadata({
  title: "How to Reach Lakshadweep from Kochi: Permits & Trip Plan",
  description:
    "How to reach Lakshadweep from Kochi by flight or ship, the entry permit you need, the best time to visit and where to stay and dive on Agatti Island.",
  path: "/trip-planner",
  absoluteTitle: true,
});

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Trip planner", path: "/trip-planner" },
];

const steps = [
  {
    title: "Apply for your entry permit",
    body: "Every visitor needs one, and approval takes 10–15 days. We can help you apply.",
  },
  {
    title: "Book your flight or ship",
    body: "Book flights to and from Agatti once the permit is approved: only one flight operates daily. Ship tickets are released about four days in advance.",
  },
  {
    title: "Leave 18 hours between diving and flying",
    body: "Plan your last dive so at least 18 hours pass before your flight home.",
  },
];

const permitDocs = [
  "Police Clearance Certificate (PCC)",
  "Address proof (passport, Aadhaar, Election ID, driving licence, etc.)",
  "Passport-size photo",
  "Date of birth",
  "Contact number",
  "Email address",
];

const marineLife = [
  "Sharks",
  "Bull rays",
  "Turtles",
  "Schools of jacks",
  "Red snapper",
  "Napoleon wrasse",
  "Barracuda",
  "Humphead parrotfish",
  "Giant sweetlips",
];

const extLink = "font-semibold text-reef underline underline-offset-4 transition-colors hover:text-deep";
const h2 = "text-[clamp(1.9rem,3.6vw,2.9rem)] text-deep";

export default function TripPlannerPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(crumbs)} />

      <PageHero
        title="Plan your Lakshadweep trip"
        intro="How to reach Agatti, the entry permit you need, when to go, and where to stay and dive."
        image="/images/agatti-island-aerial.jpg"
        imageAlt="Aerial view of Agatti Island and its lagoon"
        crumbs={crumbs}
      >
        <ButtonLink href="#planner" variant="sun" size="lg">
          Start planning
        </ButtonLink>
      </PageHero>

      {/* The order matters, so the steps read as a timeline: vertical on phones, horizontal from tablet up. */}
      <Section tone="foam" labelledBy="steps-heading">
        <SectionHeading
          id="steps-heading"
          title="Before you go"
          intro="The order matters: the permit comes first, then tickets."
        />
        <ol className="grid md:grid-cols-3 md:gap-10">
          {steps.map((s, i) => (
            <li
              key={s.title}
              className="relative grid grid-cols-[2.75rem_1fr] gap-x-5 pb-10 last:pb-0 md:block md:pb-0"
            >
              {i < steps.length - 1 && (
                <span
                  aria-hidden="true"
                  className="absolute bottom-1 left-[1.375rem] top-14 w-px bg-reef/25 md:bottom-auto md:left-14 md:right-[-1.75rem] md:top-[1.375rem] md:h-px md:w-auto"
                />
              )}
              <span
                aria-hidden="true"
                className="grid size-11 place-items-center rounded-full border border-reef/30 bg-white font-display text-lg font-semibold text-reef"
              >
                {i + 1}
              </span>
              <div className="pt-2 md:pt-6">
                <h3 className="text-xl text-deep">
                  <span className="sr-only">Step {i + 1}: </span>
                  {s.title}
                </h3>
                <p className="mt-2 max-w-sm text-muted">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="white" labelledBy="reach-heading">
        <div className="grid items-start gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
          <div>
            <SectionHeading
              id="reach-heading"
              title="How to reach Lakshadweep"
              intro={
                <>
                  Lakshadweep, the group of islands northwest of Kochi and north of the Maldives, is known as the
                  &ldquo;Coral Paradise of India&rdquo;. Your trip gives you plenty of chances to take in islands such
                  as Agatti, Bangaram, Kadmat and Kalpeni.
                </>
              }
            />
            <div className="divide-y divide-line border-t border-line">
              <div className="py-8">
                <h3 className="flex items-center gap-3 text-xl text-deep">
                  <Plane className="size-5 text-reef" aria-hidden="true" />
                  By air
                </h3>
                <p className="mt-3 max-w-prose text-ink">
                  The flight from Cochin International Airport to Agatti Island is the main way travellers reach the
                  islands. The highlight of this hour-and-a-half flight is the aerial view of Lakshadweep: turquoise
                  water, coral atolls and island landscapes below your window.
                </p>
              </div>
              <div className="pt-8">
                <h3 className="flex items-center gap-3 text-xl text-deep">
                  <Ship className="size-5 text-reef" aria-hidden="true" />
                  By sea
                </h3>
                <p className="mt-3 max-w-prose text-ink">
                  Five passenger ships, the MV Agatti, MV Lagoons, MV Corals, MV Arabian Sea and MV Lakshadweep Sea,
                  sail from Cochin to Agatti Island. The journey takes around 14 to 16 hours, depending on weather and
                  sea conditions. You can choose First Class cabins (two berths), Second Class cabins (four berths) or
                  Bunk Class seating.
                </p>
                <p className="mt-3 max-w-prose text-ink">
                  All the ships are fully air-conditioned, with an entertainment lounge, walkways, cafeterias, snack
                  bars and video shows for a relaxing voyage to the islands.
                </p>
              </div>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-card)] bg-shallow lg:sticky lg:top-28 lg:aspect-[4/5]">
            <Image
              src="/images/agatti-island-lakshadweep.jpg"
              alt="Agatti Island, Lakshadweep, surrounded by turquoise lagoon"
              fill
              sizes="(min-width: 1216px) 32rem, (min-width: 1024px) 42vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </Section>

      <Section tone="foam" labelledBy="permit-heading">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <div>
            <h2 id="permit-heading" className={h2}>
              Entry permit requirements
            </h2>
            <p className="mt-4 max-w-prose text-lg text-muted">
              An entry permit is required to visit Lakshadweep. After you apply, approval takes 10–15 days. Contact
              us to get your permit and for more details.
            </p>
            <ButtonLink
              href={whatsappLink("Hi Lak Sea! I need help with a Lakshadweep entry permit.")}
              variant="whatsapp"
              className="mt-8"
            >
              <WhatsAppIcon className="size-5" />
              Ask about permits on WhatsApp
            </ButtonLink>
          </div>
          <div>
            <h3 className="text-xl text-deep">What you&apos;ll need</h3>
            <ul className="mt-4 divide-y divide-line border-y border-line">
              {permitDocs.map((doc) => (
                <li key={doc} className="flex items-start gap-4 py-4 text-ink">
                  <span
                    aria-hidden="true"
                    className="mt-px grid size-6 shrink-0 place-items-center rounded-full border border-reef/40 text-reef"
                  >
                    <Check className="size-3.5" strokeWidth={3} />
                  </span>
                  {doc}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section tone="white" labelledBy="timing-heading">
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 id="timing-heading" className={h2}>
              Best time to visit
            </h2>
            <p className="mt-4 text-lg text-muted">September to May is the best time to visit the islands.</p>
            <p className="mt-6 font-display text-[clamp(2.5rem,6vw,3.75rem)] font-semibold leading-none text-deep" aria-hidden="true">
              Sep – May
            </p>

            <h3 className="mt-10 border-t border-line pt-8 text-xl text-deep">Ship tickets and flights</h3>
            <p className="mt-3 max-w-prose text-ink">
              Ship tickets are released on{" "}
              <a href="https://lakport.utl.gov.in" target="_blank" rel="noopener noreferrer" className={extLink}>
                lakport.utl.gov.in
              </a>{" "}
              about four days in advance. Book them online there or in person at the ticket counters.
            </p>
            <p className="mt-3 max-w-prose text-ink">
              Book your flights to and from Agatti after your entry permit is approved, because only one flight
              operates daily. Tickets can be hard to get when tourist numbers are high.
            </p>
            <div className="mt-8 flex gap-4 border-l-2 border-reef pl-5" role="note">
              <AlertTriangle className="mt-0.5 size-5 shrink-0 text-reef" aria-hidden="true" />
              <p>
                <span className="font-semibold text-deep">Important note: </span>
                <span className="text-ink">allow 18 hours to pass before flying after diving.</span>
              </p>
            </div>
          </div>

          <div className="border-t border-line pt-12 lg:border-l lg:border-t-0 lg:pl-20 lg:pt-0">
            <h2 id="stay-heading" className={h2}>
              Stay and food
            </h2>
            <div className="mt-4 max-w-prose space-y-4 text-ink">
              <p className="text-lg text-muted">
                While you are in Agatti, you are our responsibility. We provide excellent boarding and lodging at
                nominal charges, and there are many comfortable hotels on the island.
              </p>
              <p>
                Delicious vegetarian and non-vegetarian food is available at restaurants at very reasonable rates. A
                couple of department stores and other shops within walking distance cater to all your needs.
              </p>
              <p>
                Agatti will be your home away from home, and you won&apos;t forget the views, sunrises and sunsets on
                the island. Welcome to the &ldquo;Coral Paradise of India&rdquo;.
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* Open water: the page's one deep band, for the diving itself. */}
      <Section tone="deep" labelledBy="diving-heading">
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <div>
            <h2 id="diving-heading" className="text-[clamp(1.9rem,3.6vw,2.9rem)] text-white">
              Diving information
            </h2>
            <div className="mt-5 max-w-prose space-y-4 text-white/80">
              <p className="text-lg text-white/85">
                Diving has a unique allure on Agatti Island. Agatti is one of the elite dive sites in India, and we
                are sure you will never regret diving here.
              </p>
              <p>
                You can see rarer and larger fish here than in many other places, and the clear water and vibrant
                coral reefs make Agatti a paradise for divers and marine life lovers. From September to May these
                are abundant at Agatti dive sites:
              </p>
            </div>
            <ul className="mt-8 grid grid-cols-2 gap-x-6 border-t border-white/15 sm:grid-cols-3">
              {marineLife.map((m) => (
                <li key={m} className="flex items-center gap-3 border-b border-white/15 py-3 text-white/90">
                  <span className="size-1.5 shrink-0 rounded-full bg-lagoon" aria-hidden="true" />
                  {m}
                </li>
              ))}
            </ul>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-card)] bg-white/10 lg:aspect-[4/5]">
            <Image
              src="/images/scuba_diver_turtle_lakshadweep.jpg"
              alt="Scuba diver swimming beside a sea turtle in Lakshadweep"
              fill
              sizes="(min-width: 1216px) 32rem, (min-width: 1024px) 42vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </Section>

      {/* Back on the boat: the planner form closes the page, without a box around it. */}
      <Section tone="shallow" id="planner" labelledBy="planner-heading" className="scroll-mt-20">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
          <SectionHeading
            id="planner-heading"
            title="Plan your underwater adventure"
            intro="Get in touch and let's start planning your underwater adventure of a lifetime. Fill in what you know so far and send it to us on WhatsApp."
          />
          <TripPlannerForm />
        </div>
      </Section>
    </>
  );
}
