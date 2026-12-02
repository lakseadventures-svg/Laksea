/**
 * Holiday packages. Card-level fields are shared by the home page, /packages
 * and the package detail pages. Detail-page fields can be added to `TravelPackage`
 * (add, don't rename).
 */
export type TravelPackage = {
  slug: string;
  name: string;
  summary: string;
  tag: string;
  price: string;
  duration: string;
  season: string;
  location: string;
  image: string;
  imageAlt: string;
};

export const packages: TravelPackage[] = [
  {
    slug: "lakshadweep-resort-stay-agatti-island",
    name: "Agatti Island Resort Stay",
    summary: "Beachfront comfort on Agatti with diving, snorkelling and lagoon time built in.",
    tag: "Resort",
    price: "₹25,000",
    duration: "3 nights / 4 days",
    season: "Sep to May",
    location: "Agatti Island",
    image: "/images/package/lakshadweep-resort-beach-view.jpeg",
    imageAlt: "Aerial view of the resort cottages between the lagoon and the reef on Agatti Island",
  },
  {
    slug: "lakshadweep-homestay-experience",
    name: "Island Homestay Experience",
    summary: "Stay with a local family, eat island food and dive the reefs on a smaller budget.",
    tag: "Budget friendly",
    price: "₹18,000",
    duration: "3 nights / 4 days",
    season: "Sep to May",
    location: "Agatti Island",
    image: "/images/package/lakshadweep-homestay-experience-agatti.jpeg",
    imageAlt: "Local homestay among coconut palms on Agatti",
  },
  {
    slug: "premium-honeymoon-package-lakshadweep",
    name: "Premium Honeymoon Package",
    summary: "An all-inclusive island escape for couples across Agatti, Kalpitti and Bangaram.",
    tag: "Honeymoon",
    price: "₹35,000",
    duration: "3 nights / 4 days",
    season: "Sep to May",
    location: "Agatti, Kalpitti and Bangaram",
    image: "/images/package/lakshadweep-honeymoon-package-premium.jpeg",
    imageAlt: "Couple on a quiet Lakshadweep beach at sunset",
  },
];

export function getPackage(slug: string) {
  return packages.find((p) => p.slug === slug);
}
