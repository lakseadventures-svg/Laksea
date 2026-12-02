"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Mail, MessageCircle, Phone, X } from "lucide-react";
import { mailLink, telLink, whatsappLink } from "@/lib/site";
import { WhatsAppIcon } from "@/components/icons";

const actions = [
  { href: whatsappLink("Hi Lak Sea! I have a question about diving."), label: "WhatsApp", Icon: WhatsAppIcon, cls: "bg-[#1fae55]", external: true },
  { href: telLink, label: "Call", Icon: Phone, cls: "bg-reef", external: false },
  { href: mailLink, label: "Email", Icon: Mail, cls: "bg-deep", external: false },
];

export function FloatingContact() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
    };
  }, [open]);

  return (
    <div ref={ref} className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3 print:hidden">
      <ul
        id="quick-contact"
        data-open={open ? "" : undefined}
        inert={!open}
        aria-hidden={!open}
        className="quick-actions pointer-events-none flex flex-col items-end gap-2.5 data-[open]:pointer-events-auto"
      >
        {actions.map(({ href, label, Icon, cls, external }, i) => (
          <li key={label} style={{ "--i": actions.length - 1 - i } as CSSProperties}>
            <a
              href={href}
              {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className={`flex touch-manipulation items-center gap-3 rounded-full py-2 pl-4 pr-2 text-sm font-semibold text-white shadow-lg transition-transform duration-100 active:scale-[0.96] ${cls}`}
            >
              {label}
              <span className="grid size-9 place-items-center rounded-full bg-white/15">
                <Icon className="size-[1.1rem]" />
              </span>
            </a>
          </li>
        ))}
      </ul>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="quick-contact"
        aria-label={open ? "Close contact options" : "Contact us"}
        className="grid size-14 place-items-center rounded-full bg-deep text-white shadow-[0_10px_30px_-8px_rgb(6_27_49/0.7)] ring-4 ring-white/70 transition-transform duration-200 ease-out hover:scale-105 active:scale-95 active:duration-100"
      >
        <span className="relative grid size-6 place-items-center">
          <MessageCircle className={`absolute size-6 transition-[transform,opacity] duration-300 ease-[var(--ease-out-soft)] ${open ? "rotate-90 scale-50 opacity-0" : ""}`} />
          <X className={`absolute size-6 transition-[transform,opacity] duration-300 ease-[var(--ease-out-soft)] ${open ? "" : "-rotate-90 scale-50 opacity-0"}`} />
        </span>
      </button>
    </div>
  );
}
