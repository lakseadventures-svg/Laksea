export type Author = {
  name: string;
  initials: string;
  /** Public profile used for the byline link and schema.org `sameAs`. */
  profileUrl: string;
  profileLabel: string;
};

/** Author of the Lak Sea Adventures blog. */
export const blogAuthor: Author = {
  name: "Ajomon John",
  initials: "AJ",
  profileUrl: "https://www.linkedin.com/in/ajomon-john-809a1a233",
  profileLabel: "LinkedIn",
};

export function authorJsonLd(author: Author = blogAuthor) {
  return {
    "@type": "Person",
    name: author.name,
    url: author.profileUrl,
    sameAs: [author.profileUrl],
  };
}
