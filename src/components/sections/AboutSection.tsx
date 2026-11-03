"use client";
import { Target, Eye, Zap, Heart, Users, Trophy } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { useState, useEffect } from "react";
import { onSettingsChange, type SiteSettings } from "@/lib/data";

const values = [
  { icon: Target, title: "Özgün Çözümler", desc: "Her proje için özelleştirilmiş, sektöre özel yaklaşımlar geliştiriyoruz. Kalıp çözümler yerine ihtiyacınıza özel yazılımlar üretiyoruz." },
  { icon: Zap, title: "Hız & Verimlilik", desc: "Süratten taviz vermeden kaliteli yazılım. Zamanında teslimat garantisi ile projelerinizi hayata geçiriyoruz." },
  { icon: Heart, title: "Müşteri Odaklılık", desc: "Başarınız bizim başarımız. Her kararı sizin perspektifinizden değerlendiriyor, birlikte büyüyoruz." },
  { icon: Eye, title: "Şeffaf İletişim", desc: "Süreç boyunca açık iletişim, düzenli raporlama ve şeffaf fiyatlandırma ile güven inşa ediyoruz." },
  { icon: Users, title: "Kişisel İlgi", desc: "Her müşterimize bire bir ilgi gösteriyor, projenizi en ince detayına kadar sahipleniyoruz." },
  { icon: Trophy, title: "Kanıtlanmış Kalite", desc: "Tamamladığımız her projede memnun müşteriler ve kaliteli sonuçlar ile güvenilirliğimizi kanıtlıyoruz." },
];

export default function AboutSection() {
  const [siteSettings, setSiteSettings] = useState<SiteSettings | null>(null);

  useEffect(() => {
    const unsub = onSettingsChange(setSiteSettings);
    return () => unsub();
  }, []);

  const stats = [
    { value: siteSettings?.statProjects ?? "10+", label: "Tamamlanan Proje" },
    { value: siteSettings?.statClients  ?? "5+", label: "Mutlu Müşteri" },
    { value: siteSettings?.statYears    ?? "1+",  label: "Yıl Deneyim" },
    { value: siteSettings?.statSupport  ?? "7/24", label: "Destek" },
  ];

  return (
    <section id="hakkimizda" className="section" style={{ position: "relative", overflow: "hidden" }}>
      {/* Background accent */}
      <div style={{
        position: "absolute", top: "50%", left: "-20%",
        width: 600, height: 600, borderRadius: "50%",
        background: "radial-gradient(circle, rgba(201,168,76,0.04) 0%, transparent 70%)",
        filter: "blur(60px)", transform: "translateY(-50%)",
        pointerEvents: "none",
      }} />

      <div className="container-custom" style={{ position: "relative" }}>
        <div
          style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4rem", alignItems: "center" }}
          className="about-grid"
        >
          {/* Left — text + stats */}
          <ScrollReveal direction="left" delay={0} duration={750}>
            <div>
              <div className="section-label" style={{ display: "inline-block", marginBottom: "1.25rem" }}>Biz Kimiz</div>
              <h2 style={{ fontSize: "clamp(1.875rem, 4vw, 2.75rem)", fontWeight: 900, marginBottom: "1.5rem" }}>
                Fikirlerinizi <span className="text-gradient">Gerçeğe Dönüştürüyoruz</span>
              </h2>
              <p style={{ color: "var(--text-secondary)", fontSize: "1.0625rem", lineHeight: 1.75, marginBottom: "1.25rem" }}>
                {siteSettings?.aboutText1 ?? "Tolak Studio, 2025 yılında Abdullah Tolak tarafından Konya'da genç bir girişimci ruhuyla kurulmuş, yazılım geliştirme ve dijital çözümler alanında faaliyet gösteren bir yazılım ajansıdır. Teknolojiye olan tutkumuz ve yenilikçi bakış açımızla, işletmelerin dijital dünyada güçlü bir şekilde var olmasını sağlıyoruz."}
              </p>
              <p style={{ color: "var(--text-secondary)", fontSize: "1rem", lineHeight: 1.75, marginBottom: "2rem" }}>
                {siteSettings?.aboutText2 ?? "Konya merkezli olmamıza rağmen Türkiye genelindeki müşterilerimize hizmet veriyoruz. Mobil uygulama geliştirmeden web sitesi tasarımına, sosyal medya yönetiminden dijital reklam stratejilerine kadar geniş bir yelpazede çözümler sunarak müşterilerimizin dijital hedeflerine ulaşmalarına yardımcı oluyoruz."}
              </p>

              {/* Quick stats — stagger fade */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.25rem" }}>
                {stats.map(({ value, label }, i) => (
                  <ScrollReveal key={label} direction="scale" delay={i * 80} duration={550}>
                    <StatCard value={value} label={label} />
                  </ScrollReveal>
                ))}
              </div>
            </div>
          </ScrollReveal>

          {/* Right — values grid */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
            {values.map(({ icon: Icon, title, desc }, i) => (
              <ScrollReveal key={title} direction="up" delay={i * 70} duration={600}>
                <ValueCard Icon={Icon} title={title} desc={desc} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .about-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}

function StatCard({ value, label }: { value: string; label: string }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        padding: "1.25rem",
        background: hovered ? "rgba(201,168,76,0.06)" : "var(--bg-secondary)",
        borderRadius: "12px",
        border: `1px solid ${hovered ? "rgba(201,168,76,0.3)" : "var(--border-subtle)"}`,
        transform: hovered ? "translateY(-3px)" : "translateY(0)",
        transition: "all 0.3s ease",
      }}
    >
      <div className="text-gradient" style={{ fontSize: "2rem", fontWeight: 900, fontFamily: "var(--font-jakarta)" }}>
        {value}
      </div>
      <div style={{ fontSize: "0.875rem", color: "var(--text-muted)", marginTop: "4px" }}>{label}</div>
    </div>
  );
}

function ValueCard({
  Icon, title, desc,
}: {
  Icon: React.ComponentType<{ size?: number; style?: React.CSSProperties }>;
  title: string;
  desc: string;
}) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="glass-card"
      style={{
        padding: "1.375rem",
        transform: hovered ? "translateY(-4px)" : "translateY(0)",
        borderColor: hovered ? "rgba(201,168,76,0.3)" : undefined,
        boxShadow: hovered ? "0 12px 32px rgba(0,0,0,0.3), 0 0 20px rgba(201,168,76,0.05)" : "none",
        transition: "all 0.3s cubic-bezier(0.34,1.1,0.64,1)",
      }}
    >
      <div style={{
        width: 44, height: 44, borderRadius: "12px",
        background: hovered ? "rgba(201,168,76,0.18)" : "linear-gradient(135deg, rgba(201,168,76,0.15), rgba(201,168,76,0.04))",
        border: "1px solid rgba(201,168,76,0.18)",
        display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "0.875rem",
        transition: "background 0.3s ease",
      }}>
        <Icon size={20} style={{ color: "var(--gold)" }} />
      </div>
      <h4 style={{ fontWeight: 700, fontSize: "0.9375rem", marginBottom: "0.5rem", fontFamily: "var(--font-jakarta)" }}>
        {title}
      </h4>
      <p style={{ fontSize: "0.8125rem", color: "var(--text-secondary)", lineHeight: 1.6 }}>
        {desc}
      </p>
    </div>
  );
}
