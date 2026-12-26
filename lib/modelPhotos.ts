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
    enabled: false,
    note: "Model body is a darker, browner olive; real saree is a brighter yellow-green with a darker aubergine-maroon border.",
  },
  "deep-purple-saree-with-gold-elephant-border": {
    src: "/models/deep-purple-saree-with-gold-elephant-border.webp",
    enabled: false,
    note: "Model is a rich red-violet; real saree is a dusky blue-violet with wide gold elephant bands.",
  },
  "teal-blue-saree-with-gold-border": {
    src: "/models/teal-blue-saree-with-gold-border.webp",
    enabled: false,
    note: "Model is a dark petrol teal with a plain gold border; real saree is a brighter cerulean blue with a deep teal border and gold band.",
  },
};

/** Model photo path for a product, or undefined when none/held back. */
export function modelPhotoFor(slug: string): string | undefined {
  const m = modelPhotos[slug];
  return m && m.enabled ? m.src : undefined;
}

export const MODEL_PHOTO_CAPTION =
  "Styling preview: a digitally created image to show the drape. Colours may differ slightly from the actual saree; the first photo is the real product. Blouse piece not included.";
