import Link from "next/link";
import { JsonLd } from "./JsonLd";
import { breadcrumbJsonLd, type Crumb } from "@/lib/seo";

/** Small breadcrumb line for the inner-page banners. `crumbs` excludes Home; the last one is the current page. */
export function Breadcrumbs({ crumbs }: { crumbs: Crumb[] }) {
  const all = [{ name: "Home", path: "/" }, ...crumbs];
  return (
    <nav aria-label="Breadcrumb" className="mb-3">
      <JsonLd data={breadcrumbJsonLd(all)} />
      <ol className="flex flex-wrap items-center gap-x-1.5 text-[0.7rem] text-ivory/75 sm:text-xs">
        {all.map((c, i) => (
          <li key={c.path} className="flex items-center gap-1.5">
            {i > 0 && <span aria-hidden>/</span>}
            {i === all.length - 1 ? (
              <span aria-current="page" className="text-ivory">{c.name}</span>
            ) : (
              <Link href={c.path} className="hover:text-gold">{c.name}</Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
