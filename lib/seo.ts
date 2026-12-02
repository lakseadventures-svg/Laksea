import type { Metadata } from "next";
import { site } from "./site";

type PageMeta = {
  title: string;
  description: string;
  /** Path starting with "/", used for the canonical URL. */
  path: string;
  image?: string;
  type?: "website" | "article";
  /** Use the title as-is instead of appending the site name. */
  absoluteTitle?: boolean;
};

export function pageMetadata({ title, description, path, image, type = "website", absoluteTitle }: PageMeta): Metadata {
  const img = image ?? site.ogImage;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      title,
      description,
      url: path,
      siteName: site.name,
      images: [{ url: img }],
      locale: "en_IN",
    },
    twitter: { card: "summary_large_image", title, description, images: [img] },
  };
}

export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": ["TravelAgency", "SportsActivityLocation"],
  "@id": `${site.url}/#organization`,
  name: site.name,
  url: site.url,
  image: `${site.url}${site.ogImage}`,
  logo: `${site.url}/images/logox2.png`,
  telephone: site.phone,
  email: site.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    addressLocality: site.address.locality,
    postalCode: site.address.postalCode,
    addressCountry: site.address.country,
  },
  priceRange: "₹3,500 – ₹65,000",
  areaServed: { "@type": "Place", name: "Lakshadweep, India" },
  knowsAbout: ["Scuba diving", "PADI courses", "Snorkelling", "Lakshadweep travel"],
  sameAs: Object.values(site.social),
};

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${site.url}${item.path === "/" ? "" : item.path}`,
    })),
  };
}

export function faqJsonLd(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}
