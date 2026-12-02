import { PageHero } from "@/components/ui/page-hero";
import { Section } from "@/components/ui/section";
import { ButtonLink } from "@/components/ui/button";
import { JsonLd } from "@/components/ui/json-ld";
import { InstagramIcon, YouTubeIcon } from "@/components/icons";
import { PhotoGallery } from "@/components/gallery/photo-gallery";
import { galleryPhotos } from "@/lib/content/gallery";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

const path = "/gallery";

export const metadata = pageMetadata({
  title: "Laksea Scuba Diving Photos | Explore the Deep Blue",
  description:
    "Explore stunning underwater moments with Laksea Scuba Diving. Browse our gallery of breathtaking dives, marine life encounters, and unforgettable ocean adventures.",
  path,
  image: "/images/gallery/7.jpeg",
  absoluteTitle: true,
});

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Gallery", path },
];

const imageGalleryJsonLd = {
  "@context": "https://schema.org",
  "@type": "ImageGallery",
  name: "Moments from our Lakshadweep sea adventures",
  url: `${site.url}${path}`,
  image: galleryPhotos.map((p) => ({
    "@type": "ImageObject",
    contentUrl: `${site.url}${p.src}`,
    caption: p.alt,
    width: p.width,
    height: p.height,
  })),
};

export default function GalleryPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <JsonLd data={imageGalleryJsonLd} />
      <PageHero
        title="Moments from our Lakshadweep sea adventures"
        intro="Get to know us better by taking a look at some of our pictures."
        image="/images/title-3.jpg"
        crumbs={crumbs}
      />

      <Section tone="foam" labelledBy="gallery-heading" className="pt-10! md:pt-14!">
        <h2 id="gallery-heading" className="sr-only">
          Photos
        </h2>
        <PhotoGallery photos={galleryPhotos} />
      </Section>

      {/* Back on the boat: a calm, light close */}
      <section aria-labelledby="more-heading" className="border-t border-line bg-white py-16 md:py-20">
        <div className="container-page flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div className="max-w-xl">
            <h2 id="more-heading" className="text-[clamp(1.6rem,3vw,2.25rem)] text-deep">
              More from the reef
            </h2>
            <p className="mt-3 text-lg text-muted">
              Find more dive photos and videos on our Instagram and YouTube channels.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href={site.social.instagram} variant="outline">
              <InstagramIcon className="size-5" />
              Follow on Instagram
            </ButtonLink>
            <ButtonLink href={site.social.youtube} variant="outline">
              <YouTubeIcon className="size-5" />
              Watch on YouTube
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
