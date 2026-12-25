"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import AdminNav from "@/components/AdminNav";
import AdminGuard from "@/components/AdminGuard";
import ProductForm from "@/components/ProductForm";
import type { Product } from "@/lib/products";
import { adminGetProduct } from "@/lib/api";

function EditContent() {
  const searchParams = useSearchParams();
  const id = searchParams.get("id") ?? "";
  const [product, setProduct] = useState<Product | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) {
      setError("No product selected.");
      return;
    }
    let cancelled = false;
    adminGetProduct(id)
      .then((p) => {
        if (!cancelled) setProduct(p);
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Could not load the product.");
        }
      });
    return () => {
      cancelled = true;
    };
  }, [id]);

  if (error) {
    return (
      <div className="notice notice-error" role="alert">
        {error}
      </div>
    );
  }
  if (!product) return <p className="empty-state">Loading product…</p>;
  return <ProductForm existing={product} />;
}

export default function EditProductPage() {
  return (
    <div className="admin-wrap">
      <h1>Edit Saree</h1>
      <p className="admin-sub">Update details, price, stock or photos.</p>
      <AdminGuard>
        {() => (
          <>
            <AdminNav loggedIn />
            <Suspense fallback={<p className="empty-state">Loading product…</p>}>
              <EditContent />
            </Suspense>
          </>
        )}
      </AdminGuard>
    </div>
  );
}
