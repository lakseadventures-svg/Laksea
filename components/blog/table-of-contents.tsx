import { ChevronDown } from "lucide-react";

type Heading = { id: string; text: string };

function TocList({ headings }: { headings: Heading[] }) {
  return (
    <ol className="text-[0.95rem]">
      {headings.map((h, i) => (
        <li key={h.id}>
          <a
            href={`#${h.id}`}
            className="group/toc flex min-h-10 items-baseline gap-3 rounded-lg py-2 text-muted transition-colors hover:text-deep focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-lagoon"
          >
            <span className="w-5 shrink-0 font-display text-sm font-semibold text-reef/70 tabular-nums transition-colors group-hover/toc:text-reef">
              {String(i + 1).padStart(2, "0")}
            </span>
            <span className="leading-snug">{h.text}</span>
          </a>
        </li>
      ))}
    </ol>
  );
}

/** Collapsible contents list shown above the article on small screens. */
export function TocMobile({ headings }: { headings: Heading[] }) {
  return (
    <details className="group rounded-[var(--radius-card)] bg-mist px-5 lg:hidden [&_summary::-webkit-details-marker]:hidden">
      <summary className="flex min-h-13 cursor-pointer touch-manipulation list-none items-center justify-between gap-4 font-semibold text-deep focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-lagoon">
        <span>
          In this article
          <span className="ml-2 text-sm font-normal text-muted">{headings.length} sections</span>
        </span>
        <ChevronDown
          className="size-5 text-reef motion-safe:transition-transform motion-safe:duration-200 group-open:rotate-180"
          aria-hidden="true"
        />
      </summary>
      <nav aria-label="Table of contents" className="border-t border-line pt-2 pb-4">
        <TocList headings={headings} />
      </nav>
    </details>
  );
}

/** Contents list for the desktop sidebar. */
export function TocSidebar({ headings }: { headings: Heading[] }) {
  return (
    <nav aria-label="Table of contents">
      <p className="border-b border-line pb-3 font-display font-semibold text-deep">In this article</p>
      <div className="mt-2">
        <TocList headings={headings} />
      </div>
    </nav>
  );
}
