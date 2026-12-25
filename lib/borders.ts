import type { StorefrontProduct } from "./products";

/**
 * "Choose by border" collections. The database has no border field, so the
 * border is read from the product name, then the description. This is
 * separate from the fabric categories in lib/products.ts.
 */
export type Border = "elephant" | "peacock" | "classic-gold";

export const borders: { id: Border; label: string; image: string; alt: string }[] = [
  {
    id: "elephant",
    label: "Elephant",
    image: "/home/border-elephant.jpg",
    alt: "Gold elephants and wheels woven on a maroon border",
  },
  {
    id: "peacock",
    label: "Peacock",
    image: "/home/border-peacock.jpg",
    alt: "Gold peacocks woven on a purple border",
  },
  {
    id: "classic-gold",
    label: "Classic gold",
    image: "/home/border-classic-gold.jpg",
    alt: "Wide gold woven bands on a teal border",
  },
];

/** Motif in the text; "peacock blue" and "peacock green" are colours, not motifs. */
function motifIn(text: string): Border | null {
  if (/\belephants?\b/i.test(text)) return "elephant";
  if (/\bpeacocks?\b(?![\s-]+(?:blue|green|teal))/i.test(text)) return "peacock";
  return null;
}

/** The saree's border, or null when its text mentions neither a motif nor gold. */
export function productBorder(
  product: Pick<StorefrontProduct, "name" | "description">,
): Border | null {
  return (
    motifIn(product.name) ??
    motifIn(product.description) ??
    (/\b(?:gold|golden|zari)\b/i.test(`${product.name} ${product.description}`)
      ? "classic-gold"
      : null)
  );
}

export function parseBorder(value: string | null): Border | null {
  return borders.find((b) => b.id === value)?.id ?? null;
}
