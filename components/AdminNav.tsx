import Link from "next/link";

export default function AdminNav() {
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
    </nav>
  );
}
