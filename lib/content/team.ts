export type TeamMember = {
  name: string;
  role: string;
  /** Short highlight shown as a badge next to the role. */
  badge?: string;
  bio: string;
  image: { src: string; alt: string; width: number; height: number };
  /** Related story on the blog. */
  story?: { href: string; label: string };
  founder?: boolean;
};

export const team: TeamMember[] = [
  {
    name: "Jamludheen",
    role: "Founder, PADI IDC Staff Instructor",
    bio: "Jamludheen is the visionary founder of Lak Sea Adventures and a passionate ocean explorer from Lakshadweep. With over 13 years of experience in scuba diving and marine tourism, he has built a strong reputation for delivering safe, professional and unforgettable underwater experiences.",
    image: {
      src: "/images/team/Jamludheen.jpeg",
      alt: "Jamludheen, founder and professional scuba diving instructor in Lakshadweep",
      width: 2077,
      height: 2464,
    },
    story: { href: "/first-professional-scuba-diving-couple", label: "Read his story" },
    founder: true,
  },
  {
    name: "Jaman Bader",
    role: "Co-founder",
    badge: "First female PADI instructor in Lakshadweep",
    bio: "Jaman Bader is the co-founder of Lak Sea Adventures and a trailblazer in Lakshadweep's diving community. She made history as the first female PADI scuba diving instructor in Lakshadweep, breaking barriers and inspiring many women to explore the underwater world.",
    image: {
      src: "/images/blog/5.PNG",
      alt: "Jaman Bader, the first female PADI scuba diving instructor in Lakshadweep",
      width: 1179,
      height: 1419,
    },
    story: { href: "/first-female-padi-scuba-diving-instructor-lakshadweep", label: "Read her story" },
    founder: true,
  },
  {
    name: "Abhijith",
    role: "Divemaster",
    bio: "An experienced and highly skilled Divemaster, Abhijith is dedicated to making your first underwater breaths unforgettable while prioritising safety and fun.",
    image: {
      src: "/images/team/ABHIJITH.jpeg",
      alt: "Abhijith, certified PADI Divemaster in Lakshadweep",
      width: 1130,
      height: 1182,
    },
  },
  {
    name: "Manu Thomas",
    role: "Divemaster",
    bio: "Manu Thomas brings his deep passion for the ocean to every expedition, carefully guiding both beginners and certified divers through Lakshadweep's best sites.",
    image: {
      src: "/images/team/Manu Thomas.webp",
      alt: "Manu Thomas, scuba Divemaster in Lakshadweep",
      width: 1440,
      height: 1440,
    },
  },
  {
    name: "Rahul",
    role: "Divemaster",
    bio: "A professional Divemaster with a keen eye for marine life, Rahul ensures an incredible and safe dive adventure, pointing out hidden wonders along the way.",
    image: {
      src: "/images/team/Rahul Divemaster.jpeg",
      alt: "Rahul, professional scuba Divemaster in Lakshadweep",
      width: 3072,
      height: 3184,
    },
  },
];
