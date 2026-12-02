import { site } from "@/lib/site";
import { courses } from "@/lib/content/courses";
import { packages } from "@/lib/content/packages";
import { articles } from "@/lib/content/articles";

/*
  /llms.txt: a plain-text map of the site for AI assistants (community proposal, llmstxt.org).
  Google Search ignores it and it is not a ranking factor; it may help other AI crawlers
  find the right page. Generated from the same data as the site, so it never goes stale.
*/
export const dynamic = "force-static";

export function GET() {
  const url = (p: string) => `${site.url}${p}`;
  const body = [
    `# ${site.name}`,
    "",
    `> ${site.description}`,
    "",
    "## Key facts",
    `- PADI Dive Resort on Agatti Island, Lakshadweep, India.`,
    `- Beginner scuba dive (Discover Scuba Diving): ₹3,500 per person, gear and underwater photos included, no swimming needed.`,
    `- Fun dives for certified divers: ₹6,500 for 2 dives.`,
    `- Diving season: October to May. Dives generally pause June to September (monsoon).`,
    `- Age: 8+ Bubblemaker, 10+ Junior Open Water, 15+ Open Water.`,
    `- Bookings: WhatsApp ${site.phoneDisplay}, email ${site.email}.`,
    "",
    "## Main pages",
    `- [Scuba diving prices in Lakshadweep](${url("/scuba-diving-lakshadweep-price")}): dive, course and package prices with what's included`,
    `- [Scuba diving in Agatti Island](${url("/scuba-diving-in-agatti")}): dive sites, beginner dives and courses on Agatti`,
    `- [PADI courses](${url("/courses")}): from Open Water to Divemaster`,
    `- [Holiday packages](${url("/packages")}): resort, homestay and honeymoon stays on Agatti`,
    `- [Trip planner](${url("/trip-planner")}): how to reach Lakshadweep from Kochi, permits, best time`,
    `- [Contact](${url("/contact-lak-sea-adventures")})`,
    "",
    "## Courses",
    ...courses.map((c) => `- [${c.name}](${url(`/courses/${c.slug}`)}): ${c.price}, ${c.duration}`),
    "",
    "## Packages",
    ...packages.map((p) => `- [${p.name}](${url(`/packages/${p.slug}`)}): from ${p.price}, ${p.duration}`),
    "",
    "## Guides",
    ...articles.map((a) => `- [${a.cardTitle}](${url(`/${a.slug}`)}): ${a.excerpt}`),
    "",
  ].join("\n");

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=86400" },
  });
}
