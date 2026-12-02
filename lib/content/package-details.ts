import { site } from "@/lib/site";

/**
 * Detail-page content for each holiday package, keyed by the slug used in
 * `lib/content/packages.ts`. Card-level fields (price, duration, image...) stay
 * in `packages.ts`; this file only adds what the detail template needs.
 * Source: legacy `packages/*.html`.
 */
export type PackagePhoto = { src: string; alt: string };

export type ItineraryDay = { title: string; body: string };

export type PackageDetails = {
  /** Legacy <title> and meta description, reused verbatim. */
  metaTitle: string;
  metaDescription: string;
  /** Page heading (h1). */
  heading: string;
  /** Opening paragraph. */
  intro: string;
  /** One-line summary shown above the key facts. */
  lead: string;
  stay: string;
  meals: string;
  bestSeason: string;
  /** Where the package takes place, as worded on the legacy detail page. */
  locationDetail: string;
  /** Numeric price for structured data (INR). */
  priceValue: number;
  /** "per person" or "per couple". */
  priceBasis: string;
  highlights: string[];
  inclusions: string[];
  exclusions: string[];
  gallery: PackagePhoto[];
  /** Optional: not present in the legacy pages yet. */
  itinerary?: ItineraryDay[];
  faqs?: { q: string; a: string }[];
};

const commonExclusions = [
  "Flight charges to Agatti",
  "Personal expenses (drinks, tips, etc.)",
  "Extra activities not mentioned in inclusions",
];

