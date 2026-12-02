import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getArticle, type Article } from "@/lib/content/articles";
import { blogAuthor } from "@/lib/content/authors";
import { formatDate } from "@/components/blog/format";

/** Byline: author mark, name, date and reading time. */
function Byline({ article, size = "sm" }: { article: Article; size?: "sm" | "md" }) {
  return (
    <p className={`flex flex-wrap items-center gap-x-3 gap-y-1 text-muted ${size === "md" ? "text-sm" : "text-[0.8rem]"}`}>
      <span className="flex items-center gap-2">
        <span
          aria-hidden="true"
          className={`grid shrink-0 place-items-center rounded-full bg-deep font-semibold text-white ${
            size === "md" ? "size-8 text-[0.65rem]" : "size-6 text-[0.55rem]"
          }`}
        >
          {blogAuthor.initials}
        </span>
        <span className="font-semibold text-deep">{blogAuthor.name}</span>
      </span>
      {article.datePublished && (
        <>
          <span aria-hidden="true" className="h-3 w-px bg-line" />
          <time dateTime={article.datePublished}>{formatDate(article.datePublished)}</time>
        </>
      )}
      <span aria-hidden="true" className="h-3 w-px bg-line" />
      <span>{article.readingMinutes} min read</span>
    </p>
  );
}

/**
 * Home-page blog teaser in a magazine layout: one lead story with a large photo,
 * two supporting stories as compact rows. Built from the real article data, so titles,
 * photos and bylines always match the articles. Each story is one link (stretched title).
 */
export function BlogTeaser({ slugs }: { slugs: [string, string, string] }) {
  const [lead, ...rest] = slugs.map((s) => getArticle(s)).filter((a): a is Article => Boolean(a));
  if (!lead) return null;

  return (
    <div className="grid gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-14">
      {/* Lead story */}
      <article className="group relative flex flex-col">
        <div className="relative aspect-[16/11] overflow-hidden rounded-[var(--radius-card)] bg-shallow">
          <Image
            src={lead.cardImage}
            alt={lead.heroAlt}
            fill
            sizes="(min-width: 1024px) 40rem, 100vw"
            className="object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-[var(--ease-out-soft)] motion-safe:group-hover:scale-[1.03]"
          />
        </div>
        <p className="mt-6 text-sm font-semibold text-reef">{lead.category}</p>
        <h3 className="mt-2 text-[clamp(1.6rem,2.6vw,2.2rem)] leading-[1.12] text-deep">
          <Link
            href={`/${lead.slug}`}
            className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
          >
            {lead.cardTitle}
          </Link>
        </h3>
        <p className="mt-3 max-w-xl text-lg text-muted">{lead.excerpt}</p>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5">
          <Byline article={lead} size="md" />
          <span className="inline-flex items-center gap-1.5 font-semibold text-reef transition-colors group-hover:text-deep">
            Read the story
            <ArrowRight
              className="size-4 motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:translate-x-1"
              aria-hidden="true"
            />
          </span>
        </div>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -inset-3 rounded-[1.6rem] ring-lagoon group-has-[a:focus-visible]:ring-3"
        />
      </article>

      {/* Supporting stories */}
      <ul className="flex flex-col divide-y divide-line border-y border-line lg:border-t-0">
        {rest.map((a) => (
          <li key={a.slug} className="py-6 first:lg:pt-0">
            <article className="group relative grid grid-cols-[7rem_1fr] items-start gap-5 sm:grid-cols-[11rem_1fr]">
              <div className="relative aspect-square overflow-hidden rounded-xl bg-shallow sm:aspect-[4/3]">
                <Image
                  src={a.cardImage}
                  alt=""
                  fill
                  sizes="(min-width: 640px) 11rem, 7rem"
                  className="object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-[var(--ease-out-soft)] motion-safe:group-hover:scale-[1.05]"
                />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold text-reef sm:text-sm">{a.category}</p>
                <h3 className="mt-1 text-[1.05rem] leading-snug text-deep sm:text-[1.2rem]">
                  <Link
                    href={`/${a.slug}`}
                    className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
                  >
                    {a.cardTitle}
                  </Link>
                </h3>
                <p className="mt-2 line-clamp-2 text-[0.95rem] text-muted max-sm:hidden">{a.excerpt}</p>
                <div className="mt-3">
                  <Byline article={a} />
                </div>
              </div>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -inset-2 rounded-2xl ring-lagoon group-has-[a:focus-visible]:ring-3"
              />
            </article>
          </li>
        ))}
        <li className="pt-6">
          <Link
            href="/blog"
            className="group inline-flex min-h-10 items-center gap-1.5 font-semibold text-reef transition-colors hover:text-deep"
          >
            Browse all articles in the logbook
            <ArrowRight
              className="size-4 motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </li>
      </ul>
    </div>
  );
}
