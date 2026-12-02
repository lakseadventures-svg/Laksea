"use client";

import { useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import { ArticleCard, type ArticleCardData } from "./article-card";

/**
 * Blog index grid with text search and topic filter (the legacy page had a search box).
 * `leadSlug` is the story already shown as the lead above; it is left out of the unfiltered grid
 * but still found by search and topic filters.
 */
export function BlogBrowser({
  articles,
  categories,
  leadSlug,
  headingId,
}: {
  articles: ArticleCardData[];
  categories: string[];
  leadSlug?: string;
  headingId: string;
}) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string | null>(null);

  const filtered = Boolean(query.trim() || category);
  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q && !category) return articles.filter((a) => a.slug !== leadSlug);
    return articles.filter(
      (a) =>
        (!category || a.category === category) &&
        (!q || `${a.title} ${a.excerpt} ${a.category}`.toLowerCase().includes(q)),
    );
  }, [articles, query, category, leadSlug]);

  const clear = () => {
    setQuery("");
    setCategory(null);
  };

  const chip = (active: boolean) =>
    `inline-flex h-10 shrink-0 touch-manipulation items-center rounded-[var(--radius-pill)] border px-4 text-sm font-medium whitespace-nowrap transition-[background-color,border-color,color,transform] duration-150 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-lagoon ${
      active ? "border-deep bg-deep text-white" : "border-line bg-white text-deep hover:border-reef hover:text-reef"
    }`;

  return (
    <div>
      <div className="flex flex-col gap-6 border-b border-line pb-8 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
        <div>
          <h2 id={headingId} className="text-[clamp(1.9rem,3.6vw,2.9rem)] text-deep">
            The logbook
          </h2>
          <p className="mt-2 text-muted" aria-live="polite">
            {filtered
              ? `${results.length} ${results.length === 1 ? "article" : "articles"} found`
              : `${articles.length} articles on diving and island life in Lakshadweep`}
          </p>
        </div>
        <div className="relative w-full lg:max-w-xs">
          <label htmlFor="blog-search" className="sr-only">
            Search articles
          </label>
          <Search
            className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-muted"
            aria-hidden="true"
          />
          <input
            id="blog-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search articles"
            className="h-12 w-full rounded-[var(--radius-pill)] border border-line bg-white pr-4 pl-12 text-ink transition-colors placeholder:text-muted hover:border-reef/60 focus:border-reef focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-lagoon/40"
          />
        </div>
      </div>

      {/* Phones: one swipeable row of topics. Wider screens: chips wrap. */}
      <div
        role="group"
        aria-label="Filter by topic"
        className="-mx-5 mt-6 flex snap-x gap-2 overflow-x-auto scroll-px-5 px-5 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 [&::-webkit-scrollbar]:hidden"
      >
        <button type="button" className={`${chip(!category)} snap-start`} aria-pressed={!category} onClick={() => setCategory(null)}>
          All topics
        </button>
        {categories.map((c) => (
          <button
            key={c}
            type="button"
            className={`${chip(category === c)} snap-start`}
            aria-pressed={category === c}
            onClick={() => setCategory(category === c ? null : c)}
          >
            {c}
          </button>
        ))}
      </div>

      {results.length === 0 ? (
        <div className="mt-12 border-t border-line pt-10 text-center">
          <p className="text-lg font-semibold text-deep">No articles match your search.</p>
          <button
            type="button"
            className="mt-3 inline-flex h-10 touch-manipulation items-center gap-1.5 rounded-full px-4 font-semibold text-reef transition-colors hover:bg-mist/60 hover:text-deep active:scale-[0.97]"
            onClick={clear}
          >
            <X className="size-4" aria-hidden="true" />
            Clear filters
          </button>
        </div>
      ) : (
        <ul className="mt-10 grid gap-y-6 sm:grid-cols-2 sm:gap-x-6 sm:gap-y-12 lg:grid-cols-3">
          {results.map((a) => (
            <li key={a.slug} className="border-b border-line pb-6 last:border-b-0 last:pb-0 sm:border-b-0 sm:pb-0">
              <ArticleCard article={a} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
