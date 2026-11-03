"use client";
import { useEffect, useState } from "react";
import { getPackages, addPackage, updatePackage, deletePackage, type Package } from "@/lib/data";
import { Plus, Pencil, Trash2, X, Check, GripVertical, Star } from "lucide-react";

const EMPTY: Omit<Package, "id" | "createdAt"> = { title: "", description: "", label: "Başlangıç", features: [], price: "", isFeatured: false, contactText: "Merhaba, bu paket hakkında bilgi almak istiyorum.", note: "", order: 1 };

export default function AdminPaketlerPage() {
  const [packages, setPackages] = useState<Package[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Package | null>(null);
  const [form, setForm] = useState<Omit<Package, "id" | "createdAt">>(EMPTY);
  const [saving, setSaving] = useState(false);
  const [tempFeature, setTempFeature] = useState("");

  const load = async () => { setLoading(true); const d = await getPackages().catch(() => []); setPackages(d); setLoading(false); };
  useEffect(() => { load(); }, []);

  const openNew = () => { setEditing(null); setForm({ ...EMPTY, order: packages.length + 1 }); setShowForm(true); };
  const openEdit = (s: Package) => { setEditing(s); setForm({ title: s.title, description: s.description, label: s.label, features: s.features || [], price: s.price, isFeatured: s.isFeatured, contactText: s.contactText, note: s.note, order: s.order }); setShowForm(true); };

  const handleSave = async () => {
    setSaving(true);
    try {
      if (editing?.id) { await updatePackage(editing.id, form); }
      else { await addPackage(form); }
      await load();
      setShowForm(false);
    } catch (err) { alert("Hata: " + err); }
    finally { setSaving(false); }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Bu paketi silmek istediğinize emin misiniz?")) return;
    await deletePackage(id).catch(() => {});
    await load();
  };

  const addFeature = () => {
    if (tempFeature.trim()) {
      setForm({ ...form, features: [...form.features, { text: tempFeature.trim(), muted: false }] });
      setTempFeature("");
    }
  };

  const toggleMuted = (idx: number) => {
    const f = [...form.features];
    f[idx].muted = !f[idx].muted;
    setForm({ ...form, features: f });
  };

  const removeFeature = (idx: number) => {
    const f = [...form.features];
    f.splice(idx, 1);
    setForm({ ...form, features: f });
  };

  const inputStyle = { width: "100%", background: "var(--bg-tertiary)", border: "1px solid var(--border-subtle)", borderRadius: "10px", padding: "0.75rem 1rem", color: "var(--text-primary)", fontSize: "0.9375rem", outline: "none", fontFamily: "var(--font-inter), sans-serif", boxSizing: "border-box" as const };

  return (
    <div style={{ padding: "2rem" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "2rem" }}>
        <div>
          <h1 style={{ fontSize: "1.75rem", fontWeight: 900, fontFamily: "var(--font-jakarta)" }}>Paketler</h1>
          <p style={{ color: "var(--text-muted)", fontSize: "0.875rem" }}>Hizmet paketlerini ve fiyatları yönetin</p>
        </div>
        <button className="btn-primary" onClick={openNew}><Plus size={18} /> Yeni Paket</button>
      </div>

      {loading ? (
        <div style={{ textAlign: "center", padding: "3rem", color: "var(--text-muted)" }}>Yükleniyor...</div>
      ) : packages.length === 0 ? (
        <div className="admin-card" style={{ textAlign: "center", padding: "3rem" }}>
          <p style={{ color: "var(--text-muted)" }}>Henüz paket yok. İlk paketi ekleyin!</p>
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
          {packages.map((s, i) => (
            <div key={s.id} className="admin-card" style={{ display: "flex", alignItems: "center", gap: "1rem", border: s.isFeatured ? "1px solid var(--gold)" : undefined }}>
              <GripVertical size={18} style={{ color: "var(--text-muted)", flexShrink: 0, cursor: "grab" }} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontWeight: 700, fontFamily: "var(--font-jakarta)", marginBottom: "4px", display: "flex", alignItems: "center", gap: "8px" }}>
                  {s.title}
                  {s.isFeatured && <Star size={14} style={{ color: "var(--gold)" }} />}
                </div>
                <div style={{ color: "var(--text-muted)", fontSize: "0.875rem" }}>{s.label} • {s.price || "Fiyat Yok"}</div>
              </div>
              <div style={{ display: "flex", gap: "8px", flexShrink: 0 }}>
                <button onClick={() => openEdit(s)} style={{ width: 32, height: 32, borderRadius: "8px", background: "var(--bg-tertiary)", border: "1px solid var(--border-subtle)", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--text-secondary)" }}><Pencil size={14} /></button>
                <button onClick={() => handleDelete(s.id!)} style={{ width: 32, height: 32, borderRadius: "8px", background: "rgba(239,68,68,0.08)", border: "1px solid rgba(239,68,68,0.2)", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: "#ef4444" }}><Trash2 size={14} /></button>
              </div>
            </div>
          ))}
        </div>
      )}

      {showForm && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.7)", backdropFilter: "blur(4px)", zIndex: 2000, display: "flex", alignItems: "center", justifyContent: "center", padding: "1.5rem" }}>
          <div className="glass-card" style={{ width: "100%", maxWidth: 600, padding: "2rem", maxHeight: "90vh", overflowY: "auto" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1.5rem" }}>
              <h2 style={{ fontFamily: "var(--font-jakarta)", fontWeight: 700 }}>{editing ? "Paket Düzenle" : "Yeni Paket Ekle"}</h2>
              <button onClick={() => setShowForm(false)} style={{ background: "none", border: "none", color: "var(--text-muted)", cursor: "pointer" }}><X size={20} /></button>
            </div>
            
            <div style={{ display: "flex", flexDirection: "column", gap: "1.125rem" }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                <div>
                  <label className="label">Başlık *</label>
                  <input style={inputStyle} value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="Örn: Sosyal Paket" />
                </div>
                <div>
                  <label className="label">Etiket *</label>
                  <input style={inputStyle} value={form.label} onChange={(e) => setForm({ ...form, label: e.target.value })} placeholder="Örn: Başlangıç" />
                </div>
              </div>

              <div>
                <label className="label">Açıklama *</label>
                <textarea style={{ ...inputStyle, resize: "vertical", minHeight: 60 }} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                <div>
                  <label className="label">Fiyat</label>
                  <input style={inputStyle} value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} placeholder="Örn: ₺5000 / Ay" />
                </div>
                <div>
                  <label className="label">Sıra</label>
                  <input type="number" style={inputStyle} value={form.order} onChange={(e) => setForm({ ...form, order: parseInt(e.target.value) })} />
                </div>
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                <input type="checkbox" id="isFeatured" checked={form.isFeatured} onChange={(e) => setForm({ ...form, isFeatured: e.target.checked })} />
                <label htmlFor="isFeatured" className="label" style={{ margin: 0, cursor: "pointer" }}>Önerilen Paket (Yıldızlı Gösterim)</label>
              </div>

              <div>
                <label className="label">WhatsApp Mesajı *</label>
                <input style={inputStyle} value={form.contactText} onChange={(e) => setForm({ ...form, contactText: e.target.value })} />
              </div>

              <div>
                <label className="label">Özellikler</label>
                <div style={{ display: "flex", gap: "0.5rem", marginBottom: "0.5rem" }}>
                  <input style={inputStyle} value={tempFeature} onChange={(e) => setTempFeature(e.target.value)} onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addFeature())} placeholder="Yeni özellik yazın ve Ekle'ye basın" />
                  <button type="button" onClick={addFeature} className="btn-secondary" style={{ padding: "0.75rem 1rem" }}>Ekle</button>
                </div>
                
                <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem", marginTop: "1rem" }}>
                  {form.features.map((f, idx) => (
                    <div key={idx} style={{ display: "flex", alignItems: "center", gap: "0.5rem", background: "var(--bg-tertiary)", padding: "0.5rem 1rem", borderRadius: "8px", border: "1px solid var(--border-subtle)" }}>
                      <span style={{ flex: 1, textDecoration: f.muted ? "line-through" : "none", color: f.muted ? "var(--text-muted)" : "var(--text-primary)" }}>{f.text}</span>
                      <button type="button" onClick={() => toggleMuted(idx)} style={{ fontSize: "0.75rem", background: "none", border: "1px solid var(--border-subtle)", borderRadius: "4px", padding: "2px 6px", color: "var(--text-secondary)", cursor: "pointer" }}>{f.muted ? "Aktifleştir" : "Üstünü Çiz"}</button>
                      <button type="button" onClick={() => removeFeature(idx)} style={{ background: "none", border: "none", color: "#ef4444", cursor: "pointer" }}><X size={16} /></button>
                    </div>
                  ))}
                  {form.features.length === 0 && <p style={{ fontSize: "0.875rem", color: "var(--text-muted)" }}>Henüz özellik eklenmedi.</p>}
                </div>
              </div>

              <div>
                <label className="label">Not (Opsiyonel)</label>
                <input style={inputStyle} value={form.note} onChange={(e) => setForm({ ...form, note: e.target.value })} placeholder="Örn: 3 aylık sözleşmelerde geçerlidir" />
              </div>

              <div style={{ display: "flex", gap: "0.75rem", justifyContent: "flex-end", marginTop: "1rem" }}>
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
