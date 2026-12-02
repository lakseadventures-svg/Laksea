import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight, CalendarDays, Clock } from "lucide-react";
import { BlockList } from "@/components/blog/article-body";
import { ArticleCard } from "@/components/blog/article-card";
import { formatDate } from "@/components/blog/format";
import { TocMobile, TocSidebar } from "@/components/blog/table-of-contents";
import { LinkedInIcon, WhatsAppIcon } from "@/components/icons";
import { authorJsonLd, blogAuthor } from "@/lib/content/authors";
import { ButtonLink } from "@/components/ui/button";
import { FaqList } from "@/components/ui/faq-list";
import { JsonLd } from "@/components/ui/json-ld";
import { PageHero } from "@/components/ui/page-hero";
import { Section, SectionHeading } from "@/components/ui/section";
import { articles, getArticle, getRelated, type Article } from "@/lib/content/articles";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { site, whatsappLink } from "@/lib/site";

// Root-level article URLs (legacy paths). Static routes such as /courses take precedence.
// Only the slugs from generateStaticParams exist; anything else is a real 404.
export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

/**
 * The whole page depends on the slug and every known slug is prerendered, so allow a blocking
 * navigation instead of streaming behind Suspense; unknown slugs then return a real 404.
 */
export const dynamicParams = false;

export async function generateMetadata(props: PageProps<"/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const article = getArticle(slug);
  if (!article) return {};
  const meta = pageMetadata({
    title: article.seoTitle,
    description: article.seoDescription,
    path: `/${article.slug}`,
    image: article.heroImage,
    type: "article",
    absoluteTitle: true,
  });
  return {
    ...meta,
    openGraph: {
      ...meta.openGraph,
      type: "article",
      publishedTime: article.datePublished,
      modifiedTime: article.dateModified,
      authors: [blogAuthor.profileUrl],
      section: article.category,
    },
  };
}

const defaultCta = {
  title: "Ready to dive Lakshadweep?",
  text: "Tell us your dates and experience level and we'll plan your dives, courses and stay on Agatti Island.",
  whatsappMessage: "Hi! I read your blog and want to plan a scuba diving trip to Lakshadweep.",
};

function blogPostingJsonLd(article: Article) {
  const url = `${site.url}/${article.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: article.title,
    description: article.seoDescription,
    image: [`${site.url}${article.heroImage}`],
    ...(article.datePublished && { datePublished: article.datePublished }),
    ...(article.dateModified && { dateModified: article.dateModified }),
    author: authorJsonLd(),
    publisher: {
      "@type": "Organization",
      "@id": `${site.url}/#organization`,
      name: site.name,
      logo: { "@type": "ImageObject", url: `${site.url}/images/logox2.png` },
    },
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    url,
    articleSection: article.category,
    ...(article.about && {
      about: {
        "@type": "Person",
        name: article.about.name,
        ...(article.about.description && { description: article.about.description }),
        ...(article.about.sameAs && { sameAs: article.about.sameAs }),
      },
    }),
  };
}

