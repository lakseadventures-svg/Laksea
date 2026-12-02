/**
 * Article content model for the blog. Bodies are small typed blocks rather than HTML strings,
 * so links render through next/link and nothing needs sanitising at runtime.
 */

/** Inline rich text: plain strings plus bold, italic, links and line breaks. */
export type Inline =
  | string
  | { t: "b" | "i"; c: Inline[] }
  | { t: "a"; href: string; c: Inline[] }
  | { t: "br" };

export type Rich = string | Inline[];

export type Block =
  | { type: "h2"; id: string; text: string }
  | { type: "h3"; text: string }
  | { type: "p"; text: Rich }
  | { type: "ul" | "ol"; items: Rich[] }
  | { type: "img"; src: string; alt: string; width: number; height: number; caption?: string }
  /** Boxed aside (tips, summaries). */
  | { type: "callout"; title?: string; blocks: Block[] }
  /** Dated or ordered milestones. */
  | { type: "timeline"; items: { title: string; text: Rich }[] }
  /** Side-by-side lists, e.g. challenges vs achievements. */
  | { type: "columns"; columns: { title: string; items: Rich[] }[] }
  /** In-article booking prompt. */
  | {
      type: "cta";
      title: string;
      text: Rich;
      whatsappMessage?: string;
      secondary?: { label: string; href: string };
    };

export type Article = {
  slug: string;
  /** Legacy <title>, used verbatim. */
  seoTitle: string;
  /** Legacy meta description, used verbatim. */
  seoDescription: string;
  /** Page h1. */
  title: string;
  subtitle: string;
  /** Shorter title used on blog cards. */
  cardTitle: string;
  excerpt: string;
  category: string;
  heroImage: string;
  heroAlt: string;
  cardImage: string;
  /** ISO date (YYYY-MM-DD) from the legacy BlogPosting JSON-LD. */
  datePublished?: string;
  dateModified?: string;
  author: string;
  readingMinutes: number;
  /** Slugs of related articles picked on the legacy page. */
  related: string[];
  /** Article-specific booking prompt from the legacy sidebar. */
  cta?: { title: string; text: string; whatsappMessage: string };
  body: Block[];
  faqs: { q: string; a: string }[];
  /** Person the article is about (BlogPosting `about`). */
  about?: { name: string; description?: string; sameAs?: string[] };
};
