/**
 * Typed client for the SareeVibes PHP/MySQL API (see api/ in this repo).
 *
 * Base URL: NEXT_PUBLIC_API_BASE, default "/api" (same domain on
 * Hostinger). Public reads only ever return real products; when the API
 * is unreachable they resolve to an empty result so the storefront shows
 * its empty state. Admin calls throw ApiError with the server's message.
 */
import type { Category, Product, StorefrontProduct } from "./products";

const API_BASE = (process.env.NEXT_PUBLIC_API_BASE ?? "/api").replace(/\/$/, "");

export class ApiError extends Error {
  status: number;
  fields?: Record<string, string>;
  constructor(message: string, status: number, fields?: Record<string, string>) {
    super(message);
    this.status = status;
    this.fields = fields;
  }
}

let csrfToken: string | null = null;
export function setCsrfToken(token: string | null) {
  csrfToken = token;
}

async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
  let res: Response;
  try {
    res = await fetch(`${API_BASE}${path}`, {
      credentials: "include",
      headers: {
        ...(init.body && !(init.body instanceof FormData)
          ? { "Content-Type": "application/json" }
          : {}),
        ...(csrfToken && init.method && init.method !== "GET"
          ? { "X-CSRF-Token": csrfToken }
          : {}),
        ...init.headers,
      },
      ...init,
    });
  } catch {
    throw new ApiError(
      "Could not reach the shop server. Check your connection and try again.",
      0,
    );
  }
  const data = (await res.json().catch(() => ({}))) as {
    error?: string;
    fields?: Record<string, string>;
  } & T;
  if (!res.ok) {
    throw new ApiError(data.error ?? `Request failed (${res.status}).`, res.status, data.fields);
  }
  return data;
}

/* ---------------- Public catalogue ---------------- */

/** Live products, or an empty list when there are none or the API is down. */
export async function fetchProducts(category?: Category): Promise<StorefrontProduct[]> {
  try {
    const qs = category ? `?category=${encodeURIComponent(category)}` : "";
    const data = await request<{ products?: StorefrontProduct[] }>(`/products.php${qs}`);
    return Array.isArray(data.products) ? data.products : [];
  } catch {
    return [];
  }
}

/** A live product, or null when it does not exist or the API is down. */
export async function fetchProduct(slug: string): Promise<StorefrontProduct | null> {
  try {
    const data = await request<{ product?: StorefrontProduct }>(
      `/products.php?slug=${encodeURIComponent(slug)}`,
    );
    return data.product ?? null;
  } catch {
    return null;
  }
}

/* ---------------- Seller back office ---------------- */

/** A 200 without the expected JSON, e.g. a static host with no PHP behind it. */
const BAD_RESPONSE = "The shop server sent an unexpected response.";

export interface AdminUser {
  id: number;
  email: string;
}

export async function adminLogin(email: string, password: string): Promise<AdminUser> {
  const data = await request<{ admin: AdminUser; csrf_token: string }>(
    "/admin/login.php",
    { method: "POST", body: JSON.stringify({ email, password }) },
  );
  setCsrfToken(data.csrf_token);
  return data.admin;
}

export async function adminMe(): Promise<AdminUser> {
  const data = await request<{ admin: AdminUser; csrf_token: string }>("/admin/me.php");
  if (!data.admin) throw new ApiError(BAD_RESPONSE, 0);
  setCsrfToken(data.csrf_token);
  return data.admin;
}

export async function adminLogout(): Promise<void> {
  await request("/admin/logout.php", { method: "POST", body: "{}" });
  setCsrfToken(null);
}

export async function adminListProducts(): Promise<Product[]> {
  const data = await request<{ products: Product[] }>("/admin/products.php");
  if (!Array.isArray(data.products)) throw new ApiError(BAD_RESPONSE, 0);
  return data.products;
}

export async function adminGetProduct(id: string): Promise<Product> {
  const data = await request<{ product: Product }>(
    `/admin/products.php?id=${encodeURIComponent(id)}`,
  );
  return data.product;
}

export type ProductInput = Omit<Product, "id" | "slug" | "drape">;

export async function adminCreateProduct(input: ProductInput): Promise<Product> {
  const data = await request<{ product: Product }>("/admin/products.php", {
    method: "POST",
    body: JSON.stringify(input),
  });
  return data.product;
}

export async function adminUpdateProduct(id: string, input: ProductInput): Promise<Product> {
  const data = await request<{ product: Product }>("/admin/products.php", {
    method: "PUT",
    body: JSON.stringify({ id: Number(id), ...input }),
  });
  return data.product;
}

export async function adminDeleteProduct(id: string): Promise<void> {
  await request(`/admin/products.php?id=${encodeURIComponent(id)}`, {
    method: "DELETE",
  });
}

export async function adminUploadImage(file: File): Promise<string> {
  const form = new FormData();
  form.append("image", file);
  const data = await request<{ path: string }>("/admin/upload.php", {
    method: "POST",
    body: form,
  });
  return data.path;
}
