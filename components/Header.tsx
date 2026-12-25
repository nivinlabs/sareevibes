"use client";

import Link from "next/link";
import { useCart } from "./CartProvider";

export default function Header() {
  const { count } = useCart();
  return (
    <header className="site-header">
      <Link href="/" className="logo">
        SareeVibes
      </Link>
      <nav className="site-nav" aria-label="Main">
        <Link href="/shop">Sarees</Link>
        <Link href="/#about">About</Link>
        {/* The contact block is the footer, which is on every page. */}
        <a href="#contact">Contact</a>
        <Link href="/cart">Cart{count > 0 ? ` (${count})` : ""}</Link>
      </nav>
    </header>
  );
}
