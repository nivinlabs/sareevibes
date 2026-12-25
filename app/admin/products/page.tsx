import Link from "next/link";
import AdminNav from "@/components/AdminNav";
import { formatINR, products } from "@/lib/products";

export default function AdminProductsPage() {
  return (
    <div className="admin-wrap">
      <h1>Products</h1>
      <p className="admin-sub">
        Everything in the catalogue, including drafts customers cannot see.
        Sample data for now — live editing arrives with the Supabase phase.
      </p>
      <AdminNav />

      <div className="table-scroll">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Product</th>
              <th>Category</th>
              <th>Price</th>
              <th>Stock</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id}>
                <td>{p.name}</td>
                <td>{p.category}</td>
                <td>{formatINR(p.price)}</td>
                <td>{p.stock}</td>
                <td>
                  {p.stock <= 0 ? (
                    <span className="badge out">Out of stock</span>
                  ) : p.status === "active" ? (
                    <span className="badge">Live</span>
                  ) : (
                    <span className="badge draft">{p.status}</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p style={{ marginTop: 26 }}>
        <Link className="btn btn-maroon" href="/admin/products/new">
          + Add a Saree
        </Link>
      </p>
    </div>
  );
}
