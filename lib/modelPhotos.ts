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
    enabled: false,
    note: "Real border is deep purple-aubergine (model is red-maroon) with a wide gold peacock band and a thin gold stripe at the top edge; real body is a more orange amber (model is yellow ochre).",
  },
  "red-saree-with-green-gold-border": {
    src: "/models/red-saree-with-green-gold-border.webp",
    enabled: true,
  },
};

/** Model photo path for a product, or undefined when none/held back. */
export function modelPhotoFor(slug: string): string | undefined {
  const m = modelPhotos[slug];
  return m && m.enabled ? m.src : undefined;
}

export const MODEL_PHOTO_CAPTION =
  "Styling preview: a digitally created image to show the drape. Colours may differ slightly from the actual saree; the first photo is the real product. Blouse piece not included.";
