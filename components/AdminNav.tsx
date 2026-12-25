"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { adminLogout } from "@/lib/api";

export default function AdminNav({ loggedIn = false }: { loggedIn?: boolean }) {
  const router = useRouter();

  async function onLogout() {
    try {
      await adminLogout();
    } catch {
      // Session may already be gone; go to login either way.
    }
    router.replace("/admin/login");
  }

  return (
    <nav className="admin-nav" aria-label="Seller back office">
      <Link className="filter-btn" href="/admin">
        Dashboard
      </Link>
      <Link className="filter-btn" href="/admin/products">
        Products
      </Link>
      <Link className="filter-btn" href="/admin/products/new">
        + Add Product
      </Link>
      <Link className="filter-btn" href="/admin/orders">
        Orders
      </Link>
      {loggedIn && (
        <button type="button" className="filter-btn" onClick={() => void onLogout()}>
          Log out
        </button>
      )}
    </nav>
  );
}
