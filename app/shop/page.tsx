"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import ProductCard from "@/components/ProductCard";
import { arrivingSoonMessage, categories, type Category, type StorefrontProduct } from "@/lib/products";
import { borders, parseBorder, productBorder, type Border } from "@/lib/borders";
import { fetchProducts } from "@/lib/api";

type Filter = Category | "All";

function ShopContent() {
  const searchParams = useSearchParams();
  const initial = searchParams.get("category");
  const [filter, setFilter] = useState<Filter>(
    categories.includes(initial as Category) ? (initial as Category) : "All",
  );
  const borderParam = searchParams.get("border");
  const [border, setBorder] = useState<Border | null>(parseBorder(borderParam));
  const [all, setAll] = useState<StorefrontProduct[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    fetchProducts().then((products) => {
      if (cancelled) return;
      setAll(products);
      setLoading(false);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  // Follow links to another collection while the shop is already open.
  useEffect(() => {
    setFilter(categories.includes(initial as Category) ? (initial as Category) : "All");
    setBorder(parseBorder(borderParam));
  }, [initial, borderParam]);

  const visible = useMemo(
    () =>
      all.filter(
        (p) =>
          (filter === "All" || p.category === filter) &&
          (border === null || productBorder(p) === border),
      ),
    [filter, border, all],
  );

  // Collections without sarees stay hidden until the seller adds some. The one
  // in the address bar is kept, so an old link still shows which filter is on.
  const shownCategories = categories.filter(
    (c) => c === filter || all.some((p) => p.category === c),
  );
  const shownBorders = borders.filter(
    (b) => b.id === border || all.some((p) => productBorder(p) === b.id),
  );
  // A single collection holding every saree is not worth a filter.
  const showCategories = shownCategories.length > 1 || filter !== "All";

  return (
    <section>
      <div className="kicker">Shop</div>
      <h2 className="section-title">All sarees</h2>
      <p className="sub">
        Every saree currently in the shop, fresh from the seller&apos;s shelf.
      </p>

      {!loading && showCategories && (
        <div className="filters" role="group" aria-label="Filter by category">
          {(["All", ...shownCategories] as Filter[]).map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={filter === c}
              className={`filter-btn${filter === c ? " active" : ""}`}
              onClick={() => setFilter(c)}
            >
              {c}
            </button>
          ))}
        </div>
      )}

      {!loading && shownBorders.length > 0 && (
        <div className="filters" role="group" aria-label="Filter by border">
          {[{ id: null, label: "All borders" }, ...shownBorders].map((b) => (
            <button
              key={b.label}
              type="button"
              aria-pressed={border === b.id}
              className={`filter-btn${border === b.id ? " active" : ""}`}
              onClick={() => setBorder(b.id)}
            >
              {b.label}
            </button>
          ))}
        </div>
      )}

      {loading ? (
        <p className="empty-state">Loading sarees…</p>
      ) : all.length === 0 ? (
        <p className="empty-state">{arrivingSoonMessage}</p>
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
