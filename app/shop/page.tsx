"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import ProductCard from "@/components/ProductCard";
import { activeProducts, categories, type Category, type Product } from "@/lib/products";
import { fetchProducts } from "@/lib/api";

type Filter = Category | "All";

function ShopContent() {
  const searchParams = useSearchParams();
  const initial = searchParams.get("category");
  const [filter, setFilter] = useState<Filter>(
    categories.includes(initial as Category) ? (initial as Category) : "All",
  );
  const [all, setAll] = useState<Product[]>(activeProducts);
  const [isSample, setIsSample] = useState(true);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    fetchProducts().then(({ products, isSample }) => {
      if (cancelled) return;
      setAll(products);
      setIsSample(isSample);
      setLoading(false);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const visible = useMemo(
    () => (filter === "All" ? all : all.filter((p) => p.category === filter)),
    [filter, all],
  );

  return (
    <section>
      <div className="kicker">Shop</div>
      <h2 className="section-title">All sarees</h2>
      <p className="sub">
        {isSample
          ? "Sample catalogue — real sarees, photos and prices arrive with the opening collection."
          : "Every saree currently in the shop, fresh from the seller's shelf."}
      </p>

      <div className="filters" role="tablist" aria-label="Filter by category">
        {(["All", ...categories] as Filter[]).map((c) => (
          <button
            key={c}
            type="button"
            role="tab"
            aria-selected={filter === c}
            className={`filter-btn${filter === c ? " active" : ""}`}
            onClick={() => setFilter(c)}
          >
            {c}
          </button>
        ))}
      </div>

      {loading && visible.length === 0 ? (
        <p className="empty-state">Loading sarees…</p>
      ) : visible.length === 0 ? (
        <p className="empty-state">No sarees in this collection yet.</p>
      ) : (
        <div className="grid">
          {visible.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </section>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={<p className="empty-state">Loading sarees…</p>}>
      <ShopContent />
    </Suspense>
  );
}
