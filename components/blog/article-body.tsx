import Image from "next/image";
import type { ReactNode } from "react";
import type { Block } from "@/lib/content/articles";
import { whatsappLink } from "@/lib/site";
import { ButtonLink } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/icons";
import { RichText } from "./rich-text";

const PROSE_TYPES = new Set<Block["type"]>(["h2", "h3", "p", "ul", "ol"]);
const IMG_SIZES = "(min-width: 1024px) 44rem, 100vw";
const BLEED = "-mx-5 sm:mx-0";

/**
 * Body photo. Landscape and square images fill the reading column (and run edge to edge on phones);
 * square AI renders crop to a landscape frame. Portraits (people, certificates) are never cropped,
 * so they keep a narrower measure on wider screens instead of filling the whole screen.
 */
function Figure({ block }: { block: Extract<Block, { type: "img" }> }) {
  const ratio = block.width / block.height;
  const caption = block.caption && (
    <figcaption className="mt-3 px-5 text-sm text-muted sm:px-0">{block.caption}</figcaption>
  );
  const frame = "overflow-hidden bg-shallow sm:rounded-[var(--radius-card)]";
  if (ratio >= 0.9 && ratio < 1.15) {
    return (
      <figure className={BLEED}>
        <div className={`relative aspect-[4/3] sm:aspect-[3/2] ${frame}`}>
          <Image src={block.src} alt={block.alt} fill sizes={IMG_SIZES} className="object-cover" />
        </div>
        {caption}
      </figure>
    );
  }
  const portrait = ratio < 0.9;
  return (
    <figure className={portrait ? `${BLEED} sm:mx-auto sm:max-w-md` : BLEED}>
      <div className={frame}>
        <Image
          src={block.src}
          alt={block.alt}
          width={block.width}
          height={block.height}
          sizes={portrait ? "(min-width: 640px) 28rem, 100vw" : IMG_SIZES}
          className="h-auto w-full"
        />
      </div>
      {caption}
    </figure>
  );
}

function ProseBlock({ block }: { block: Block }) {
  switch (block.type) {
    case "h2":
      return (
        <h2 id={block.id} className="scroll-mt-28">
          {block.text}
        </h2>
      );
    case "h3":
      return <h3>{block.text}</h3>;
    case "p":
      return (
        <p>
          <RichText value={block.text} />
        </p>
      );
    case "ul":
    case "ol": {
      const List = block.type;
      return (
        <List>
          {block.items.map((item, i) => (
            <li key={i}>
              <RichText value={item} />
            </li>
          ))}
        </List>
      );
    }
    default:
      return null;
  }
}

function SpecialBlock({ block }: { block: Block }) {
  switch (block.type) {
    case "img":
      return <Figure block={block} />;
    case "callout":
      return (
        <aside className="rounded-[var(--radius-card)] bg-mist px-6 py-6 sm:px-8 sm:py-7">
          {block.title && (
            <h3 className="flex items-center gap-3 text-lg text-deep">
              <span aria-hidden="true" className="h-5 w-1 shrink-0 rounded-full bg-lagoon" />
              {block.title}
            </h3>
          )}
          <div className={block.title ? "mt-2" : undefined}>
            <BlockList blocks={block.blocks} />
          </div>
        </aside>
      );
    case "timeline":
      return (
        <ol className="relative ml-2 space-y-8 border-l-2 border-line pl-7">
          {block.items.map((item) => (
            <li key={item.title} className="relative">
              <span
                className="absolute top-1.5 -left-[2.2rem] size-3.5 rounded-full border-2 border-white bg-lagoon ring-2 ring-lagoon/30"
                aria-hidden="true"
              />
              <h3 className="text-lg text-deep">{item.title}</h3>
              <p className="mt-2 text-ink [&_a]:text-reef [&_a]:underline [&_a]:underline-offset-3 [&_strong]:font-semibold [&_strong]:text-deep">
                <RichText value={item.text} />
              </p>
            </li>
          ))}
        </ol>
      );
    case "columns":
      return (
        <div className="grid gap-10 border-y border-line py-8 md:grid-cols-2 md:gap-0 md:divide-x md:divide-line">
          {block.columns.map((col) => (
            <div key={col.title} className="md:px-8 md:first:pl-0 md:last:pr-0">
              <h3 className="text-lg text-deep">{col.title}</h3>
              <ul className="mt-4 space-y-3 text-[0.95rem] text-ink">
                {col.items.map((item, i) => (
                  <li key={i} className="border-t border-line pt-3 first:border-t-0 first:pt-0 [&_strong]:block [&_strong]:font-semibold [&_strong]:text-deep">
                    <RichText value={item} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      );
    case "cta":
      return (
        <aside className="rounded-[var(--radius-card)] border border-line bg-white px-6 py-7 sm:px-8">
          <h3 className="text-xl text-deep">{block.title}</h3>
          <p className="mt-2 text-muted [&_a]:text-reef [&_a]:underline [&_a]:underline-offset-3 [&_strong]:font-semibold [&_strong]:text-deep">
            <RichText value={block.text} />
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <ButtonLink href={whatsappLink(block.whatsappMessage)} variant="whatsapp">
              <WhatsAppIcon className="size-5" aria-hidden="true" />
              Chat on WhatsApp
            </ButtonLink>
            {block.secondary && (
              <ButtonLink href={block.secondary.href} variant="outline">
                {block.secondary.label}
              </ButtonLink>
            )}
          </div>
        </aside>
      );
    default:
      return null;
  }
}

/**
 * Renders a list of blocks. Runs of plain text blocks share one `prose-sea` wrapper;
 * photos and set pieces (callouts, timelines, CTAs) sit between them with their own styling.
 */
export function BlockList({ blocks }: { blocks: Block[] }) {
  const groups: ReactNode[] = [];
  let run: Block[] = [];
  const flush = () => {
    if (!run.length) return;
    const items = run;
    groups.push(
      <div key={`p${groups.length}`} className="prose-sea">
        {items.map((b, i) => (
          <ProseBlock key={i} block={b} />
        ))}
      </div>,
    );
    run = [];
  };
  for (const b of blocks) {
    if (PROSE_TYPES.has(b.type)) {
      run.push(b);
    } else {
      flush();
      groups.push(<SpecialBlock key={`s${groups.length}`} block={b} />);
    }
  }
  flush();
  return <div className="space-y-8">{groups}</div>;
}
