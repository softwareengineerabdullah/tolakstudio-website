import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Script from "next/script";

export const metadata: Metadata = {
  title: "Özel Yazılım Geliştirme — ERP, CRM, Kurumsal Çözümler",
  description:
    "Tolak Studio olarak işletmenize özel ERP, CRM, yönetim paneli ve kurumsal yazılım çözümleri geliştiriyoruz. Hazır yazılım değil, sizin sürecinize özel sistem.",
  keywords: [
    "özel yazılım geliştirme", "kurumsal yazılım", "erp sistemi",
    "crm yazılımı", "yazılım şirketi türkiye", "tolak yazılım",
    "özel proje yazılım", "freelance yazılım", "yazılım yaptırma",
    "custom software development turkey",
  ],
  openGraph: {
    title: "Özel Yazılım Geliştirme | Tolak Studio",
    description: "ERP, CRM ve kurumsal özel yazılım çözümleri — Tolak Studio.",
    url: "https://tolakstudio.com/hizmetler/ozel-yazilim",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Özel yazılım neden hazır yazılımdan daha iyi?",
      acceptedAnswer: { "@type": "Answer", text: "Hazır yazılımlar genel ihtiyaçları karşılar; özel yazılım ise şirketinizin tam sürecine göre kurulur. Gereksiz özellik ödemezsiniz, tam uyumluluk elde edersiniz ve verileriniz size aittir." },
    },
    {
      "@type": "Question",
      name: "Özel yazılım projesi için süreç nasıl işliyor?",
      acceptedAnswer: { "@type": "Answer", text: "İlk olarak ücretsiz bir keşif görüşmesi yapıyoruz. Süreçlerinizi analiz edip bir teknik şartname hazırlıyoruz. Onayınızdan sonra geliştirme, test ve teslim aşamaları başlıyor." },
    },
    {
      "@type": "Question",
      name: "Teslimattan sonra destek sağlıyor musunuz?",
      acceptedAnswer: { "@type": "Answer", text: "Evet. Teslim sonrası bakım ve destek paketleri sunuyoruz. Yazılımınızın güncellenmesi, yeni özellik eklenmesi ve hata giderilmesi hizmetlerini sürdürüyoruz." },
    },
  ],
};

export default function OzelYazilimPage() {
  return (
    <>
      <Script id="faq-schema-ozel" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} strategy="beforeInteractive" />
      <Navbar />
      <main style={{ background: "var(--bg-primary, #0d0d0d)", minHeight: "100vh", paddingTop: "6rem" }}>
        <div style={{ maxWidth: "860px", margin: "0 auto", padding: "2rem 1.5rem 6rem" }}>
          <nav style={{ marginBottom: "2rem", fontSize: "0.85rem", color: "rgba(255,255,255,0.4)" }}>
            <Link href="/" style={{ color: "var(--gold, #C9A84C)", textDecoration: "none" }}>Ana Sayfa</Link>{" / "}
            <Link href="/#hizmetler" style={{ color: "var(--gold, #C9A84C)", textDecoration: "none" }}>Hizmetler</Link>{" / "}Özel Yazılım
          </nav>

          <div style={{ marginBottom: "3rem" }}>
            <div style={{ display: "inline-block", padding: "0.3rem 0.9rem", background: "rgba(201,168,76,0.1)", border: "1px solid rgba(201,168,76,0.3)", borderRadius: "50px", fontSize: "0.8rem", color: "var(--gold, #C9A84C)", marginBottom: "1.25rem" }}>
              ⚙️ Özel Yazılım Geliştirme
            </div>
            <h1 style={{ fontSize: "clamp(2rem, 5vw, 3rem)", fontWeight: 900, color: "#fff", fontFamily: "var(--font-jakarta, sans-serif)", lineHeight: 1.15, marginBottom: "1.25rem" }}>
              ERP, CRM ve Kurumsal<br />
              <span style={{ background: "linear-gradient(135deg, #C9A84C, #F0C96A)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Özel Yazılım Çözümleri</span>
            </h1>
            <p style={{ fontSize: "1.1rem", color: "rgba(255,255,255,0.65)", lineHeight: 1.75, maxWidth: "640px" }}>
              İşletmenizin tam ihtiyacına göre <strong style={{ color: "#fff" }}>sıfırdan özel yazılım</strong> geliştiriyoruz.
              Hazır çözümler yetmiyorsa, sürecinize birebir uyan sistemi biz yazıyoruz.
            </p>
            <div style={{ display: "flex", gap: "1rem", marginTop: "2rem", flexWrap: "wrap" }}>
              <Link href="/#iletisim" style={{ display: "inline-flex", alignItems: "center", gap: "8px", padding: "0.85rem 1.75rem", background: "linear-gradient(135deg, #C9A84C, #F0C96A)", color: "#0d0d0d", borderRadius: "12px", fontWeight: 700, textDecoration: "none", fontSize: "0.9375rem" }}>
                Ücretsiz Analiz Talep Et →
              </Link>
            </div>
          </div>

          <Section title="Hangi Sistemleri Geliştiriyoruz?">
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: "1rem" }}>
              {[
                { icon: "🏭", title: "ERP Sistemi", desc: "Üretim, stok, satın alma ve muhasebe entegreli yönetim." },
                { icon: "🤝", title: "CRM", desc: "Müşteri ilişkisi, teklif, satış ve takip süreçleri." },
                { icon: "📋", title: "Proje Yönetim Paneli", desc: "Görev, süre ve ekip yönetimi uygulamaları." },
                { icon: "🏫", title: "Eğitim Platformu", desc: "LMS, sınav, ödev ve öğrenci takip sistemleri." },
                { icon: "🚚", title: "Lojistik & Kargo", desc: "Rota optimizasyonu, teslim takip, araç yönetimi." },
                { icon: "🏥", title: "Sağlık Yazılımı", desc: "Hasta kayıt, randevu ve klinik yönetim çözümleri." },
              ].map((c) => (
                <div key={c.title} style={{ padding: "1.25rem", background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: "12px" }}>
                  <div style={{ fontSize: "1.5rem", marginBottom: "0.625rem" }}>{c.icon}</div>
                  <p style={{ fontWeight: 700, color: "#fff", margin: "0 0 0.375rem", fontSize: "0.9375rem" }}>{c.title}</p>
                  <p style={{ fontSize: "0.8375rem", color: "rgba(255,255,255,0.5)", margin: 0, lineHeight: 1.6 }}>{c.desc}</p>
                </div>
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
      <h3 style={{ color: "#fff", fontFamily: "var(--font-jakarta, sans-serif)", fontWeight: 800, fontSize: "1.25rem", marginBottom: "0.5rem" }}>Projenizi Konuşalım</h3>
      <p style={{ color: "rgba(255,255,255,0.55)", marginBottom: "1.5rem", fontSize: "0.9rem" }}>Ücretsiz süreç analizi için hemen yazın.</p>
      <Link href="/#iletisim" style={{ display: "inline-flex", alignItems: "center", gap: "8px", padding: "0.8rem 1.75rem", background: "linear-gradient(135deg, #C9A84C, #F0C96A)", color: "#0d0d0d", borderRadius: "12px", fontWeight: 700, textDecoration: "none" }}>
        İletişime Geç →
      </Link>
    </div>
  );
}
