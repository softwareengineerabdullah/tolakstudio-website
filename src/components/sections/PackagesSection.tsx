"use client";
import { useEffect, useState } from "react";
import { onPackagesChange, type Package } from "@/lib/data";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { Check, Star } from "lucide-react";

const DEFAULT_PACKAGES: Package[] = [
  { 
    id: "1", 
    title: "Sosyal Medya Yönetimi", 
    description: "Markanızın dijital varlığını güçlendirecek aylık profesyonel içerik ve etkileşim yönetimi.", 
    label: "Kurumsal", 
    price: "İletişime Geçin", 
    isFeatured: false, 
    contactText: "Merhaba, Sosyal Medya Yönetimi paketi hakkında bilgi almak istiyorum.", 
    note: "", 
    order: 1, 
    features: [
      { text: "Aylık İçerik Takvimi", muted: false },
      { text: "Profesyonel Post ve Reel Tasarımları", muted: false },
      { text: "Hikaye (Story) Yönetimi", muted: false },
      { text: "Topluluk ve Yorum Yönetimi", muted: false },
      { text: "Aylık Raporlama", muted: false },
    ],
    createdAt: new Date()
  },
  { 
    id: "2", 
    title: "Meta Reklam Yönetimi", 
    description: "Doğru hedef kitle analizleriyle bütçenizi en verimli şekilde kullanıp satışlarınızı artıralım.", 
    label: "Performans", 
    price: "İletişime Geçin", 
    isFeatured: true, 
    contactText: "Merhaba, Meta Reklam Yönetimi paketi hakkında detaylı bilgi almak istiyorum.", 
    note: "Reklam harcama bütçesi pakete dahil değildir.", 
    order: 2, 
    features: [
      { text: "Hedef Kitle Analizi & Strateji", muted: false },
      { text: "Aylık 8 Video Çekimi", muted: false },
      { text: "Reklam Kampanyası Kurulumu", muted: false },
      { text: "A/B Testleri & Optimizasyon", muted: false },
      { text: "Yeniden Pazarlama (Retargeting)", muted: false },
    ],
    createdAt: new Date()
  },
  { 
    id: "3", 
    title: "Profesyonel Reklam Çekimi", 
    description: "Ürünlerinizi veya hizmetlerinizi en çarpıcı şekilde gösterecek profesyonel video ve fotoğraf çekimi.", 
    label: "Prodüksiyon", 
    price: "İletişime Geçin", 
    isFeatured: false, 
    contactText: "Merhaba, Profesyonel Reklam Çekimi hizmetiniz için fiyat almak istiyorum.", 
    note: "Çekim yapılacak mekan ve güne göre fiyatlandırma değişebilir.", 
    order: 3, 
    features: [
      { text: "Senaryo ve Konsept Oluşturma", muted: false },
      { text: "Profesyonel Ekipman ve Işık Kurulumu", muted: false },
      { text: "Profesyonel Çekim", muted: false },
      { text: "Kurgu, Montaj ve Renk (Color Grading)", muted: false },
      { text: "Hızlı Teslimat", muted: false },
    ],
    createdAt: new Date()
  }
];

