import { BlogBrowser } from "@/components/blog/blog-browser";
import { FeaturedArticle } from "@/components/blog/article-card";
import { JsonLd } from "@/components/ui/json-ld";
import { PageHero } from "@/components/ui/page-hero";
import { Section } from "@/components/ui/section";
import { articles, categories } from "@/lib/content/articles";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Blog | Lakshadweep Scuba Diving Guides & Laksea Adventures",
  description:
    "Read expert blogs on Lakshadweep scuba diving, Laksea Adventures, best dive sites in Agatti & Bangaram, permits, packing lists, and safety tips.",
  path: "/blog",
  absoluteTitle: true,
});

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Blog", path: "/blog" },
];

const blogJsonLd = {
  "@context": "https://schema.org",
  "@type": "Blog",
  name: "Lak Sea Adventures Blog",
  url: `${site.url}/blog`,
  description: "Lakshadweep scuba diving guides, Laksea Adventures updates, and island travel tips.",
  publisher: { "@type": "Organization", "@id": `${site.url}/#organization`, name: site.name },
  blogPost: articles.map((a) => ({
    "@type": "BlogPosting",
    headline: a.title,
    url: `${site.url}/${a.slug}`,
    image: `${site.url}${a.heroImage}`,
    ...(a.datePublished && { datePublished: a.datePublished }),
  })),
};

export default function BlogPage() {
  const cards = articles.map((a) => ({
    slug: a.slug,
    title: a.cardTitle,
    excerpt: a.excerpt,
    category: a.category,
    image: a.cardImage,
    readingMinutes: a.readingMinutes,
  }));
  const lead = cards[0];

  return (
    <>
      {/* The legacy blog banner has a headline baked into the image, so the hero uses a clean aerial photo. */}
      <PageHero
        title="Lakshadweep blog"
        intro="Guides and stories by Lak Sea Adventures: when to dive, where to go, what to pack and how to get certified."
        image="/images/agatti-island-lakshadweep.jpg"
        imageAlt="Aerial view of Agatti Island and its turquoise reef lagoon"
        crumbs={crumbs}
      />

      <Section tone="foam" className="pt-12! pb-16! md:pt-16! md:pb-20!">
        <FeaturedArticle article={lead} />
      </Section>

      <Section tone="white" labelledBy="logbook-title" className="pt-14! md:pt-20!">
        <BlogBrowser articles={cards} categories={categories} leadSlug={lead.slug} headingId="logbook-title" />
      </Section>

      <JsonLd data={blogJsonLd} />
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
    </>
  );
}
