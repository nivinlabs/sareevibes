"use client";

import Link from "next/link";
import { useCart } from "@/components/CartProvider";
import { formatINR } from "@/lib/products";
import { deliveryNote, whatsappOrderUrl } from "@/lib/whatsappOrder";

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
            {deliveryNote(lines)}
            <br />
            The button below opens WhatsApp with your order typed in. Send the message to
            place your order with us. Online checkout is coming soon.
          </div>

          <a
            className="btn btn-maroon"
            href={whatsappOrderUrl(lines)}
            target="_blank"
            rel="noopener"
          >
            Order on WhatsApp
          </a>
        </>
      )}
    </div>
  );
}
