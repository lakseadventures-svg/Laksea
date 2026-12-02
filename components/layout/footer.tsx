import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { footerNav, legalNav, mailLink, site, telLink } from "@/lib/site";
import { FacebookIcon, InstagramIcon, YouTubeIcon } from "@/components/icons";
import { Wave } from "@/components/ui/wave";

const socials = [
  { href: site.social.instagram, label: "Instagram", Icon: InstagramIcon },
  { href: site.social.facebook, label: "Facebook", Icon: FacebookIcon },
  { href: site.social.youtube, label: "YouTube", Icon: YouTubeIcon },
];

// Rendered at build time; each deploy refreshes it.
function CopyrightYear() {
  return <>{new Date().getFullYear()}</>;
}

export function Footer() {
  return (
    <footer className="relative bg-abyss text-white/75">
      <Wave className="absolute inset-x-0 -top-px text-foam" flip />
      <div className="container-page grid gap-12 pb-10 pt-28 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div className="max-w-sm">
          <Image src="/images/logox2.png" alt={site.name} width={140} height={63} className="h-14 w-auto" />
          <p className="mt-5 text-[0.95rem] leading-relaxed">
            Lakshadweep&apos;s PADI Dive Resort on Agatti Island. Scuba diving, PADI courses, island homestays,
            resort stays and tailored ocean trips.
          </p>
          <ul className="mt-6 space-y-3 text-[0.95rem]">
            <li className="flex gap-3">
              <MapPin className="mt-1 size-4 shrink-0 text-lagoon" aria-hidden="true" />
              {site.address.display}
            </li>
            <li>
              <a href={telLink} className="flex gap-3 hover:text-white">
                <Phone className="mt-1 size-4 shrink-0 text-lagoon" aria-hidden="true" />
                {site.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={mailLink} className="flex gap-3 break-all hover:text-white">
                <Mail className="mt-1 size-4 shrink-0 text-lagoon" aria-hidden="true" />
                {site.email}
              </a>
            </li>
          </ul>
          <ul className="mt-6 flex gap-2">
            {socials.map(({ href, label, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${site.name} on ${label}`}
                  className="grid size-10 place-items-center rounded-full bg-white/8 text-white transition-colors hover:bg-lagoon"
                >
                  <Icon className="size-[1.1rem]" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        {footerNav.map((group) => (
          <nav key={group.title} aria-label={group.title}>
            <h2 className="font-sans text-sm font-semibold text-white">{group.title}</h2>
            <ul className="mt-4 space-y-2.5 text-[0.95rem]">
              {group.links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-3 py-6 text-sm text-white/55 md:flex-row md:items-center md:justify-between">
          <p>
            © <CopyrightYear /> {site.name}. PADI Dive Resort, Agatti Island.
          </p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {legalNav.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
