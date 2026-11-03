"use client";
import Image from "next/image";
import { ArrowRight, Sparkles, Code2, Layers } from "lucide-react";
import { useEffect, useState } from "react";
import { onSettingsChange, type SiteSettings } from "@/lib/data";

export default function HeroSection() {
  const [settings, setSettings] = useState<SiteSettings | null>(null);

  useEffect(() => {
    const unsub = onSettingsChange(setSettings);
    return () => unsub();
  }, []);

  return (
    <section
      id="hero"
      style={{
        position: "relative",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        overflow: "hidden",
      }}
    >
      {/* Background layers */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse 80% 60% at 50% -10%, rgba(201,168,76,0.12) 0%, transparent 60%), radial-gradient(ellipse 60% 50% at 80% 80%, rgba(201,168,76,0.06) 0%, transparent 60%)",
        }}
      />
      <div className="grid-pattern" style={{ position: "absolute", inset: 0, opacity: 0.6 }} />

      {/* Floating orbs */}
      <div
        style={{
          position: "absolute", top: "15%", right: "8%",
          width: 320, height: 320, borderRadius: "50%",
          background: "radial-gradient(circle, rgba(201,168,76,0.12) 0%, transparent 70%)",
          filter: "blur(40px)",
        }}
        className="animate-float"
      />
      <div
        style={{
          position: "absolute", bottom: "20%", left: "5%",
          width: 200, height: 200, borderRadius: "50%",
          background: "radial-gradient(circle, rgba(201,168,76,0.07) 0%, transparent 70%)",
          filter: "blur(30px)",
        }}
      />

      <div className="container-custom" style={{ position: "relative", zIndex: 1, padding: "8rem 1.5rem 4rem" }}>
        <div
          style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4rem", alignItems: "center" }}
          className="hero-grid"
        >
          {/* Left — Text content */}
          <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            <div className="section-label" style={{ alignSelf: "flex-start" }}>
              <Sparkles size={12} style={{ display: "inline", marginRight: 6 }} />
              2025&apos;ten Beri Dijital Çözümler
            </div>

            <h1
              style={{
                fontSize: "clamp(2.5rem, 5vw, 4rem)",
                fontWeight: 900,
                lineHeight: 1.1,
                letterSpacing: "-0.02em",
              }}
            >
              Markanızı{" "}
              <span className="text-gradient">Dijital Dünyaya</span>{" "}
              Taşıyoruz
            </h1>

            <p style={{ fontSize: "1.125rem", color: "var(--text-secondary)", lineHeight: 1.75, maxWidth: "520px" }}>
              Tolak Studio, Konya'da kurulan dinamik bir medya ve dijital reklam ajansıdır. Profesyonel <strong>reklam çekimleri</strong>, <strong>Meta (Facebook & Instagram) yönetimi</strong> başta olmak üzere, web sitesi ve mobil uygulama çözümleriyle markanızı büyütüyoruz.
            </p>

            {/* Stats */}
            <div style={{ display: "flex", gap: "2.5rem", margin: "0.5rem 0" }}>
              {[
                { value: settings?.statProjects ?? "10+", label: "Tamamlanan Proje" },
                { value: settings?.statClients  ?? "5+", label: "Mutlu Müşteri" },
                { value: settings?.statYears    ?? "1+",  label: "Yıl Deneyim" },
              ].map(({ value, label }) => (
                <div key={label}>
                  <div
                    style={{
                      fontSize: "1.75rem", fontWeight: 900, fontFamily: "var(--font-jakarta)",
                      background: "linear-gradient(135deg, #F0C96A, #C9A84C)",
                      WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
                    }}
                  >
                    {value}
                  </div>
                  <div style={{ fontSize: "0.8125rem", color: "var(--text-muted)", marginTop: "2px" }}>{label}</div>
                </div>
              ))}
            </div>

            {/* CTA buttons */}
            <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
              <a href="#projeler" className="btn-primary">
                Projelerimizi İncele
                <ArrowRight size={18} />
              </a>
              <a href="#iletisim" className="btn-secondary">
                Bizimle Çalış
              </a>
            </div>
          </div>

          {/* ─── Right — Visual ─── */}
          <div
            style={{ display: "flex", justifyContent: "center", alignItems: "center" }}
            className="hero-visual"
          >
            <div style={{ position: "relative", width: "100%", maxWidth: 460, aspectRatio: "1" }}>

              {/* Outer orbit ring */}
              <div style={{
                position: "absolute", inset: 0, borderRadius: "50%",
                border: "1px dashed rgba(201,168,76,0.2)",
              }} />
              {/* Inner orbit ring */}
              <div style={{
                position: "absolute", inset: "15%", borderRadius: "50%",
                border: "1px solid rgba(201,168,76,0.1)",
              }} />
              {/* Background glow */}
              <div style={{
                position: "absolute", inset: "10%", borderRadius: "50%",
                background: "radial-gradient(circle, rgba(201,168,76,0.14) 0%, transparent 70%)",
                filter: "blur(20px)",
              }} />

              {/* ── Premium Logo Card (center) ── */}
              <div
                className="animate-float"
                style={{
                  position: "absolute",
                  top: "50%", left: "50%",
                  transform: "translate(-50%, -50%)",
                  zIndex: 4,
                  width: 210,
                  /* Dark card — logo's white bg is now intentional & styled */
                  background: "linear-gradient(150deg, #1C1408 0%, #100C04 100%)",
                  border: "1.5px solid rgba(201,168,76,0.4)",
                  borderRadius: "22px",
                  padding: "22px 22px 16px",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: "12px",
                  boxShadow:
                    "0 0 50px rgba(201,168,76,0.2), 0 0 100px rgba(201,168,76,0.08), inset 0 1px 0 rgba(255,255,255,0.05)",
                  backdropFilter: "blur(20px)",
                }}
              >
                {/* Top gold shimmer line */}
                <div style={{
                  position: "absolute", top: -1, left: "20%", right: "20%", height: 2,
                  background: "linear-gradient(90deg, transparent, #C9A84C 50%, transparent)",
                  borderRadius: "0 0 2px 2px",
                }} />

                {/* Logo image inside card — white bg matches card light area */}
                <div style={{
                  width: 154, height: 72,
                  position: "relative",
                  background: "#fff",
                  borderRadius: "10px",
                  overflow: "hidden",
                  padding: "6px",
                  boxShadow: "0 2px 12px rgba(0,0,0,0.5)",
                }}>
                  <Image
                    src="/logo.png"
                    alt="Tolak Studio Logo"
                    fill
                    style={{ objectFit: "contain", padding: "6px" }}
                    priority
                  />
                </div>

                {/* Gold divider */}
                <div style={{
                  width: "65%", height: 1,
                  background: "linear-gradient(90deg, transparent, rgba(201,168,76,0.5), transparent)",
                }} />

                {/* Tagline */}
                <p style={{
                  fontSize: "0.625rem",
                  letterSpacing: "0.22em",
                  color: "rgba(201,168,76,0.65)",
                  fontFamily: "var(--font-jakarta)",
                  fontWeight: 700,
                  textAlign: "center",
                  textTransform: "uppercase",
                  margin: 0,
                }}>
                  Medya &amp; Reklam
                </p>

                {/* Bottom glow dot */}
                <div style={{
                  position: "absolute", bottom: -4, left: "50%", transform: "translateX(-50%)",
                  width: 8, height: 8, borderRadius: "50%",
                  background: "radial-gradient(circle, #F0C96A, #C9A84C)",
                  boxShadow: "0 0 12px #C9A84C, 0 0 24px rgba(201,168,76,0.4)",
                }} />
              </div>

              {/* Floating tech cards */}
              {[
                { icon: Sparkles, label: "Reklam Çekimi", top: "8%", left: "0%" },
                { icon: Layers, label: "Meta Reklam", top: "8%", right: "0%" },
                { icon: Code2, label: "Web & Mobil", bottom: "8%", left: "50%", transform: "translateX(-50%)" },
              ].map(({ icon: Icon, label, ...pos }) => (
                <div
                  key={label}
                  style={{
                    position: "absolute", ...pos,
                    background: "linear-gradient(135deg, rgba(18,14,6,0.95), rgba(26,20,8,0.92))",
                    border: "1px solid rgba(201,168,76,0.3)",
                    borderRadius: "12px",
                    padding: "10px 16px",
                    display: "flex", alignItems: "center", gap: "8px",
                    backdropFilter: "blur(12px)",
                    whiteSpace: "nowrap", zIndex: 3,
                    boxShadow: "0 4px 20px rgba(0,0,0,0.5), 0 0 1px rgba(201,168,76,0.2)",
                  }}
                >
                  <Icon size={15} style={{ color: "var(--gold)" }} />
                  <span style={{ fontSize: "0.8125rem", fontWeight: 600, color: "var(--text-primary)" }}>{label}</span>
                </div>
              ))}

            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .hero-grid { grid-template-columns: 1fr !important; gap: 2rem !important; }
          .hero-visual { display: none !important; }
        }
      `}</style>
    </section>
  );
}
