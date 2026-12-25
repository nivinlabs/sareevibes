"use client";

import Link from "next/link";
import { formatINR, productDrape, type StorefrontProduct } from "@/lib/products";
import { useCart } from "./CartProvider";

export default function ProductCard({ product }: { product: StorefrontProduct }) {
  const { add } = useCart();
  const outOfStock = !product.available;
  const photo = product.images[0];
  return (
    <article className="card">
      <Link href={`/product/${product.slug}`}>
        {photo ? (
          // Plain <img>: photos are served by /api/image.php on the same
          // shared hosting; next/image optimisation needs a server.
          // eslint-disable-next-line @next/next/no-img-element
          <img className="card-photo" src={photo} alt={product.name} loading="lazy" />
        ) : (
          <div
            className="drape"
            style={{ background: productDrape(product) }}
            aria-hidden="true"
          />
        )}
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
          onClick={() => add(product)}
        >
          {outOfStock ? "Out of Stock" : "Add to Cart"}
        </button>
      </div>
    </article>
  );
}
