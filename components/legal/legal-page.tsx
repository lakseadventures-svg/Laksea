import Link from "next/link";
import { ChevronDown, Mail } from "lucide-react";
import { PageHero } from "@/components/ui/page-hero";
import { ButtonLink } from "@/components/ui/button";
import { JsonLd } from "@/components/ui/json-ld";
import { WhatsAppIcon } from "@/components/icons";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { legalNav, mailLink, site, telLink, whatsappLink } from "@/lib/site";
import type { LegalBlock, LegalDoc } from "@/lib/content/legal/types";

export function legalMetadata(doc: LegalDoc) {
  return pageMetadata({ title: doc.metaTitle, description: doc.description, path: doc.path, absoluteTitle: true });
}

function formatDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
  ];
  return `${d} ${months[m - 1]} ${y}`;
}

function Block({ block }: { block: LegalBlock }) {
  switch (block.type) {
    case "p":
      return (
        <p>
          {block.lead && <strong>{block.lead} </strong>}
          {block.text}
        </p>
      );
    case "h3":
      return <h3>{block.text}</h3>;
    case "ul":
      return (
        <ul>
          {block.items.map((item) =>
            typeof item === "string" ? (
              <li key={item}>{item}</li>
            ) : (
              <li key={item.lead}>
                <strong>{item.lead}</strong> {item.text}
              </li>
            ),
          )}
        </ul>
      );
    case "note":
      return (
        <p className="rounded-xl border-l-4 border-lagoon bg-shallow/60 px-5 py-4">
          <strong>{block.lead}</strong> {block.text}
        </p>
      );
    case "terms":
      return (
        <dl className="grid border-t border-line sm:grid-cols-2 sm:gap-x-8">
          {block.items.map((t) => (
            <div key={t.term} className="border-b border-line py-4">
              <dt className="font-display font-semibold text-deep">{t.term}</dt>
              <dd className="mt-1 text-[0.97rem] text-muted">{t.text}</dd>
            </div>
          ))}
        </dl>
      );
    case "contact":
      return (
        <address className="break-words rounded-[var(--radius-card)] border border-line bg-white px-5 py-5 not-italic sm:px-6">
          <strong className="block">{block.heading}</strong>
          <span className="mt-1 block text-muted">
            Agatti Island, Union Territory of Lakshadweep, India {site.address.postalCode}
          </span>
          <span className="mt-3 block">
            Email: <a href={mailLink}>{site.email}</a>
          </span>
          <span className="mt-1 block">
            {block.phoneLabel ?? "Phone"}: <a href={telLink}>{site.phoneDisplay}</a>
          </span>
          {!block.phoneLabel && (
            <span className="mt-1 block">
              WhatsApp:{" "}
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">
                {site.phoneDisplay}
              </a>
            </span>
          )}
        </address>
      );
  }
}

/** Shared layout for the privacy, terms and GDPR pages. */
export function LegalPage({ doc, heroImage = "/images/lakshadweep_island_shoreline.jpg" }: { doc: LegalDoc; heroImage?: string }) {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: doc.title, path: doc.path },
  ];
  const webPageJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: doc.metaTitle,
    url: `${site.url}${doc.path}`,
    description: doc.schemaDescription,
    inLanguage: "en",
    dateModified: doc.dateModified,
    publisher: { "@id": `${site.url}/#organization` },
  };

  return (
    <>
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <JsonLd data={webPageJsonLd} />
      <PageHero title={doc.title} intro={doc.intro} image={heroImage} crumbs={crumbs} size="sm" />

      <div className="bg-foam pb-20 pt-10 md:pb-28 md:pt-16">
        <div className="container-page grid gap-8 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-20">
          <aside className="lg:sticky lg:top-28 lg:self-start">
            {/* Phones: a collapsed contents list so the text starts right away */}
            <details className="group rounded-[var(--radius-card)] border border-line bg-white lg:hidden">
              <summary className="flex min-h-12 cursor-pointer touch-manipulation list-none items-center justify-between gap-3 px-5 py-3 font-display font-semibold text-deep focus-visible:rounded-[var(--radius-card)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lagoon [&::-webkit-details-marker]:hidden">
                On this page
                <ChevronDown
                  className="size-5 text-reef transition-transform duration-200 group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <nav aria-label="On this page" className="border-t border-line px-5 pb-4 pt-3">
                <ol className="space-y-0.5 text-[0.95rem]">
                  {doc.sections.map((s) => (
                    <li key={s.id}>
                      <a
                        href={`#${s.id}`}
                        className="block py-2 text-muted transition-colors hover:text-reef focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lagoon"
                      >
                        {s.nav}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            </details>

            {/* Desktop: a quiet sticky contents list with a hairline rule */}
            <nav aria-label="On this page" className="hidden border-l border-line pl-5 lg:block">
              <h2 className="text-base text-deep">On this page</h2>
              <ol className="mt-3 space-y-1 text-[0.95rem]">
                {doc.sections.map((s) => (
                  <li key={s.id}>
                    <a
                      href={`#${s.id}`}
                      className="block py-0.5 text-muted transition-colors hover:text-reef focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lagoon"
                    >
                      {s.nav}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
            <div className="mt-8 hidden border-l border-line pl-5 lg:block">
              <h2 className="text-base text-deep">{doc.help.title}</h2>
              <p className="mt-1.5 text-sm text-muted">{doc.help.text}</p>
              {doc.help.action === "whatsapp" ? (
                <ButtonLink href={whatsappLink()} variant="whatsapp" className="mt-4">
                  <WhatsAppIcon className="size-5" />
                  Chat on WhatsApp
                </ButtonLink>
              ) : (
                <ButtonLink href={mailLink} variant="outline" className="mt-4">
                  <Mail className="size-4" aria-hidden="true" />
                  Email us
                </ButtonLink>
              )}
            </div>
          </aside>

          <article className="prose-sea min-w-0 break-words">
            <p className="text-sm text-muted">Last updated {formatDate(doc.dateModified)}</p>
            {doc.preamble?.map((b, i) => <Block key={`pre-${i}`} block={b} />)}
            {doc.sections.map((s) => (
              <section key={s.id} id={s.id} aria-labelledby={`${s.id}-heading`} className="scroll-mt-28 [&>*+*]:mt-[1.1em]">
                <h2 id={`${s.id}-heading`}>{s.title}</h2>
                {s.blocks.map((b, i) => (
                  <Block key={i} block={b} />
                ))}
              </section>
            ))}
            <p className="border-t border-line pt-6 text-sm text-muted">
              Related:{" "}
              {legalNav
                .filter((l) => l.href !== doc.path)
                .map((l, i) => (
                  <span key={l.href}>
                    {i > 0 && " · "}
                    <Link href={l.href}>{l.label}</Link>
                  </span>
                ))}
            </p>
          </article>
        </div>
      </div>
    </>
  );
}
