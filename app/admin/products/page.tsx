"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import AdminNav from "@/components/AdminNav";
import AdminGuard from "@/components/AdminGuard";
import { formatINR, type Product } from "@/lib/products";
import { adminDeleteProduct, adminListProducts } from "@/lib/api";

function ProductsTable() {
  const [items, setItems] = useState<Product[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    adminListProducts()
      .then((live) => {
        if (!cancelled) setItems(live);
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Could not load products.");
        }
      });
    return () => {
      cancelled = true;
    };
  }, []);

  async function onDelete(product: Product) {
    if (!window.confirm(`Delete "${product.name}"? This cannot be undone.`)) return;
    try {
      await adminDeleteProduct(product.id);
      setItems((prev) => prev && prev.filter((p) => p.id !== product.id));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Delete failed.");
    }
  }

  return (
    <>
      <AdminNav loggedIn />
      {error && (
        <div className="notice notice-error" role="alert">
          {error}
        </div>
      )}
      {!items && !error && (
        <p className="empty-state" role="status">
          Loading…
        </p>
      )}
      {items && (
        <div className="table-scroll">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Category</th>
                <th>Price</th>
                <th>Stock</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {items.length === 0 ? (
                <tr>
                  <td colSpan={6} style={{ textAlign: "center", padding: 34 }}>
                    No products yet — add your first saree below.
                  </td>
                </tr>
              ) : (
                items.map((p) => (
                  <tr key={p.id}>
                    <td>{p.name}</td>
                    <td>{p.category}</td>
                    <td>{formatINR(p.price)}</td>
                    <td>{p.stock}</td>
                    <td>
                      {p.stock <= 0 ? (
                        <span className="badge out">Out of stock</span>
                      ) : p.status === "live" ? (
                        <span className="badge">Live</span>
                      ) : (
                        <span className="badge draft">Draft</span>
                      )}
                    </td>
                    <td>
                      <span className="row-actions">
                        <Link href={`/admin/products/edit?id=${p.id}`}>Edit</Link>
                        <button type="button" onClick={() => void onDelete(p)}>
                          Delete
                        </button>
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}
      <p style={{ marginTop: 26 }}>
        <Link className="btn btn-maroon" href="/admin/products/new">
          + Add a Saree
        </Link>
      </p>
    </>
  );
}

export default function AdminProductsPage() {
  return (
    <div className="admin-wrap">
      <h1>Products</h1>
      <p className="admin-sub">
        Everything in the catalogue, including drafts customers cannot see.
      </p>
      <AdminGuard>{() => <ProductsTable />}</AdminGuard>
    </div>
  );
}
