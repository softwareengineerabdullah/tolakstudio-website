"use client";
import { useState, useEffect } from "react";
import { addMessage, onSettingsChange, type SiteSettings } from "@/lib/data";
import { Mail, Phone, MapPin, Send, CheckCircle, AlertCircle } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";

export default function ContactSection() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "", message: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [settings, setSettings] = useState<SiteSettings | null>(null);

  useEffect(() => {
    const unsub = onSettingsChange(setSettings);
    return () => unsub();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    try {
      await addMessage(form);
      setStatus("success");
      setForm({ name: "", email: "", phone: "", subject: "", message: "" });
    } catch {
      setStatus("error");
    }
  };

  const inputStyle = {
    width: "100%",
    background: "var(--bg-tertiary)",
    border: "1px solid var(--border-subtle)",
    borderRadius: "10px",
    padding: "0.8125rem 1rem",
    color: "var(--text-primary)",
    fontSize: "0.9375rem",
    fontFamily: "var(--font-inter), sans-serif",
    outline: "none",
    transition: "border-color 0.2s",
    boxSizing: "border-box" as const,
  };

  const contactItems = [
    {
      icon: Mail,
      label: "E-posta",
      value: settings?.email || "info@tolakstudio.com",
    },
    {
      icon: Phone,
      label: "Telefon",
      value: settings?.phone || "—",
    },
    {
      icon: MapPin,
      label: "Konum",
      value: settings?.address || "Türkiye",
    },
  ];

  return (
    <section id="iletisim" className="section">
      <div className="container-custom">
        {/* Header */}
        <ScrollReveal direction="up" delay={0}>
          <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
            <div className="section-label" style={{ display: "inline-block" }}>Bize Ulaşın</div>
            <h2 style={{ fontSize: "clamp(1.875rem, 4vw, 3rem)", fontWeight: 900, marginBottom: "1rem" }}>
              Projenizi <span className="text-gradient">Konuşalım</span>
            </h2>
            <p style={{ color: "var(--text-secondary)", fontSize: "1.0625rem", maxWidth: "540px", margin: "0 auto", lineHeight: 1.7 }}>
              Fikrinizi bize anlatın, birlikte hayata geçirelim. İlk görüşme tamamen ücretsiz.
            </p>
          </div>
        </ScrollReveal>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1.5fr", gap: "3rem", alignItems: "start" }} className="contact-grid">
          {/* Left - info */}
          <ScrollReveal direction="left" delay={100} duration={700}>
            <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            {contactItems.map(({ icon: Icon, label, value }) => (
              <div
                key={label}
                className="glass-card"
                style={{ padding: "1.5rem", display: "flex", alignItems: "center", gap: "1rem" }}
              >
                <div
                  style={{
                    width: 48, height: 48, borderRadius: "12px",
                    background: "linear-gradient(135deg, rgba(201,168,76,0.15), rgba(201,168,76,0.05))",
                    border: "1px solid rgba(201,168,76,0.2)",
                    display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
                  }}
                >
                  <Icon size={20} style={{ color: "var(--gold)" }} />
                </div>
                <div>
                  <div style={{ fontSize: "0.8125rem", color: "var(--text-muted)", marginBottom: "2px" }}>{label}</div>
                  <div style={{ fontWeight: 600, color: "var(--text-primary)" }}>{value}</div>
                </div>
              </div>
            ))}

            {/* CTA card */}
            <div
              style={{
                padding: "1.5rem",
                borderRadius: "16px",
                background: "linear-gradient(135deg, rgba(201,168,76,0.12), rgba(201,168,76,0.03))",
                border: "1px solid rgba(201,168,76,0.2)",
              }}
            >
              <p style={{ color: "var(--text-secondary)", fontSize: "0.9375rem", lineHeight: 1.65 }}>
                💡 <strong style={{ color: "var(--gold)" }}>Hızlı cevap</strong> için formu doldurun veya doğrudan e-posta gönderin. En geç 24 saat içinde dönüş yapıyoruz.
              </p>
            </div>
            </div>
          </ScrollReveal>

          {/* Right - form */}
          <ScrollReveal direction="right" delay={200} duration={700}>
            <div className="glass-card" style={{ padding: "2rem" }}>
            {status === "success" ? (
              <div style={{ textAlign: "center", padding: "2rem 0", display: "flex", flexDirection: "column", alignItems: "center", gap: "1rem" }}>
                <CheckCircle size={56} style={{ color: "#22c55e" }} />
                <h3 style={{ fontFamily: "var(--font-jakarta)", fontWeight: 700, fontSize: "1.25rem" }}>Mesajınız Alındı!</h3>
                <p style={{ color: "var(--text-secondary)" }}>En geç 24 saat içinde size dönüş yapacağız.</p>
                <button className="btn-primary" onClick={() => setStatus("idle")}>Yeni Mesaj Gönder</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                  <div>
                    <label className="label">Ad Soyad *</label>
                    <input
                      style={inputStyle}
                      placeholder="Adınız Soyadınız"
                      value={form.name}
                      required
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      onFocus={(e) => (e.target.style.borderColor = "rgba(201,168,76,0.5)")}
                      onBlur={(e) => (e.target.style.borderColor = "var(--border-subtle)")}
                    />
                  </div>
                  <div>
                    <label className="label">E-posta *</label>
                    <input
                      style={inputStyle}
                      type="email"
                      placeholder="ornek@email.com"
                      value={form.email}
                      required
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      onFocus={(e) => (e.target.style.borderColor = "rgba(201,168,76,0.5)")}
                      onBlur={(e) => (e.target.style.borderColor = "var(--border-subtle)")}
                    />
                  </div>
                </div>
                <div>
                  <label className="label">Telefon</label>
                  <input
                    style={inputStyle}
                    placeholder="+90 5XX XXX XX XX"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    onFocus={(e) => (e.target.style.borderColor = "rgba(201,168,76,0.5)")}
                    onBlur={(e) => (e.target.style.borderColor = "var(--border-subtle)")}
                  />
                </div>
                <div>
                  <label className="label">Konu *</label>
                  <input
                    style={inputStyle}
                    placeholder="Projenizin konusu"
                    value={form.subject}
                    required
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    onFocus={(e) => (e.target.style.borderColor = "rgba(201,168,76,0.5)")}
                    onBlur={(e) => (e.target.style.borderColor = "var(--border-subtle)")}
                  />
                </div>
                <div>
                  <label className="label">Mesajınız *</label>
                  <textarea
                    style={{ ...inputStyle, resize: "vertical", minHeight: 130 }}
                    placeholder="Projeniz hakkında detaylı bilgi verin..."
                    value={form.message}
                    required
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    onFocus={(e) => (e.target.style.borderColor = "rgba(201,168,76,0.5)")}
                    onBlur={(e) => (e.target.style.borderColor = "var(--border-subtle)")}
                  />
                </div>

                {status === "error" && (
                  <div style={{ display: "flex", alignItems: "center", gap: "8px", color: "#ef4444", fontSize: "0.875rem" }}>
                    <AlertCircle size={16} />
                    Bir hata oluştu. Lütfen tekrar deneyin.
                  </div>
                )}

                <button
                  type="submit"
                  className="btn-primary"
                  disabled={status === "loading"}
                  style={{ justifyContent: "center", opacity: status === "loading" ? 0.7 : 1 }}
                >
                  {status === "loading" ? "Gönderiliyor..." : (
                    <>
                      <Send size={18} />
                      Mesaj Gönder
                    </>
                  )}
                </button>
              </form>
            )}
            </div>
          </ScrollReveal>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .contact-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
