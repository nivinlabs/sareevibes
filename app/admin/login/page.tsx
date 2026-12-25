"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { adminLogin } from "@/lib/api";

export default function AdminLoginPage() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setBusy(true);
    const form = new FormData(event.currentTarget);
    try {
      await adminLogin(
        String(form.get("email") ?? "").trim(),
        String(form.get("password") ?? ""),
      );
      router.replace("/admin");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Login failed. Check your email and password.",
      );
      setBusy(false);
    }
  }

  return (
    <div className="admin-wrap" style={{ maxWidth: 520 }}>
      <h1>Seller Login</h1>
      <p className="admin-sub">
        Log in to upload and maintain your sarees. First time? Create the
        seller account with the one-time setup page described in the README,
        then come back here.
      </p>
      {error && (
        <div className="notice notice-error" role="alert">
          {error}
        </div>
      )}
      <form className="form-grid" onSubmit={onSubmit} style={{ gridTemplateColumns: "1fr" }}>
        <div className="field">
          <label htmlFor="email">Seller email</label>
          <input id="email" name="email" type="email" required autoComplete="username" />
        </div>
        <div className="field">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            name="password"
            type="password"
            required
            autoComplete="current-password"
          />
        </div>
        <div className="field">
          <button type="submit" className="btn btn-maroon" disabled={busy}>
            {busy ? "Logging in…" : "Log In"}
          </button>
        </div>
      </form>
    </div>
  );
}
