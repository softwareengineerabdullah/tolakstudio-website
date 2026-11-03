"use client";
import { useEffect, useState } from "react";
import { onServicesChange, type Service } from "@/lib/data";
import ScrollReveal from "@/components/ui/ScrollReveal";
import {
  Smartphone, Globe, Palette, Building2, Database, Shield,
  Zap, LayoutTemplate, Code2, TrendingUp, Layers, Lightbulb,
} from "lucide-react";

const ICON_MAP: Record<string, React.ComponentType<{ size?: number; style?: React.CSSProperties }>> = {
  Smartphone, Globe, Palette, Building2, Database, Shield,
  Zap, LayoutTemplate, Code2, TrendingUp, Layers, Lightbulb,
};

const DEFAULT_SERVICES: Service[] = [
  { id: "1", title: "Reklam Çekimleri", description: "Profesyonel ekipmanlarla ürün, mekan ve kurumsal tanıtım filmleri çekimleri. Markanızı görsel olarak en iyi şekilde yansıtıyoruz.", icon: "Smartphone", order: 1, createdAt: new Date() },
  { id: "2", title: "Meta (Facebook & Instagram) Reklamları", description: "Doğru hedef kitle analizi ile bütçenizi en verimli şekilde kullanarak satışlarınızı ve marka bilinirliğinizi artırıyoruz.", icon: "TrendingUp", order: 2, createdAt: new Date() },
  { id: "3", title: "Sosyal Medya Yönetimi", description: "Markanızın dijital vitrini olan sosyal medya hesaplarını kreatif içerikler ve profesyonel tasarımlarla yönetiyoruz.", icon: "Layers", order: 3, createdAt: new Date() },
  { id: "4", title: "Web Geliştirme", description: "Modern, hızlı ve SEO uyumlu kurumsal web siteleri ve e-ticaret platformları tasarlayıp geliştiriyoruz.", icon: "Globe", order: 4, createdAt: new Date() },
  { id: "5", title: "Mobil Uygulama", description: "iOS ve Android platformları için markanıza değer katacak, kullanıcı dostu mobil uygulamalar kodluyoruz.", icon: "Code2", order: 5, createdAt: new Date() },
  { id: "6", title: "Kurumsal Kimlik & UI/UX Tasarım", description: "Logo tasarımı, kurumsal kimlik kılavuzu ve kullanıcı deneyimini merkeze alan modern arayüz tasarımları.", icon: "Palette", order: 6, createdAt: new Date() },
];

export default function ServicesSection() {
  const [services, setServices] = useState<Service[]>(DEFAULT_SERVICES);

  useEffect(() => {
    const unsub = onServicesChange((d) => { if (d.length > 0) setServices(d); });
    return () => unsub();
  }, []);

  return (
    <section id="hizmetler" style={{ padding: "6rem 0", position: "relative" }}>
      {/* Subtle background */}
      <div style={{
        position: "absolute", inset: 0,
        background: "radial-gradient(ellipse 70% 50% at 50% 100%, rgba(201,168,76,0.04) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      <div className="container-custom" style={{ position: "relative" }}>
        {/* Heading */}
        <ScrollReveal direction="up" delay={0}>
          <div style={{ textAlign: "center", marginBottom: "4rem" }}>
            <div className="section-label">Neler Yapıyoruz</div>
            <h2 style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 900, marginBottom: "1rem" }}>
              Profesyonel <span className="text-gradient">Hizmetlerimiz</span>
            </h2>
            <p style={{ color: "var(--text-secondary)", maxWidth: 560, margin: "0 auto", lineHeight: 1.7 }}>
              Yazılım geliştirmeden tasarıma, tüm dijital ihtiyaçlarınız için kapsamlı çözümler sunuyoruz.
            </p>
          </div>
        </ScrollReveal>

        {/* Cards grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "1.5rem" }}>
          {services.map((svc, i) => {
            const Icon = ICON_MAP[svc.icon] || Globe;
            return (
              <ScrollReveal key={svc.id} direction="up" delay={i * 80} duration={600}>
                <ServiceCard svc={svc} Icon={Icon} />
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function ServiceCard({ svc, Icon }: { svc: Service; Icon: React.ComponentType<{ size?: number; style?: React.CSSProperties }> }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: "var(--bg-card)",
        border: `1px solid ${hovered ? "rgba(201,168,76,0.35)" : "var(--border-subtle)"}`,
        borderRadius: "16px",
        padding: "2rem",
        position: "relative",
        overflow: "hidden",
        cursor: "default",
        transform: hovered ? "translateY(-6px)" : "translateY(0)",
        boxShadow: hovered ? "0 16px 48px rgba(0,0,0,0.35), 0 0 40px rgba(201,168,76,0.06)" : "none",
        transition: "all 0.35s cubic-bezier(0.34,1.1,0.64,1)",
      }}
    >
      {/* Inner glow on hover */}
      <div style={{
        position: "absolute", inset: 0,
        background: "radial-gradient(circle at 30% 20%, rgba(201,168,76,0.06) 0%, transparent 60%)",
        opacity: hovered ? 1 : 0,
        transition: "opacity 0.35s ease",
        pointerEvents: "none",
      }} />

      <div style={{
        width: 52, height: 52, borderRadius: "14px",
        background: hovered ? "rgba(201,168,76,0.18)" : "rgba(201,168,76,0.08)",
        border: "1px solid rgba(201,168,76,0.2)",
        display: "flex", alignItems: "center", justifyContent: "center",
        marginBottom: "1.25rem",
        transition: "background 0.3s ease",
      }}>
        <Icon size={24} style={{ color: "var(--gold)" }} />
      </div>

      <h3 style={{ fontFamily: "var(--font-jakarta)", fontWeight: 700, fontSize: "1.125rem", marginBottom: "0.75rem", color: "var(--text-primary)" }}>
        {svc.title}
      </h3>
      <p style={{ color: "var(--text-secondary)", fontSize: "0.9rem", lineHeight: 1.7 }}>
        {svc.description}
      </p>

      {/* Bottom gold accent */}
      <div style={{
        position: "absolute", bottom: 0, left: "20%", right: "20%", height: 1,
        background: "linear-gradient(90deg, transparent, rgba(201,168,76,0.4), transparent)",
        opacity: hovered ? 1 : 0,
        transition: "opacity 0.35s ease",
      }} />
    </div>
  );
}
