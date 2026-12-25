"use client";

import Link from "next/link";
import { useCart } from "./CartProvider";

export default function Header() {
  const { count } = useCart();
  return (
    <header className="site-header">
      <Link href="/" className="logo">
        Saree<span>Vibes</span>
      </Link>
      <nav className="site-nav">
        <Link href="/shop">Shop</Link>
        <Link href="/shop?category=Silk">Silk</Link>
        <Link href="/shop?category=Cotton">Cotton</Link>
        <Link href="/cart">Cart{count > 0 ? ` (${count})` : ""}</Link>
        <Link href="/admin" className="nav-admin">
          Seller
        </Link>
      </nav>
    </header>
  );
}
