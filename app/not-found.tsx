import Link from "next/link";
import { ButtonLink } from "@/components/ui/button";
import { Wave } from "@/components/ui/wave";

export const metadata = {
  title: "Page not found",
  robots: { index: false },
};

const suggestions = [
  { label: "PADI courses", href: "/courses" },
  { label: "Holiday packages", href: "/packages" },
  { label: "Diving guides", href: "/blog" },
  { label: "Contact us", href: "/contact-lak-sea-adventures" },
];

export default function NotFound() {
  return (
    <section className="relative isolate overflow-hidden bg-abyss pb-32 pt-40 text-white">
      <div className="container-page max-w-2xl">
        <p className="font-display text-7xl font-semibold text-lagoon">404</p>
        <h1 className="mt-4 text-[clamp(2rem,4vw,3rem)]">This page has drifted off the reef</h1>
        <p className="mt-4 text-lg text-white/75">
          The link may be old or mistyped. Try one of these instead, or head back to the home page.
        </p>
        <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
          {suggestions.map((s) => (
            <li key={s.href}>
              <Link href={s.href} className="text-white underline decoration-lagoon underline-offset-4 hover:text-lagoon">
                {s.label}
              </Link>
            </li>
          ))}
        </ul>
        <ButtonLink href="/" variant="sun" size="lg" className="mt-10">
          Go to the home page
        </ButtonLink>
      </div>
      <Wave className="absolute inset-x-0 -bottom-px text-foam" />
    </section>
  );
}
