"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from "react";
import { withViewTransition } from "@/lib/view-transition";
import { animate, LazyMotion, domAnimation, m, useMotionValue, useTransform } from "motion/react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

export type LightboxPhoto = { src: string; alt: string };

/** Apple's momentum projection: where a flick would come to rest (decelerationRate ≈ 0.998). */
function project(velocity: number, rate = 0.998) {
  return ((velocity / 1000) * rate) / (1 - rate);
}

/** Apple-style rubber band: the further past the edge, the less the photo follows. */
function rubberband(overshoot: number, dimension: number, constant = 0.55) {
  return (overshoot * dimension * constant) / (dimension + constant * Math.abs(overshoot));
}

const reduceMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Photo viewer shared by the gallery and package pages, following Apple's fluid-interface rules:
 * - it grows out of the tapped thumbnail and shrinks back into it (view transition morph);
 * - the photo tracks the finger 1:1, a flick is projected forward with momentum to decide
 *   next/previous, and the release velocity is handed to the spring so there's no seam;
 * - the first and last photos rubber-band instead of stopping dead;
 * - everything is interruptible: springs always start from the photo's current position.
 *
 * `useLightbox` gives galleries an `open(index, thumbEl)` to call from their thumbnails.
 */
export function useLightbox(photos: LightboxPhoto[]) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const thumbs = useRef<(HTMLElement | null)[]>([]);
  const [index, setIndex] = useState<number | null>(null);

  const setThumbName = (i: number | null, on: boolean) => {
    const el = i === null ? null : thumbs.current[i];
    if (el) el.style.viewTransitionName = on ? "lightbox-photo" : "";
  };

  const open = useCallback((i: number) => {
    setThumbName(i, true);
    void withViewTransition(() => {
      setThumbName(i, false); // the dialog photo takes the name in the new state
      setIndex(i);
      dialogRef.current?.showModal();
    });
  }, []);

  const close = useCallback(() => {
    const i = index;
    void withViewTransition(() => {
      dialogRef.current?.close();
      setIndex(null);
      setThumbName(i, true);
    }).then(() => {
      setThumbName(i, false);
      if (i !== null) thumbs.current[i]?.focus();
    });
  }, [index]);

  const registerThumb = (i: number) => (el: HTMLElement | null) => {
    thumbs.current[i] = el;
  };

  const viewer = (
    <LightboxDialog dialogRef={dialogRef} photos={photos} index={index} setIndex={setIndex} onClose={close} />
  );

  return { open, registerThumb, viewer };
}

