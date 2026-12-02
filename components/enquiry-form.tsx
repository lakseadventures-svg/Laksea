"use client";

import { useId, useState, type FormEvent } from "react";
import { whatsappLink } from "@/lib/site";
import { WhatsAppIcon } from "@/components/icons";
import { buttonClass } from "@/components/ui/button";

const interests = [
  "Discover scuba (first dive)",
  "PADI Open Water course",
  "Advanced or specialty course",
  "Fun dives (certified)",
  "Resort stay package",
  "Homestay package",
  "Honeymoon package",
  "Something else",
];

/**
 * Enquiry form that opens WhatsApp with the details pre-filled.
 * Nothing is sent to a server, so it works on static hosting.
 */
export function EnquiryForm({ defaultInterest, compact = false }: { defaultInterest?: string; compact?: boolean }) {
  const id = useId();
  const [error, setError] = useState("");

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    if (!name) {
      setError("Enter your name so we know who to reply to.");
      return;
    }
    setError("");
    const lines = [
      `Hi Lak Sea! I'm ${name}.`,
      `Interested in: ${data.get("interest")}`,
      data.get("dates") ? `Travel dates: ${data.get("dates")}` : "",
      data.get("guests") ? `Number of people: ${data.get("guests")}` : "",
      data.get("message") ? `\n${data.get("message")}` : "",
    ].filter(Boolean);
    window.open(whatsappLink(lines.join("\n")), "_blank", "noopener,noreferrer");
  }

  const field =
    "mt-1.5 w-full rounded-xl border border-line bg-white px-4 py-3 text-ink placeholder:text-muted/60 focus:border-lagoon focus:outline-none focus:ring-2 focus:ring-lagoon/30";
  const label = "text-sm font-semibold text-deep";

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-4 sm:grid-cols-2">
      <div className="sm:col-span-2">
        <label htmlFor={`${id}-name`} className={label}>
          Your name
        </label>
        <input
          id={`${id}-name`}
          name="name"
          autoComplete="name"
          required
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : undefined}
          className={field}
        />
        {error && (
          <p id={`${id}-error`} className="mt-1.5 text-sm text-red-700">
            {error}
          </p>
        )}
      </div>
      <div className="sm:col-span-2">
        <label htmlFor={`${id}-interest`} className={label}>
          What are you interested in?
        </label>
        <select id={`${id}-interest`} name="interest" defaultValue={defaultInterest ?? interests[0]} className={field}>
          {(defaultInterest && !interests.includes(defaultInterest) ? [defaultInterest, ...interests] : interests).map(
            (i) => (
              <option key={i}>{i}</option>
            ),
          )}
        </select>
      </div>
      <div>
        <label htmlFor={`${id}-dates`} className={label}>
          Travel dates <span className="font-normal text-muted">(optional)</span>
        </label>
        <input id={`${id}-dates`} name="dates" placeholder="e.g. 12–16 Jan" className={field} />
      </div>
      <div>
        <label htmlFor={`${id}-guests`} className={label}>
          People <span className="font-normal text-muted">(optional)</span>
        </label>
        <input id={`${id}-guests`} name="guests" type="number" min={1} inputMode="numeric" className={field} />
      </div>
      {!compact && (
        <div className="sm:col-span-2">
          <label htmlFor={`${id}-message`} className={label}>
            Message <span className="font-normal text-muted">(optional)</span>
          </label>
          <textarea id={`${id}-message`} name="message" rows={4} className={field} />
        </div>
      )}
      <div className="sm:col-span-2">
        <button type="submit" className={buttonClass("whatsapp", "lg", "w-full sm:w-auto")}>
          <WhatsAppIcon className="size-5" />
          Send on WhatsApp
        </button>
        <p className="mt-3 text-sm text-muted">Opens WhatsApp with your details filled in. We usually reply within a few hours.</p>
      </div>
    </form>
  );
}
