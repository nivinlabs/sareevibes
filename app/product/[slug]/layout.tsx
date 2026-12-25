import type { ReactNode } from "react";

/**
 * Static export needs the slug list at build time. "__shell__" is the
 * generic page Apache rewrites /product/<any-slug>/ to (see
 * public/.htaccess), so products the seller adds work without a rebuild.
 */
export function generateStaticParams() {
  return [{ slug: "__shell__" }];
}

export default function ProductLayout({ children }: { children: ReactNode }) {
  return children;
}
