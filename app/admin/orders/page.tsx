import AdminNav from "@/components/AdminNav";

export default function AdminOrdersPage() {
  return (
    <div className="admin-wrap">
      <h1>Orders</h1>
      <p className="admin-sub">
        Customer orders will appear here once Razorpay checkout is live —
        with payment status, delivery address and fulfilment actions.
      </p>
      <AdminNav />

      <div className="table-scroll">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Order</th>
              <th>Customer</th>
              <th>Items</th>
              <th>Total</th>
              <th>Payment</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td colSpan={6} style={{ textAlign: "center", color: "var(--muted)", padding: 34 }}>
                No orders yet — checkout arrives with the Razorpay phase.
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
