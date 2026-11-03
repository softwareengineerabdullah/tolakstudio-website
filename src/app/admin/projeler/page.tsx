"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import {
  getProjects, addProject, updateProject, deleteProject,
  uploadFile, type Project,
} from "@/lib/data";
import {
  Plus, Pencil, Trash2, X, Check, Star, StarOff, Upload, ImagePlus,
} from "lucide-react";

// Apple & Play SVG icons
const AppleIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
  </svg>
);
const PlayIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M3.18 23.76c.28.15.6.23.93.22.4 0 .77-.11 1.1-.31L19.4 15.5l-3.9-3.9L3.18 23.76zm-.73-21.7C2.17 2.4 2 2.77 2 3.17v17.66c0 .4.17.77.45 1.06l.08.08L12.1 12.4l-9.65-10.34zm17.9 8.8l-2.66-1.51-4.17 4.17 4.17 4.17 2.66-1.51c.76-.43 1.26-1.23 1.26-2.16s-.5-1.73-1.26-2.16zM4.11.55L15.5 8.5l-3.9 3.9L4.11.55z" />
  </svg>
);

const TECH_OPTIONS = [
  "React","Next.js","Flutter","React Native","Firebase","Supabase",
  "Node.js","ASP.NET Core","TypeScript","Tailwind CSS","PostgreSQL","MongoDB",
  "Swift","Kotlin","Unity","Unreal Engine",
];
const CATS = ["Web", "Mobil", "Oyun", "Tasarım", "Kurumsal"];

type FormData = Omit<Project, "id" | "createdAt">;
const EMPTY: FormData = {
  title: "", description: "", category: "Web", technologies: [],
  imageUrl: "", screenshots: [], liveUrl: "",
  appStoreUrl: "", playStoreUrl: "", githubUrl: "",
  featured: false, comingSoon: false, order: 0,
};

