"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { formatINR, getProduct, productDrape, type Product } from "@/lib/products";
import { fetchProduct } from "@/lib/api";
import AddToCartButton from "./AddToCartButton";

/**
 * Product detail page for static export on shared hosting.
 * Sample slugs are pre-rendered; products added later via the back
 * office are served by the "__shell__" export through the .htaccess
 * rewrite in public/.htaccess. Either way the slug is read from the
 * URL and the product is fetched from the PHP/MySQL API, falling back
 * to the sample catalogue when the API is not deployed yet.
 */
export default function ProductPage() {
  const [product, setProduct] = useState<Product | null | undefined>(undefined);

  useEffect(() => {
    const slug = decodeURIComponent(
      window.location.pathname.replace(/\/+$/, "").split("/").pop() ?? "",
    );
    // Instant paint for samples, then live data replaces it.
    setProduct(getProduct(slug));
    let cancelled = false;
    fetchProduct(slug).then((live) => {
      if (!cancelled) setProduct(live);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  if (product === undefined) {
    return <p className="empty-state">Loading saree…</p>;
  }

  if (product === null) {
    return (
      <div className="empty-state">
        <p>Sorry, this saree could not be found.</p>
        <Link className="btn" href="/shop">
          Browse Sarees
        </Link>
      </div>
    );
  }

  const photo = product.images[0];

  return (
    <div className="product-detail">
      {photo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img className="product-photo" src={photo} alt={product.name} />
      ) : (
        <div
          className="drape"
          style={{ background: productDrape(product) }}
          role="img"
          aria-label={`${product.name} — photo coming soon`}
        />
      )}
      <div>
        <div className="card-category">{product.category}</div>
        <h1>{product.name}</h1>
        <div className="price-row">
          <span className="price" style={{ fontSize: "1.6rem" }}>
            {formatINR(product.price)}
          </span>
          {product.mrp && product.mrp > product.price && (
            <span className="mrp">{formatINR(product.mrp)}</span>
          )}
        </div>
        <p className="desc">{product.description}</p>
        <div className="spec">
          <div>
            <b>Fabric:</b> {product.fabric}
          </div>
          <div>
            <b>Colour:</b> {product.colour}
          </div>
          <div>
            <b>Availability:</b>{" "}
            {product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}
          </div>
        </div>
        <AddToCartButton product={product} disabled={product.stock <= 0} />
        <p style={{ marginTop: 22 }}>
          <Link href="/shop" style={{ color: "var(--maroon)", textDecoration: "underline" }}>
            ← Continue shopping
          </Link>
        </p>
        {product.images.length > 1 && (
          <div className="thumb-row" style={{ marginTop: 24 }}>
            {product.images.map((src) => (
              <span className="thumb" key={src}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={src} alt={product.name} loading="lazy" />
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