export const packageDetails: Record<string, PackageDetails> = {
  "lakshadweep-resort-stay-agatti-island": {
    metaTitle: "Lakshadweep Resort Package, Agatti Island | ₹25,000",
    metaDescription:
      "Book your Lakshadweep resort stay package with Laksea. Enjoy beachfront stays, scuba diving adventures, island tours, and unforgettable ocean escapes.",
    heading: "Lakshadweep resort stay package",
    intro:
      "Experience Lakshadweep like never before with our exclusive resort package. Stay in premium beachfront resorts offering modern comforts, island views and world-class service. Perfect for families and groups seeking luxury, comfort and easy access to water activities.",
    lead: "Experience the beauty of Lakshadweep with a 3 nights / 4 days stay at a premium beach resort on Agatti Island.",
    stay: "Premium beach resort at Agatti Island",
    meals: "Breakfast, lunch and dinner included",
    bestSeason: "September to May",
    locationDetail: "Agatti Island, Lakshadweep",
    priceValue: 25000,
    priceBasis: "per person",
    highlights: [
      "Crystal-clear lagoons and white sandy beaches",
      "Snorkelling in vibrant coral reefs",
      "Relaxation under coconut palms",
    ],
    inclusions: [
      "Airport pick-up and drop at Agatti",
      "Accommodation at beach resort",
      "All meals (veg and non-veg options)",
      "Island sightseeing tours",
      "Snorkelling and lagoon swimming",
    ],
    exclusions: commonExclusions,
    gallery: [
      { src: "/images/package/lakshadweep-resort-stay-agatti.jpeg", alt: "Lakshadweep beach resort stay on Agatti Island" },
      { src: "/images/package/lakshadweep-resort-room-luxury.jpeg", alt: "Luxury beach resort room and bed" },
      { src: "/images/package/lakshadweep-resort-villa-interior.jpeg", alt: "Beach resort villa interior" },
      { src: "/images/package/lakshadweep-resort-luxury-room.jpeg", alt: "Premium resort room set up for guests" },
      { src: "/images/package/lakshadweep-resort-bathroom.jpeg", alt: "Clean, modern resort bathroom" },
      { src: "/images/package/lakshadweep-resort-lounge.jpeg", alt: "Resort lounge area" },
      { src: "/images/package/lakshadweep-resort-beach-view.jpeg", alt: "Ocean view from the beach resort" },
      { src: "/images/package/lakshadweep-resort-balcony-view.jpeg", alt: "Balcony seating looking out over the lagoon" },
      { src: "/images/package/lakshadweep-resort-shoreline-view.jpeg", alt: "Shoreline and lagoon beside the resort" },
      { src: "/images/package/lakshadweep-resort-island-atoll.jpeg", alt: "Agatti Island lagoons and coral atolls" },
      { src: "/images/package/lakshadweep-resort-sunset-view.jpeg", alt: "Sunset seen from the Agatti resort" },
      { src: "/images/package/lakshadweep-resort-aerial-view.jpeg", alt: "Aerial view of the resort and Agatti coastline" },
    ],
  },
  "lakshadweep-homestay-experience": {
    metaTitle: "Lakshadweep Homestay Package: Price & Local Island Stay",
    metaDescription:
      "Stay with local hosts in Lakshadweep and enjoy authentic island life. Lak Sea homestay packages include cozy stays, fresh meals, and scuba adventures.",
    heading: "Lakshadweep homestay package",
    intro:
      "Discover the true culture of Lakshadweep with our homestay package. Stay with local families, enjoy authentic island cuisine and immerse yourself in the traditions of island life. Ideal for travellers who want a budget-friendly yet authentic island experience.",
    lead: "Stay with local island families and enjoy an authentic 3 nights / 4 days cultural experience in Lakshadweep.",
    stay: "Traditional island homestay",
    meals: "Homemade breakfast, lunch and dinner",
    bestSeason: "September to May",
    locationDetail: "Local villages, Agatti Island",
    priceValue: 18000,
    priceBasis: "per person",
    highlights: [
      "Live with a local family and learn island traditions",
      "Fresh seafood and local cuisine",
      "Explore untouched lagoons and coral reefs",
    ],
    inclusions: [
      "Airport pick-up and drop at Agatti",
      "Comfortable homestay accommodation",
      "All meals with local island cuisine",
      "Interaction with local families",
      "Village and island sightseeing",
    ],
    exclusions: commonExclusions,
    gallery: [
      { src: "/images/package/lakshadweep-homestay-experience-agatti.jpeg", alt: "Homestay among the palms on Agatti Island" },
      { src: "/images/package/lakshadweep-homestay-entryway.jpeg", alt: "Homestay entryway and welcoming path" },
      { src: "/images/package/lakshadweep-homestay-culture.jpeg", alt: "Traditional island culture at the homestay" },
      { src: "/images/package/lakshadweep-homestay-lifestyle.jpeg", alt: "Cosy homestay decor and island lifestyle" },
      { src: "/images/package/lakshadweep-homestay-garden.jpeg", alt: "Garden at the Agatti homestay" },
      { src: "/images/package/lakshadweep-homestay-veranda.jpeg", alt: "Veranda seating at the homestay" },
      { src: "/images/package/lakshadweep-homestay-exterior-view.jpeg", alt: "Exterior of the homestay" },
      { src: "/images/package/lakshadweep-homestay-coconut-groves.jpeg", alt: "Coconut groves near the homestay" },
      { src: "/images/package/lakshadweep-homestay-sitting-room.jpeg", alt: "Homestay sitting room" },
      { src: "/images/package/lakshadweep-homestay-bedroom.jpeg", alt: "Clean, cosy homestay bedroom" },
      { src: "/images/package/lakshadweep-homestay-local-accommodation.jpeg", alt: "Local island guest room" },
      { src: "/images/package/lakshadweep-homestay-dining-area.jpeg", alt: "Homestay dining area and kitchen" },
    ],
  },
  "premium-honeymoon-package-lakshadweep": {
    metaTitle: "Lakshadweep Honeymoon Package for Couples | ₹35,000",
    metaDescription:
      "Celebrate love in paradise with Lak Sea's honeymoon packages. Enjoy private beach stays, candlelight dinners, and scuba diving adventures in Lakshadweep.",
    heading: "Premium honeymoon package (all inclusive)",
    intro:
      "Celebrate love in paradise with our honeymoon package. Enjoy private beachfront cottages, romantic dinners under the stars and unforgettable lagoon experiences. Perfect for couples looking to create magical memories in the islands of Lakshadweep.",
    lead: "A romantic getaway in a beachside resort with candlelight dinners and exclusive couple activities.",
    stay: "Private beachside villa or resort",
    meals: "Breakfast, lunch and dinner included",
    bestSeason: "September to May",
    locationDetail: "Agatti and Bangaram Islands",
    priceValue: 35000,
    priceBasis: "per couple",
    highlights: [
      "Candlelight dinner under the stars",
      "Private lagoon experiences",
      "Romantic photoshoots on the beach",
    ],
    inclusions: [
      "Airport pick-up and drop at Agatti",
      "Luxury villa or resort accommodation",
      "Candlelight dinner by the beach",
      "Snorkelling and lagoon swimming",
      "Private island sightseeing tour",
    ],
    exclusions: commonExclusions,
    gallery: [
      { src: "/images/package/lakshadweep-honeymoon-package-premium.jpeg", alt: "Honeymoon setting on a Lakshadweep island" },
      { src: "/images/package/lakshadweep-honeymoon-romantic-dinner.jpeg", alt: "Romantic dinner for two on the beach" },
      { src: "/images/package/lakshadweep-honeymoon-sunset-beach.jpeg", alt: "Sunset over a Lakshadweep beach" },
      { src: "/images/package/lakshadweep-honeymoon-beachfront-lounge.jpeg", alt: "Beachfront lounge bed" },
      { src: "/images/package/lakshadweep-honeymoon-canopy-bed.jpeg", alt: "Honeymoon room with a canopy bed" },
      { src: "/images/package/lakshadweep-honeymoon-sea-shore.jpeg", alt: "Sea shore walk on a Lakshadweep island" },
      { src: "/images/package/lakshadweep-honeymoon-room-decor-premium.jpeg", alt: "Honeymoon suite decorated with flowers" },
      { src: "/images/package/lakshadweep-honeymoon-bed-setting.jpeg", alt: "Bed set with towel swans and flowers" },
      { src: "/images/package/lakshadweep-honeymoon-island-panoramic.jpeg", alt: "Panoramic view of a Lakshadweep island" },
      { src: "/images/package/lakshadweep-honeymoon-recreation-area.jpeg", alt: "Beachside lounge and recreation area" },
      { src: "/images/package/lakshadweep-honeymoon-resort-pathway.jpeg", alt: "Garden pathway through the resort" },
    ],
  },
};

export function getPackageDetails(slug: string): PackageDetails | undefined {
  return packageDetails[slug];
}

/** Pre-filled WhatsApp text for booking a package (mirrors the legacy "Book now" message). */
export function packageBookingMessage(pkg: {
  name: string;
  price: string;
  duration: string;
  location: string;
  slug: string;
}) {
  return [
    "Hello, I would like to book the following package:",
    "",
    `Package: ${pkg.name}`,
    `Price: ${pkg.price}`,
    `Duration: ${pkg.duration}`,
    `Location: ${pkg.location}`,
    `More info: ${site.url}/packages/${pkg.slug}`,
  ].join("\n");
}
