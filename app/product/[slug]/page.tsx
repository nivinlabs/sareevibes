"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import SareePhoto from "@/components/SareePhoto";
import { formatINR, productDrape, type StorefrontProduct } from "@/lib/products";
import { fetchProduct } from "@/lib/api";
import { whatsappOrderUrl } from "@/lib/whatsappOrder";
import AddToCartButton from "./AddToCartButton";

/**
 * Product detail page for static export on shared hosting.
 * Every product is served by the "__shell__" export through the
 * rewrite in public/.htaccess. The slug is read from the URL and the
 * product is fetched from the PHP/MySQL API.
 */
export default function ProductPage() {
  const [product, setProduct] = useState<StorefrontProduct | null | undefined>(undefined);

  useEffect(() => {
    const slug = decodeURIComponent(
      window.location.pathname.replace(/\/+$/, "").split("/").pop() ?? "",
    );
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
        <div className="product-photo">
          <SareePhoto src={photo} alt={product.name} eager />
          <a href={photo} target="_blank" rel="noopener">
            See the full photo
          </a>
        </div>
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
          {!product.available && (
            <div>
              <b>Availability:</b> Out of stock
            </div>
          )}
        </div>
        <AddToCartButton product={product} disabled={!product.available} />
        {product.available && (
          <p style={{ marginTop: 14 }}>
            <a
              className="btn btn-outline"
              href={whatsappOrderUrl([{ name: product.name, price: product.price, qty: 1 }])}
              target="_blank"
              rel="noopener"
            >
              Order on WhatsApp
            </a>
          </p>
        )}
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
