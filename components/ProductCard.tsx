"use client";

import Link from "next/link";
import { formatINR, type Product } from "@/lib/products";
import { useCart } from "./CartProvider";

export default function ProductCard({ product }: { product: Product }) {
  const { add } = useCart();
  const outOfStock = product.stock <= 0;
  return (
    <article className="card">
      <Link href={`/product/${product.slug}`}>
        <div className="drape" style={{ background: product.drape }} aria-hidden="true" />
      </Link>
      <div className="card-body">
        <div className="card-category">{product.category}</div>
        <h3>
          <Link href={`/product/${product.slug}`}>{product.name}</Link>
        </h3>
        <div className="price-row">
          <span className="price">{formatINR(product.price)}</span>
          {product.mrp && product.mrp > product.price && (
            <span className="mrp">{formatINR(product.mrp)}</span>
          )}
        </div>
        <button
          type="button"
          className="btn btn-small"
          disabled={outOfStock}
          onClick={() => add(product.id)}
        >
          {outOfStock ? "Out of Stock" : "Add to Cart"}
        </button>
      </div>
    </article>
  );
}
