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
          {lines.map((line) => (
            <div className="cart-line" key={line.id}>
              <div>
                <h3>
                  <Link href={`/product/${line.slug}`}>{line.name}</Link>
                </h3>
                <div style={{ color: "var(--muted)" }}>
                  {formatINR(line.price)} each
                </div>
              </div>
              <div className="qty-controls">
                <button
                  type="button"
                  aria-label="Decrease quantity"
                  onClick={() => setQty(line.id, line.qty - 1)}
                >
                  −
                </button>
                <span>{line.qty}</span>
                <button
                  type="button"
                  aria-label="Increase quantity"
                  onClick={() => setQty(line.id, line.qty + 1)}
                >
                  +
                </button>
              </div>
              <div style={{ fontWeight: "bold" }}>{formatINR(line.price * line.qty)}</div>
              <button type="button" className="remove-btn" onClick={() => remove(line.id)}>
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
