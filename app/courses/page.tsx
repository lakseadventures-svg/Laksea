import { CoursePath } from "@/components/courses/course-path";
import { EnquiryForm } from "@/components/enquiry-form";
import { WhatsAppIcon } from "@/components/icons";
import { ButtonLink } from "@/components/ui/button";
import { JsonLd } from "@/components/ui/json-ld";
import { PageHero } from "@/components/ui/page-hero";
import { Section, SectionHeading } from "@/components/ui/section";
import { courses } from "@/lib/content/courses";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { site, telLink, whatsappLink } from "@/lib/site";

export const metadata = pageMetadata({
  title: "PADI Scuba Diving Courses in Lakshadweep | Lak Sea",
  description:
    "PADI scuba diving courses in Lakshadweep, from Open Water to Divemaster. Experienced instructors, small groups and Agatti's reefs. See prices and dates.",
  path: "/courses",
  absoluteTitle: true,
});

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Courses", path: "/courses" },
];

const itemListJsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Scuba diving courses in Lakshadweep",
  itemListElement: courses.map((c, i) => ({
    "@type": "ListItem",
    position: i + 1,
    url: `${site.url}/courses/${c.slug}`,
    name: c.name,
  })),
};

export default function CoursesPage() {
  return (
    <>
      <PageHero
        title="PADI scuba diving courses in Lakshadweep"
        intro={
          <p>
            Learn to dive with PADI instructors on Agatti Island, from your first breath underwater to Divemaster.
            Seven courses, for every level.
          </p>
        }
        image="/images/lakshadweep_underwater_vibrant_corals.jpg"
        imageAlt="Colourful coral reef under clear water in Lakshadweep"
        crumbs={crumbs}
      >
        <ButtonLink href="#course-list" variant="sun" size="lg">
          See all courses
        </ButtonLink>
        <ButtonLink
          href={whatsappLink("Hi Lak Sea Adventures! I'd like help choosing a scuba diving course.")}
          variant="ghost-light"
          size="lg"
        >
          <WhatsAppIcon className="size-5" />
          Ask on WhatsApp
        </ButtonLink>
      </PageHero>

      <Section tone="foam" id="course-list" labelledBy="course-list-title" className="scroll-mt-20">
        <SectionHeading
          id="course-list-title"
          title="From your first breath underwater to dive professional"
          intro="Seven courses, listed in the order most divers take them. Each one opens the door to the next, and our PADI instructors train you on Agatti's reefs from September to May."
        />
        <CoursePath courses={courses} />
      </Section>

      <Section tone="white" labelledBy="choose-title">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:items-start lg:gap-12">
          <div>
            <SectionHeading
              id="choose-title"
              title="Not sure which course is right for you?"
              intro="Tell us how much diving you have done and when you plan to visit. We'll suggest a course, share batch dates and help with your Lakshadweep entry permit."
            />
            <div className="-mt-4 flex flex-wrap gap-3">
              <ButtonLink
                href={whatsappLink("Hi Lak Sea Adventures! I'd like help choosing a scuba diving course.")}
                variant="whatsapp"
              >
                <WhatsAppIcon className="size-5" />
                Chat on WhatsApp
              </ButtonLink>
              <ButtonLink href={telLink} variant="outline">
                Call {site.phoneDisplay}
              </ButtonLink>
            </div>
          </div>
          <div className="border-t border-line pt-8 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0">
            <h3 className="mb-5 text-xl text-deep">Send an enquiry</h3>
            <EnquiryForm />
          </div>
        </div>
      </Section>

      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <JsonLd data={itemListJsonLd} />
    </>
  );
}
