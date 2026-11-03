import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Script from "next/script";

export const metadata: Metadata = {
  title: "Mobil Uygulama Geliştirme — Flutter & React Native",
  description:
    "Tolak Studio olarak iOS ve Android için profesyonel mobil uygulama geliştirme hizmeti sunuyoruz. Flutter ve React Native ile hızlı, ölçeklenebilir uygulamalar üretiyoruz.",
  keywords: [
    "mobil uygulama geliştirme", "ios uygulama", "android uygulama",
    "flutter geliştirici", "react native", "uygulama yaptırma",
    "tolak studio mobil", "türkiye mobil uygulama şirketi",
  ],
  openGraph: {
    title: "Mobil Uygulama Geliştirme | Tolak Studio",
    description: "iOS ve Android için Flutter ile profesyonel mobil uygulama geliştirme.",
    url: "https://tolakstudio.com/hizmetler/mobil-uygulama",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Tolak Studio hangi platform için mobil uygulama geliştirir?",
      acceptedAnswer: { "@type": "Answer", text: "iOS (iPhone/iPad) ve Android için Flutter teknolojisi ile çapraz platform uygulama geliştiriyoruz. Tek kod tabanıyla her iki platforma da yayınlıyoruz." },
    },
    {
      "@type": "Question",
      name: "Mobil uygulama geliştirme ücreti ne kadar?",
      acceptedAnswer: { "@type": "Answer", text: "Projenin kapsamına göre fiyatlandırma yapılmaktadır. Ücretsiz keşif görüşmesi için info@tolakstudio.com adresine yazabilirsiniz." },
    },
    {
      "@type": "Question",
      name: "Uygulama App Store ve Play Store'a yükleniyor mu?",
      acceptedAnswer: { "@type": "Answer", text: "Evet. Uygulamayı hem Apple App Store'a hem de Google Play Store'a yükleme sürecini sizin adınıza yönetiyoruz." },
    },
  ],
};

