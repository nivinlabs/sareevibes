"use client";

import AdminNav from "@/components/AdminNav";
import AdminGuard from "@/components/AdminGuard";

export default function AdminOrdersPage() {
  return (
    <div className="admin-wrap">
      <h1>Orders</h1>
      <p className="admin-sub">
        Customer orders will appear here once Razorpay checkout is live —
        with payment status, delivery address and fulfilment actions. The
        orders tables already exist in the database schema.
      </p>
      <AdminGuard allowSamplePreview>
        {(admin) => (
          <>
            <AdminNav loggedIn={admin !== null} />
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
                    <td
                      colSpan={6}
                      style={{ textAlign: "center", color: "var(--muted)", padding: 34 }}
                    >
                      No orders yet — checkout arrives with the Razorpay phase.
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </>
        )}
      </AdminGuard>
    </div>
  );
}
