"use client";

import dynamic from "next/dynamic";
import { useSyncExternalStore } from "react";

// The gauge (and the motion library it uses) is fetched only on wide screens.
const DepthGauge = dynamic(() => import("./depth-gauge").then((m) => m.DepthGauge), { ssr: false });

// 1536px+: only where the page margin is wide enough that the gauge never sits over content.
const QUERY = "(min-width: 1536px) and (prefers-reduced-motion: no-preference)";

function subscribe(onChange: () => void) {
  const mq = window.matchMedia(QUERY);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

export function DepthGaugeLoader() {
  const wide = useSyncExternalStore(
    subscribe,
    () => window.matchMedia(QUERY).matches,
    () => false,
  );
  return wide ? <DepthGauge /> : null;
}