export default function MobilUygulamaPage() {
  return (
    <>
      <Script id="faq-schema-mobil" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} strategy="beforeInteractive" />
      <Navbar />
      <main style={{ background: "var(--bg-primary, #0d0d0d)", minHeight: "100vh", paddingTop: "6rem" }}>
        <div style={{ maxWidth: "860px", margin: "0 auto", padding: "2rem 1.5rem 6rem" }}>
          {/* Breadcrumb */}
          <nav style={{ marginBottom: "2rem", fontSize: "0.85rem", color: "rgba(255,255,255,0.4)" }}>
            <Link href="/" style={{ color: "var(--gold, #C9A84C)", textDecoration: "none" }}>Ana Sayfa</Link>
            {" / "}
            <Link href="/#hizmetler" style={{ color: "var(--gold, #C9A84C)", textDecoration: "none" }}>Hizmetler</Link>
            {" / "}Mobil Uygulama
          </nav>

          {/* Hero */}
          <div style={{ marginBottom: "3rem" }}>
            <div style={{ display: "inline-block", padding: "0.3rem 0.9rem", background: "rgba(201,168,76,0.1)", border: "1px solid rgba(201,168,76,0.3)", borderRadius: "50px", fontSize: "0.8rem", color: "var(--gold, #C9A84C)", marginBottom: "1.25rem" }}>
              📱 Mobil Uygulama Geliştirme
            </div>
            <h1 style={{ fontSize: "clamp(2rem, 5vw, 3rem)", fontWeight: 900, color: "#fff", fontFamily: "var(--font-jakarta, sans-serif)", lineHeight: 1.15, marginBottom: "1.25rem" }}>
              iOS & Android Uygulama<br />
              <span style={{ background: "linear-gradient(135deg, #C9A84C, #F0C96A)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Flutter ile Geliştirme</span>
            </h1>
            <p style={{ fontSize: "1.1rem", color: "rgba(255,255,255,0.65)", lineHeight: 1.75, maxWidth: "640px" }}>
              Tolak Studio olarak markanız için <strong style={{ color: "#fff" }}>iOS ve Android</strong> platformlarında çalışan,
              hızlı, ölçeklenebilir ve yayına hazır mobil uygulamalar geliştiriyoruz.
            </p>
            <div style={{ display: "flex", gap: "1rem", marginTop: "2rem", flexWrap: "wrap" }}>
              <Link href="/#iletisim" style={{ display: "inline-flex", alignItems: "center", gap: "8px", padding: "0.85rem 1.75rem", background: "linear-gradient(135deg, #C9A84C, #F0C96A)", color: "#0d0d0d", borderRadius: "12px", fontWeight: 700, textDecoration: "none", fontSize: "0.9375rem" }}>
                Ücretsiz Keşif Görüşmesi →
              </Link>
            </div>
          </div>

          {/* Teknolojiler */}
          <Section title="Kullandığımız Teknolojiler">
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.625rem" }}>
              {["Flutter", "Dart", "React Native", "Firebase", "REST API", "WebSocket", "SQLite", "Push Notification"].map((t) => (
                <span key={t} style={{ padding: "0.4rem 1rem", background: "rgba(201,168,76,0.07)", border: "1px solid rgba(201,168,76,0.2)", borderRadius: "8px", fontSize: "0.875rem", color: "rgba(255,255,255,0.8)" }}>{t}</span>
              ))}
            </div>
          </Section>

          {/* Süreç */}
          <Section title="Geliştirme Sürecimiz">
            <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              {[
                { step: "1", title: "Keşif & Analiz", desc: "Hedeflerinizi, kullanıcı kitleinizi ve teknik gereksinimleri belirliyoruz." },
                { step: "2", title: "Tasarım (UI/UX)", desc: "Figma'da ekran tasarımlarını oluşturuyoruz, onayınızdan sonra geliştirmeye geçiyoruz." },
                { step: "3", title: "Geliştirme", desc: "Flutter ile iOS ve Android için tek kod tabanında uygulama yazıyoruz." },
                { step: "4", title: "Test & QA", desc: "Gerçek cihazlarda kapsamlı test yapıyoruz." },
                { step: "5", title: "Mağaza Yayını", desc: "App Store ve Play Store başvuru süreçlerini sizin adınıza yönetiyoruz." },
              ].map((s) => (
                <div key={s.step} style={{ display: "flex", gap: "1rem", alignItems: "flex-start", padding: "1rem 1.25rem", background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: "12px" }}>
                  <div style={{ width: 32, height: 32, borderRadius: "8px", background: "linear-gradient(135deg, #C9A84C, #F0C96A)", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, color: "#0d0d0d", fontSize: "0.875rem", flexShrink: 0 }}>{s.step}</div>
                  <div>
                    <p style={{ margin: 0, fontWeight: 700, color: "#fff", marginBottom: "0.2rem" }}>{s.title}</p>
                    <p style={{ margin: 0, fontSize: "0.875rem", color: "rgba(255,255,255,0.55)" }}>{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </Section>

          {/* FAQ */}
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
      <h3 style={{ color: "#fff", fontFamily: "var(--font-jakarta, sans-serif)", fontWeight: 800, fontSize: "1.25rem", marginBottom: "0.5rem" }}>Projenizi Hayata Geçirelim</h3>
      <p style={{ color: "rgba(255,255,255,0.55)", marginBottom: "1.5rem", fontSize: "0.9rem" }}>Ücretsiz keşif görüşmesi için bugün yazın.</p>
      <Link href="/#iletisim" style={{ display: "inline-flex", alignItems: "center", gap: "8px", padding: "0.8rem 1.75rem", background: "linear-gradient(135deg, #C9A84C, #F0C96A)", color: "#0d0d0d", borderRadius: "12px", fontWeight: 700, textDecoration: "none" }}>
        İletişime Geç →
      </Link>
    </div>
  );
}
