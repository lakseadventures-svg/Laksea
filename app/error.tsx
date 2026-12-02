"use client";

import { whatsappLink } from "@/lib/site";
import { buttonClass } from "@/components/ui/button";

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <section className="bg-abyss pb-28 pt-40 text-white">
      <div className="container-page max-w-2xl">
        <h1 className="text-[clamp(2rem,4vw,3rem)]">This page didn&apos;t load</h1>
        <p className="mt-4 text-lg text-white/75">
          Something went wrong on our side. Try again, or message us on WhatsApp and we&apos;ll help you directly.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <button type="button" onClick={reset} className={buttonClass("sun", "lg")}>
            Try again
          </button>
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className={buttonClass("ghost-light", "lg")}>
            Message us on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
