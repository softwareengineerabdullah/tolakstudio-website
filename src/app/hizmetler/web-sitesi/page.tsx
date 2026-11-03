import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Script from "next/script";

export const metadata: Metadata = {
  title: "Web Sitesi Geliştirme — Kurumsal & E-Ticaret",
  description:
    "Tolak Studio olarak kurumsal web sitesi, e-ticaret ve özel web uygulaması geliştirme hizmeti sunuyoruz. React, Next.js ve modern teknolojilerle hızlı, SEO uyumlu siteler yapıyoruz.",
  keywords: [
    "web sitesi yaptırma", "web geliştirme", "kurumsal web sitesi",
    "e-ticaret sitesi", "next.js geliştirici", "react geliştirici",
    "web tasarım türkiye", "tolak studio web", "profesyonel web sitesi",
  ],
  openGraph: {
    title: "Web Sitesi Geliştirme | Tolak Studio",
    description: "React ve Next.js ile kurumsal web sitesi ve özel web uygulaması geliştirme.",
    url: "https://tolakstudio.com/hizmetler/web-sitesi",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Profesyonel web sitesi yaptırmak ne kadar sürer?",
      acceptedAnswer: { "@type": "Answer", text: "Projenin kapsamına göre değişmekle birlikte, kurumsal bir web sitesi genellikle 2-4 hafta içinde teslim edilir. Daha kapsamlı e-ticaret veya özel uygulama projeleri 4-12 hafta sürebilir." },
    },
    {
      "@type": "Question",
      name: "Web siteleri mobil uyumlu (responsive) oluyor mu?",
      acceptedAnswer: { "@type": "Answer", text: "Evet. Tüm web sitelerimiz mobil, tablet ve masaüstü cihazlara tam uyumlu (responsive) olarak tasarlanmaktadır." },
    },
    {
      "@type": "Question",
      name: "SEO uyumlu web sitesi yapıyor musunuz?",
      acceptedAnswer: { "@type": "Answer", text: "Evet. Geliştirdiğimiz tüm web siteleri Google'ın teknik SEO gereksinimlerini karşılar: sitemap, robots.txt, yapılandırılmış veri (JSON-LD), hızlı yükleme ve semantic HTML." },
    },
  ],
};

