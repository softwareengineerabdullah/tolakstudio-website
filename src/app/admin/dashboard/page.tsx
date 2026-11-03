"use client";
import { useEffect, useState } from "react";
import { collection, getDocs, query, where } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { FolderKanban, Wrench, Star, MessageSquare, FileText, Eye } from "lucide-react";
import Link from "next/link";

interface Stats {
  projects: number;
  services: number;
  references: number;
  unreadMessages: number;
  blogPosts: number;
  totalMessages: number;
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<Stats>({ projects: 0, services: 0, references: 0, unreadMessages: 0, blogPosts: 0, totalMessages: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const [proj, svc, refs, msgs, blog, unread] = await Promise.all([
          getDocs(collection(db, "projects")),
          getDocs(collection(db, "services")),
          getDocs(collection(db, "references")),
          getDocs(collection(db, "messages")),
          getDocs(collection(db, "blog")),
          getDocs(query(collection(db, "messages"), where("read", "==", false))),
        ]);
        setStats({
          projects: proj.size,
          services: svc.size,
          references: refs.size,
          totalMessages: msgs.size,
          blogPosts: blog.size,
          unreadMessages: unread.size,
        });
      } catch {
        // Firebase not configured yet
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const cards = [
    { label: "Toplam Proje", value: stats.projects, icon: FolderKanban, href: "/admin/projeler", color: "#C9A84C" },
    { label: "Hizmetler", value: stats.services, icon: Wrench, href: "/admin/hizmetler", color: "#6366F1" },
    { label: "Referanslar", value: stats.references, icon: Star, href: "/admin/referanslar", color: "#F59E0B" },
    { label: "Blog Yazısı", value: stats.blogPosts, icon: FileText, href: "/admin/blog", color: "#10B981" },
    { label: "Toplam Mesaj", value: stats.totalMessages, icon: MessageSquare, href: "/admin/mesajlar", color: "#8B5CF6" },
    { label: "Okunmamış Mesaj", value: stats.unreadMessages, icon: Eye, href: "/admin/mesajlar", color: "#EF4444" },
  ];

  return (
    <div style={{ padding: "2rem" }}>
      {/* Header */}
      <div style={{ marginBottom: "2rem" }}>
        <h1 style={{ fontSize: "1.75rem", fontWeight: 900, fontFamily: "var(--font-jakarta)", marginBottom: "0.375rem" }}>
          Dashboard
        </h1>
        <p style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>Tolak Studio yönetim paneline hoş geldiniz.</p>
      </div>

      {/* Stat cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: "1.25rem", marginBottom: "2.5rem" }}>
        {cards.map(({ label, value, icon: Icon, href, color }) => (
          <Link key={label} href={href} style={{ textDecoration: "none" }}>
            <div
              className="admin-card"
              style={{ cursor: "pointer", transition: "all 0.2s", display: "flex", alignItems: "center", gap: "1rem" }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.borderColor = color + "44"; (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "var(--border-subtle)"; (e.currentTarget as HTMLElement).style.transform = "none"; }}
            >
              <div style={{ width: 48, height: 48, borderRadius: "12px", background: color + "15", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <Icon size={22} style={{ color }} />
              </div>
              <div>
                <div style={{ fontSize: "1.75rem", fontWeight: 900, fontFamily: "var(--font-jakarta)", color: loading ? "var(--text-muted)" : "var(--text-primary)", transition: "color 0.3s" }}>
                  {loading ? "—" : value}
                </div>
                <div style={{ fontSize: "0.8125rem", color: "var(--text-muted)" }}>{label}</div>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Quick actions */}
      <div className="admin-card">
        <h2 style={{ fontFamily: "var(--font-jakarta)", fontWeight: 700, marginBottom: "1.25rem", fontSize: "1.0625rem" }}>
          Hızlı Eylemler
        </h2>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
          {[
            { href: "/admin/projeler", label: "➕ Yeni Proje" },
            { href: "/admin/hizmetler", label: "➕ Yeni Hizmet" },
            { href: "/admin/referanslar", label: "➕ Referans Ekle" },
            { href: "/admin/blog", label: "✍️ Blog Yaz" },
            { href: "/admin/mesajlar", label: "📨 Mesajlar" },
            { href: "/admin/ayarlar", label: "⚙️ Ayarlar" },
          ].map(({ href, label }) => (
            <Link key={href} href={href}>
              <button
                style={{
                  padding: "0.625rem 1.25rem",
                  background: "var(--bg-tertiary)",
                  border: "1px solid var(--border-subtle)",
                  borderRadius: "10px",
                  color: "var(--text-secondary)",
                  cursor: "pointer",
                  fontSize: "0.875rem",
                  fontFamily: "var(--font-jakarta)",
                  fontWeight: 500,
                  transition: "all 0.2s",
                }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(201,168,76,0.4)"; (e.currentTarget as HTMLElement).style.color = "var(--gold)"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "var(--border-subtle)"; (e.currentTarget as HTMLElement).style.color = "var(--text-secondary)"; }}
              >
                {label}
              </button>
            </Link>
          ))}
        </div>
      </div>

      {/* Link to website */}
      <div style={{ marginTop: "1.5rem", textAlign: "right" }}>
        <a
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          style={{ color: "var(--gold)", fontSize: "0.875rem", textDecoration: "none", display: "inline-flex", alignItems: "center", gap: "6px" }}
        >
          🔗 Siteyi Görüntüle
        </a>
      </div>
    </div>
  );
}
