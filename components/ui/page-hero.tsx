import Image from "next/image";
import Link from "next/link";
import { ViewTransition, type CSSProperties, type ReactNode } from "react";
import { ChevronRight } from "lucide-react";
import { Caustics } from "@/components/motion/caustics";
import { Wave } from "./wave";

type Crumb = { name: string; path: string };

/**
 * Photo-backed page header used by every inner page.
 * The last breadcrumb is the current page and is not linked.
 * `transitionName` pairs the photo with a card image on another page so it morphs on navigation.
 */
export function PageHero({
  title,
  intro,
  image,
  imageAlt = "",
  crumbs,
  children,
  size = "md",
  transitionName,
}: {
  title: string;
  intro?: ReactNode;
  image: string;
  imageAlt?: string;
  crumbs?: Crumb[];
  children?: ReactNode;
  /** sm suits text-first pages (legal); lg is for landing-style heroes. */
  size?: "sm" | "md" | "lg";
  transitionName?: string;
}) {
  const photo = (
    <div className="absolute inset-0 -z-10">
      <Image src={image} alt={imageAlt} fill preload sizes="100vw" className="hero-drift object-cover opacity-70" />
    </div>
  );

  return (
    <section className="relative isolate overflow-hidden bg-abyss text-white">
      {transitionName ? (
        <ViewTransition name={transitionName} share="morph" default="none">
          {photo}
        </ViewTransition>
      ) : (
        photo
      )}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-abyss/80 via-deep/55 to-abyss/85" />
      <Caustics className="-z-10" intensity={0.3} />
      <div
        className={`container-page flex flex-col justify-end ${
          size === "lg"
            ? "min-h-[80svh] pb-28 pt-36"
            : size === "sm"
              ? "min-h-[18rem] pb-20 pt-32 md:min-h-[22rem]"
              : "min-h-[26rem] pb-24 pt-36 md:min-h-[30rem]"
        }`}
      >
        {crumbs && crumbs.length > 1 && (
          <nav aria-label="Breadcrumb" className="hero-rise mb-5" style={{ "--rise-delay": "0ms" } as CSSProperties}>
            <ol className="flex flex-wrap items-center gap-1 text-sm text-white/70">
              {crumbs.map((c, i) => (
                <li key={c.path} className="flex items-center gap-1">
                  {i > 0 && <ChevronRight className="size-3.5" aria-hidden="true" />}
                  {i < crumbs.length - 1 ? (
                    <Link href={c.path} className="-my-2.5 inline-flex min-h-10 items-center hover:text-white">
                      {c.name}
                    </Link>
                  ) : (
                    <span aria-current="page" className="text-white">
                      {c.name}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}
        <h1
          className="hero-rise max-w-4xl text-[clamp(2.25rem,5.5vw,4.25rem)]"
          style={{ "--rise-delay": "60ms" } as CSSProperties}
        >
          {title}
        </h1>
        {intro && (
          <div
            className="hero-rise mt-5 max-w-2xl text-lg text-white/85"
            style={{ "--rise-delay": "140ms" } as CSSProperties}
          >
            {intro}
          </div>
        )}
        {children && (
          <div className="hero-rise mt-8 flex flex-wrap gap-3" style={{ "--rise-delay": "220ms" } as CSSProperties}>
            {children}
          </div>
        )}
      </div>
      <Wave className="wave-sway absolute inset-x-0 -bottom-px text-foam" />
    </section>
  );
}
