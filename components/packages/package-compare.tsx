import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { MoveHorizontal } from "lucide-react";
import type { TravelPackage } from "@/lib/content/packages";
import { getPackageDetails } from "@/lib/content/package-details";

/**
 * Side-by-side comparison: packages are columns, attributes are rows.
 * On small screens the table scrolls sideways under a sticky label column.
 */
export function PackageCompare({ packages }: { packages: TravelPackage[] }) {
  const cols = packages.map((p) => ({ p, d: getPackageDetails(p.slug) }));

  const rows: { label: string; cell: (c: (typeof cols)[number]) => ReactNode }[] = [
    { label: "Best for", cell: ({ p }) => p.tag },
    {
      label: "Price",
      cell: ({ p, d }) => (
        <>
          <span className="block font-display text-2xl font-semibold leading-tight text-deep">{p.price}</span>
          <span className="text-sm text-muted">{d?.priceBasis}</span>
        </>
      ),
    },
    { label: "Stay", cell: ({ d }) => d?.stay },
    { label: "Meals", cell: ({ d }) => d?.meals },
    { label: "Where", cell: ({ p }) => p.location },
    { label: "Highlight", cell: ({ d }) => d?.highlights[0] },
  ];

  const labelCell =
    "sticky left-0 z-10 w-32 bg-white py-4 pl-5 pr-4 md:pl-0 text-left align-top text-sm font-semibold text-deep shadow-[1px_0_0_var(--color-line)] md:w-36";

  return (
    <div>
      <p className="mb-4 flex items-center gap-2 text-sm text-muted md:hidden">
        <MoveHorizontal className="size-4 text-reef" aria-hidden="true" />
        Swipe sideways to compare
      </p>
      <div className="-mx-5 overflow-x-auto overscroll-x-contain md:mx-0">
        <table className="w-full min-w-[40rem] border-collapse text-left text-[0.95rem]">
          <caption className="sr-only">Lakshadweep packages compared by price, stay, meals and location</caption>
          <thead>
            <tr>
              <td className={`${labelCell} align-bottom`} />
              {cols.map(({ p }) => (
                <th key={p.slug} scope="col" className="w-1/3 px-4 pb-5 align-bottom font-normal">
                  <span className="relative mb-4 block aspect-[4/3] overflow-hidden rounded-xl bg-shallow">
                    <Image
                      src={p.image}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 20rem, 13rem"
                      className="object-cover"
                    />
                  </span>
                  <Link
                    href={`/packages/${p.slug}`}
                    className="font-display text-lg font-semibold leading-snug text-deep underline-offset-4 transition-colors hover:text-reef hover:underline focus-visible:rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lagoon"
                  >
                    {p.name}
                  </Link>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.label} className="border-t border-line">
                <th scope="row" className={labelCell}>
                  {r.label}
                </th>
                {cols.map((c) => (
                  <td key={c.p.slug} className="px-4 py-4 align-top text-ink">
                    {r.cell(c)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
