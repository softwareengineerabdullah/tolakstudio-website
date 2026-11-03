"use client";
import { useEffect, useState } from "react";
import { getSettings, updateSettings, type SiteSettings } from "@/lib/data";
import { Save, CheckCircle } from "lucide-react";

const DEFAULT: SiteSettings = {
  companyName: "Tolak Studio",
  email: "info@tolakstudio.com",
  phone: "",
  address: "Konya, Türkiye",
  instagram: "",
  linkedin: "",
  twitter: "",
  youtube: "",
  metaTitle: "Tolak Studio — Yazılım & Tasarım Ajansı | Konya",
  metaDescription: "2025 yılında Abdullah Tolak tarafından kurulan Tolak Studio; mobil uygulama, web geliştirme, sosyal medya yönetimi ve dijital reklam alanlarında Türkiye geneline hizmet veren genç ve dinamik bir yazılım ajansıdır.",
  statProjects: "10+",
  statClients: "5+",
  statYears: "1+",
  statSupport: "7/24",
  aboutText1: "Tolak Studio, 2025 yılında Abdullah Tolak tarafından Konya'da genç bir girişimci ruhuyla kurulmuş, yazılım geliştirme ve dijital çözümler alanında faaliyet gösteren bir yazılım ajansıdır. Teknolojiye olan tutkumuz ve yenilikçi bakış açımızla, işletmelerin dijital dünyada güçlü bir şekilde var olmasını sağlıyoruz.",
  aboutText2: "Konya merkezli olmamıza rağmen Türkiye genelindeki müşterilerimize hizmet veriyoruz. Mobil uygulama geliştirmeden web sitesi tasarımına, sosyal medya yönetiminden dijital reklam stratejilerine kadar geniş bir yelpazede çözümler sunarak müşterilerimizin dijital hedeflerine ulaşmalarına yardımcı oluyoruz.",
};

