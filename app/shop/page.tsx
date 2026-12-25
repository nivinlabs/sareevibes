"use client";

import { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import ProductCard from "@/components/ProductCard";
import { activeProducts, categories, type Category } from "@/lib/products";

type Filter = Category | "All";

function ShopContent() {
  const searchParams = useSearchParams();
  const initial = searchParams.get("category");
  const [filter, setFilter] = useState<Filter>(
    categories.includes(initial as Category) ? (initial as Category) : "All",
  );

  const visible = useMemo(
    () =>
      filter === "All"
        ? activeProducts
        : activeProducts.filter((p) => p.category === filter),
    [filter],
  );

  return (
    <section>
      <div className="kicker">Shop</div>
      <h2 className="section-title">All sarees</h2>
      <p className="sub">Sample catalogue — real sarees, photos and prices arrive with the opening collection.</p>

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

      {visible.length === 0 ? (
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