export default function WebSitesiPage() {
  return (
    <>
      <Script id="faq-schema-web" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} strategy="beforeInteractive" />
      <Navbar />
      <main style={{ background: "var(--bg-primary, #0d0d0d)", minHeight: "100vh", paddingTop: "6rem" }}>
        <div style={{ maxWidth: "860px", margin: "0 auto", padding: "2rem 1.5rem 6rem" }}>
          <nav style={{ marginBottom: "2rem", fontSize: "0.85rem", color: "rgba(255,255,255,0.4)" }}>
            <Link href="/" style={{ color: "var(--gold, #C9A84C)", textDecoration: "none" }}>Ana Sayfa</Link>{" / "}
            <Link href="/#hizmetler" style={{ color: "var(--gold, #C9A84C)", textDecoration: "none" }}>Hizmetler</Link>{" / "}Web Sitesi
          </nav>

          <div style={{ marginBottom: "3rem" }}>
            <div style={{ display: "inline-block", padding: "0.3rem 0.9rem", background: "rgba(201,168,76,0.1)", border: "1px solid rgba(201,168,76,0.3)", borderRadius: "50px", fontSize: "0.8rem", color: "var(--gold, #C9A84C)", marginBottom: "1.25rem" }}>
              🌐 Web Sitesi Geliştirme
            </div>
            <h1 style={{ fontSize: "clamp(2rem, 5vw, 3rem)", fontWeight: 900, color: "#fff", fontFamily: "var(--font-jakarta, sans-serif)", lineHeight: 1.15, marginBottom: "1.25rem" }}>
              Kurumsal Web Sitesi &<br />
              <span style={{ background: "linear-gradient(135deg, #C9A84C, #F0C96A)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Özel Web Uygulaması</span>
            </h1>
            <p style={{ fontSize: "1.1rem", color: "rgba(255,255,255,0.65)", lineHeight: 1.75, maxWidth: "640px" }}>
              React ve Next.js ile <strong style={{ color: "#fff" }}>hızlı, SEO uyumlu ve dönüşüm odaklı</strong> web siteleri
              geliştiriyoruz. Kurumsal vitrin sayfasından komplex web uygulamalarına kadar her ölçekte çözüm üretiyoruz.
            </p>
            <div style={{ display: "flex", gap: "1rem", marginTop: "2rem", flexWrap: "wrap" }}>
              <Link href="/#iletisim" style={{ display: "inline-flex", alignItems: "center", gap: "8px", padding: "0.85rem 1.75rem", background: "linear-gradient(135deg, #C9A84C, #F0C96A)", color: "#0d0d0d", borderRadius: "12px", fontWeight: 700, textDecoration: "none", fontSize: "0.9375rem" }}>
                Ücretsiz Teklif Al →
              </Link>
            </div>
          </div>

          <Section title="Ne Tür Siteler Yapıyoruz?">
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: "1rem" }}>
              {[
                { icon: "🏢", title: "Kurumsal Web Sitesi", desc: "Marka kimliğinizi yansıtan profesyonel vitrin sayfaları." },
                { icon: "🛍️", title: "E-Ticaret Sitesi", desc: "Ürün yönetimi, ödeme entegrasyonu ve stok takibi." },
                { icon: "⚙️", title: "Özel Web Uygulaması", desc: "ERP, CRM, panel, yönetim sistemi gibi kompleks uygulamalar." },
                { icon: "📰", title: "Blog & İçerik Sitesi", desc: "SEO odaklı, hızlı yüklenen içerik platformları." },
              ].map((c) => (
                <div key={c.title} style={{ padding: "1.25rem", background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: "12px" }}>
                  <div style={{ fontSize: "1.5rem", marginBottom: "0.625rem" }}>{c.icon}</div>
                  <p style={{ fontWeight: 700, color: "#fff", margin: "0 0 0.375rem", fontSize: "0.9375rem" }}>{c.title}</p>
                  <p style={{ fontSize: "0.8375rem", color: "rgba(255,255,255,0.5)", margin: 0, lineHeight: 1.6 }}>{c.desc}</p>
                </div>
              ))}
            </div>
          </Section>

          <Section title="Kullandığımız Teknolojiler">
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.625rem" }}>
              {["React", "Next.js", "TypeScript", "Tailwind CSS", "Node.js", "Firebase", "Supabase", "PostgreSQL", "Vercel", "Docker"].map((t) => (
                <span key={t} style={{ padding: "0.4rem 1rem", background: "rgba(201,168,76,0.07)", border: "1px solid rgba(201,168,76,0.2)", borderRadius: "8px", fontSize: "0.875rem", color: "rgba(255,255,255,0.8)" }}>{t}</span>
              ))}
            </div>
          </Section>

          <Section title="Sıkça Sorulan Sorular">
            {faqSchema.mainEntity.map((q, i) => (
              <details key={i} style={{ marginBottom: "0.75rem", padding: "1rem 1.25rem", background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: "12px" }}>
                <summary style={{ fontWeight: 600, color: "#fff", cursor: "pointer", fontSize: "0.9375rem" }}>{q.name}</summary>
                <p style={{ marginTop: "0.75rem", marginBottom: 0, color: "rgba(255,255,255,0.6)", lineHeight: 1.65, fontSize: "0.9rem" }}>{q.acceptedAnswer.text}</p>
              </details>
            ))}
          </Section>

          <ContactCTA />
        </div>
      </main>
      <Footer />
    </>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div style={{ marginBottom: "3rem" }}>
      <h2 style={{ fontSize: "1.375rem", fontWeight: 800, color: "#fff", fontFamily: "var(--font-jakarta, sans-serif)", marginBottom: "1.25rem", paddingBottom: "0.625rem", borderBottom: "1px solid rgba(201,168,76,0.2)" }}>{title}</h2>
      {children}
    </div>
  );
}

function ContactCTA() {
  return (
    <div style={{ padding: "2rem", background: "linear-gradient(135deg, rgba(201,168,76,0.08), rgba(201,168,76,0.04))", border: "1px solid rgba(201,168,76,0.25)", borderRadius: "16px", textAlign: "center" }}>
      <h3 style={{ color: "#fff", fontFamily: "var(--font-jakarta, sans-serif)", fontWeight: 800, fontSize: "1.25rem", marginBottom: "0.5rem" }}>Web Sitenizi Birlikte Yapalım</h3>
      <p style={{ color: "rgba(255,255,255,0.55)", marginBottom: "1.5rem", fontSize: "0.9rem" }}>Ücretsiz teklif için bugün iletişime geçin.</p>
      <Link href="/#iletisim" style={{ display: "inline-flex", alignItems: "center", gap: "8px", padding: "0.8rem 1.75rem", background: "linear-gradient(135deg, #C9A84C, #F0C96A)", color: "#0d0d0d", borderRadius: "12px", fontWeight: 700, textDecoration: "none" }}>
        İletişime Geç →
      </Link>
    </div>
  );
}
