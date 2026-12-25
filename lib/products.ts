/**
 * Product type shared by the storefront, back office and the PHP/MySQL
 * API (api/). The sample catalogue below is only a fallback: when the
 * API is reachable, live products from MySQL replace it (see lib/api.ts).
 *
 * NOTE: every product below is SAMPLE data with placeholder prices.
 */

export type Category = "Silk" | "Cotton" | "Daily Wear" | "Festive";

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: Category;
  /** Price in INR (whole rupees). */
  price: number;
  /** Optional strike-through MRP in INR. */
  mrp?: number;
  stock: number;
  status: "live" | "draft";
  description: string;
  fabric: string;
  colour: string;
  /** Uploaded photo paths, e.g. ["/uploads/abc.jpg"]. Empty for samples. */
  images: string[];
  /** CSS gradient placeholder shown when a product has no photo yet. */
  drape?: string;
  featured?: boolean;
}

export const categories: Category[] = ["Silk", "Cotton", "Daily Wear", "Festive"];

export const products: Product[] = [
  {
    id: "sample-1",
    slug: "sample-kanchipuram-silk-maroon",
    name: "Sample Kanchipuram Silk — Maroon & Gold",
    category: "Silk",
    price: 4999,
    mrp: 6999,
    stock: 5,
    status: "live",
    description:
      "Sample product. Replace with the real saree name, weave details, blouse piece information and care instructions.",
    fabric: "Pure silk with zari border (sample)",
    colour: "Maroon / Gold",
    drape: "linear-gradient(140deg,#7a0f2b,#b02a4a 55%,#d4a24a)",
    images: [],
    featured: true,
  },
  {
    id: "sample-2",
    slug: "sample-soft-silk-peacock",
    name: "Sample Soft Silk — Peacock Blue",
    category: "Silk",
    price: 2999,
    mrp: 3999,
    stock: 8,
    status: "live",
    description: "Sample product. Lightweight soft silk for festive days and family functions.",
    fabric: "Soft silk (sample)",
    colour: "Peacock blue",
    drape: "linear-gradient(140deg,#0b3b5b,#14708c 55%,#d4a24a)",
    images: [],
    featured: true,
  },
  {
    id: "sample-3",
    slug: "sample-cotton-teal",
    name: "Sample Cotton Saree — Teal",
    category: "Cotton",
    price: 1199,
    mrp: 1599,
    stock: 20,
    status: "live",
    description: "Sample product. Breathable cotton for all-day comfort in warm weather.",
    fabric: "Cotton (sample)",
    colour: "Teal",
    drape: "linear-gradient(140deg,#0f5b57,#1b8a7d 55%,#e8cf9a)",
    images: [],
    featured: true,
  },
  {
    id: "sample-4",
    slug: "sample-cotton-mustard",
    name: "Sample Cotton Saree — Mustard",
    category: "Cotton",
    price: 999,
    stock: 15,
    status: "live",
    description: "Sample product. Handloom-look cotton with a contrasting border.",
    fabric: "Cotton (sample)",
    colour: "Mustard",
    drape: "linear-gradient(140deg,#8a5a0f,#c9973f 55%,#7a0f2b)",
    images: [],
  },
  {
    id: "sample-5",
    slug: "sample-daily-wear-lavender",
    name: "Sample Daily Wear — Lavender",
    category: "Daily Wear",
    price: 799,
    mrp: 1099,
    stock: 30,
    status: "live",
    description: "Sample product. Easy-drape daily wear saree for office and errands.",
    fabric: "Georgette blend (sample)",
    colour: "Lavender",
    drape: "linear-gradient(140deg,#31456e,#5b7bb4 55%,#d9c7e7)",
    images: [],
    featured: true,
  },
  {
    id: "sample-6",
    slug: "sample-daily-wear-rose",
    name: "Sample Daily Wear — Rose Pink",
    category: "Daily Wear",
    price: 749,
    stock: 0,
    status: "live",
    description: "Sample product. Shown as out of stock to preview that state.",
    fabric: "Chiffon blend (sample)",
    colour: "Rose pink",
    drape: "linear-gradient(140deg,#8c1d3a,#d96a8a 55%,#f6d8c3)",
    images: [],
  },
  {
    id: "sample-7",
    slug: "sample-festive-purple",
    name: "Sample Festive Saree — Royal Purple",
    category: "Festive",
    price: 3499,
    mrp: 4999,
    stock: 6,
    status: "live",
    description: "Sample product. Statement festive drape with shimmer border.",
    fabric: "Art silk (sample)",
    colour: "Royal purple",
    drape: "linear-gradient(140deg,#5b1a7a,#9b3fa8 55%,#e8a13f)",
    images: [],
    featured: true,
  },
  {
    id: "sample-8",
    slug: "sample-festive-emerald",
    name: "Sample Festive Saree — Emerald",
    category: "Festive",
    price: 2799,
    stock: 4,
    status: "draft",
    description: "Sample draft product — visible in the back office, hidden from the shop.",
    fabric: "Art silk (sample)",
    colour: "Emerald",
    drape: "linear-gradient(140deg,#0c4a2e,#1b8a5a 55%,#d4a24a)",
    images: [],
  },
];

/** Products customers can see. */
export const activeProducts = products.filter((p) => p.status === "live");

export function getProduct(slug: string): Product | undefined {
  return activeProducts.find((p) => p.slug === slug);
}

export function formatINR(amount: number): string {
  return "₹" + amount.toLocaleString("en-IN");
}

/** Gradient placeholder per category, for products without a photo. */
export const categoryDrapes: Record<Category, string> = {
  Silk: "linear-gradient(140deg,#7a0f2b,#b02a4a 55%,#d4a24a)",
  Cotton: "linear-gradient(140deg,#0f5b57,#1b8a7d 55%,#e8cf9a)",
  "Daily Wear": "linear-gradient(140deg,#31456e,#5b7bb4 55%,#d9c7e7)",
  Festive: "linear-gradient(140deg,#5b1a7a,#9b3fa8 55%,#e8a13f)",
};

export function productDrape(product: Product): string {
  return product.drape ?? categoryDrapes[product.category];
}