export default function PackagesSection() {
  const [packages, setPackages] = useState<Package[]>(DEFAULT_PACKAGES);

  useEffect(() => {
    const unsub = onPackagesChange((d) => {
      setPackages(d.length > 0 ? d : DEFAULT_PACKAGES);
    });
    return () => unsub();
  }, []);

  return (
    <section id="paketler" style={{ padding: "6rem 0", position: "relative", background: "var(--bg-secondary)" }}>
      {/* Background glow */}
      <div style={{
        position: "absolute", top: "10%", right: "10%",
        width: 300, height: 300,
        background: "radial-gradient(circle, rgba(201,168,76,0.05) 0%, transparent 70%)",
        filter: "blur(60px)",
        pointerEvents: "none"
      }} />

      <div className="container-custom" style={{ position: "relative" }}>
        <ScrollReveal direction="up" delay={0}>
          <div style={{ textAlign: "center", marginBottom: "4rem" }}>
            <div className="section-label">Fiyatlandırma</div>
            <h2 style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 900, marginBottom: "1rem" }}>
              Avantajlı <span className="text-gradient">Paketlerimiz</span>
            </h2>
            <p style={{ color: "var(--text-secondary)", maxWidth: 560, margin: "0 auto", lineHeight: 1.7 }}>
              İhtiyacınıza göre şekillenen, şeffaf ve değer odaklı paket seçenekleri.
            </p>
          </div>
        </ScrollReveal>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
          gap: "2rem",
          maxWidth: 900,
          margin: "0 auto"
        }}>
          {packages.map((pkg, i) => (
            <ScrollReveal key={pkg.id} direction="up" delay={i * 100}>
              <div style={{
                position: "relative",
                background: pkg.isFeatured ? "linear-gradient(145deg, #1A1A26, #12121A)" : "var(--bg-card)",
                border: `1px solid ${pkg.isFeatured ? "rgba(201,168,76,0.4)" : "var(--border-subtle)"}`,
                borderRadius: "20px",
                padding: "3rem 2rem",
                display: "flex",
                flexDirection: "column",
                transition: "transform 0.3s ease, box-shadow 0.3s ease",
                boxShadow: pkg.isFeatured ? "0 20px 40px rgba(0,0,0,0.4), 0 0 20px rgba(201,168,76,0.1)" : "none",
                transform: pkg.isFeatured ? "scale(1.02)" : "scale(1)",
                zIndex: pkg.isFeatured ? 2 : 1
              }}
              className="glass-card-hover"
              >
                {pkg.isFeatured && (
                  <div style={{
                    position: "absolute", top: -14, left: "50%", transform: "translateX(-50%)",
                    background: "linear-gradient(90deg, #F0C96A, #C9A84C)",
                    color: "#0A0A0F",
                    padding: "4px 16px",
                    borderRadius: "20px",
                    fontSize: "0.75rem",
                    fontWeight: 800,
                    letterSpacing: "0.05em",
                    textTransform: "uppercase",
                    display: "flex",
                    alignItems: "center",
                    gap: "4px",
                    boxShadow: "0 4px 12px rgba(201,168,76,0.3)"
                  }}>
                    <Star size={12} fill="currentColor" />
                    Önerilen
                  </div>
                )}

                <div style={{ fontSize: "0.8125rem", color: "var(--gold)", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "0.5rem" }}>
                  {pkg.label}
                </div>
                <h3 style={{ fontSize: "2rem", fontWeight: 800, marginBottom: "0.5rem", color: "var(--text-primary)" }}>
                  {pkg.title}
                </h3>
                <p style={{ color: "var(--text-secondary)", fontSize: "0.9375rem", marginBottom: "2rem", minHeight: "44px" }}>
                  {pkg.description}
                </p>

                {pkg.price && (
                  <div style={{ fontSize: "2.5rem", fontWeight: 900, marginBottom: "2rem", color: "var(--text-primary)" }}>
                    {pkg.price}
                  </div>
                )}

                <ul style={{ listStyle: "none", padding: 0, margin: "0 0 2.5rem", flex: 1, display: "flex", flexDirection: "column", gap: "1rem" }}>
                  {pkg.features.map((feat, idx) => (
                    <li key={idx} style={{
                      display: "flex", alignItems: "flex-start", gap: "10px",
                      color: feat.muted ? "var(--text-muted)" : "var(--text-primary)",
                      textDecoration: feat.muted ? "line-through" : "none"
                    }}>
                      <div style={{
                        marginTop: "2px",
                        background: feat.muted ? "transparent" : "rgba(201,168,76,0.1)",
                        borderRadius: "50%",
                        padding: "2px",
                        display: "flex", alignItems: "center", justifyContent: "center",
                        color: feat.muted ? "var(--text-muted)" : "var(--gold)"
                      }}>
                        <Check size={14} strokeWidth={3} />
                      </div>
                      <span style={{ fontSize: "0.9375rem", lineHeight: 1.5 }}>{feat.text}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href={`https://wa.me/905443752110?text=${encodeURIComponent(pkg.contactText)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={pkg.isFeatured ? "btn-primary" : "btn-secondary"}
                  style={{ width: "100%", justifyContent: "center" }}
                >
                  İletişime Geçin
                </a>
                
                {pkg.note && (
                  <div style={{ textAlign: "center", fontSize: "0.75rem", color: "var(--text-muted)", margin: "1rem 0 0" }}>
                    {pkg.note}
                  </div>
                )}
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
