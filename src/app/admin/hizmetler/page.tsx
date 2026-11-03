"use client";
import { useEffect, useState } from "react";
import { getServices, addService, updateService, deleteService, type Service } from "@/lib/data";
import { Plus, Pencil, Trash2, X, Check, GripVertical } from "lucide-react";

const ICON_OPTIONS = ["Smartphone", "Globe", "Palette", "Building2", "Database", "Shield", "Zap", "LayoutTemplate", "Code2", "TrendingUp", "Layers", "Lightbulb"];
const EMPTY: Omit<Service, "id" | "createdAt"> = { title: "", description: "", icon: "Globe", order: 1 };

export default function AdminHizmetlerPage() {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Service | null>(null);
  const [form, setForm] = useState<Omit<Service, "id" | "createdAt">>(EMPTY);
  const [saving, setSaving] = useState(false);

  const load = async () => { setLoading(true); const d = await getServices().catch(() => []); setServices(d); setLoading(false); };
  useEffect(() => { load(); }, []);

  const openNew = () => { setEditing(null); setForm({ ...EMPTY, order: services.length + 1 }); setShowForm(true); };
  const openEdit = (s: Service) => { setEditing(s); setForm({ title: s.title, description: s.description, icon: s.icon, order: s.order }); setShowForm(true); };

  const handleSave = async () => {
    setSaving(true);
    try {
      if (editing?.id) { await updateService(editing.id, form); }
      else { await addService(form); }
      await load();
      setShowForm(false);
    } catch (err) { alert("Hata: " + err); }
    finally { setSaving(false); }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Bu hizmeti silmek istediğinize emin misiniz?")) return;
    await deleteService(id).catch(() => {});
    await load();
  };

  const inputStyle = { width: "100%", background: "var(--bg-tertiary)", border: "1px solid var(--border-subtle)", borderRadius: "10px", padding: "0.75rem 1rem", color: "var(--text-primary)", fontSize: "0.9375rem", outline: "none", fontFamily: "var(--font-inter), sans-serif", boxSizing: "border-box" as const };

  return (
    <div style={{ padding: "2rem" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "2rem" }}>
        <div>
          <h1 style={{ fontSize: "1.75rem", fontWeight: 900, fontFamily: "var(--font-jakarta)" }}>Hizmetler</h1>
          <p style={{ color: "var(--text-muted)", fontSize: "0.875rem" }}>Ana sayfada gösterilen hizmetleri yönetin</p>
        </div>
        <button className="btn-primary" onClick={openNew}><Plus size={18} /> Yeni Hizmet</button>
      </div>

      {loading ? (
        <div style={{ textAlign: "center", padding: "3rem", color: "var(--text-muted)" }}>Yükleniyor...</div>
      ) : services.length === 0 ? (
        <div className="admin-card" style={{ textAlign: "center", padding: "3rem" }}>
          <p style={{ color: "var(--text-muted)" }}>Henüz hizmet yok. İlk hizmeti ekleyin!</p>
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
          {services.map((s, i) => (
            <div key={s.id} className="admin-card" style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
              <GripVertical size={18} style={{ color: "var(--text-muted)", flexShrink: 0, cursor: "grab" }} />
              <div
                style={{ width: 44, height: 44, borderRadius: "12px", background: "rgba(201,168,76,0.1)", border: "1px solid rgba(201,168,76,0.2)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, fontSize: "1.25rem" }}
              >
                🔧
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontWeight: 700, fontFamily: "var(--font-jakarta)", marginBottom: "4px" }}>{s.title}</div>
                <div style={{ color: "var(--text-muted)", fontSize: "0.875rem", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{s.description}</div>
              </div>
              <span style={{ fontSize: "0.75rem", color: "var(--gold)", background: "rgba(201,168,76,0.08)", padding: "3px 10px", borderRadius: "6px", fontFamily: "monospace" }}>{s.icon}</span>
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
          <div className="glass-card" style={{ width: "100%", maxWidth: 520, padding: "2rem" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1.5rem" }}>
              <h2 style={{ fontFamily: "var(--font-jakarta)", fontWeight: 700 }}>{editing ? "Hizmet Düzenle" : "Yeni Hizmet Ekle"}</h2>
              <button onClick={() => setShowForm(false)} style={{ background: "none", border: "none", color: "var(--text-muted)", cursor: "pointer" }}><X size={20} /></button>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "1.125rem" }}>
              <div>
                <label className="label">Başlık *</label>
                <input style={inputStyle} value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="Örn: Mobil Uygulama" onFocus={(e) => (e.target.style.borderColor = "rgba(201,168,76,0.5)")} onBlur={(e) => (e.target.style.borderColor = "var(--border-subtle)")} />
              </div>
              <div>
                <label className="label">Açıklama *</label>
                <textarea style={{ ...inputStyle, resize: "vertical", minHeight: 80 }} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="Hizmet açıklaması..." onFocus={(e) => (e.target.style.borderColor = "rgba(201,168,76,0.5)")} onBlur={(e) => (e.target.style.borderColor = "var(--border-subtle)")} />
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                <div>
                  <label className="label">İkon</label>
                  <select style={{ ...inputStyle, cursor: "pointer" }} value={form.icon} onChange={(e) => setForm({ ...form, icon: e.target.value })}>
                    {ICON_OPTIONS.map((ic) => <option key={ic} value={ic}>{ic}</option>)}
                  </select>
                </div>
                <div>
                  <label className="label">Sıra</label>
                  <input type="number" style={inputStyle} value={form.order} onChange={(e) => setForm({ ...form, order: parseInt(e.target.value) })} onFocus={(e) => (e.target.style.borderColor = "rgba(201,168,76,0.5)")} onBlur={(e) => (e.target.style.borderColor = "var(--border-subtle)")} />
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
