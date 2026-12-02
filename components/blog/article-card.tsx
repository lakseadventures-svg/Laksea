import { blogAuthor } from "@/lib/content/authors";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";

export type ArticleCardData = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  image: string;
  readingMinutes: number;
};

/** Small author avatar (initials), used in card bylines. */
function AuthorMark({ size = "sm" }: { size?: "sm" | "md" }) {
  return (
    <span
      aria-hidden="true"
      className={`grid shrink-0 place-items-center rounded-full bg-deep font-semibold text-white ${
        size === "md" ? "size-9 text-[0.7rem]" : "size-6 text-[0.6rem]"
      }`}
    >
      {blogAuthor.initials}
    </span>
  );
}

/** Keyboard focus ring for a card whose title link is stretched over the whole card. */
function FocusRing() {
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute -inset-2 rounded-[1.5rem] ring-lagoon group-has-[a:focus-visible]:ring-3"
    />
  );
}

/**
 * Photo-led article card. On phones it is a compact row (thumbnail beside the text) so a long
 * list of articles stays scannable; from `sm` up it becomes a tall photo with the text below.
 * The title link is stretched over the whole card.
 */
export function ArticleCard({
  article,
  headingLevel = "h3",
}: {
  article: ArticleCardData;
  headingLevel?: "h2" | "h3";
}) {
  const Heading = headingLevel;
  return (
    <article className="group relative grid h-full grid-cols-[6.5rem_1fr] items-start gap-x-4 sm:flex sm:flex-col sm:items-stretch">
      <div className="relative aspect-square overflow-hidden rounded-xl bg-shallow sm:aspect-[4/3] sm:rounded-[var(--radius-card)]">
        <Image
          src={article.image}
          alt=""
          fill
          sizes="(min-width: 1024px) 24rem, (min-width: 640px) 50vw, 6.5rem"
          className="object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-[var(--ease-out-soft)] motion-safe:group-hover:scale-[1.04]"
        />
        <span className="absolute top-3 left-3 hidden rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-deep sm:inline-block">
          {article.category}
        </span>
      </div>

      <div className="flex min-w-0 flex-1 flex-col sm:pt-5">
        <p className="text-xs font-semibold text-reef sm:hidden">{article.category}</p>
        <Heading className="mt-0.5 text-[1.05rem] leading-snug text-deep sm:mt-0 sm:text-[1.3rem]">
          <Link
            href={`/${article.slug}`}
            className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
          >
            {article.title}
          </Link>
        </Heading>
        <p className="mt-2 line-clamp-2 text-muted max-sm:hidden">{article.excerpt}</p>
        <p className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.8rem] text-muted sm:mt-auto sm:pt-5 sm:text-sm">
          <span className="flex items-center gap-2">
            <AuthorMark />
            {blogAuthor.name}
          </span>
          <span aria-hidden="true" className="h-3 w-px bg-line max-sm:hidden" />
          <span className="flex items-center gap-1.5">
            <Clock className="size-3.5 text-reef sm:size-4" aria-hidden="true" />
            {article.readingMinutes} min read
          </span>
        </p>
      </div>
      <FocusRing />
    </article>
  );
}

/** Lead story for the blog index: a large photo with the story beside it, no box. */
export function FeaturedArticle({ article }: { article: ArticleCardData }) {
  return (
    <article className="group relative grid items-center gap-8 lg:grid-cols-[1.35fr_1fr] lg:gap-14">
      <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-card)] bg-shallow sm:aspect-[16/10]">
        <Image
          src={article.image}
          alt=""
          fill
          sizes="(min-width: 1280px) 42rem, (min-width: 1024px) 56vw, 100vw"
          className="object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-[var(--ease-out-soft)] motion-safe:group-hover:scale-[1.03]"
        />
      </div>
      <div>
        <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted">
          <span className="font-semibold text-reef">Lead story</span>
          <span aria-hidden="true" className="h-3 w-px bg-line" />
          <span>{article.category}</span>
        </p>
        <h2 className="mt-3 text-[clamp(1.75rem,3.2vw,2.6rem)] leading-[1.1] text-deep">
          <Link
            href={`/${article.slug}`}
            className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
          >
            {article.title}
          </Link>
        </h2>
        <p className="mt-4 max-w-prose text-lg text-muted">{article.excerpt}</p>
        <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5">
          <p className="flex items-center gap-3 text-sm text-muted">
            <AuthorMark size="md" />
            <span>
              <span className="block font-semibold text-deep">{blogAuthor.name}</span>
              {article.readingMinutes} min read
            </span>
          </p>
          <span className="inline-flex items-center gap-1.5 font-semibold text-reef transition-colors group-hover:text-deep">
            Read the story
            <ArrowRight
              className="size-4 motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:translate-x-1"
              aria-hidden="true"
            />
          </span>
        </div>
      </div>
      <FocusRing />
    </article>
  );
}
