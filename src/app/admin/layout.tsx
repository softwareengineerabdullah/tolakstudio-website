"use client";
import { useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useAuth } from "@/lib/AuthContext";
import AdminSidebar from "@/components/layout/AdminSidebar";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const isLoginPage = pathname === "/admin/login";

  useEffect(() => {
    // Giriş yapılmamış ve login sayfasında değilsek yönlendir
    if (!loading && !user && !isLoginPage) {
      router.replace("/admin/login");
    }
    // Giriş yapılmışsa ve login sayfasındaysak dashboard'a yönlendir
    if (!loading && user && isLoginPage) {
      router.replace("/admin/dashboard");
    }
  }, [user, loading, router, isLoginPage]);

  // Login sayfasında auth guard'a gerek yok, direkt render et
  if (isLoginPage) {
    return <>{children}</>;
  }

  // Auth yüklenirken spinner göster
  if (loading) {
    return (
      <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "var(--bg-primary)" }}>
        <div style={{ textAlign: "center" }}>
          <div
            style={{
              width: 48, height: 48, borderRadius: "50%",
              border: "3px solid var(--border-subtle)",
              borderTopColor: "var(--gold)",
              animation: "spin 0.8s linear infinite",
              margin: "0 auto 1rem",
            }}
          />
          <p style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>Yükleniyor...</p>
        </div>
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      </div>
    );
  }

  if (!user) return null;

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <AdminSidebar />
      <main style={{ flex: 1, background: "var(--bg-primary)", overflowY: "auto" }}>
        {children}
      </main>
    </div>
  );
}
