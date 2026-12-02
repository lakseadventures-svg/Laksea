import { Plus } from "lucide-react";
import { faqJsonLd } from "@/lib/seo";
import { JsonLd } from "./json-ld";

/** Accessible FAQ accordion built on <details>; also emits FAQPage structured data. */
export function FaqList({ faqs, schema = true }: { faqs: { q: string; a: string }[]; schema?: boolean }) {
  return (
    <>
      <div className="divide-y divide-line rounded-[var(--radius-card)] border border-line bg-white">
        {faqs.map((f) => (
          <details key={f.q} className="group px-6 [&_summary::-webkit-details-marker]:hidden">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-left text-lg font-semibold text-deep">
              {f.q}
              <Plus
                className="size-5 shrink-0 text-reef transition-transform duration-200 group-open:rotate-45"
                aria-hidden="true"
              />
            </summary>
            <p className="pb-6 pr-10 text-muted">{f.a}</p>
          </details>
        ))}
      </div>
      {schema && <JsonLd data={faqJsonLd(faqs)} />}
    </>
  );
}
