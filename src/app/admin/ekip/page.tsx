"use client";
import { useEffect, useState } from "react";
import { getTeamMembers, addTeamMember, updateTeamMember, deleteTeamMember, uploadFile, type TeamMember } from "@/lib/data";
import { Plus, Pencil, Trash2, X, Check, GripVertical, Image as ImageIcon } from "lucide-react";
import Image from "next/image";

const EMPTY: Omit<TeamMember, "id" | "createdAt"> = { name: "", role: "", imageUrl: "", instagramUrl: "", linkedinUrl: "", twitterUrl: "", order: 1 };

export default function AdminEkipPage() {
  const [members, setMembers] = useState<TeamMember[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<TeamMember | null>(null);
  const [form, setForm] = useState<Omit<TeamMember, "id" | "createdAt">>(EMPTY);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  const load = async () => { setLoading(true); const d = await getTeamMembers().catch(() => []); setMembers(d); setLoading(false); };
  useEffect(() => { load(); }, []);

  const openNew = () => { setEditing(null); setForm({ ...EMPTY, order: members.length + 1 }); setShowForm(true); };
  const openEdit = (s: TeamMember) => { setEditing(s); setForm({ name: s.name, role: s.role, imageUrl: s.imageUrl, instagramUrl: s.instagramUrl, linkedinUrl: s.linkedinUrl, twitterUrl: s.twitterUrl, order: s.order }); setShowForm(true); };

  const handleSave = async () => {
    if (!form.imageUrl) return alert("Lütfen bir fotoğraf yükleyin.");
    setSaving(true);
    try {
      if (editing?.id) { await updateTeamMember(editing.id, form); }
      else { await addTeamMember(form); }
      await load();
      setShowForm(false);
    } catch (err) { alert("Hata: " + err); }
    finally { setSaving(false); }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Bu üyeyi silmek istediğinize emin misiniz?")) return;
    await deleteTeamMember(id).catch(() => {});
    await load();
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return;
    setUploading(true);
    try {
      const file = e.target.files[0];
      const ext = file.name.split(".").pop();
      const path = `team/${Date.now()}.${ext}`;
      const url = await uploadFile(file, path);
      setForm({ ...form, imageUrl: url });
    } catch (err) {
      alert("Yükleme hatası: " + err);
    } finally {
      setUploading(false);
    }
  };

  const inputStyle = { width: "100%", background: "var(--bg-tertiary)", border: "1px solid var(--border-subtle)", borderRadius: "10px", padding: "0.75rem 1rem", color: "var(--text-primary)", fontSize: "0.9375rem", outline: "none", fontFamily: "var(--font-inter), sans-serif", boxSizing: "border-box" as const };

  return (
    <div style={{ padding: "2rem" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "2rem" }}>
        <div>
          <h1 style={{ fontSize: "1.75rem", fontWeight: 900, fontFamily: "var(--font-jakarta)" }}>Ekip</h1>
          <p style={{ color: "var(--text-muted)", fontSize: "0.875rem" }}>Kurucu ekip ve çalışanları yönetin</p>
        </div>
        <button className="btn-primary" onClick={openNew}><Plus size={18} /> Yeni Üye</button>
      </div>

      {loading ? (
        <div style={{ textAlign: "center", padding: "3rem", color: "var(--text-muted)" }}>Yükleniyor...</div>
      ) : members.length === 0 ? (
        <div className="admin-card" style={{ textAlign: "center", padding: "3rem" }}>
          <p style={{ color: "var(--text-muted)" }}>Henüz ekip üyesi yok. İlk üyeyi ekleyin!</p>
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
          {members.map((s) => (
            <div key={s.id} className="admin-card" style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
              <GripVertical size={18} style={{ color: "var(--text-muted)", flexShrink: 0, cursor: "grab" }} />
              <div style={{ width: 48, height: 48, borderRadius: "50%", overflow: "hidden", position: "relative", border: "1px solid var(--border-subtle)", flexShrink: 0 }}>
                {s.imageUrl ? (
                  <Image src={s.imageUrl} alt={s.name} fill style={{ objectFit: "cover" }} />
                ) : (
                  <div style={{ width: "100%", height: "100%", background: "var(--bg-tertiary)" }} />
                )}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontWeight: 700, fontFamily: "var(--font-jakarta)", marginBottom: "4px" }}>{s.name}</div>
                <div style={{ color: "var(--text-muted)", fontSize: "0.875rem" }}>{s.role}</div>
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
          <div className="glass-card" style={{ width: "100%", maxWidth: 520, padding: "2rem", maxHeight: "90vh", overflowY: "auto" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1.5rem" }}>
              <h2 style={{ fontFamily: "var(--font-jakarta)", fontWeight: 700 }}>{editing ? "Üye Düzenle" : "Yeni Üye Ekle"}</h2>
              <button onClick={() => setShowForm(false)} style={{ background: "none", border: "none", color: "var(--text-muted)", cursor: "pointer" }}><X size={20} /></button>
            </div>
            
            <div style={{ display: "flex", flexDirection: "column", gap: "1.125rem" }}>
              
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "1rem", marginBottom: "0.5rem" }}>
                <div style={{ width: 100, height: 100, borderRadius: "50%", border: "2px dashed var(--border-subtle)", overflow: "hidden", position: "relative", display: "flex", alignItems: "center", justifyContent: "center", background: "var(--bg-tertiary)" }}>
                  {form.imageUrl ? (
                    <Image src={form.imageUrl} alt="Preview" fill style={{ objectFit: "cover" }} />
                  ) : (
                    <ImageIcon size={32} style={{ color: "var(--text-muted)" }} />
                  )}
                  {uploading && <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.5)", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: "0.75rem" }}>Yükleniyor...</div>}
                </div>
                <label className="btn-secondary" style={{ padding: "0.5rem 1rem", fontSize: "0.875rem", cursor: "pointer" }}>
                  Fotoğraf Yükle
                  <input type="file" accept="image/*" onChange={handleImageUpload} style={{ display: "none" }} />
                </label>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                <div>
                  <label className="label">Ad Soyad *</label>
                  <input style={inputStyle} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Örn: Abdullah Tolak" />
                </div>
                <div>
                  <label className="label">Sıra *</label>
                  <input type="number" style={inputStyle} value={form.order} onChange={(e) => setForm({ ...form, order: parseInt(e.target.value) })} />
                </div>
              </div>

              <div>
                <label className="label">Ünvan / Rol *</label>
                <input style={inputStyle} value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} placeholder="Örn: Kurucu Ortak" />
              </div>

              <div>
                <label className="label">Instagram Linki</label>
                <input style={inputStyle} value={form.instagramUrl} onChange={(e) => setForm({ ...form, instagramUrl: e.target.value })} placeholder="https://instagram.com/..." />
              </div>
              
              <div>
                <label className="label">LinkedIn Linki</label>
                <input style={inputStyle} value={form.linkedinUrl} onChange={(e) => setForm({ ...form, linkedinUrl: e.target.value })} placeholder="https://linkedin.com/in/..." />
              </div>
              
              <div>
                <label className="label">Twitter Linki</label>
                <input style={inputStyle} value={form.twitterUrl} onChange={(e) => setForm({ ...form, twitterUrl: e.target.value })} placeholder="https://twitter.com/..." />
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