function LightboxDialog({
  dialogRef,
  photos,
  index,
  setIndex,
  onClose,
}: {
  dialogRef: React.RefObject<HTMLDialogElement | null>;
  photos: LightboxPhoto[];
  index: number | null;
  setIndex: (i: number) => void;
  onClose: () => void;
}) {
  const stageRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  // Large moving objects turn semi-transparent while they travel.
  const opacity = useTransform(x, (v) => 1 - Math.min(Math.abs(v) / (stageRef.current?.clientWidth || 1000), 1) * 0.5);

  // Esc closes through our animated close (the dialog's own cancel would skip it).
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const onCancel = (e: Event) => {
      e.preventDefault();
      onClose();
    };
    dialog.addEventListener("cancel", onCancel);
    return () => dialog.removeEventListener("cancel", onCancel);
  }, [dialogRef, onClose]);

  const go = useCallback(
    (dir: 1 | -1, velocity = 0) => {
      if (index === null) return;
      const next = index + dir;
      const w = stageRef.current?.clientWidth ?? window.innerWidth;
      if (next < 0 || next >= photos.length) {
        // Nothing there: spring back home, keeping the gesture's momentum (a little bounce).
        animate(x, 0, { type: "spring", velocity, bounce: 0.2, visualDuration: 0.35 });
        return;
      }
      setIndex(next);
      if (reduceMotion()) {
        x.set(0);
        return;
      }
      // The next photo continues from where the current one is (dragged offset + one stage width),
      // then springs home carrying the finger's velocity. Nothing waits, so it can be grabbed again at once.
      x.set(x.get() + dir * w);
      animate(x, 0, { type: "spring", velocity, bounce: 0, visualDuration: 0.38 });
    },
    [index, photos.length, setIndex, x],
  );

  // Direct manipulation with Pointer Events: capture the pointer, track 1:1 from where it was grabbed,
  // keep a short position history for release velocity, then hand that velocity to the spring.
  const gesture = useRef<{
    id: number;
    startX: number;
    startY: number;
    base: number;
    axis: "x" | "y" | null;
    history: { t: number; x: number }[];
  } | null>(null);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    x.stop(); // interruptible: grab the photo mid-flight, from where it is on screen
    try {
      e.currentTarget.setPointerCapture(e.pointerId); // keep tracking even if the finger leaves the photo
    } catch {
      /* pointer already released */
    }
    gesture.current = {
      id: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      base: x.get(),
      axis: null,
      history: [{ t: e.timeStamp, x: e.clientX }],
    };
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const g = gesture.current;
    if (!g || g.id !== e.pointerId) return;
    const dx = e.clientX - g.startX;
    const dy = e.clientY - g.startY;
    // Small hysteresis before committing to a direction, so vertical intent isn't hijacked.
    if (!g.axis) {
      if (Math.hypot(dx, dy) < 8) return;
      g.axis = Math.abs(dx) > Math.abs(dy) ? "x" : "y";
    }
    if (g.axis !== "x") return;
    const w = stageRef.current?.clientWidth ?? window.innerWidth;
    const raw = g.base + dx;
    const pastEdge = (raw > 0 && index === 0) || (raw < 0 && index === photos.length - 1);
    x.set(pastEdge ? rubberband(raw, w) : raw); // 1:1 tracking, soft resistance at either end
    g.history.push({ t: e.timeStamp, x: e.clientX });
    if (g.history.length > 6) g.history.shift();
  };

  const endGesture = (e: React.PointerEvent<HTMLDivElement>) => {
    const g = gesture.current;
    if (!g || g.id !== e.pointerId) return;
    gesture.current = null;
    if (g.axis !== "x") return;
    // Velocity (px/s) from the last ~100 ms of movement.
    const last = g.history[g.history.length - 1];
    const first = g.history.find((p) => last.t - p.t <= 100) ?? g.history[0];
    const dt = Math.max(last.t - first.t, 1);
    const velocity = ((last.x - first.x) / dt) * 1000;
    const w = stageRef.current?.clientWidth ?? window.innerWidth;
    // Decide from where the flick is going, not where the finger let go.
    const projected = x.get() + project(velocity);
    if (projected < -w / 3) go(1, velocity);
    else if (projected > w / 3) go(-1, velocity);
    else animate(x, 0, { type: "spring", velocity, bounce: 0.2, visualDuration: 0.35 });
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDialogElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      go(1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      go(-1);
    }
  };

  const current = index === null ? null : photos[index];
  const atStart = index === 0;
  const atEnd = index === photos.length - 1;
  const navBtn =
    "absolute top-1/2 z-10 grid size-12 -translate-y-1/2 touch-manipulation place-items-center rounded-full bg-white/10 text-white backdrop-blur-md transition-[background-color,transform,opacity] duration-150 hover:bg-white/25 active:scale-90 disabled:pointer-events-none disabled:opacity-30";

  return (
    <dialog
      ref={dialogRef}
      onKeyDown={onKeyDown}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      aria-label="Photo viewer"
      className="lightbox m-0 h-dvh max-h-none w-screen max-w-none overflow-hidden bg-abyss/90 p-0 text-white backdrop-blur-xl backdrop:bg-transparent"
    >
      {current && index !== null && (
        <LazyMotion features={domAnimation} strict>
          <div className="relative flex h-full flex-col">
            <div className="flex items-center justify-between gap-4 px-4 py-3 sm:px-6">
              <p className="text-sm tabular-nums text-white/75" aria-live="polite">
                {index + 1} / {photos.length}
              </p>
              <button
                type="button"
                onClick={onClose}
                autoFocus
                className="grid size-11 touch-manipulation place-items-center rounded-full bg-white/10 transition-transform duration-100 hover:bg-white/20 active:scale-90"
              >
                <X className="size-5" aria-hidden="true" />
                <span className="sr-only">Close photo viewer</span>
              </button>
            </div>

            <figure className="relative mx-2 mb-4 flex min-h-0 flex-1 flex-col sm:mx-16">
              <div ref={stageRef} className="relative min-h-0 flex-1 overflow-hidden">
                <m.div
                  className="absolute inset-0 cursor-grab touch-pan-y active:cursor-grabbing"
                  style={{ x, opacity }}
                  onPointerDown={onPointerDown}
                  onPointerMove={onPointerMove}
                  onPointerUp={endGesture}
                  onPointerCancel={endGesture}
                >
                  <div className="absolute inset-0" style={{ viewTransitionName: "lightbox-photo" }}>
                    <Image
                      key={current.src}
                      src={current.src}
                      alt={current.alt}
                      fill
                      sizes="100vw"
                      draggable={false}
                      className="pointer-events-none select-none object-contain"
                    />
                  </div>
                </m.div>
              </div>
              <figcaption className="pt-3 text-center text-sm text-white/80">{current.alt}</figcaption>
            </figure>

            {photos.length > 1 && (
              <>
                <button type="button" onClick={() => go(-1)} disabled={atStart} className={`${navBtn} left-2 sm:left-4`}>
                  <ChevronLeft className="size-6" aria-hidden="true" />
                  <span className="sr-only">Previous photo</span>
                </button>
                <button type="button" onClick={() => go(1)} disabled={atEnd} className={`${navBtn} right-2 sm:right-4`}>
                  <ChevronRight className="size-6" aria-hidden="true" />
                  <span className="sr-only">Next photo</span>
                </button>
              </>
            )}
          </div>
        </LazyMotion>
      )}
    </dialog>
  );
}
