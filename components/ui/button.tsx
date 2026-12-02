import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variant = "sun" | "deep" | "outline" | "ghost-light" | "whatsapp";
type Size = "md" | "lg";

const base =
  // Press feedback lands on pointer-down (scale 0.97 in 100ms), not on release; touch-action kills the tap delay.
  "inline-flex touch-manipulation items-center justify-center gap-2 rounded-[var(--radius-pill)] font-semibold whitespace-nowrap transition-[background-color,color,box-shadow,transform] duration-200 ease-out active:scale-[0.97] active:duration-100 disabled:opacity-60 disabled:pointer-events-none";

const variants: Record<Variant, string> = {
  sun: "btn-sheen bg-sun text-white hover:bg-sun-strong shadow-[0_8px_24px_-8px_rgb(10_120_184/0.7)]",
  deep: "bg-deep text-white hover:bg-reef",
  outline: "border border-deep/25 text-deep hover:border-deep hover:bg-deep hover:text-white",
  "ghost-light": "border border-white/40 text-white hover:bg-white hover:text-deep",
  whatsapp: "bg-[#1fae55] text-white hover:bg-[#178f45]",
};

const sizes: Record<Size, string> = {
  md: "h-11 px-5 text-[0.95rem]",
  lg: "h-13 px-7 text-base",
};

export function buttonClass(variant: Variant = "deep", size: Size = "md", extra = "") {
  return `${base} ${variants[variant]} ${sizes[size]} ${extra}`;
}

type ButtonLinkProps = Omit<ComponentProps<typeof Link>, "className"> & {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
};

/** Link styled as a button. External links (http/tel/mailto) render as <a>. */
export function ButtonLink({ variant, size, className = "", href, children, ...rest }: ButtonLinkProps) {
  const cls = buttonClass(variant, size, className);
  const h = typeof href === "string" ? href : "";
  if (/^(https?:|tel:|mailto:)/.test(h)) {
    const external = h.startsWith("http");
    return (
      <a
        href={h}
        className={cls}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} {...rest}>
      {children}
    </Link>
  );
}
