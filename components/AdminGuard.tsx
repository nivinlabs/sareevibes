"use client";

import { useEffect, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { adminMe, ApiError, type AdminUser } from "@/lib/api";

/**
 * Wraps seller pages: checks the PHP session via /api/admin/me.php.
 * - 401 → redirect to /admin/login
 * - API unreachable or failing → error message; children never render
 */
export default function AdminGuard({
  children,
}: {
  children: (admin: AdminUser) => ReactNode;
}) {
  const router = useRouter();
  const [admin, setAdmin] = useState<AdminUser | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    adminMe()
      .then((user) => {
        if (cancelled) return;
        setAdmin(user);
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        if (err instanceof ApiError && err.status === 401) {
          router.replace("/admin/login");
        } else {
          setError(err instanceof Error ? err.message : "Something went wrong.");
        }
      });
    return () => {
      cancelled = true;
    };
  }, [router]);

  if (admin === null && error === null) {
    return <p className="empty-state">Checking seller login…</p>;
  }

  if (admin === null) {
    return (
      <div className="notice notice-error" role="alert">
        The back office could not load. {error} If this keeps happening, check
        the API and database on Hostinger (see the README).
      </div>
    );
  }

  return <>{children(admin)}</>;
}
