export const site = {
  name: "Lak Sea Adventures",
  shortName: "Lak Sea",
  url: "https://lakseadventures.com",
  tagline: "PADI Dive Resort on Agatti Island, Lakshadweep",
  description:
    "Lak Sea Adventures is a PADI Dive Resort on Agatti Island, Lakshadweep, offering scuba diving, PADI courses, island homestays, resort stays and tailored ocean trips.",
  phone: "+917994471129",
  phoneDisplay: "+91 79944 71129",
  whatsapp: "917994471129",
  email: "divewithlaksea@gmail.com",
  address: {
    street: "Agatti Island",
    locality: "Lakshadweep",
    postalCode: "682553",
    country: "IN",
    display: "Agatti Island, Lakshadweep, India 682553",
  },
  social: {
    facebook: "https://www.facebook.com/share/1HAGfjS4U8/",
    instagram: "https://www.instagram.com/laksea_adventures/",
    youtube: "https://youtube.com/@lakseaadventures",
  },
  ogImage: "/images/meta/Laksea.jpg",
  gtmId: "GTM-WJGJ4XM6",
} as const;

export type NavItem = { label: string; href: string; children?: NavItem[] };

export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Packages", href: "/packages" },
  { label: "Courses", href: "/courses" },
  {
    label: "About",
    href: "/about-lak-sea-adventures",
    children: [
      { label: "About us", href: "/about-lak-sea-adventures" },
      { label: "Our team", href: "/meet-the-lak-sea-adventures-team" },
      { label: "Gallery", href: "/gallery" },
      { label: "Trip planner", href: "/trip-planner" },
    ],
  },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact-lak-sea-adventures" },
];

export const footerNav: { title: string; links: NavItem[] }[] = [
  {
    title: "Packages",
    links: [
      { label: "Agatti Island resort stay", href: "/packages/lakshadweep-resort-stay-agatti-island" },
      { label: "Island homestay experience", href: "/packages/lakshadweep-homestay-experience" },
      { label: "Lakshadweep honeymoon package", href: "/packages/premium-honeymoon-package-lakshadweep" },
      { label: "All packages", href: "/packages" },
      { label: "Custom trip planner", href: "/trip-planner" },
    ],
  },
  {
    title: "PADI courses",
    links: [
      { label: "Open Water Diver", href: "/courses/padi-open-water-diver-course-agatti-atoll-and-bangaram-atoll" },
      { label: "Advanced Open Water", href: "/courses/padi-advanced-open-water-diver-course-lakshadweep-agatti-island" },
      { label: "Rescue Diver", href: "/courses/padi-rescue-diver-course-lakshadweep" },
      { label: "Self-Reliant Diver", href: "/courses/self-reliant-independent-diver-course-lakshadweep" },
      { label: "Recreational Sidemount", href: "/courses/recreational-sidemount-diver-course-lakshadweep" },
      { label: "Emergency First Response", href: "/courses/padi-emergency-first-response-efr-course-agatti-island-lakshadweep" },
      { label: "Divemaster", href: "/courses/padi-divemaster-course-agatti-island-and-near-atolls" },
      { label: "All courses", href: "/courses" },
    ],
  },
  {
    title: "Travel & guides",
    links: [
      { label: "Scuba diving in Agatti", href: "/scuba-diving-in-agatti" },
      { label: "Scuba diving prices", href: "/scuba-diving-lakshadweep-price" },
      { label: "About Lak Sea Adventures", href: "/about-lak-sea-adventures" },
      { label: "Meet our dive team", href: "/meet-the-lak-sea-adventures-team" },
      { label: "Beginner's guide to scuba", href: "/beginners-guide-scuba-diving-lakshadweep" },
      { label: "Travel tips & permits", href: "/lakshadweep-travel-tips" },
      { label: "Photo gallery", href: "/gallery" },
      { label: "Blog", href: "/blog" },
      { label: "Contact us", href: "/contact-lak-sea-adventures" },
    ],
  },
];

export const legalNav: NavItem[] = [
  { label: "Privacy policy", href: "/privacy-policy" },
  { label: "Terms & conditions", href: "/terms-and-conditions" },
  { label: "GDPR policy", href: "/gdpr-policy" },
];

/** Build a wa.me link with a pre-filled message. */
export function whatsappLink(message?: string) {
  const base = `https://wa.me/${site.whatsapp}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export const telLink = `tel:${site.phone}`;
export const mailLink = `mailto:${site.email}`;
