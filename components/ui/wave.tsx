/** Soft wave divider. Colour comes from `currentColor` (set via a text-* class). */
export function Wave({ className = "", flip = false }: { className?: string; flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 1440 80"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`block h-12 w-full md:h-20 ${flip ? "rotate-180" : ""} ${className}`}
    >
      <path
        fill="currentColor"
        d="M0 48c120-22 240-33 360-26s240 33 360 33 240-26 360-33 240 4 360 26v32H0Z"
      />
    </svg>
  );
}
