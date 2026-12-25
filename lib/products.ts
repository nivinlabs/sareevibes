/**
 * Product type shared by the storefront, back office and the PHP/MySQL
 * API (api/), plus display helpers.
 */

export type Category = "Silk" | "Cotton" | "Daily Wear" | "Festive";

/** Full product as returned by the admin API, including the stock count. */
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
  /** Uploaded photo paths, e.g. ["/api/image.php?f=abc.jpg"]. */
  images: string[];
  /** CSS gradient placeholder shown when a product has no photo yet. */
  drape?: string;
  featured?: boolean;
}

/**
 * Product as returned by the public API: customers only learn whether it
 * is available, never the stock count.
 */
export type StorefrontProduct = Omit<Product, "stock"> & { available: boolean };

/** Shown on customer pages while the shop has no live products. */
export const arrivingSoonMessage =
  "Our opening collection is arriving soon. Please check back shortly.";

export const categories: Category[] = ["Silk", "Cotton", "Daily Wear", "Festive"];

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

export function productDrape(product: Pick<Product, "drape" | "category">): string {
  return product.drape ?? categoryDrapes[product.category];
}
