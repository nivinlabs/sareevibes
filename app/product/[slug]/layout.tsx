import type { ReactNode } from "react";
import { activeProducts } from "@/lib/products";

/**
 * Static export needs the slug list at build time. Sample slugs get
 * their own pages; "__shell__" is the generic page Apache rewrites
 * /product/<any-new-slug>/ to (see public/.htaccess), so products the
 * seller adds later work without a rebuild.
 */
export function generateStaticParams() {
  return [
    ...activeProducts.map((p) => ({ slug: p.slug })),
    { slug: "__shell__" },
  ];
}

export default function ProductLayout({ children }: { children: ReactNode }) {
  return children;
}
