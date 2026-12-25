import AdminNav from "@/components/AdminNav";
import { products } from "@/lib/products";

export default function AdminDashboardPage() {
  const active = products.filter((p) => p.status === "active").length;
  const drafts = products.filter((p) => p.status === "draft").length;
  const outOfStock = products.filter((p) => p.stock <= 0).length;
  const totalStock = products.reduce((n, p) => n + p.stock, 0);

  return (
    <div className="admin-wrap">
      <h1>Seller Back Office</h1>
      <p className="admin-sub">
        Welcome to the SareeVibes seller dashboard. This Phase 1 skeleton runs on
        sample data — seller login (Supabase Auth), live product uploads and order
        management wire up in the next phases.
      </p>
      <AdminNav />

      <div className="stat-grid">
        <div className="stat">
          <div className="value">{active}</div>
          <div className="label">Live products</div>
        </div>
        <div className="stat">
          <div className="value">{drafts}</div>
          <div className="label">Draft products</div>
        </div>
        <div className="stat">
          <div className="value">{totalStock}</div>
          <div className="label">Sarees in stock</div>
        </div>
        <div className="stat">
          <div className="value">{outOfStock}</div>
          <div className="label">Out of stock</div>
        </div>
        <div className="stat">
          <div className="value">0</div>
          <div className="label">Orders (checkout coming soon)</div>
        </div>
      </div>

      <div className="notice">
        Next steps: connect Supabase so products you upload here appear in the shop
        instantly, add seller login so only you can open this page, then enable
        Razorpay checkout so orders start flowing in.
      </div>
    </div>
  );
}
