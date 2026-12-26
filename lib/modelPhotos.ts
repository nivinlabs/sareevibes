/**
 * Extra "styling" photos of sarees draped on a model, shipped with the
 * site (public/models/) and added AFTER each product's own photos, so the
 * seller's original photo always stays first and is the one shop cards use.
 *
 * Keyed by product slug. Set `enabled: false` to hold a photo back
 * without deleting it. The images are digitally created from the product
 * name and colour, not photographed from the fabric, so each one is
 * checked against the real photo before it is enabled.
 */
export interface ModelPhoto {
  src: string;
  enabled: boolean;
  /** Why a photo is on hold (not shown to customers). */
  note?: string;
}

export const modelPhotos: Record<string, ModelPhoto> = {
  "magenta-saree-with-navy-peacock-border": {
    src: "/models/magenta-saree-with-navy-peacock-border.webp",
    enabled: true,
  },
  "olive-green-saree-with-maroon-elephant-border": {
    src: "/models/olive-green-saree-with-maroon-elephant-border.webp",
    enabled: true,
  },
  "deep-purple-saree-with-gold-elephant-border": {
    src: "/models/deep-purple-saree-with-gold-elephant-border.webp",
    enabled: true,
  },
  "teal-blue-saree-with-gold-border": {
    src: "/models/teal-blue-saree-with-gold-border.webp",
    enabled: true,
  },
  "orange-saree-with-maroon-elephant-border": {
    src: "/models/orange-saree-with-maroon-elephant-border.webp",
    enabled: true,
  },
  "maroon-saree-with-green-and-gold-border": {
    src: "/models/maroon-saree-with-green-and-gold-border.webp",
    enabled: true,
  },
  "grey-saree-with-maroon-gold-border": {
    src: "/models/grey-saree-with-maroon-gold-border.webp",
    enabled: true,
  },
  "mustard-saree-with-navy-elephant-border": {
    src: "/models/mustard-saree-with-navy-elephant-border.webp",
    enabled: true,
  },
  "wine-maroon-saree-with-gold-elephant-border": {
    src: "/models/wine-maroon-saree-with-gold-elephant-border.webp",
    enabled: true,
  },
  "mustard-saree-with-maroon-peacock-border": {
    src: "/models/mustard-saree-with-maroon-peacock-border.webp",
    enabled: true,
  },
  "red-saree-with-green-gold-border": {
    src: "/models/red-saree-with-green-gold-border.webp",
    enabled: true,
  },
  "mustard-saree-with-maroon-elephant-border": {
    src: "/models/mustard-saree-with-maroon-elephant-border.webp",
    enabled: true,
  },
};

/** Model photo path for a product, or undefined when none/held back. */
export function modelPhotoFor(slug: string): string | undefined {
  const m = modelPhotos[slug];
  return m && m.enabled ? m.src : undefined;
}

export const MODEL_PHOTO_CAPTION =
  "Styling preview: a digitally created image to show the drape. Colours may differ slightly from the actual saree; the other photos show the real product. Blouse piece not included.";

export interface PhotoItem {
  src: string;
  /** True for the digitally created model/styling photo from public/models/. */
  isModel: boolean;
}

export function isModelSrc(src: string): boolean {
  return src.startsWith("/models/");
}

/**
 * The photos of a product in display order, from its saved `images` array.
 * - Uploaded photos keep their saved order.
 * - A model photo stored in the array keeps the position the seller chose,
 *   but only if it is this product's own enabled photo (strays are dropped).
 * - If the array has no model photo yet (every untouched product), the
 *   product's model photo is appended last, as before. No data is changed.
 * - No duplicates. Products with no uploaded photo get no model photo.
 */
export function resolvePhotos(slug: string, images: string[]): PhotoItem[] {
  const model = modelPhotoFor(slug);
  const seen = new Set<string>();
  const items: PhotoItem[] = [];
  for (const src of images) {
    if (seen.has(src)) continue;
    if (isModelSrc(src) && src !== model) continue;
    seen.add(src);
    items.push({ src, isModel: isModelSrc(src) });
  }
  if (model && !seen.has(model) && items.length > 0) {
    items.push({ src: model, isModel: true });
  }
  return items;
}

/** First photo shown for a product (shop cards, home page, cart). */
export function coverPhoto(slug: string, images: string[]): string | undefined {
  return resolvePhotos(slug, images)[0]?.src;
}
