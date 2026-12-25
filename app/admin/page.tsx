"use client";

import { useEffect, useState } from "react";
import AdminNav from "@/components/AdminNav";
import AdminGuard from "@/components/AdminGuard";
import type { Product } from "@/lib/products";
import { adminListProducts } from "@/lib/api";

function DashboardStats() {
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
          setError(err instanceof Error ? err.message : "Could not load the dashboard.");
        }
      });
    return () => {
      cancelled = true;
    };
  }, []);

  if (error) {
    return (
      <div className="notice notice-error" role="alert">
        {error}
      </div>
    );
  }
  if (!items) {
    return (
      <p className="empty-state" role="status">
        Loading…
      </p>
    );
  }

  const live = items.filter((p) => p.status === "live").length;
  const drafts = items.filter((p) => p.status === "draft").length;
  const outOfStock = items.filter((p) => p.stock <= 0).length;
  const totalStock = items.reduce((n, p) => n + p.stock, 0);

  return (
    <>
      <div className="stat-grid">
        <div className="stat">
          <div className="value">{live}</div>
          <div className="label">Live products</div>
        </div>
        <div className="stat">
          <div className="value">{drafts}</div>
          <div className="label">Draft products</div>
        </div>
        <div className="stat">
          <div className="value">{totalStock}</div>
          <div className="label">Sarees in stock</div>
        </div>
        <div className="stat">
          <div className="value">{outOfStock}</div>
          <div className="label">Out of stock</div>
        </div>
        <div className="stat">
          <div className="value">0</div>
          <div className="label">Orders (checkout coming soon)</div>
        </div>
      </div>
      <div className="notice">
        Products you add or edit here appear in the shop instantly. Next
        phase: Razorpay checkout so orders start flowing in.
      </div>
    </>
  );
}

export default function AdminDashboardPage() {
  return (
    <div className="admin-wrap">
      <h1>Seller Back Office</h1>
      <p className="admin-sub">
        Welcome to the SareeVibes seller dashboard — upload and maintain your
        sarees, and (soon) manage orders.
      </p>
      <AdminGuard>
        {() => (
          <>
            <AdminNav loggedIn />
            <DashboardStats />
          </>
        )}
      </AdminGuard>
    </div>
  );
}
