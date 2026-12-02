"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ChevronDown, Menu, Phone, X } from "lucide-react";
import { mainNav, site, telLink, whatsappLink } from "@/lib/site";
import { buttonClass } from "@/components/ui/button";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  // Label of the open desktop submenu, if any.
  const [submenu, setSubmenu] = useState<string | null>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu after navigating (state adjusted during render, not in an effect).
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
    setSubmenu(null);
  }

  // Close the desktop submenu on a tap or click anywhere outside it.
  useEffect(() => {
    if (!submenu) return;
    const onPointerDown = (e: PointerEvent) => {
      if (!(e.target as Element).closest?.("[data-submenu]")) setSubmenu(null);
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [submenu]);

  // While the mobile menu is open: lock page scroll, move focus into the menu,
  // and let Escape close it (returning focus to the toggle).
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    menuRef.current?.querySelector<HTMLAnchorElement>("a")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header
      style={{ viewTransitionName: "site-header" }}
      data-glass={scrolled || open ? "" : undefined}
      className="header-material fixed inset-x-0 top-0 z-50"
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:rounded-md focus:bg-sun focus:text-white focus:px-4 focus:py-2"
      >
        Skip to content
      </a>
      <div className="container-page flex h-[4.5rem] items-center justify-between gap-6">
        <Link href="/" className="flex shrink-0 items-center" aria-label={`${site.name} home`}>
          <Image src="/images/logox2.png" alt="" width={112} height={50} preload className="h-11 w-auto" />
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {mainNav.map((item) =>
              item.children ? (
                <li
                  key={item.label}
                  data-submenu
                  className="relative"
                  // Hover opens it for mouse users only; touch taps go through the button's click toggle.
                  onPointerEnter={(e) => e.pointerType === "mouse" && setSubmenu(item.label)}
                  onPointerLeave={(e) => e.pointerType === "mouse" && setSubmenu(null)}
                  onBlur={(e) => {
                    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setSubmenu(null);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Escape" && submenu === item.label) {
                      setSubmenu(null);
                      (e.currentTarget.querySelector("button") as HTMLButtonElement | null)?.focus();
                    }
                  }}
                >
                  <button
                    type="button"
                    className={`flex items-center gap-1 rounded-full px-4 py-2 text-[0.95rem] font-medium text-white/85 transition-colors hover:text-white ${
                      item.children.some((c) => isActive(c.href)) ? "text-white" : ""
                    }`}
                    aria-expanded={submenu === item.label}
                    aria-controls={`submenu-${item.label}`}
                    onClick={() => setSubmenu((s) => (s === item.label ? null : item.label))}
                  >
                    {item.label}
                    <ChevronDown
                      className={`size-4 transition-transform ${submenu === item.label ? "rotate-180" : ""}`}
                      aria-hidden="true"
                    />
                  </button>
                  <ul
                    id={`submenu-${item.label}`}
                    data-open={submenu === item.label ? "" : undefined}
                    className="menu-material absolute left-1/2 top-[calc(100%+0.5rem)] w-56 -translate-x-1/2 rounded-2xl p-2"
                  >
                    {item.children.map((child) => (
                      <li key={child.href}>
                        <Link
                          href={child.href}
                          className={`block rounded-xl px-4 py-2.5 text-[0.95rem] text-ink transition-[background-color,transform] duration-150 hover:bg-mist active:scale-[0.98] ${
                            isActive(child.href) ? "font-semibold text-reef" : ""
                          }`}
                        >
                          {child.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </li>
              ) : (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className={`rounded-full px-4 py-2 text-[0.95rem] font-medium transition-colors ${
                      isActive(item.href) ? "bg-white/12 text-white" : "text-white/85 hover:text-white"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a href={telLink} className="flex items-center gap-2 text-sm font-medium text-white/85 hover:text-white">
            <Phone className="size-4" aria-hidden="true" />
            {site.phoneDisplay}
          </a>
          <a
            href={whatsappLink("Hi Lak Sea! I'd like to plan a dive trip.")}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonClass("sun", "md", "h-10")}
          >
            Book a dive
          </a>
        </div>

        <button
          ref={toggleRef}
          type="button"
          className="grid size-11 place-items-center rounded-full text-white lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </div>

      <div
        ref={menuRef}
        id="mobile-menu"
        data-open={open ? "" : undefined}
        inert={!open}
        aria-hidden={!open}
        className="mobile-sheet absolute inset-x-0 top-full h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-white/10 bg-abyss lg:hidden"
      >
        <nav aria-label="Mobile" className="container-page py-6">
          <ul className="space-y-1">
            {mainNav.flatMap((item) => item.children ?? [item]).map((item, i) => (
              <li key={item.href} className="sheet-item" style={{ "--i": i } as CSSProperties}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={`block rounded-xl px-4 py-3 text-lg ${
                    isActive(item.href) ? "bg-white/10 font-semibold text-white" : "text-white/80"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="sheet-item mt-8 grid gap-3" style={{ "--i": 9 } as CSSProperties}>
            <a
              href={whatsappLink("Hi Lak Sea! I'd like to plan a dive trip.")}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonClass("sun", "lg")}
            >
              Book a dive on WhatsApp
            </a>
            <a href={telLink} className={buttonClass("ghost-light", "lg")}>
              Call {site.phoneDisplay}
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
