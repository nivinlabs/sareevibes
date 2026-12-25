"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { categories, type Category, type Product } from "@/lib/products";
import {
  adminCreateProduct,
  adminUpdateProduct,
  adminUploadImage,
  ApiError,
  type ProductInput,
} from "@/lib/api";

/** Add/edit product form wired to the PHP API, incl. photo upload. */
export default function ProductForm({ existing }: { existing?: Product }) {
  const router = useRouter();
  const [images, setImages] = useState<string[]>(existing?.images ?? []);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  async function onPhoto(file: File | undefined) {
    if (!file) return;
    setError(null);
    setUploading(true);
    try {
      const path = await adminUploadImage(file);
      setImages((prev) => [...prev, path].slice(0, 8));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Photo upload failed.");
    } finally {
      setUploading(false);
    }
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setFieldErrors({});
    const form = new FormData(event.currentTarget);
    const mrpRaw = String(form.get("mrp") ?? "").trim();
    const input: ProductInput = {
      name: String(form.get("name") ?? "").trim(),
      category: String(form.get("category")) as Category,
      price: Number(form.get("price")),
      mrp: mrpRaw === "" ? undefined : Number(mrpRaw),
      stock: Number(form.get("stock")),
      colour: String(form.get("colour") ?? "").trim(),
      fabric: String(form.get("fabric") ?? "").trim(),
      description: String(form.get("description") ?? "").trim(),
      status: String(form.get("status")) as "live" | "draft",
      featured: form.get("featured") === "on",
      images,
    };
    setSaving(true);
    try {
      if (existing) {
        await adminUpdateProduct(existing.id, input);
      } else {
        await adminCreateProduct(input);
      }
      router.push("/admin/products");
    } catch (err) {
      if (err instanceof ApiError) {
        setError(err.message);
        setFieldErrors(err.fields ?? {});
        if (err.status === 401) router.replace("/admin/login");
      } else {
        setError("Could not save the product. Try again.");
      }
      setSaving(false);
    }
  }

  const fieldError = (name: string) =>
    fieldErrors[name] ? (
      <span className="field-error" role="alert">
        {fieldErrors[name]}
      </span>
    ) : null;

  return (
    <>
      {error && (
        <div className="notice notice-error" role="alert">
          {error}
        </div>
      )}
      <form className="form-grid" onSubmit={onSubmit}>
        <div className="field full">
          <label htmlFor="name">Product name</label>
          <input
            id="name"
            name="name"
            required
            defaultValue={existing?.name ?? ""}
            placeholder="e.g. Kanchipuram Silk — Maroon & Gold"
          />
          {fieldError("name")}
        </div>

        <div className="field">
          <label htmlFor="category">Category</label>
          <select id="category" name="category" defaultValue={existing?.category ?? "Silk"}>
            {categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          {fieldError("category")}
        </div>

        <div className="field">
          <label htmlFor="status">Status</label>
          <select id="status" name="status" defaultValue={existing?.status ?? "live"}>
            <option value="live">Live in shop</option>
            <option value="draft">Draft (hidden)</option>
          </select>
        </div>

        <div className="field">
          <label htmlFor="price">Price (₹)</label>
          <input
            id="price"
            name="price"
            type="number"
            min="1"
            required
            defaultValue={existing?.price ?? ""}
            placeholder="e.g. 2499"
          />
          {fieldError("price")}
        </div>

        <div className="field">
          <label htmlFor="mrp">MRP (₹, optional)</label>
          <input
            id="mrp"
            name="mrp"
            type="number"
            min="1"
            defaultValue={existing?.mrp ?? ""}
            placeholder="e.g. 3499"
          />
          {fieldError("mrp")}
        </div>

        <div className="field">
          <label htmlFor="stock">Stock quantity</label>
          <input
            id="stock"
            name="stock"
            type="number"
            min="0"
            required
            defaultValue={existing?.stock ?? 1}
          />
          {fieldError("stock")}
        </div>

        <div className="field">
          <label htmlFor="colour">Colour</label>
          <input
            id="colour"
            name="colour"
            defaultValue={existing?.colour ?? ""}
            placeholder="e.g. Maroon / Gold"
          />
        </div>

        <div className="field full">
          <label htmlFor="fabric">Fabric</label>
          <input
            id="fabric"
            name="fabric"
            defaultValue={existing?.fabric ?? ""}
            placeholder="e.g. Pure silk with zari border, blouse piece included"
          />
        </div>

        <div className="field full">
          <label htmlFor="image">Saree photo (JPG/PNG/WebP, under 5 MB)</label>
          <input
            id="image"
            type="file"
            accept="image/jpeg,image/png,image/webp,image/gif"
            disabled={uploading}
            onChange={(e) => void onPhoto(e.target.files?.[0])}
          />
          {uploading && <span>Uploading photo…</span>}
          {images.length > 0 && (
            <div className="thumb-row">
              {images.map((src) => (
                <span className="thumb" key={src}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={src} alt="Uploaded saree" />
                  <button
                    type="button"
                    aria-label="Remove photo"
                    onClick={() => setImages((prev) => prev.filter((p) => p !== src))}
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="field full">
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            name="description"
            defaultValue={existing?.description ?? ""}
            placeholder="Weave, border, blouse piece, length, care instructions…"
          />
        </div>

        <div className="field">
          <label className="checkbox-label">
            <input type="checkbox" name="featured" defaultChecked={existing?.featured ?? false} />
            Featured on home page
          </label>
        </div>

        <div className="field full">
          <button type="submit" className="btn btn-maroon" disabled={saving || uploading}>
            {saving ? "Saving…" : existing ? "Save Changes" : "Save Product"}
          </button>
        </div>
      </form>
    </>
  );
}
