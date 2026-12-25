"use client";

import { useEffect, useState } from "react";
import AdminNav from "@/components/AdminNav";
import AdminGuard from "@/components/AdminGuard";
import { products as sampleProducts, type Product } from "@/lib/products";
import { adminListProducts } from "@/lib/api";

function Dashboard({ loggedIn }: { loggedIn: boolean }) {
  const [items, setItems] = useState<Product[]>(sampleProducts);

  useEffect(() => {
    if (!loggedIn) return;
    let cancelled = false;
    adminListProducts()
      .then((live) => {
        if (!cancelled) setItems(live);
      })
      .catch(() => {
        // Keep sample stats if the list call fails.
      });
    return () => {
      cancelled = true;
    };
  }, [loggedIn]);

  const live = items.filter((p) => p.status === "live").length;
  const drafts = items.filter((p) => p.status === "draft").length;
  const outOfStock = items.filter((p) => p.stock <= 0).length;
  const totalStock = items.reduce((n, p) => n + p.stock, 0);

  return (
    <>
      <AdminNav loggedIn={loggedIn} />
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
        {loggedIn
          ? "Products you add or edit here appear in the shop instantly. Next phase: Razorpay checkout so orders start flowing in."
          : "Once the PHP/MySQL API is deployed on Hostinger, log in here to upload real sarees with photos, prices and stock."}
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
      <AdminGuard allowSamplePreview>
        {(admin) => <Dashboard loggedIn={admin !== null} />}
      </AdminGuard>
    </div>
  );
}
