/**
 * PADI and specialty courses. Card-level fields are shared by the home page,
 * the /courses listing and the course detail pages. Detail-page fields can be
 * added to `Course` (add, don't rename).
 */
export type CourseLevel = "Beginner" | "Advanced" | "Safety" | "Professional" | "Specialty";

export type Course = {
  slug: string;
  /** Short display name, e.g. "PADI Open Water Diver". */
  name: string;
  /** One-sentence summary for cards. */
  summary: string;
  level: CourseLevel;
  price: string;
  duration: string;
  season: string;
  location: string;
  image: string;
  imageAlt: string;
  /** Price as a number in INR, for structured data. */
  priceInr: number;
  /** Short entry requirement shown on listing cards. */
  requires: string;
};

export const courses: Course[] = [
  {
    slug: "padi-open-water-diver-course-agatti-atoll-and-bangaram-atoll",
    name: "PADI Open Water Diver",
    summary: "Your first scuba certification: learn the fundamentals and dive to 18 metres anywhere in the world.",
    level: "Beginner",
    price: "₹31,000",
    duration: "3–4 days (can be tailored)",
    season: "Sep to May",
    location: "Agatti Atoll and Bangaram Atoll",
    image: "/images/package/2.jpg",
    imageAlt: "Student diver practising skills on a sandy reef bottom",
    priceInr: 31000,
    requires: "No diving experience needed",
  },
  {
    slug: "padi-advanced-open-water-diver-course-lakshadweep-agatti-island",
    name: "PADI Advanced Open Water Diver",
    summary: "Five adventure dives, including deep and navigation, to build skill and confidence.",
    level: "Advanced",
    price: "₹27,000",
    duration: "2–3 days (5 adventure dives)",
    season: "Sep to May",
    location: "Agatti Island, Lakshadweep",
    image: "/images/package/3.jpg",
    imageAlt: "Diver exploring a coral reef in Lakshadweep",
    priceInr: 27000,
    requires: "PADI Open Water Diver",
  },
  {
    slug: "padi-emergency-first-response-efr-course-agatti-island-lakshadweep",
    name: "PADI Emergency First Response",
    summary: "CPR and first aid training for emergencies, on a dive boat or in everyday life.",
    level: "Safety",
    price: "₹11,000",
    duration: "1–2 days",
    season: "Sep to May",
    location: "Agatti Island, Lakshadweep",
    image: "/images/package/4.jpg",
    imageAlt: "First aid training session",
    priceInr: 11000,
    requires: "Open to divers and non-divers",
  },
  {
    slug: "padi-rescue-diver-course-lakshadweep",
    name: "PADI Rescue Diver",
    summary: "Learn to prevent problems and respond to emergencies underwater.",
    level: "Advanced",
    price: "₹31,000",
    duration: "2–3 days",
    season: "Sep to May",
    location: "Lakshadweep",
    image: "/images/package/5.jpg",
    imageAlt: "Rescue diver training at the surface",
    priceInr: 31000,
    requires: "Advanced Open Water, plus CPR/first aid within 24 months",
  },
  {
    slug: "padi-divemaster-course-agatti-island-and-near-atolls",
    name: "PADI Divemaster",
    summary: "The first professional level: lead certified divers and assist instructors.",
    level: "Professional",
    price: "₹65,000",
    duration: "Several weeks to months",
    season: "Sep to May",
    location: "Agatti Island and nearby atolls",
    image: "/images/package/1.jpg",
    imageAlt: "Divemaster leading a group over the reef",
    priceInr: 65000,
    requires: "Rescue Diver and 40 logged dives",
  },
  {
    slug: "self-reliant-independent-diver-course-lakshadweep",
    name: "Self-Reliant (Independent) Diver",
    summary: "Dive solo with confidence: redundancy, gas planning and emergency self-sufficiency.",
    level: "Advanced",
    price: "₹35,000",
    duration: "3 days (4 open water dives)",
    season: "Sep to May",
    location: "Agatti Island, Lakshadweep",
    image: "/images/course-2.jpeg",
    imageAlt: "Diver with redundant air supply",
    priceInr: 35000,
    requires: "Advanced Open Water and 75 logged dives",
  },
  {
    slug: "recreational-sidemount-diver-course-lakshadweep",
    name: "Recreational Sidemount Diver",
    summary: "Master horizontal trim, balance and streamlined dual-tank diving.",
    level: "Specialty",
    price: "₹35,000",
    duration: "3 days (3 open water dives)",
    season: "Sep to May",
    location: "Agatti Island, Lakshadweep",
    image: "/images/course-4.jpeg",
    imageAlt: "Sidemount diver in horizontal trim",
    priceInr: 35000,
    requires: "Open Water Diver",
  },
];

export function getCourse(slug: string) {
  return courses.find((c) => c.slug === slug);
}
