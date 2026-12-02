"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import type Lenis from "lenis";
import "lenis/dist/lenis.css";

/**
 * Inertia smooth scrolling for mouse and trackpad (Lenis). Touch keeps native
 * scrolling, and visitors who prefer reduced motion get native scrolling too.
 * Lenis is imported lazily so it never sits on the critical path.
 */
export function SmoothScroll() {
  const lenisRef = useRef<Lenis | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    let cancelled = false;

    import("lenis").then(({ default: LenisCtor }) => {
      if (cancelled) return;
      lenisRef.current = new LenisCtor({
        autoRaf: true,
        lerp: 0.1, // standard inertia: smooth but never laggy behind the wheel
        wheelMultiplier: 1,
        // Offset in-page anchor jumps by the fixed header height.
        anchors: { offset: -88 },
        stopInertiaOnNavigate: true,
        // Let open dialogs (photo viewers) and the mobile menu scroll natively.
        prevent: (node) => !!node.closest("dialog, #mobile-menu"),
      });
    });

    return () => {
      cancelled = true;
      lenisRef.current?.destroy();
      lenisRef.current = null;
    };
  }, []);

  // A new page starts at the top instantly, instead of gliding there from the previous page's position.
  // In-page anchors (#section) are left alone so Lenis can scroll to them.
  useEffect(() => {
    if (!window.location.hash) lenisRef.current?.scrollTo(0, { immediate: true, force: true });
  }, [pathname]);

  return null;
}
