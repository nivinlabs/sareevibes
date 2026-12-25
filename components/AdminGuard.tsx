"use client";

import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { adminMe, ApiError, type AdminUser } from "@/lib/api";

/**
 * Wraps seller pages: checks the PHP session via /api/admin/me.php.
 * - 401 → redirect to /admin/login
 * - API unreachable (not deployed yet) → explain, offer sample preview
 *   only when `allowSamplePreview` is set (dashboard/products list).
 */
export default function AdminGuard({
  children,
  allowSamplePreview = false,
}: {
  children: (admin: AdminUser | null) => ReactNode;
  allowSamplePreview?: boolean;
}) {
  const router = useRouter();
  const [admin, setAdmin] = useState<AdminUser | null>(null);
  const [state, setState] = useState<"checking" | "ready" | "unreachable">("checking");

  useEffect(() => {
    let cancelled = false;
    adminMe()
      .then((user) => {
        if (cancelled) return;
        setAdmin(user);
        setState("ready");
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        if (err instanceof ApiError && err.status === 401) {
          router.replace("/admin/login");
        } else {
          setState("unreachable");
        }
      });
    return () => {
      cancelled = true;
    };
  }, [router]);

  if (state === "checking") {
    return <p className="empty-state">Checking seller login…</p>;
  }

  if (state === "unreachable") {
    if (!allowSamplePreview) {
      return (
        <div className="notice" role="alert">
          The shop server (PHP/MySQL API) is not reachable yet, so seller
          pages cannot load. Deploy the <code>api/</code> folder and database
          on Hostinger first — see the deployment steps in the README.
        </div>
      );
    }
    return (
      <>
        <div className="notice" role="status">
          Preview mode: the PHP/MySQL API is not deployed yet, so this page
          shows sample data. Once the API is live on Hostinger you will log
          in at <Link href="/admin/login">/admin/login</Link> and manage real
          products here.
        </div>
        {children(null)}
      </>
    );
  }

  return <>{children(admin)}</>;
}