export default function AdminProjelerPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Project | null>(null);
  const [form, setForm] = useState<FormData>(EMPTY);
  const [saving, setSaving] = useState(false);

  // Cover image
  const [coverFile, setCoverFile] = useState<File | null>(null);
  const [coverPreview, setCoverPreview] = useState("");

  // Screenshots
  const [screenshotFiles, setScreenshotFiles] = useState<File[]>([]);
  const [screenshotPreviews, setScreenshotPreviews] = useState<string[]>([]);
  const [uploadingScreenshots, setUploadingScreenshots] = useState(false);

  const load = async () => {
    setLoading(true);
    const data = await getProjects().catch(() => []);
    setProjects(data);
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const openNew = () => {
    setEditing(null);
    setForm({ ...EMPTY, order: projects.length + 1 });
    setCoverFile(null); setCoverPreview("");
    setScreenshotFiles([]); setScreenshotPreviews([]);
    setShowForm(true);
  };

  const openEdit = (p: Project) => {
    setEditing(p);
    setForm({
      title: p.title, description: p.description, category: p.category,
      technologies: p.technologies, imageUrl: p.imageUrl,
      screenshots: p.screenshots || [],
      liveUrl: p.liveUrl || "", appStoreUrl: p.appStoreUrl || "",
      playStoreUrl: p.playStoreUrl || "", githubUrl: p.githubUrl || "",
      featured: p.featured, comingSoon: p.comingSoon ?? false, order: p.order,
    });
    setCoverPreview(p.imageUrl);
    setCoverFile(null);
    setScreenshotFiles([]);
    setScreenshotPreviews(p.screenshots || []);
    setShowForm(true);
  };

  const handleCoverChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setCoverFile(file);
    setCoverPreview(URL.createObjectURL(file));
  };

  const handleScreenshotsChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    setScreenshotFiles((prev) => [...prev, ...files]);
    setScreenshotPreviews((prev) => [
      ...prev,
      ...files.map((f) => URL.createObjectURL(f)),
    ]);
  };

  const removeScreenshot = (index: number) => {
    // If it's a new file (index within screenshotFiles offset)
    const existingCount = (form.screenshots || []).length;
    if (index >= existingCount) {
      const fileIdx = index - existingCount;
      setScreenshotFiles((prev) => prev.filter((_, i) => i !== fileIdx));
      setScreenshotPreviews((prev) => prev.filter((_, i) => i !== index));
    } else {
      // Remove from already-saved screenshots
      const newShots = [...(form.screenshots || [])];
      newShots.splice(index, 1);
      setForm((f) => ({ ...f, screenshots: newShots }));
      setScreenshotPreviews((prev) => prev.filter((_, i) => i !== index));
    }
  };

  const toggleTech = (tech: string) => {
    setForm((f) => ({
      ...f,
      technologies: f.technologies.includes(tech)
        ? f.technologies.filter((t) => t !== tech)
        : [...f.technologies, tech],
    }));
  };

  const handleSave = async () => {
    if (!form.title.trim()) return alert("Proje adı zorunludur.");
    setSaving(true);
    try {
      // 1. Upload cover image
      let imageUrl = form.imageUrl;
      if (coverFile) {
        imageUrl = await uploadFile(coverFile, `projects/covers/${Date.now()}_${coverFile.name}`);
      }

      // 2. Upload new screenshots
      setUploadingScreenshots(true);
      const existingShots = form.screenshots || [];
      const newShots: string[] = [];
      for (const file of screenshotFiles) {
        const url = await uploadFile(file, `projects/screenshots/${Date.now()}_${file.name}`);
        newShots.push(url);
      }
      setUploadingScreenshots(false);
      const allScreenshots = [...existingShots, ...newShots];

      const data: FormData = {
        ...form, imageUrl,
        screenshots: allScreenshots,
        appStoreUrl: form.appStoreUrl || "",
        playStoreUrl: form.playStoreUrl || "",
        githubUrl: form.githubUrl || "",
      };

      if (editing?.id) {
        await updateProject(editing.id, data);
      } else {
        await addProject(data);
      }
      await load();
      setShowForm(false);
    } catch (err) {
      alert("Kayıt sırasında hata: " + err);
    } finally {
      setSaving(false);
      setUploadingScreenshots(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Bu projeyi silmek istediğinize emin misiniz?")) return;
    await deleteProject(id).catch(() => {});
    await load();
  };

  const inputStyle: React.CSSProperties = {
    width: "100%", background: "var(--bg-tertiary)",
    border: "1px solid var(--border-subtle)", borderRadius: "10px",
    padding: "0.75rem 1rem", color: "var(--text-primary)",
    fontSize: "0.9375rem", outline: "none",
    fontFamily: "var(--font-inter), sans-serif", boxSizing: "border-box",
  };

  const urlInputStyle: React.CSSProperties = {
    ...inputStyle, paddingLeft: "2.5rem",
  };

  return (
    <div style={{ padding: "2rem" }}>
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "2rem" }}>
        <div>
          <h1 style={{ fontSize: "1.75rem", fontWeight: 900, fontFamily: "var(--font-jakarta)" }}>Projeler</h1>
          <p style={{ color: "var(--text-muted)", fontSize: "0.875rem" }}>{projects.length} proje kayıtlı</p>
        </div>
        <button className="btn-primary" onClick={openNew}>
          <Plus size={18} /> Yeni Proje
        </button>
      </div>

      {/* Table */}
      {loading ? (
        <div style={{ textAlign: "center", padding: "3rem", color: "var(--text-muted)" }}>Yükleniyor...</div>
      ) : projects.length === 0 ? (
        <div className="admin-card" style={{ textAlign: "center", padding: "3rem" }}>
          <p style={{ color: "var(--text-muted)" }}>Henüz proje yok. İlk projeyi ekleyin!</p>
        </div>
      ) : (
        <div className="admin-card" style={{ padding: 0, overflow: "hidden" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ background: "var(--bg-tertiary)", borderBottom: "1px solid var(--border-subtle)" }}>
                {["Proje", "Kategori", "Mağaza Linkleri", "Öne Çıkan", "İşlemler"].map((h) => (
                  <th key={h} style={{ padding: "0.875rem 1.25rem", textAlign: "left", fontSize: "0.8125rem", fontWeight: 700, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.05em", whiteSpace: "nowrap" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {projects.map((p, i) => (
                <tr key={p.id}
                  style={{ borderBottom: i < projects.length - 1 ? "1px solid var(--border-subtle)" : "none", transition: "background 0.15s" }}
                  onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.background = "var(--bg-tertiary)")}
                  onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.background = "transparent")}
                >
                  <td style={{ padding: "1rem 1.25rem" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                      {p.imageUrl && (
                        <div style={{ width: 44, height: 44, borderRadius: 8, overflow: "hidden", position: "relative", flexShrink: 0 }}>
                          <Image src={p.imageUrl} alt={p.title} fill style={{ objectFit: "cover" }} />
                        </div>
                      )}
                      <div>
                        <div style={{ fontWeight: 600, fontFamily: "var(--font-jakarta)" }}>{p.title}</div>
                        {p.liveUrl && <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" style={{ fontSize: "0.75rem", color: "var(--gold)", textDecoration: "none" }}>{p.liveUrl}</a>}
                        {(p.screenshots?.length ?? 0) > 0 && (
                          <span style={{ fontSize: "0.7rem", color: "var(--text-muted)", marginLeft: p.liveUrl ? "0.5rem" : 0 }}>
                            📸 {p.screenshots!.length} ekran görüntüsü
                          </span>
                        )}
                      </div>
                    </div>
                  </td>
                  <td style={{ padding: "1rem 1.25rem" }}><span className="tag">{p.category}</span></td>
                  <td style={{ padding: "1rem 1.25rem" }}>
                    <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
                      {p.appStoreUrl && (
                        <a href={p.appStoreUrl} target="_blank" rel="noopener noreferrer"
                          style={{ display: "flex", alignItems: "center", gap: "4px", padding: "3px 10px", background: "rgba(0,122,255,0.1)", border: "1px solid rgba(0,122,255,0.25)", borderRadius: "6px", fontSize: "0.75rem", color: "#60a5fa", textDecoration: "none" }}>
                          <AppleIcon /> App Store
                        </a>
                      )}
                      {p.playStoreUrl && (
                        <a href={p.playStoreUrl} target="_blank" rel="noopener noreferrer"
                          style={{ display: "flex", alignItems: "center", gap: "4px", padding: "3px 10px", background: "rgba(52,211,153,0.1)", border: "1px solid rgba(52,211,153,0.25)", borderRadius: "6px", fontSize: "0.75rem", color: "#34d399", textDecoration: "none" }}>
                          <PlayIcon /> Play Store
                        </a>
                      )}
                      {!p.appStoreUrl && !p.playStoreUrl && <span style={{ color: "var(--text-muted)", fontSize: "0.75rem" }}>—</span>}
                    </div>
                  </td>
                  <td style={{ padding: "1rem 1.25rem" }}>
                    {p.featured ? <Star size={16} style={{ color: "var(--gold)" }} /> : <StarOff size={16} style={{ color: "var(--text-muted)" }} />}
                  </td>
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

      {/* MODAL */}
      {showForm && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.75)", backdropFilter: "blur(4px)", zIndex: 2000, display: "flex", alignItems: "flex-start", justifyContent: "center", padding: "1.5rem", overflowY: "auto" }}>
          <div className="glass-card" style={{ width: "100%", maxWidth: 680, padding: "2rem", marginTop: "1rem", marginBottom: "2rem" }}>
            {/* Modal Header */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1.5rem" }}>
              <h2 style={{ fontFamily: "var(--font-jakarta)", fontWeight: 700 }}>
                {editing ? "Projeyi Düzenle" : "Yeni Proje Ekle"}
              </h2>
              <button onClick={() => setShowForm(false)} style={{ background: "none", border: "none", color: "var(--text-muted)", cursor: "pointer" }}><X size={20} /></button>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
              {/* Temel Bilgiler */}
              <div>
                <label className="label">Proje Adı *</label>
                <input style={inputStyle} value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  placeholder="Örn: Emlak İmparatorluğu"
                  onFocus={(e) => (e.target.style.borderColor = "rgba(201,168,76,0.5)")}
                  onBlur={(e) => (e.target.style.borderColor = "var(--border-subtle)")} />
              </div>

              <div>
                <label className="label">Açıklama *</label>
                <textarea style={{ ...inputStyle, resize: "vertical", minHeight: 100 }}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  placeholder="Projenin kısa açıklaması..."
                  onFocus={(e) => (e.target.style.borderColor = "rgba(201,168,76,0.5)")}
                  onBlur={(e) => (e.target.style.borderColor = "var(--border-subtle)")} />
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                <div>
                  <label className="label">Kategori</label>
                  <select style={{ ...inputStyle, cursor: "pointer" }} value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}>
                    {CATS.map((c) => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label className="label">Sıra</label>
                  <input type="number" style={inputStyle} value={form.order}
                    onChange={(e) => setForm({ ...form, order: parseInt(e.target.value) || 0 })}
                    onFocus={(e) => (e.target.style.borderColor = "rgba(201,168,76,0.5)")}
                    onBlur={(e) => (e.target.style.borderColor = "var(--border-subtle)")} />
                </div>
              </div>

              {/* Cover Image */}
              <div>
                <label className="label">Ana Görsel (Kapak)</label>
                <div style={{ display: "flex", gap: "0.75rem", alignItems: "center" }}>
                  <label style={{ display: "flex", alignItems: "center", gap: "8px", padding: "0.625rem 1rem", background: "var(--bg-tertiary)", border: "1px solid var(--border-subtle)", borderRadius: "10px", cursor: "pointer", fontSize: "0.875rem", color: "var(--text-secondary)" }}>
                    <Upload size={16} /> Kapak Görseli Seç
                    <input type="file" accept="image/*" onChange={handleCoverChange} style={{ display: "none" }} />
                  </label>
                  {coverPreview && (
                    <div style={{ position: "relative", width: 80, height: 50, borderRadius: 8, overflow: "hidden", border: "1px solid var(--border-subtle)" }}>
                      <Image src={coverPreview} alt="cover" fill style={{ objectFit: "cover" }} />
                    </div>
                  )}
                </div>
              </div>

              {/* Screenshots */}
              <div>
                <label className="label" style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <span>Ekran Görüntüleri</span>
                  <span style={{ fontWeight: 400, fontSize: "0.75rem", color: "var(--text-muted)" }}>
                    {screenshotPreviews.length} adet seçildi
                  </span>
                </label>

                {/* Preview grid */}
                {screenshotPreviews.length > 0 && (
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginBottom: "0.75rem" }}>
                    {screenshotPreviews.map((src, idx) => (
                      <div key={idx} style={{ position: "relative", width: 90, height: 60, borderRadius: 8, overflow: "hidden", border: "1px solid var(--border-subtle)" }}>
                        <Image src={src} alt={`ss-${idx}`} fill style={{ objectFit: "cover" }} unoptimized={src.startsWith("blob:")} />
                        <button
                          onClick={() => removeScreenshot(idx)}
                          style={{ position: "absolute", top: 2, right: 2, width: 18, height: 18, borderRadius: "50%", background: "rgba(239,68,68,0.9)", border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 10 }}>
                          ×
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                <label style={{ display: "flex", alignItems: "center", gap: "8px", padding: "0.625rem 1rem", background: "var(--bg-tertiary)", border: "1px dashed var(--border-subtle)", borderRadius: "10px", cursor: "pointer", fontSize: "0.875rem", color: "var(--text-secondary)", width: "fit-content" }}>
                  <ImagePlus size={16} /> Ekran Görüntüsü Ekle
                  <input type="file" accept="image/*" multiple onChange={handleScreenshotsChange} style={{ display: "none" }} />
                </label>
                <p style={{ fontSize: "0.75rem", color: "var(--text-muted)", marginTop: "0.4rem" }}>
                  Birden fazla görsel seçebilirsiniz. Oyun/uygulama ekran görüntüleri için idealdir.
                </p>
              </div>

              {/* Store Links */}
              <div style={{ padding: "1rem 1.25rem", background: "rgba(201,168,76,0.04)", border: "1px solid rgba(201,168,76,0.15)", borderRadius: "12px" }}>
                <p style={{ fontSize: "0.875rem", fontWeight: 600, color: "var(--text-primary)", marginBottom: "1rem", fontFamily: "var(--font-jakarta)" }}>
                  📱 Mağaza & Platform Linkleri
                </p>
                <div style={{ display: "flex", flexDirection: "column", gap: "0.875rem" }}>
                  <div>
                    <label className="label" style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                      <AppleIcon /> App Store URL
                    </label>
                    <div style={{ position: "relative" }}>
                      <input style={urlInputStyle} type="url" value={form.appStoreUrl || ""}
                        onChange={(e) => setForm({ ...form, appStoreUrl: e.target.value })}
                        placeholder="https://apps.apple.com/..."
                        onFocus={(e) => (e.target.style.borderColor = "rgba(96,165,250,0.5)")}
                        onBlur={(e) => (e.target.style.borderColor = "var(--border-subtle)")} />
                    </div>
                  </div>
                  <div>
                    <label className="label" style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                      <PlayIcon /> Play Store URL
                    </label>
                    <input style={inputStyle} type="url" value={form.playStoreUrl || ""}
                      onChange={(e) => setForm({ ...form, playStoreUrl: e.target.value })}
                      placeholder="https://play.google.com/store/apps/..."
                      onFocus={(e) => (e.target.style.borderColor = "rgba(52,211,153,0.5)")}
                      onBlur={(e) => (e.target.style.borderColor = "var(--border-subtle)")} />
                  </div>
                  <div>
                    <label className="label">🌐 Canlı URL (Web)</label>
                    <input style={inputStyle} type="url" value={form.liveUrl || ""}
                      onChange={(e) => setForm({ ...form, liveUrl: e.target.value })}
                      placeholder="https://..."
                      onFocus={(e) => (e.target.style.borderColor = "rgba(201,168,76,0.5)")}
                      onBlur={(e) => (e.target.style.borderColor = "var(--border-subtle)")} />
                  </div>
                  <div>
                    <label className="label">🐙 GitHub URL (opsiyonel)</label>
                    <input style={inputStyle} type="url" value={form.githubUrl || ""}
                      onChange={(e) => setForm({ ...form, githubUrl: e.target.value })}
                      placeholder="https://github.com/..."
                      onFocus={(e) => (e.target.style.borderColor = "rgba(201,168,76,0.5)")}
                      onBlur={(e) => (e.target.style.borderColor = "var(--border-subtle)")} />
                  </div>
                </div>
              </div>

              {/* Technologies */}
              <div>
                <label className="label">Teknolojiler</label>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                  {TECH_OPTIONS.map((tech) => (
                    <button key={tech} type="button" onClick={() => toggleTech(tech)}
                      style={{ padding: "4px 12px", borderRadius: "50px", border: `1px solid ${form.technologies.includes(tech) ? "rgba(201,168,76,0.5)" : "var(--border-subtle)"}`, background: form.technologies.includes(tech) ? "rgba(201,168,76,0.1)" : "transparent", color: form.technologies.includes(tech) ? "var(--gold)" : "var(--text-muted)", cursor: "pointer", fontSize: "0.8125rem", transition: "all 0.15s" }}>
                      {form.technologies.includes(tech) && <Check size={11} style={{ display: "inline", marginRight: 4 }} />}
                      {tech}
                    </button>
                  ))}
                </div>
              </div>

              {/* Featured + Coming Soon */}
              <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                <label style={{ display: "flex", alignItems: "center", gap: "10px", cursor: "pointer" }}>
                  <input type="checkbox" checked={form.featured} onChange={(e) => setForm({ ...form, featured: e.target.checked })}
                    style={{ width: 18, height: 18, accentColor: "var(--gold)" }} />
                  <span style={{ fontSize: "0.9375rem", color: "var(--text-secondary)" }}>⭐ Öne Çıkan Proje</span>
                </label>
                <label style={{ display: "flex", alignItems: "center", gap: "10px", cursor: "pointer" }}>
                  <input type="checkbox" checked={form.comingSoon ?? false} onChange={(e) => setForm({ ...form, comingSoon: e.target.checked })}
                    style={{ width: 18, height: 18, accentColor: "#8B5CF6" }} />
                  <span style={{ fontSize: "0.9375rem", color: "var(--text-secondary)" }}>✦ Çok Yakında Rozeti Göster</span>
                </label>
              </div>

              {/* Actions */}
              <div style={{ display: "flex", gap: "0.75rem", justifyContent: "flex-end", marginTop: "0.5rem" }}>
                <button onClick={() => setShowForm(false)} className="btn-secondary">İptal</button>
                <button onClick={handleSave} disabled={saving} className="btn-primary" style={{ opacity: saving ? 0.7 : 1, minWidth: 120 }}>
                  {saving
                    ? (uploadingScreenshots ? "Görseller yükleniyor..." : "Kaydediliyor...")
                    : <><Check size={16} /> Kaydet</>}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
