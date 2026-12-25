"use client";

import Link from "next/link";
import { useCart } from "@/components/CartProvider";
import { formatINR } from "@/lib/products";

export default function CartPage() {
  const { lines, total, setQty, remove } = useCart();

  return (
    <div className="cart-wrap">
      <div className="kicker">Your Cart</div>
      <h2 className="section-title">Shopping cart</h2>

      {lines.length === 0 ? (
        <div className="empty-state">
          <p>Your cart is empty.</p>
          <Link className="btn" href="/shop">
            Browse Sarees
          </Link>
        </div>
      ) : (
        <>
          {lines.map(({ product, qty }) => (
            <div className="cart-line" key={product.id}>
              <div>
                <h3>{product.name}</h3>
                <div style={{ color: "var(--muted)" }}>
                  {formatINR(product.price)} each
                </div>
              </div>
              <div className="qty-controls">
                <button
                  type="button"
                  aria-label="Decrease quantity"
                  onClick={() => setQty(product.id, qty - 1)}
                >
                  −
                </button>
                <span>{qty}</span>
                <button
                  type="button"
                  aria-label="Increase quantity"
                  onClick={() => setQty(product.id, qty + 1)}
                >
                  +
                </button>
              </div>
              <div style={{ fontWeight: "bold" }}>{formatINR(product.price * qty)}</div>
              <button type="button" className="remove-btn" onClick={() => remove(product.id)}>
                Remove
              </button>
            </div>
          ))}

          <div className="cart-total">
            <span>Total</span>
            <span>{formatINR(total)}</span>
          </div>

          <div className="notice">
            Online checkout with UPI &amp; cards (Razorpay) is coming in the next
            phase. Until then, this cart is a preview of how ordering will work.
          </div>

          <button type="button" className="btn btn-maroon" disabled>
            Checkout — Coming Soon
          </button>
        </>
      )}
    </div>
  );
}
