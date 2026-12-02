"use client";

import { useId, useState, type FormEvent } from "react";
import { whatsappLink } from "@/lib/site";
import { WhatsAppIcon } from "@/components/icons";
import { buttonClass } from "@/components/ui/button";

const helpOptions = [
  "Entry permit",
  "Flights or ship tickets",
  "Stay and food",
  "Discover scuba (first dive)",
  "PADI course",
  "Fun dives (certified)",
  "Snorkelling and island tours",
];

const travelOptions = ["Flight from Kochi", "Ship from Kochi", "Not sure yet"];

const experienceOptions = ["Never dived", "Certified diver", "Not planning to dive"];

/**
 * Trip planner that composes a WhatsApp message from the visitor's choices.
 * Nothing is sent to a server.
 */
export function TripPlannerForm() {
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
    const help = data.getAll("help").map(String);
    const lines = [
      `Hi Lak Sea! I'm ${name} and I'm planning a trip to Lakshadweep.`,
      data.get("arrival") ? `Arriving around: ${data.get("arrival")}` : "",
      data.get("nights") ? `Nights: ${data.get("nights")}` : "",
      data.get("people") ? `People: ${data.get("people")}` : "",
      `Getting there: ${data.get("travel")}`,
      `Diving experience: ${data.get("experience")}`,
      help.length ? `I'd like help with: ${help.join(", ")}` : "",
      data.get("notes") ? `\n${data.get("notes")}` : "",
    ].filter(Boolean);
    window.open(whatsappLink(lines.join("\n")), "_blank", "noopener,noreferrer");
  }

  const field =
    "mt-1.5 w-full rounded-xl border border-line bg-white px-4 py-3 text-ink placeholder:text-muted/60 focus:border-lagoon focus:outline-none focus:ring-2 focus:ring-lagoon/30";
  const label = "text-sm font-semibold text-deep";
  const optional = <span className="font-normal text-muted">(optional)</span>;

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-5 sm:grid-cols-2">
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
      <div>
        <label htmlFor={`${id}-arrival`} className={label}>
          Arrival date {optional}
        </label>
        <input id={`${id}-arrival`} name="arrival" type="date" className={field} />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label htmlFor={`${id}-nights`} className={label}>
            Nights {optional}
          </label>
          <input id={`${id}-nights`} name="nights" type="number" min={1} inputMode="numeric" className={field} />
        </div>
        <div>
          <label htmlFor={`${id}-people`} className={label}>
            People {optional}
          </label>
          <input id={`${id}-people`} name="people" type="number" min={1} inputMode="numeric" className={field} />
        </div>
      </div>
      <div>
        <label htmlFor={`${id}-travel`} className={label}>
          Getting there
        </label>
        <select id={`${id}-travel`} name="travel" defaultValue={travelOptions[2]} className={field}>
          {travelOptions.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor={`${id}-experience`} className={label}>
          Diving experience
        </label>
        <select id={`${id}-experience`} name="experience" defaultValue={experienceOptions[0]} className={field}>
          {experienceOptions.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
      </div>
      <fieldset className="sm:col-span-2">
        <legend className={label}>What would you like help with? {optional}</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {helpOptions.map((o) => (
            <label
              key={o}
              className="flex min-h-11 cursor-pointer touch-manipulation items-center gap-2 rounded-full border border-line bg-white px-4 py-2 text-[0.95rem] transition-colors hover:border-reef/50 has-[:checked]:border-reef has-[:checked]:bg-shallow has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-lagoon"
            >
              <input type="checkbox" name="help" value={o} className="size-4 accent-reef" />
              {o}
            </label>
          ))}
        </div>
      </fieldset>
      <div className="sm:col-span-2">
        <label htmlFor={`${id}-notes`} className={label}>
          Anything else? {optional}
        </label>
        <textarea id={`${id}-notes`} name="notes" rows={3} className={field} />
      </div>
      <div className="sm:col-span-2">
        <button type="submit" className={buttonClass("whatsapp", "lg", "w-full sm:w-auto")}>
          <WhatsAppIcon className="size-5" />
          Send my plan on WhatsApp
        </button>
        <p className="mt-3 text-sm text-muted">Opens WhatsApp with your plan filled in, ready to send to our team.</p>
      </div>
    </form>
  );
}
