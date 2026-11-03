"use client";
import { useEffect, useState } from "react";
import { getBlogPosts, addBlogPost, updateBlogPost, deleteBlogPost, type BlogPost } from "@/lib/data";
import { Plus, Pencil, Trash2, X, Check, Globe, FilePen } from "lucide-react";

const CATS = ["Genel", "Teknoloji", "Tasarım", "Mobil", "Web", "Kariyer"];
const EMPTY: Omit<BlogPost, "id" | "createdAt"> = { title: "", slug: "", excerpt: "", content: "", coverImageUrl: "", category: "Genel", status: "draft" };

function toSlug(text: string) {
  return text.toLowerCase().replace(/ğ/g, "g").replace(/ü/g, "u").replace(/ş/g, "s").replace(/ı/g, "i").replace(/ö/g, "o").replace(/ç/g, "c").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

export default function AdminBlogPage() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<BlogPost | null>(null);
  const [form, setForm] = useState<Omit<BlogPost, "id" | "createdAt">>(EMPTY);
  const [saving, setSaving] = useState(false);

  const load = async () => { setLoading(true); const d = await getBlogPosts().catch(() => []); setPosts(d); setLoading(false); };
  useEffect(() => { load(); }, []);

  const openNew = () => { setEditing(null); setForm(EMPTY); setShowForm(true); };
  const openEdit = (p: BlogPost) => { setEditing(p); setForm({ title: p.title, slug: p.slug, excerpt: p.excerpt, content: p.content, coverImageUrl: p.coverImageUrl || "", category: p.category, status: p.status }); setShowForm(true); };

  const handleSave = async () => {
    setSaving(true);
    try {
      const data = { ...form, publishedAt: form.status === "published" ? new Date() : null };
      if (editing?.id) { await updateBlogPost(editing.id, data); }
      else { await addBlogPost(data as Omit<BlogPost, "id" | "createdAt">); }
      await load();
      setShowForm(false);
    } catch (err) { alert("Hata: " + err); }
    finally { setSaving(false); }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Bu yazıyı silmek istediğinize emin misiniz?")) return;
    await deleteBlogPost(id).catch(() => {});
    await load();
  };

  const inputStyle = { width: "100%", background: "var(--bg-tertiary)", border: "1px solid var(--border-subtle)", borderRadius: "10px", padding: "0.75rem 1rem", color: "var(--text-primary)", fontSize: "0.9375rem", outline: "none", fontFamily: "var(--font-inter), sans-serif", boxSizing: "border-box" as const };

  return (
    <div style={{ padding: "2rem" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "2rem" }}>
        <div>
          <h1 style={{ fontSize: "1.75rem", fontWeight: 900, fontFamily: "var(--font-jakarta)" }}>Blog</h1>
          <p style={{ color: "var(--text-muted)", fontSize: "0.875rem" }}>{posts.length} yazı — {posts.filter((p) => p.status === "published").length} yayında</p>
        </div>
        <button className="btn-primary" onClick={openNew}><Plus size={18} /> Yeni Yazı</button>
      </div>

      {loading ? (
        <div style={{ textAlign: "center", padding: "3rem", color: "var(--text-muted)" }}>Yükleniyor...</div>
      ) : posts.length === 0 ? (
        <div className="admin-card" style={{ textAlign: "center", padding: "3rem" }}>
          <p style={{ color: "var(--text-muted)" }}>Henüz blog yazısı yok. İlk yazıyı ekleyin!</p>
        </div>
      ) : (
        <div className="admin-card" style={{ padding: 0, overflow: "hidden" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ background: "var(--bg-tertiary)", borderBottom: "1px solid var(--border-subtle)" }}>
                {["Başlık", "Kategori", "Durum", "Slug", "İşlemler"].map((h) => (
                  <th key={h} style={{ padding: "0.875rem 1.25rem", textAlign: "left", fontSize: "0.8125rem", fontWeight: 700, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.05em" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {posts.map((p, i) => (
                <tr key={p.id} style={{ borderBottom: i < posts.length - 1 ? "1px solid var(--border-subtle)" : "none", transition: "background 0.15s" }}
                  onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.background = "var(--bg-tertiary)")}
                  onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.background = "transparent")}
                >
                  <td style={{ padding: "1rem 1.25rem", fontWeight: 600, fontFamily: "var(--font-jakarta)", fontSize: "0.9rem" }}>{p.title}</td>
                  <td style={{ padding: "1rem 1.25rem" }}><span className="tag">{p.category}</span></td>
                  <td style={{ padding: "1rem 1.25rem" }}>
                    <span style={{
                      display: "inline-flex", alignItems: "center", gap: "5px", padding: "4px 12px", borderRadius: "50px", fontSize: "0.75rem", fontWeight: 700,
                      background: p.status === "published" ? "rgba(34,197,94,0.12)" : "rgba(255,255,255,0.06)",
                      color: p.status === "published" ? "#22c55e" : "var(--text-muted)",
                      border: `1px solid ${p.status === "published" ? "rgba(34,197,94,0.25)" : "var(--border-subtle)"}`,
                    }}>
                      {p.status === "published" ? <><Globe size={11} /> Yayında</> : <><FilePen size={11} /> Taslak</>}
                    </span>
                  </td>
                  <td style={{ padding: "1rem 1.25rem", color: "var(--text-muted)", fontSize: "0.8125rem", fontFamily: "monospace" }}>/{p.slug}</td>
                  <td style={{ padding: "1rem 1.25rem" }}>
                    <div style={{ display: "flex", gap: "8px" }}>
                      <button onClick={() => openEdit(p)} style={{ width: 32, height: 32, borderRadius: "8px", background: "var(--bg-tertiary)", border: "1px solid var(--border-subtle)", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--text-secondary)" }}><Pencil size={14} /></button>
                      <button onClick={() => handleDelete(p.id!)} style={{ width: 32, height: 32, borderRadius: "8px", background: "rgba(239,68,68,0.08)", border: "1px solid rgba(239,68,68,0.2)", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: "#ef4444" }}><Trash2 size={14} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {showForm && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.75)", backdropFilter: "blur(4px)", zIndex: 2000, display: "flex", alignItems: "flex-start", justifyContent: "center", padding: "2rem", overflowY: "auto" }}>
          <div className="glass-card" style={{ width: "100%", maxWidth: 680, padding: "2rem", marginTop: "1rem" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1.5rem" }}>
              <h2 style={{ fontFamily: "var(--font-jakarta)", fontWeight: 700 }}>{editing ? "Yazıyı Düzenle" : "Yeni Blog Yazısı"}</h2>
              <button onClick={() => setShowForm(false)} style={{ background: "none", border: "none", color: "var(--text-muted)", cursor: "pointer" }}><X size={20} /></button>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "1.125rem" }}>
              <div>
                <label className="label">Başlık *</label>
                <input style={inputStyle} value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value, slug: toSlug(e.target.value) })} placeholder="Blog yazısının başlığı" onFocus={(e) => (e.target.style.borderColor = "rgba(201,168,76,0.5)")} onBlur={(e) => (e.target.style.borderColor = "var(--border-subtle)")} />
              </div>
              <div>
                <label className="label">Slug (URL)</label>
                <input style={{ ...inputStyle, fontFamily: "monospace" }} value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} placeholder="blog-yazisi-url" onFocus={(e) => (e.target.style.borderColor = "rgba(201,168,76,0.5)")} onBlur={(e) => (e.target.style.borderColor = "var(--border-subtle)")} />
              </div>
              <div>
                <label className="label">Özet *</label>
                <textarea style={{ ...inputStyle, resize: "vertical", minHeight: 80 }} value={form.excerpt} onChange={(e) => setForm({ ...form, excerpt: e.target.value })} placeholder="Kısa özet (liste görünümünde gösterilir)" onFocus={(e) => (e.target.style.borderColor = "rgba(201,168,76,0.5)")} onBlur={(e) => (e.target.style.borderColor = "var(--border-subtle)")} />
              </div>
              <div>
                <label className="label">İçerik *</label>
                <textarea style={{ ...inputStyle, resize: "vertical", minHeight: 200 }} value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })} placeholder="Blog yazısının tam içeriği..." onFocus={(e) => (e.target.style.borderColor = "rgba(201,168,76,0.5)")} onBlur={(e) => (e.target.style.borderColor = "var(--border-subtle)")} />
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                <div>
                  <label className="label">Kategori</label>
                  <select style={{ ...inputStyle, cursor: "pointer" }} value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
                    {CATS.map((c) => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label className="label">Durum</label>
                  <select style={{ ...inputStyle, cursor: "pointer" }} value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value as "draft" | "published" })}>
                    <option value="draft">Taslak</option>
                    <option value="published">Yayınla</option>
                  </select>
                </div>
              </div>
              <div style={{ display: "flex", gap: "0.75rem", justifyContent: "flex-end" }}>
                <button onClick={() => setShowForm(false)} className="btn-secondary">İptal</button>
                <button onClick={handleSave} disabled={saving} className="btn-primary" style={{ opacity: saving ? 0.7 : 1 }}>
                  {saving ? "Kaydediliyor..." : <><Check size={16} /> Kaydet</>}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
