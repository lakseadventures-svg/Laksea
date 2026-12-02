"use client";

import { LazyMotion, domAnimation, m, useScroll, useSpring, useTransform } from "motion/react";

/** 40 m is the PADI recreational depth limit, so a full page scroll "reaches" it. */
const MAX_DEPTH = 40;
const ticks = [0, 10, 20, 30, 40];

/**
 * A dive computer's depth readout for the page: as you scroll, the marker
 * descends and the reading counts down to 40 m, the water colour darkening with it.
 * Decorative (aria-hidden), large screens only.
 */
export function DepthGauge() {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 26, mass: 0.4 });
  // Transforms only (no top/height changes), so scrolling never triggers layout.
  const TRACK = 192; // h-48 in px
  const markerY = useTransform(progress, [0, 1], [0, TRACK]);
  const depth = useTransform(progress, (p) => `${Math.round(p * MAX_DEPTH)} m`);
  const fill = useTransform(progress, [0, 1], ["#14b3c7", "#0a2c4c"]);
  const opacity = useTransform(scrollYProgress, [0, 0.03], [0, 1]);

  return (
    <LazyMotion features={domAnimation} strict>
      <m.div
        aria-hidden="true"
        style={{ opacity }}
        className="pointer-events-none fixed right-5 top-1/2 z-30 hidden -translate-y-1/2 select-none 2xl:block print:hidden"
      >
        <div className="relative h-48 w-10">
          {/* Track */}
          <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-reef/25" />
          {/* Filled water column */}
          <m.div
            className="absolute left-1/2 top-0 h-full w-[3px] origin-top -translate-x-1/2 rounded-full"
            style={{ scaleY: progress, backgroundColor: fill }}
          />
          {ticks.map((t) => (
            <span
              key={t}
              className="absolute left-1/2 h-px w-2.5 -translate-x-1/2 bg-reef/40"
              style={{ top: `${(t / MAX_DEPTH) * 100}%` }}
            />
          ))}
          {/* Marker + reading */}
          <m.div className="absolute left-1/2 top-0 h-0 w-0" style={{ y: markerY }}>
            <div className="absolute left-0 top-0 flex -translate-x-1/2 -translate-y-1/2 items-center">
              <span className="size-3 rounded-full border-2 border-white bg-lagoon shadow-[0_0_0_4px_rgb(20_179_199/0.18)]" />
              <m.span className="absolute right-5 whitespace-nowrap rounded-full bg-abyss/85 px-2 py-0.5 font-display text-xs font-semibold tabular-nums text-white">
                {depth}
              </m.span>
            </div>
          </m.div>
        </div>
      </m.div>
    </LazyMotion>
  );
}