export default function AdminAyarlarPage() {
  const [settings, setSettings] = useState<SiteSettings>(DEFAULT);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    getSettings().then((d) => { setSettings(d); setLoading(false); }).catch(() => setLoading(false));
  }, []);

  const handleSave = async () => {
    setSaving(true);
    try {
      await updateSettings(settings);
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch (err) { alert("Hata: " + err); }
    finally { setSaving(false); }
  };

  const inputStyle = { width: "100%", background: "var(--bg-tertiary)", border: "1px solid var(--border-subtle)", borderRadius: "10px", padding: "0.75rem 1rem", color: "var(--text-primary)", fontSize: "0.9375rem", outline: "none", fontFamily: "var(--font-inter), sans-serif", boxSizing: "border-box" as const };
  const set = (field: keyof SiteSettings) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setSettings((prev) => ({ ...prev, [field]: e.target.value }));

  if (loading) return <div style={{ padding: "2rem", color: "var(--text-muted)" }}>Yükleniyor...</div>;

  return (
    <div style={{ padding: "2rem", maxWidth: 720 }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "2rem" }}>
        <div>
          <h1 style={{ fontSize: "1.75rem", fontWeight: 900, fontFamily: "var(--font-jakarta)" }}>Site Ayarları</h1>
          <p style={{ color: "var(--text-muted)", fontSize: "0.875rem" }}>Şirket bilgileri ve site meta verileri</p>
        </div>
        <button onClick={handleSave} disabled={saving} className="btn-primary" style={{ opacity: saving ? 0.7 : 1 }}>
          {saved ? <><CheckCircle size={16} /> Kaydedildi!</> : <><Save size={16} /> Kaydet</>}
        </button>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
        {/* Company info */}
        <div className="admin-card">
          <h2 style={{ fontFamily: "var(--font-jakarta)", fontWeight: 700, marginBottom: "1.25rem", fontSize: "1rem", color: "var(--gold)" }}>🏢 Şirket Bilgileri</h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            <div>
              <label className="label">Şirket Adı</label>
              <input style={inputStyle} value={settings.companyName} onChange={set("companyName")} onFocus={(e) => (e.target.style.borderColor = "rgba(201,168,76,0.5)")} onBlur={(e) => (e.target.style.borderColor = "var(--border-subtle)")} />
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
              <div>
                <label className="label">E-posta</label>
                <input style={inputStyle} type="email" value={settings.email} onChange={set("email")} onFocus={(e) => (e.target.style.borderColor = "rgba(201,168,76,0.5)")} onBlur={(e) => (e.target.style.borderColor = "var(--border-subtle)")} />
              </div>
              <div>
                <label className="label">Telefon</label>
                <input style={inputStyle} value={settings.phone} onChange={set("phone")} placeholder="+90 5XX XXX XX XX" onFocus={(e) => (e.target.style.borderColor = "rgba(201,168,76,0.5)")} onBlur={(e) => (e.target.style.borderColor = "var(--border-subtle)")} />
              </div>
            </div>
            <div>
              <label className="label">Adres</label>
              <input style={inputStyle} value={settings.address} onChange={set("address")} onFocus={(e) => (e.target.style.borderColor = "rgba(201,168,76,0.5)")} onBlur={(e) => (e.target.style.borderColor = "var(--border-subtle)")} />
            </div>
          </div>
        </div>

        {/* Social media */}
        <div className="admin-card">
          <h2 style={{ fontFamily: "var(--font-jakarta)", fontWeight: 700, marginBottom: "1.25rem", fontSize: "1rem", color: "var(--gold)" }}>📱 Sosyal Medya</h2>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
            {[
              { label: "Instagram URL", field: "instagram" as const, placeholder: "https://instagram.com/tolakstudio" },
              { label: "LinkedIn URL", field: "linkedin" as const, placeholder: "https://linkedin.com/company/tolakstudio" },
              { label: "Twitter URL", field: "twitter" as const, placeholder: "https://twitter.com/tolakstudio" },
              { label: "YouTube URL", field: "youtube" as const, placeholder: "https://youtube.com/@tolakstudio" },
            ].map(({ label, field, placeholder }) => (
              <div key={field}>
                <label className="label">{label}</label>
                <input style={inputStyle} type="url" value={settings[field] || ""} onChange={set(field)} placeholder={placeholder} onFocus={(e) => (e.target.style.borderColor = "rgba(201,168,76,0.5)")} onBlur={(e) => (e.target.style.borderColor = "var(--border-subtle)")} />
              </div>
            ))}
          </div>
        </div>

        {/* SEO */}
        <div className="admin-card">
          <h2 style={{ fontFamily: "var(--font-jakarta)", fontWeight: 700, marginBottom: "1.25rem", fontSize: "1rem", color: "var(--gold)" }}>🔍 SEO / Meta Bilgileri</h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            <div>
              <label className="label">Sayfa Başlığı (Meta Title)</label>
              <input style={inputStyle} value={settings.metaTitle} onChange={set("metaTitle")} onFocus={(e) => (e.target.style.borderColor = "rgba(201,168,76,0.5)")} onBlur={(e) => (e.target.style.borderColor = "var(--border-subtle)")} />
              <p style={{ fontSize: "0.75rem", color: "var(--text-muted)", marginTop: "4px" }}>{settings.metaTitle.length}/60 karakter</p>
            </div>
            <div>
              <label className="label">Meta Açıklama</label>
              <textarea
                style={{ ...inputStyle, resize: "vertical", minHeight: 80 }}
                value={settings.metaDescription}
                onChange={set("metaDescription")}
                onFocus={(e) => (e.target.style.borderColor = "rgba(201,168,76,0.5)")}
                onBlur={(e) => (e.target.style.borderColor = "var(--border-subtle)")}
              />
              <p style={{ fontSize: "0.75rem", color: "var(--text-muted)", marginTop: "4px" }}>{settings.metaDescription.length}/160 karakter</p>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="admin-card">
          <h2 style={{ fontFamily: "var(--font-jakarta)", fontWeight: 700, marginBottom: "1.25rem", fontSize: "1rem", color: "var(--gold)" }}>📊 İstatistikler (Hero & Hakkımızda)</h2>
          <p style={{ fontSize: "0.8125rem", color: "var(--text-muted)", marginBottom: "1rem" }}>
            Sitede görünen &quot;50+ Proje&quot;, &quot;5+ Yıl Deneyim&quot; gibi istatistikleri buradan güncelleyebilirsiniz.
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
            <div>
              <label className="label">Tamamlanan Proje</label>
              <input style={inputStyle} value={settings.statProjects ?? ""} onChange={set("statProjects")} placeholder="50+" onFocus={(e) => (e.target.style.borderColor = "rgba(201,168,76,0.5)")} onBlur={(e) => (e.target.style.borderColor = "var(--border-subtle)")} />
            </div>
            <div>
              <label className="label">Mutlu Müşteri</label>
              <input style={inputStyle} value={settings.statClients ?? ""} onChange={set("statClients")} placeholder="30+" onFocus={(e) => (e.target.style.borderColor = "rgba(201,168,76,0.5)")} onBlur={(e) => (e.target.style.borderColor = "var(--border-subtle)")} />
            </div>
            <div>
              <label className="label">Yıl Deneyim</label>
              <input style={inputStyle} value={settings.statYears ?? ""} onChange={set("statYears")} placeholder="5+" onFocus={(e) => (e.target.style.borderColor = "rgba(201,168,76,0.5)")} onBlur={(e) => (e.target.style.borderColor = "var(--border-subtle)")} />
            </div>
            <div>
              <label className="label">Destek</label>
              <input style={inputStyle} value={settings.statSupport ?? ""} onChange={set("statSupport")} placeholder="24/7" onFocus={(e) => (e.target.style.borderColor = "rgba(201,168,76,0.5)")} onBlur={(e) => (e.target.style.borderColor = "var(--border-subtle)")} />
            </div>
          </div>
        </div>

        {/* About texts */}
        <div className="admin-card">
          <h2 style={{ fontFamily: "var(--font-jakarta)", fontWeight: 700, marginBottom: "1.25rem", fontSize: "1rem", color: "var(--gold)" }}>🏢 Hakkımızda Metinleri</h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            <div>
              <label className="label">Birinci paragraf</label>
              <textarea
                style={{ ...inputStyle, resize: "vertical", minHeight: 80 }}
                value={settings.aboutText1 ?? ""}
                onChange={set("aboutText1")}
                onFocus={(e) => (e.target.style.borderColor = "rgba(201,168,76,0.5)")}
                onBlur={(e) => (e.target.style.borderColor = "var(--border-subtle)")}
              />
            </div>
            <div>
              <label className="label">İkinci paragraf</label>
              <textarea
                style={{ ...inputStyle, resize: "vertical", minHeight: 80 }}
                value={settings.aboutText2 ?? ""}
                onChange={set("aboutText2")}
                onFocus={(e) => (e.target.style.borderColor = "rgba(201,168,76,0.5)")}
                onBlur={(e) => (e.target.style.borderColor = "var(--border-subtle)")}
              />
            </div>
          </div>
        </div>

        <button onClick={handleSave} disabled={saving} className="btn-primary" style={{ alignSelf: "flex-end", opacity: saving ? 0.7 : 1 }}>
          {saved ? <><CheckCircle size={16} /> Kaydedildi!</> : <><Save size={16} /> Ayarları Kaydet</>}
        </button>
      </div>
    </div>
  );
}
