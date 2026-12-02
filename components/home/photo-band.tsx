import Image from "next/image";
import type { ReactNode } from "react";

/** Full-bleed photo band with a short call to action, used between content sections. */
export function PhotoBand({
  image,
  title,
  lead,
  children,
  id,
}: {
  image: string;
  title: ReactNode;
  lead?: ReactNode;
  children?: ReactNode;
  id: string;
}) {
  return (
    <section aria-labelledby={id} className="relative isolate overflow-hidden bg-abyss text-white">
      <Image src={image} alt="" fill sizes="100vw" className="-z-20 object-cover" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-abyss/90 via-deep/70 to-deep/20" />
      <div className="container-page py-24 md:py-32">
        <div className="max-w-2xl">
          {lead && <p className="mb-4 text-lg text-shallow">{lead}</p>}
          <h2 id={id} className="text-[clamp(1.9rem,4vw,3.1rem)] text-white">
            {title}
          </h2>
          {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
        </div>
      </div>
    </section>
  );
}
