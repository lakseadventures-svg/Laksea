import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { Wave } from "@/components/ui/wave";
import { Caustics } from "@/components/motion/caustics";
import { HeroVideo } from "./hero-video";

/**
 * Full-screen dark hero for the home-style landing pages.
 * The still image is the LCP element; the optional video fades in over it on wider screens.
 */
export function HomeHero({
  title,
  kicker,
  intro,
  image,
  imageAlt,
  video,
  actions,
  facts,
  waveClass = "text-foam",
}: {
  title: ReactNode;
  kicker?: ReactNode;
  intro: ReactNode;
  image: string;
  imageAlt: string;
  video?: string;
  actions: ReactNode;
  facts?: { value: string; label: string }[];
  waveClass?: string;
}) {
  return (
    <section className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-abyss text-white">
      <Image src={image} alt={imageAlt} fill preload sizes="100vw" className="hero-drift -z-20 object-cover object-center" />
      {video && <HeroVideo src={video} />}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(6_27_49/0.75)_0%,rgb(6_27_49/0.25)_35%,rgb(6_27_49/0.55)_65%,rgb(6_27_49/0.95)_100%)]"
      />
      <Caustics className="-z-10" intensity={0.22} />

      <div className="container-page flex flex-1 flex-col justify-end pb-28 pt-32 md:pb-36">
        {kicker && <div className="hero-rise mb-5 text-base font-medium text-shallow md:text-lg">{kicker}</div>}
        <h1 style={{ "--rise-delay": "80ms" } as CSSProperties} className="hero-rise max-w-[16ch] text-[clamp(2.6rem,7.4vw,6rem)] leading-[1.02] tracking-[-0.03em] [text-shadow:0_2px_30px_rgb(6_27_49/0.45)]">
          {title}
        </h1>
        <div style={{ "--rise-delay": "180ms" } as CSSProperties} className="hero-rise mt-6 max-w-xl text-lg text-white/85 md:text-xl">{intro}</div>
        <div style={{ "--rise-delay": "280ms" } as CSSProperties} className="hero-rise mt-9 flex flex-wrap gap-3">{actions}</div>

        {facts && facts.length > 0 && (
          <dl style={{ "--rise-delay": "380ms" } as CSSProperties} className="hero-rise mt-14 grid max-w-4xl grid-cols-2 gap-x-6 gap-y-5 border-t border-white/20 pt-6 sm:grid-cols-4">
            {facts.map((f) => (
              <div key={f.label} className="flex flex-col-reverse">
                <dt className="mt-1 text-sm text-white/70">{f.label}</dt>
                <dd className="font-display text-2xl font-semibold text-white md:text-3xl">{f.value}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
      <Wave className={`wave-sway absolute inset-x-0 -bottom-px ${waveClass}`} />
    </section>
  );
}
