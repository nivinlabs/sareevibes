"use client";

import AdminNav from "@/components/AdminNav";
import AdminGuard from "@/components/AdminGuard";
import ProductForm from "@/components/ProductForm";

export default function NewProductPage() {
  return (
    <div className="admin-wrap">
      <h1>Add a Saree</h1>
      <p className="admin-sub">
        Upload a photo, set the price and stock, and choose whether it goes
        live in the shop immediately or stays as a draft.
      </p>
      <AdminGuard>
        {() => (
          <>
            <AdminNav loggedIn />
            <ProductForm />
          </>
        )}
      </AdminGuard>
    </div>
  );
}
