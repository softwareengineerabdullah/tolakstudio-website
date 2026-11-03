import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Script from "next/script";

export const metadata: Metadata = {
  title: "Restoran & Kafe Yazılımı — QR Menü, POS, Sipariş Sistemi",
  description:
    "Tolak Studio olarak kafe ve restoran işletmeleri için QR menü, sipariş takip, POS ve stok yönetim sistemi geliştiriyoruz. Özel yazılım çözümleriyle işletmenizi dijitalleştirin.",
  keywords: [
    "kafe yazılımı", "restoran yazılımı", "qr menü sistemi",
    "pos sistemi", "sipariş takip uygulaması", "cafe sistemi",
    "kafe otomasyon", "restoran yönetim sistemi", "tolak studio kafe",
    "cafe management system türkiye",
  ],
  openGraph: {
    title: "Restoran & Kafe Yazılımı | Tolak Studio",
    description: "QR menü, POS, sipariş ve stok yönetimi — kafe ve restoranlar için özel yazılım.",
    url: "https://tolakstudio.com/hizmetler/restoran-kafe-yazilimi",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "QR menü sistemi nasıl çalışır?",
      acceptedAnswer: { "@type": "Answer", text: "Masalara yerleştirilen QR kodları müşterinin telefonunda dijital menüyü açar. Müşteri siparişini telefonundan verir, sipariş mutfak ekranına ve kasiyer paneline anlık olarak düşer." },
    },
    {
      "@type": "Question",
      name: "Kafe yazılımı için internet bağlantısı şart mı?",
      acceptedAnswer: { "@type": "Answer", text: "Temel sipariş alma işlemleri internet olmadan da çalışabilecek şekilde tasarlanabilir. Ancak bulut senkronizasyonu ve raporlama için internet bağlantısı önerilir." },
    },
    {
      "@type": "Question",
      name: "Aylık abonelik ücreti var mı?",
      acceptedAnswer: { "@type": "Answer", text: "Projeye göre tek seferlik lisans veya aylık SaaS modeli tercihlerinize göre belirlenir. Detaylar için iletişime geçin." },
    },
  ],
};

export default function RestoranKafePage() {
  return (
    <>
      <Script id="faq-schema-cafe" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} strategy="beforeInteractive" />
      <Navbar />
      <main style={{ background: "var(--bg-primary, #0d0d0d)", minHeight: "100vh", paddingTop: "6rem" }}>
        <div style={{ maxWidth: "860px", margin: "0 auto", padding: "2rem 1.5rem 6rem" }}>
          <nav style={{ marginBottom: "2rem", fontSize: "0.85rem", color: "rgba(255,255,255,0.4)" }}>
            <Link href="/" style={{ color: "var(--gold, #C9A84C)", textDecoration: "none" }}>Ana Sayfa</Link>{" / "}
            <Link href="/#hizmetler" style={{ color: "var(--gold, #C9A84C)", textDecoration: "none" }}>Hizmetler</Link>{" / "}Kafe Yazılımı
          </nav>

          <div style={{ marginBottom: "3rem" }}>
            <div style={{ display: "inline-block", padding: "0.3rem 0.9rem", background: "rgba(201,168,76,0.1)", border: "1px solid rgba(201,168,76,0.3)", borderRadius: "50px", fontSize: "0.8rem", color: "var(--gold, #C9A84C)", marginBottom: "1.25rem" }}>
              ☕ Restoran & Kafe Yazılımı
            </div>
            <h1 style={{ fontSize: "clamp(2rem, 5vw, 3rem)", fontWeight: 900, color: "#fff", fontFamily: "var(--font-jakarta, sans-serif)", lineHeight: 1.15, marginBottom: "1.25rem" }}>
              QR Menü, Sipariş & POS<br />
              <span style={{ background: "linear-gradient(135deg, #C9A84C, #F0C96A)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Kafe & Restoran Sistemi</span>
            </h1>
            <p style={{ fontSize: "1.1rem", color: "rgba(255,255,255,0.65)", lineHeight: 1.75, maxWidth: "640px" }}>
              Kafelerin, restoranların ve gıda işletmelerinin ihtiyacına özel <strong style={{ color: "#fff" }}>QR menü, sipariş yönetimi,
              POS ve stok takip</strong> sistemleri geliştiriyoruz.
            </p>
            <div style={{ display: "flex", gap: "1rem", marginTop: "2rem", flexWrap: "wrap" }}>
              <Link href="/#iletisim" style={{ display: "inline-flex", alignItems: "center", gap: "8px", padding: "0.85rem 1.75rem", background: "linear-gradient(135deg, #C9A84C, #F0C96A)", color: "#0d0d0d", borderRadius: "12px", fontWeight: 700, textDecoration: "none", fontSize: "0.9375rem" }}>
                Demo Talep Et →
              </Link>
            </div>
          </div>

          <Section title="Özellikler">
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: "1rem" }}>
              {[
                { icon: "📱", title: "QR Menü", desc: "Müşteriler telefonlarıyla masaya özel QR kodu okutup sipariş verir." },
                { icon: "🖥️", title: "Mutfak Ekranı (KDS)", desc: "Siparişler anlık olarak mutfak ekranına düşer." },
                { icon: "💳", title: "POS & Ödeme", desc: "Nakit, kredi kartı ve dijital ödeme entegrasyonu." },
                { icon: "📦", title: "Stok Yönetimi", desc: "Malzeme tüketimi otomatik hesaplanır, azalan stok uyarısı verir." },
                { icon: "📊", title: "Raporlama", desc: "Günlük/aylık ciro, en çok satan ürünler ve masa bazlı analizler." },
                { icon: "👤", title: "Personel Yönetimi", desc: "Vardiya, yetki ve performans takibi." },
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
      <h3 style={{ color: "#fff", fontFamily: "var(--font-jakarta, sans-serif)", fontWeight: 800, fontSize: "1.25rem", marginBottom: "0.5rem" }}>İşletmenizi Dijitalleştirin</h3>
      <p style={{ color: "rgba(255,255,255,0.55)", marginBottom: "1.5rem", fontSize: "0.9rem" }}>Demo görmek için bugün yazın, ücretsiz analiz yapıyoruz.</p>
      <Link href="/#iletisim" style={{ display: "inline-flex", alignItems: "center", gap: "8px", padding: "0.8rem 1.75rem", background: "linear-gradient(135deg, #C9A84C, #F0C96A)", color: "#0d0d0d", borderRadius: "12px", fontWeight: 700, textDecoration: "none" }}>
        Demo Talep Et →
      </Link>
    </div>
  );
}
