import { ArrowRight, ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import type { ReactNode } from "react";
import { PageHero } from "@/components/ui/page-hero";
import { Section } from "@/components/ui/section";
import { JsonLd } from "@/components/ui/json-ld";
import { EnquiryForm } from "@/components/enquiry-form";
import { WhatsAppIcon } from "@/components/icons";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { mailLink, site, telLink, whatsappLink } from "@/lib/site";

const path = "/contact-lak-sea-adventures";
const mapsLink = "https://maps.app.goo.gl/Zw6vLMtNtGmZyQwA8";
const mapEmbed =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d18584.777621991507!2d72.1728129354161!3d10.838338610316043!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b9e89bef839604f%3A0x8e8e18cfe09de638!2sLak%20Sea%20Adventures%20Lakshadweep%20PADI%20Dive%20Resort!5e1!3m2!1sen!2sin!4v1756319231613!5m2!1sen!2sin";

export const metadata = pageMetadata({
  title: "Contact Laksea | Customer Support, Inquiries & Assistance",
  description:
    "Get ultimate customer support with mind-blowing service quality. Contact Lak Sea for professional assistance, inquiries, and reliable help today.",
  path,
  image: "/images/title-2.jpg",
  absoluteTitle: true,
});

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Contact us", path },
];

const contactPageJsonLd = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  name: "Contact Lak Sea Adventures",
  url: `${site.url}${path}`,
  mainEntity: {
    "@id": `${site.url}/#organization`,
    contactPoint: {
      "@type": "ContactPoint",
      telephone: site.phone,
      email: site.email,
      contactType: "customer service",
      availableLanguage: ["English"],
    },
  },
};

/** One tappable contact route: the whole row is the link. */
function RouteRow({
  href,
  icon,
  iconClass,
  title,
  detail,
  note,
  external = false,
}: {
  href: string;
  icon: ReactNode;
  iconClass: string;
  title: string;
  detail: string;
  note?: string;
  external?: boolean;
}) {
  return (
    <li className="border-b border-line">
      <a
        href={href}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        className="group -mx-3 flex touch-manipulation items-center gap-4 rounded-xl px-3 py-5 transition-[background-color,transform] duration-150 hover:bg-mist/70 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lagoon sm:gap-5"
      >
        <span className={`grid size-12 shrink-0 place-items-center rounded-full ${iconClass}`}>{icon}</span>
        <span className="min-w-0 flex-1">
          <span className="block font-display text-lg font-semibold text-deep">{title}</span>
          <span className="block break-words text-ink/90">{detail}</span>
          {note && <span className="mt-0.5 block text-sm text-muted">{note}</span>}
        </span>
        <ArrowRight
          className="size-5 shrink-0 text-reef transition-transform duration-300 ease-[var(--ease-out-soft)] motion-safe:group-hover:translate-x-1"
          aria-hidden="true"
        />
      </a>
    </li>
  );
}

export default function ContactPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <JsonLd data={contactPageJsonLd} />
      <PageHero
        title="Contact us"
        intro="Questions about a dive, a course or a stay on Agatti? Message, call or email us."
        image="/images/title-2.jpg"
        crumbs={crumbs}
      />

      {/* Fastest routes first, with the map beside them */}
      <Section tone="foam" labelledBy="contact-details-heading">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-16">
          <div>
            <h2 id="contact-details-heading" className="reveal-heading text-[clamp(1.9rem,3.6vw,2.9rem)] text-deep">
              Get in touch
            </h2>
            <p className="mt-3 max-w-md text-lg text-muted">WhatsApp is the quickest way to check dates and book.</p>
            <ul className="mt-6 border-t border-line" role="list">
              <RouteRow
                href={whatsappLink("Hi Lak Sea! I have a question.")}
                external
                icon={<WhatsAppIcon className="size-6" />}
                iconClass="bg-[#1fae55] text-white"
                title="WhatsApp"
                detail={`Message ${site.phoneDisplay}`}
                note="Usually the fastest reply."
              />
              <RouteRow
                href={telLink}
                icon={<Phone className="size-5" aria-hidden="true" />}
                iconClass="bg-shallow text-reef"
                title="Call us"
                detail={site.phoneDisplay}
              />
              <RouteRow
                href={mailLink}
                icon={<Mail className="size-5" aria-hidden="true" />}
                iconClass="bg-shallow text-reef"
                title="Email"
                detail={site.email}
                note="We will get back to you within 24 hours."
              />
            </ul>

            <div className="mt-8 flex gap-4">
              <MapPin className="mt-1 size-5 shrink-0 text-reef" aria-hidden="true" />
              <div>
                <h3 className="font-display text-lg font-semibold text-deep">Location</h3>
                <address className="mt-1 not-italic text-ink/90">
                  Lak Sea Adventures Lakshadweep PADI Dive Resort
                  <br />
                  {site.address.display}
                </address>
                <a
                  href={mapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex min-h-10 touch-manipulation items-center gap-1.5 font-semibold text-reef transition-colors hover:text-deep focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lagoon"
                >
                  View on Google Maps
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          <div className="lg:pt-2">
            <h2 id="map-heading" className="sr-only">
              Find us on Agatti Island
            </h2>
            <div className="aspect-[4/3] overflow-hidden rounded-[var(--radius-card)] bg-shallow ring-1 ring-line lg:aspect-auto lg:h-full lg:min-h-[28rem]">
              <iframe
                src={mapEmbed}
                title="Map showing Lak Sea Adventures Lakshadweep PADI Dive Resort on Agatti Island"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="size-full border-0"
              />
            </div>
          </div>
        </div>
      </Section>

      {/* Back on the boat: a calm enquiry form, no card around it */}
      <section aria-labelledby="enquiry-heading" className="bg-white py-20 md:py-28">
        <div className="container-page">
          <div className="mx-auto max-w-2xl">
            <h2 id="enquiry-heading" className="reveal-heading text-[clamp(1.75rem,3.2vw,2.5rem)] text-deep">
              Send us an enquiry
            </h2>
            <p className="mb-8 mt-3 text-lg text-muted">
              Fill this in and we&apos;ll pick up the conversation on WhatsApp.
            </p>
            <EnquiryForm />
          </div>
        </div>
      </section>
    </>
  );
}
