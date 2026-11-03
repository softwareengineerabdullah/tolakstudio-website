"use client";
import { useEffect, useState, useRef } from "react";
import { getReferences, addReference, updateReference, deleteReference, uploadFile, type Reference } from "@/lib/data";
import { Plus, Pencil, Trash2, X, Check, Image as ImageIcon } from "lucide-react";
import Image from "next/image";

const EMPTY: Omit<Reference, "id" | "createdAt"> = { name: "", company: "", comment: "", rating: 5, avatarUrl: "", order: 1, approved: true };

export default function AdminReferanslarPage() {
  const [refs, setRefs] = useState<Reference[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Reference | null>(null);
  const [form, setForm] = useState<Omit<Reference, "id" | "createdAt">>(EMPTY);
  const [saving, setSaving] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const load = async () => { setLoading(true); const d = await getReferences().catch(() => []); setRefs(d); setLoading(false); };
  useEffect(() => { load(); }, []);

  const openNew = () => { setEditing(null); setForm({ ...EMPTY, order: refs.length + 1, approved: true }); setShowForm(true); };
  const openEdit = (r: Reference) => { setEditing(r); setForm({ name: r.name, company: r.company || "", comment: r.comment || "", rating: r.rating || 5, avatarUrl: r.avatarUrl || "", order: r.order, approved: r.approved ?? true }); setShowForm(true); };

  const handleSave = async () => {
    setSaving(true);
    try {
      if (editing?.id) { await updateReference(editing.id, form); }
      else { await addReference(form); }
      await load();
      setShowForm(false);
    } catch (err) { alert("Hata: " + err); }
    finally { setSaving(false); }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Bu markayı silmek istediğinize emin misiniz?")) return;
    await deleteReference(id).catch(() => {});
    await load();
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return;
    const file = e.target.files[0];
    try {
      setSaving(true);
      const url = await uploadFile(file, `references/${Date.now()}_${file.name}`);
      setForm((prev) => ({ ...prev, avatarUrl: url }));
    } catch (err) {
      alert("Resim yüklenirken hata oluştu.");
    } finally {
      setSaving(false);
    }
  };

  const inputStyle = { width: "100%", background: "var(--bg-tertiary)", border: "1px solid var(--border-subtle)", borderRadius: "10px", padding: "0.75rem 1rem", color: "var(--text-primary)", fontSize: "0.9375rem", outline: "none", fontFamily: "var(--font-inter), sans-serif", boxSizing: "border-box" as const };

  return (
    <div style={{ padding: "2rem" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "2rem" }}>
        <div>
          <h1 style={{ fontSize: "1.75rem", fontWeight: 900, fontFamily: "var(--font-jakarta)" }}>Referans Markalar</h1>
          <p style={{ color: "var(--text-muted)", fontSize: "0.875rem" }}>Birlikte çalıştığınız markaların logolarını yönetin</p>
        </div>
        <button className="btn-primary" onClick={openNew}><Plus size={18} /> Marka Ekle</button>
      </div>

      {loading ? (
        <div style={{ textAlign: "center", padding: "3rem", color: "var(--text-muted)" }}>Yükleniyor...</div>
      ) : refs.length === 0 ? (
        <div className="admin-card" style={{ textAlign: "center", padding: "3rem" }}>
          <p style={{ color: "var(--text-muted)" }}>Henüz eklenmiş marka yok. İlk markanızı ekleyin!</p>
        </div>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: "1rem" }}>
          {refs.map((r) => (
            <div key={r.id} className="admin-card" style={{ border: "1px solid var(--border-subtle)" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "0.875rem" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                  <div style={{ width: 48, height: 48, borderRadius: "8px", background: "var(--bg-tertiary)", border: "1px solid var(--border-subtle)", display: "flex", alignItems: "center", justifyContent: "center", position: "relative", overflow: "hidden" }}>
                    {r.avatarUrl ? (
                      <Image src={r.avatarUrl} alt={r.name} fill style={{ objectFit: "contain" }} />
                    ) : (
                      <ImageIcon size={20} style={{ color: "var(--text-muted)" }} />
                    )}
                  </div>
                  <div>
                    <div style={{ fontWeight: 700, fontFamily: "var(--font-jakarta)", fontSize: "0.9375rem" }}>{r.name}</div>
                    {r.company && <div style={{ fontSize: "0.8125rem", color: "var(--gold)" }}>{r.company}</div>}
                  </div>
                </div>
                <div style={{ display: "flex", gap: "6px" }}>
                  <button onClick={() => openEdit(r)} style={{ width: 30, height: 30, borderRadius: "8px", background: "var(--bg-tertiary)", border: "1px solid var(--border-subtle)", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--text-secondary)" }}><Pencil size={12} /></button>
                  <button onClick={() => handleDelete(r.id!)} style={{ width: 30, height: 30, borderRadius: "8px", background: "rgba(239,68,68,0.08)", border: "1px solid rgba(239,68,68,0.2)", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: "#ef4444" }}><Trash2 size={12} /></button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {showForm && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.7)", backdropFilter: "blur(4px)", zIndex: 2000, display: "flex", alignItems: "center", justifyContent: "center", padding: "1.5rem" }}>
          <div className="glass-card" style={{ width: "100%", maxWidth: 520, padding: "2rem", maxHeight: "90vh", overflowY: "auto" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1.5rem" }}>
              <h2 style={{ fontFamily: "var(--font-jakarta)", fontWeight: 700 }}>{editing ? "Markayı Düzenle" : "Marka Ekle"}</h2>
              <button onClick={() => setShowForm(false)} style={{ background: "none", border: "none", color: "var(--text-muted)", cursor: "pointer" }}><X size={20} /></button>
            </div>
            
            <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
              {/* Logo Yükleme */}
              <div>
                <label className="label">Marka Logosu</label>
                <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                  <div style={{ width: 80, height: 80, borderRadius: "8px", background: "var(--bg-tertiary)", border: "1px dashed var(--border-subtle)", display: "flex", alignItems: "center", justifyContent: "center", position: "relative", overflow: "hidden" }}>
                    {form.avatarUrl ? (
                      <Image src={form.avatarUrl} alt="Preview" fill style={{ objectFit: "contain" }} />
                    ) : (
                      <ImageIcon size={24} style={{ color: "var(--text-muted)" }} />
                    )}
                  </div>
                  <div style={{ flex: 1 }}>
                    <input type="file" accept="image/*" ref={fileInputRef} onChange={handleImageUpload} style={{ display: "none" }} />
                    <button type="button" onClick={() => fileInputRef.current?.click()} className="btn-secondary" style={{ width: "100%", justifyContent: "center", padding: "0.5rem" }} disabled={saving}>
                      {saving ? "Yükleniyor..." : "Logo Yükle (PNG/JPG)"}
                    </button>
                    <p style={{ fontSize: "0.75rem", color: "var(--text-muted)", marginTop: "0.5rem" }}>Arka planı şeffaf (PNG) logo tercih ediniz.</p>
                  </div>
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                <div>
                  <label className="label">Marka Adı *</label>
                  <input style={inputStyle} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="AKF İnşaat" />
                </div>
                <div>
                  <label className="label">Sıra</label>
                  <input type="number" style={inputStyle} value={form.order} onChange={(e) => setForm({ ...form, order: parseInt(e.target.value) })} />
                </div>
              </div>

              <div>
                <label className="label">Web Sitesi (Opsiyonel)</label>
                <input style={inputStyle} value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} placeholder="https://akfinsaat.com" />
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

