import type { ReactNode } from "react";

type Tone = "foam" | "white" | "shallow" | "deep" | "abyss";

const tones: Record<Tone, string> = {
  foam: "bg-foam text-ink",
  white: "bg-white text-ink",
  shallow: "bg-mist text-ink",
  deep: "bg-deep text-white",
  abyss: "bg-abyss text-white",
};

/** Page section with consistent vertical rhythm. */
export function Section({
  children,
  tone = "foam",
  className = "",
  id,
  labelledBy,
}: {
  children: ReactNode;
  tone?: Tone;
  className?: string;
  id?: string;
  labelledBy?: string;
}) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={`py-20 md:py-28 ${tones[tone]} ${className}`}>
      <div className="container-page">{children}</div>
    </section>
  );
}

/** Section heading with optional intro. Keep `id` in sync with Section's labelledBy. */
export function SectionHeading({
  id,
  title,
  intro,
  align = "left",
  light = false,
}: {
  id?: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: "left" | "center";
  light?: boolean;
}) {
  return (
    <div className={`reveal-heading mb-12 max-w-2xl ${align === "center" ? "mx-auto text-center" : ""}`}>
      <h2 id={id} className={`text-[clamp(1.9rem,3.6vw,2.9rem)] ${light ? "text-white" : "text-deep"}`}>
        {title}
      </h2>
      {intro && <div className={`mt-4 text-lg ${light ? "text-white/75" : "text-muted"}`}>{intro}</div>}
    </div>
  );
}
