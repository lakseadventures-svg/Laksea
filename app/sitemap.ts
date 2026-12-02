import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { courses } from "@/lib/content/courses";
import { packages } from "@/lib/content/packages";
import { articles } from "@/lib/content/articles";

type Entry = MetadataRoute.Sitemap[number];

const page = (path: string, priority: number, changeFrequency: Entry["changeFrequency"] = "monthly"): Entry => ({
  url: `${site.url}${path === "/" ? "" : path}`,
  priority,
  changeFrequency,
});

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    page("/", 1, "weekly"),
    page("/courses", 0.9, "weekly"),
    page("/packages", 0.9, "weekly"),
    page("/scuba-diving-in-agatti", 0.9),
    page("/scuba-diving-lakshadweep-price", 0.9),
    ...courses.map((c) => page(`/courses/${c.slug}`, 0.8)),
    ...packages.map((p) => page(`/packages/${p.slug}`, 0.8)),
    page("/trip-planner", 0.7),
    page("/about-lak-sea-adventures", 0.7),
    page("/meet-the-lak-sea-adventures-team", 0.6),
    page("/gallery", 0.6),
    page("/contact-lak-sea-adventures", 0.7),
    page("/blog", 0.7, "weekly"),
    ...articles.map((a) => ({
      ...page(`/${a.slug}`, 0.6),
      ...(a.dateModified || a.datePublished ? { lastModified: a.dateModified ?? a.datePublished } : {}),
    })),
    page("/privacy-policy", 0.2, "yearly"),
    page("/terms-and-conditions", 0.2, "yearly"),
    page("/gdpr-policy", 0.2, "yearly"),
  ];
}