export default async function ArticlePage(props: PageProps<"/[slug]">) {
  const { slug } = await props.params;
  const article = getArticle(slug);
  if (!article) notFound();

  const path = `/${article.slug}`;
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Blog", path: "/blog" },
    { name: article.cardTitle, path },
  ];
  const headings = article.body.flatMap((b) => (b.type === "h2" ? [{ id: b.id, text: b.text }] : []));
  if (article.faqs.length) headings.push({ id: "faqs", text: "Frequently asked questions" });
  const showToc = headings.length >= 5;
  const cta = article.cta ?? defaultCta;
  const related = getRelated(article);

  return (
    <>
      <PageHero
        title={article.title}
        intro={article.subtitle}
        image={article.heroImage}
        imageAlt={article.heroAlt}
        crumbs={crumbs}
      />

      <div className="container-page pt-10 pb-20 md:pt-14 md:pb-28">
        <div className={showToc ? "lg:grid lg:grid-cols-[minmax(0,44rem)_15rem] lg:justify-between lg:gap-16" : ""}>
          <article className="mx-auto max-w-[44rem] lg:mx-0">
            {/* Byline */}
            <div className="flex items-center gap-4 border-b border-line pb-6">
              <span
                aria-hidden="true"
                className="grid size-12 shrink-0 place-items-center rounded-full bg-deep font-display text-sm font-semibold text-white"
              >
                {blogAuthor.initials}
              </span>
              <div className="min-w-0">
                <p className="text-ink">
                  By{" "}
                  <a
                    href={blogAuthor.profileUrl}
                    rel="author noopener noreferrer"
                    target="_blank"
                    className="font-semibold text-deep underline decoration-line decoration-2 underline-offset-4 transition-colors hover:decoration-reef focus-visible:rounded focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-lagoon"
                  >
                    {blogAuthor.name}
                  </a>
                </p>
                <ul className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted">
                  {article.datePublished && (
                    <li className="flex items-center gap-1.5">
                      <CalendarDays className="size-4 text-reef" aria-hidden="true" />
                      <time dateTime={article.datePublished}>{formatDate(article.datePublished)}</time>
                    </li>
                  )}
                  <li className="flex items-center gap-1.5">
                    <Clock className="size-4 text-reef" aria-hidden="true" />
                    {article.readingMinutes} min read
                  </li>
                  <li className="font-medium text-reef">{article.category}</li>
                </ul>
              </div>
            </div>

            {showToc && (
              <div className="mt-8">
                <TocMobile headings={headings} />
              </div>
            )}

            <div className="mt-10 text-[1.0625rem] leading-[1.75]">
              <BlockList blocks={article.body} />
            </div>

            {article.faqs.length > 0 && (
              <section aria-labelledby="faqs" className="mt-20">
                <h2 id="faqs" className="mb-7 scroll-mt-28 text-[clamp(1.5rem,2.6vw,2rem)] text-deep">
                  Frequently asked questions
                </h2>
                <FaqList faqs={article.faqs} />
              </section>
            )}

            <aside
              aria-label="About the author"
              className="mt-16 flex flex-col gap-5 rounded-[var(--radius-card)] bg-mist p-6 sm:flex-row sm:items-center sm:p-8"
            >
              <span
                aria-hidden="true"
                className="grid size-16 shrink-0 place-items-center rounded-full bg-deep font-display text-xl font-semibold text-white"
              >
                {blogAuthor.initials}
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-sm text-muted">Written by</p>
                <p className="font-display text-xl font-semibold text-deep">{blogAuthor.name}</p>
              </div>
              <a
                href={blogAuthor.profileUrl}
                rel="author noopener noreferrer"
                target="_blank"
                className="inline-flex h-11 shrink-0 touch-manipulation items-center gap-2 self-start rounded-full border border-deep/20 bg-white px-5 text-sm font-semibold text-deep transition-[background-color,color,border-color,transform] duration-150 hover:border-deep hover:bg-deep hover:text-white focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-lagoon active:scale-[0.97] sm:self-center"
              >
                <LinkedInIcon className="size-4" />
                {blogAuthor.name} on {blogAuthor.profileLabel}
              </a>
            </aside>
          </article>

          {showToc && (
            <aside className="hidden lg:block" aria-label="Article contents and help">
              <div className="sticky top-28 max-h-[calc(100svh-8rem)] space-y-10 overflow-y-auto pb-4 [scrollbar-width:thin]">
                <TocSidebar headings={headings} />
                <div className="border-t border-line pt-6">
                  <p className="font-display font-semibold text-deep">Questions about diving here?</p>
                  <p className="mt-1 text-sm text-muted">Our instructors reply on WhatsApp.</p>
                  <ButtonLink href={whatsappLink(cta.whatsappMessage)} variant="whatsapp" className="mt-4 w-full">
                    <WhatsAppIcon className="size-5" aria-hidden="true" />
                    Chat on WhatsApp
                  </ButtonLink>
                </div>
              </div>
            </aside>
          )}
        </div>
      </div>

      {/* The page's one deep band: the booking prompt. */}
      <section aria-labelledby="article-cta" className="bg-deep text-white">
        <div className="container-page grid items-center gap-10 py-16 md:py-20 lg:grid-cols-[1fr_auto] lg:gap-16">
          <div className="max-w-2xl">
            <h2 id="article-cta" className="text-[clamp(1.75rem,3.2vw,2.5rem)] text-white">
              {cta.title}
            </h2>
            <p className="mt-3 text-lg text-white/80">{cta.text}</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={whatsappLink(cta.whatsappMessage)} variant="sun" size="lg">
              <WhatsAppIcon className="size-5" aria-hidden="true" />
              Book on WhatsApp
            </ButtonLink>
            <ButtonLink href="/courses" variant="ghost-light" size="lg">
              View courses
            </ButtonLink>
          </div>
        </div>
      </section>

      <Section tone="white" labelledBy="related-articles">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-2">
          <SectionHeading id="related-articles" title="Keep reading" />
          <Link
            href="/blog"
            className="mb-12 inline-flex min-h-10 items-center gap-1.5 font-semibold text-reef hover:text-deep hover:underline hover:underline-offset-4"
          >
            All articles
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
        <ul className="grid gap-y-6 sm:grid-cols-2 sm:gap-x-6 sm:gap-y-12 lg:grid-cols-3">
          {related.map((a) => (
            <li key={a.slug} className="border-b border-line pb-6 last:border-b-0 last:pb-0 sm:border-b-0 sm:pb-0">
              <ArticleCard
                article={{
                  slug: a.slug,
                  title: a.cardTitle,
                  excerpt: a.excerpt,
                  category: a.category,
                  image: a.cardImage,
                  readingMinutes: a.readingMinutes,
                }}
              />
            </li>
          ))}
        </ul>
      </Section>

      <JsonLd data={blogPostingJsonLd(article)} />
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
    </>
  );
}
