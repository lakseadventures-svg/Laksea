"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

const QUERY = "(min-width: 768px) and (prefers-reduced-motion: no-preference)";

function subscribe(onChange: () => void) {
  const mq = window.matchMedia(QUERY);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

type NetworkInfo = { saveData?: boolean; effectiveType?: string };

/** Skip the decorative video when the visitor asked to save data or is on a slow connection. */
function connectionAllowsVideo() {
  const c = (navigator as Navigator & { connection?: NetworkInfo }).connection;
  if (!c) return true;
  return !c.saveData && !/(^|-)2g$|^3g$/.test(c.effectiveType ?? "");
}

/**
 * Decorative background video layered over the hero poster image.
 * Only mounts on wider screens without reduced motion, waits until the page has
 * loaded and the browser is idle (so it never competes with the LCP image), and
 * fades in once it is playing. `src` is a base path; `.webm` and `.mp4` are served.
 */
export function HeroVideo({ src }: { src: string }) {
  const enabled = useSyncExternalStore(
    subscribe,
    () => window.matchMedia(QUERY).matches,
    () => false,
  );
  const [ready, setReady] = useState(false);
  const [playing, setPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Stop decoding frames when the hero is scrolled away or the tab is hidden; resume when back.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    let onScreen = true;
    const sync = () => {
      if (onScreen && document.visibilityState === "visible") void video.play().catch(() => {});
      else video.pause();
    };
    const io = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      sync();
    });
    io.observe(video);
    document.addEventListener("visibilitychange", sync);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, [ready]);

  useEffect(() => {
    if (!enabled || !connectionAllowsVideo()) return;
    let idleId: number | undefined;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const start = () => {
      if ("requestIdleCallback" in window) idleId = window.requestIdleCallback(() => setReady(true), { timeout: 2500 });
      else timer = setTimeout(() => setReady(true), 1200);
    };
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => {
      window.removeEventListener("load", start);
      if (idleId !== undefined) window.cancelIdleCallback(idleId);
      if (timer) clearTimeout(timer);
    };
  }, [enabled]);

  if (!enabled || !ready) return null;

  return (
    <video
      ref={videoRef}
      aria-hidden="true"
      tabIndex={-1}
      autoPlay
      muted
      loop
      playsInline
      disablePictureInPicture
      onPlaying={() => setPlaying(true)}
      className={`absolute inset-0 -z-10 size-full object-cover transition-opacity duration-1000 ${
        playing ? "opacity-100" : "opacity-0"
      }`}
    >
      <source src={`${src}.webm`} type="video/webm" />
      <source src={`${src}.mp4`} type="video/mp4" />
    </video>
  );
}
