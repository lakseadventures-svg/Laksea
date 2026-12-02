/** A list item, either plain text or a bold lead-in followed by text. */
export type LegalListItem = string | { lead: string; text: string };

export type LegalBlock =
  | { type: "p"; text: string; lead?: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: LegalListItem[] }
  /** Highlighted statement, e.g. a guarantee. */
  | { type: "note"; lead: string; text: string }
  /** Grid of named rights or terms. */
  | { type: "terms"; items: { term: string; text: string }[] }
  /** Business contact card built from lib/site.ts. */
  | { type: "contact"; heading: string; phoneLabel?: string };

export type LegalSection = {
  id: string;
  /** Short label for the table of contents. */
  nav: string;
  title: string;
  blocks: LegalBlock[];
};

export type LegalDoc = {
  path: string;
  /** Legacy <title>, used verbatim. */
  metaTitle: string;
  description: string;
  /** Description used in the WebPage JSON-LD (legacy wording). */
  schemaDescription: string;
  title: string;
  intro: string;
  /** ISO date the policy was last updated. */
  dateModified: string;
  /** Text shown above the sections. */
  preamble?: LegalBlock[];
  sections: LegalSection[];
  help: { title: string; text: string; action: "whatsapp" | "email" };
};
