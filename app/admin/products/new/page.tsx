"use client";

import { useState, type FormEvent } from "react";
import AdminNav from "@/components/AdminNav";
import { categories } from "@/lib/products";

export default function NewProductPage() {
  const [submitted, setSubmitted] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // Phase 2: upload the photo to Supabase Storage and insert the
    // product row into Postgres, then redirect to /admin/products.
    setSubmitted(true);
  }

  return (
    <div className="admin-wrap">
      <h1>Add a Saree</h1>
      <p className="admin-sub">
        Upload and maintain products here. This form is the Phase 1 UI — saving
        goes live when Supabase (database + photo storage) is connected.
      </p>
      <AdminNav />

      {submitted && (
        <div className="notice" role="status">
          Form preview works ✓ — the product will actually save once Supabase is
          connected in Phase 2. Nothing was uploaded yet.
        </div>
      )}

      <form className="form-grid" onSubmit={onSubmit}>
        <div className="field full">
          <label htmlFor="name">Product name</label>
          <input id="name" name="name" required placeholder="e.g. Kanchipuram Silk — Maroon & Gold" />
        </div>

        <div className="field">
          <label htmlFor="category">Category</label>
          <select id="category" name="category" defaultValue="Silk">
            {categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        <div className="field">
          <label htmlFor="status">Status</label>
          <select id="status" name="status" defaultValue="active">
            <option value="active">Live in shop</option>
            <option value="draft">Draft (hidden)</option>
          </select>
        </div>

        <div className="field">
          <label htmlFor="price">Price (₹)</label>
          <input id="price" name="price" type="number" min="1" required placeholder="e.g. 2499" />
        </div>

        <div className="field">
          <label htmlFor="mrp">MRP (₹, optional)</label>
          <input id="mrp" name="mrp" type="number" min="1" placeholder="e.g. 3499" />
        </div>

        <div className="field">
          <label htmlFor="stock">Stock quantity</label>
          <input id="stock" name="stock" type="number" min="0" defaultValue="1" required />
        </div>

        <div className="field">
          <label htmlFor="colour">Colour</label>
          <input id="colour" name="colour" placeholder="e.g. Maroon / Gold" />
        </div>

        <div className="field full">
          <label htmlFor="fabric">Fabric</label>
          <input id="fabric" name="fabric" placeholder="e.g. Pure silk with zari border, blouse piece included" />
        </div>

        <div className="field full">
          <label htmlFor="image">Saree photo</label>
          <input id="image" name="image" type="file" accept="image/*" />
        </div>

        <div className="field full">
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            name="description"
            placeholder="Weave, border, blouse piece, length, care instructions…"
          />
        </div>

        <div className="field full">
          <button type="submit" className="btn btn-maroon">
            Save Product
          </button>
        </div>
      </form>
    </div>
  );
}
