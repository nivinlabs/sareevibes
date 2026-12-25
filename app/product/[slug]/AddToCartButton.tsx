"use client";

import { useState } from "react";
import Link from "next/link";
import { useCart } from "@/components/CartProvider";
import type { StorefrontProduct } from "@/lib/products";

export default function AddToCartButton({
  product,
  disabled,
}: {
  product: StorefrontProduct;
  disabled?: boolean;
}) {
  const { add } = useCart();
  const [added, setAdded] = useState(false);

  if (disabled) {
    return (
      <button type="button" className="btn btn-maroon" disabled>
        Out of Stock
      </button>
    );
  }

  return (
    <span style={{ display: "inline-flex", gap: 14, alignItems: "center", flexWrap: "wrap" }}>
      <button
        type="button"
        className="btn btn-maroon"
        onClick={() => {
          add(product);
          setAdded(true);
        }}
      >
        Add to Cart
      </button>
      {added && (
        <Link href="/cart" style={{ color: "var(--maroon)", textDecoration: "underline" }}>
          Added ✓ View cart
        </Link>
      )}
    </span>
  );
}
