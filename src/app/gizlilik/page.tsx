import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "Gizlilik Politikası",
  description: "Tolak Studio Gizlilik Politikası — kişisel verilerinizi nasıl topladığımız, işlediğimiz ve koruduğumuz hakkında bilgi.",
  robots: { index: true, follow: true },
};

const LAST_UPDATED = "18 Nisan 2026";

export default function GizlilikPage() {
  return (
    <>
      <Navbar />
      <main style={{ background: "var(--bg-primary, #0d0d0d)", minHeight: "100vh", paddingTop: "6rem" }}>
        <div style={{ maxWidth: "780px", margin: "0 auto", padding: "2rem 1.5rem 6rem" }}>
          {/* Header */}
          <div style={{ marginBottom: "3rem" }}>
            <Link
              href="/"
              style={{ color: "var(--gold, #C9A84C)", textDecoration: "none", fontSize: "0.875rem", display: "inline-flex", alignItems: "center", gap: "0.4rem", marginBottom: "1.5rem" }}
            >
              ← Ana Sayfaya Dön
            </Link>
            <h1 style={{ fontSize: "clamp(1.75rem, 4vw, 2.5rem)", fontWeight: 800, color: "#fff", fontFamily: "var(--font-jakarta, sans-serif)", margin: 0, lineHeight: 1.2 }}>
              Gizlilik Politikası
            </h1>
            <p style={{ color: "rgba(255,255,255,0.45)", fontSize: "0.875rem", marginTop: "0.75rem" }}>
              Son güncellenme: {LAST_UPDATED}
            </p>
          </div>

          <LegalContent />
        </div>
      </main>
      <Footer />
    </>
  );
}

function LegalContent() {
  const h2Style: React.CSSProperties = {
    fontSize: "1.2rem", fontWeight: 700, color: "#fff",
    fontFamily: "var(--font-jakarta, sans-serif)",
    marginTop: "2.5rem", marginBottom: "0.75rem",
    paddingBottom: "0.5rem",
    borderBottom: "1px solid rgba(201,168,76,0.2)",
  };
  const pStyle: React.CSSProperties = {
    color: "rgba(255,255,255,0.7)", lineHeight: 1.8,
    fontSize: "0.9375rem", marginBottom: "1rem",
  };
  const liStyle: React.CSSProperties = {
    color: "rgba(255,255,255,0.7)", lineHeight: 1.8,
    fontSize: "0.9375rem", marginBottom: "0.4rem",
  };

  return (
    <div>
      <p style={pStyle}>
        Bu Gizlilik Politikası, Tolak Studio ("Şirket", "biz", "bize" veya "bizim") olarak
        <strong style={{ color: "#fff" }}> www.tolakstudio.com </strong>
        adresli web sitemizi ("Site") ziyaret ettiğinizde kişisel verilerinizi nasıl topladığımızı,
        kullandığımızı, sakladığımızı ve koruduğumuzu açıklamaktadır.
      </p>
      <p style={pStyle}>
        Sitemizi kullanarak bu politikayı okuduğunuzu ve kabul ettiğinizi beyan etmiş olursunuz.
        Bu politikayı kabul etmiyorsanız lütfen sitemizi kullanmayınız.
      </p>

      <h2 style={h2Style}>1. Veri Sorumlusu</h2>
      <p style={pStyle}>
        Kişisel verilerinizin işlenmesinden sorumlu veri sorumlusu:
      </p>
      <ul style={{ paddingLeft: "1.5rem", margin: "0 0 1rem" }}>
        <li style={liStyle}><strong style={{ color: "#fff" }}>Ticari Unvan:</strong> Tolak Studio</li>
        <li style={liStyle}><strong style={{ color: "#fff" }}>Adres:</strong> Türkiye</li>
        <li style={liStyle}><strong style={{ color: "#fff" }}>E-posta:</strong> info@tolakstudio.com</li>
        <li style={liStyle}><strong style={{ color: "#fff" }}>Web:</strong> www.tolakstudio.com</li>
      </ul>

      <h2 style={h2Style}>2. Toplanan Kişisel Veriler</h2>
      <p style={pStyle}>Aşağıdaki kişisel veriler sitemiz aracılığıyla toplanabilir:</p>
      <ul style={{ paddingLeft: "1.5rem", margin: "0 0 1rem" }}>
        <li style={liStyle}><strong style={{ color: "#fff" }}>İletişim bilgileri:</strong> İletişim formundan gönderilen ad, soyad, e-posta adresi, telefon numarası ve mesaj içeriği.</li>
        <li style={liStyle}><strong style={{ color: "#fff" }}>Teknik veriler:</strong> IP adresi, tarayıcı türü ve sürümü, işletim sistemi, ziyaret edilen sayfalar, ziyaret tarihi ve saati.</li>
        <li style={liStyle}><strong style={{ color: "#fff" }}>Çerez verileri:</strong> Çerez tercih kimliği, oturum kimliği (anonim) ve çerez onay durumu.</li>
        <li style={liStyle}><strong style={{ color: "#fff" }}>Analitik veriler:</strong> Sayfa görüntüleme sayıları, kullanıcı etkileşimleri (Google Analytics aracılığıyla anonim).</li>
      </ul>

      <h2 style={h2Style}>3. Kişisel Verilerin İşlenme Amaçları</h2>
      <p style={pStyle}>Kişisel verileriniz aşağıdaki amaçlarla işlenmektedir:</p>
      <ul style={{ paddingLeft: "1.5rem", margin: "0 0 1rem" }}>
        <li style={liStyle}>Size gönderdiğiniz iletişim taleplerine yanıt vermek</li>
        <li style={liStyle}>Hizmetlerimizi sunmak, geliştirmek ve iyileştirmek</li>
        <li style={liStyle}>Yasal yükümlülükleri yerine getirmek</li>
        <li style={liStyle}>Site güvenliğini ve performansını sağlamak</li>
        <li style={liStyle}>İstatistiksel analiz ve kullanıcı deneyimini geliştirme (yalnızca onay verilmesi halinde)</li>
      </ul>

      <h2 style={h2Style}>4. Hukuki Dayanak</h2>
      <p style={pStyle}>Kişisel verileriniz aşağıdaki hukuki dayanaklar çerçevesinde işlenmektedir:</p>
      <ul style={{ paddingLeft: "1.5rem", margin: "0 0 1rem" }}>
        <li style={liStyle}>6698 sayılı KVKK Madde 5/2-(a): Kanunlarda açıkça öngörülmesi</li>
        <li style={liStyle}>6698 sayılı KVKK Madde 5/2-(c): Sözleşmenin kurulması veya ifasıyla doğrudan ilgili olması</li>
        <li style={liStyle}>6698 sayılı KVKK Madde 5/2-(f): Meşru menfaatler</li>
        <li style={liStyle}>6698 sayılı KVKK Madde 5/1: Açık rıza (analitik/pazarlama çerezleri için)</li>
      </ul>

      <h2 style={h2Style}>5. Üçüncü Taraflarla Veri Paylaşımı</h2>
      <p style={pStyle}>
        Kişisel verileriniz; yasal zorunluluk, mahkeme kararı veya resmi makam talebi dışında
        hiçbir üçüncü tarafla satılmaz veya kiralanmaz. Aşağıdaki hizmet sağlayıcılarla
        yalnızca hizmet sunumu kapsamında paylaşılır:
      </p>
      <ul style={{ paddingLeft: "1.5rem", margin: "0 0 1rem" }}>
        <li style={liStyle}><strong style={{ color: "#fff" }}>Google Firebase / Firestore:</strong> Veritabanı ve hosting hizmeti (ABD — SCCs ile GDPR uyumlu)</li>
        <li style={liStyle}><strong style={{ color: "#fff" }}>Google Analytics:</strong> Anonim kullanım analitikleri (yalnızca onay halinde)</li>
        <li style={liStyle}><strong style={{ color: "#fff" }}>Google Hosting:</strong> Web sitesi altyapısı</li>
      </ul>

      <h2 style={h2Style}>6. Veri Saklama Süreleri</h2>
      <ul style={{ paddingLeft: "1.5rem", margin: "0 0 1rem" }}>
        <li style={liStyle}><strong style={{ color: "#fff" }}>İletişim formu mesajları:</strong> 2 yıl</li>
        <li style={liStyle}><strong style={{ color: "#fff" }}>Çerez onay kayıtları:</strong> 1 yıl</li>
        <li style={liStyle}><strong style={{ color: "#fff" }}>Analitik veriler:</strong> 14 ay (Google Analytics varsayılanı)</li>
        <li style={liStyle}><strong style={{ color: "#fff" }}>Teknik loglar:</strong> 90 gün</li>
      </ul>
      <p style={pStyle}>Saklama süresi dolan veriler kalıcı olarak silinmekte veya anonimleştirilmektedir.</p>

      <h2 style={h2Style}>7. Kullanıcı Hakları</h2>
      <p style={pStyle}>6698 sayılı KVKK'nın 11. maddesi kapsamında aşağıdaki haklara sahipsiniz:</p>
      <ul style={{ paddingLeft: "1.5rem", margin: "0 0 1rem" }}>
        <li style={liStyle}>Kişisel verilerinizin işlenip işlenmediğini öğrenme</li>
        <li style={liStyle}>İşlenmişse buna ilişkin bilgi talep etme</li>
        <li style={liStyle}>Verilerin işlenme amacını ve amacına uygun kullanılıp kullanılmadığını öğrenme</li>
        <li style={liStyle}>Yurt içinde/dışında aktarıldığı üçüncü kişileri bilme</li>
        <li style={liStyle}>Eksik veya yanlış işlenmişse düzeltilmesini isteme</li>
        <li style={liStyle}>Silinmesini veya yok edilmesini isteme</li>
        <li style={liStyle}>Düzeltme/silme işlemlerinin aktarılan üçüncü kişilere bildirilmesini isteme</li>
        <li style={liStyle}>Otomatik sistemlerle analiz edilmesi sonucu aleyhinize çıkan sonuca itiraz etme</li>
        <li style={liStyle}>Zararın giderilmesini talep etme</li>
      </ul>
      <p style={pStyle}>
        Bu haklarınızı kullanmak için{" "}
        <strong style={{ color: "#fff" }}>info@tolakstudio.com</strong>{" "}
        adresine e-posta gönderebilirsiniz. Talebiniz en geç <strong style={{ color: "#fff" }}>30 gün</strong> içinde yanıtlanacaktır.
      </p>

      <h2 style={h2Style}>8. Çerezler (Cookies)</h2>
      <p style={pStyle}>
        Sitemiz zorunlu, analitik ve pazarlama çerezleri kullanmaktadır. Çerez tercihlerinizi
        siteye ilk girişinizde belirleyebilir, tarayıcı ayarlarından yönetebilirsiniz.
        Çerezler hakkında ayrıntılı bilgi için{" "}
        <Link href="/cerez-politikasi" style={{ color: "var(--gold, #C9A84C)", textDecoration: "none" }}>
          Çerez Politikamızı
        </Link>{" "}
        inceleyebilirsiniz.
      </p>

      <h2 style={h2Style}>9. Güvenlik</h2>
      <p style={pStyle}>
        Kişisel verilerinizin güvenliğini sağlamak için SSL/TLS şifrelemesi, güvenlik duvarları,
        erişim kontrol listeleri ve Firebase güvenlik kuralları gibi teknik ve idari tedbirler uygulanmaktadır.
        Bununla birlikte internet üzerinden hiçbir veri iletiminin %100 güvenli olmadığını belirtmek isteriz.
      </p>

      <h2 style={h2Style}>10. Uluslararası Veri Transferleri</h2>
      <p style={pStyle}>
        Verileriniz, Google Firebase altyapısı nedeniyle Avrupa Birliği ve Amerika Birleşik Devletleri'ndeki
        sunucularda işlenebilir. Bu transferler, Avrupa Komisyonu'nun Standart Sözleşme Maddeleri (SCCs)
        ve KVKK'nın 9. maddesi kapsamında gerçekleştirilmektedir.
      </p>

      <h2 style={h2Style}>11. Politika Değişiklikleri</h2>
      <p style={pStyle}>
        Bu politikayı zaman zaman güncelleyebiliriz. Önemli değişikliklerde e-posta ile bildirim
        yapılabilir. Güncel politikayı her zaman bu sayfada bulabilirsiniz. Son güncelleme tarihi
        sayfa başında belirtilmektedir.
      </p>

      <h2 style={h2Style}>12. İletişim</h2>
      <p style={pStyle}>
        Bu politikayla ilgili sorularınız için:
      </p>
      <ul style={{ paddingLeft: "1.5rem", margin: "0 0 1rem" }}>
        <li style={liStyle}><strong style={{ color: "#fff" }}>E-posta:</strong> info@tolakstudio.com</li>
        <li style={liStyle}><strong style={{ color: "#fff" }}>Web:</strong> www.tolakstudio.com</li>
      </ul>

      <div style={{
        marginTop: "3rem", padding: "1.25rem 1.5rem",
        background: "rgba(201,168,76,0.08)", border: "1px solid rgba(201,168,76,0.2)",
        borderRadius: "12px"
      }}>
        <p style={{ margin: 0, fontSize: "0.8125rem", color: "rgba(255,255,255,0.5)", lineHeight: 1.7 }}>
          Bu politika, 6698 sayılı Kişisel Verilerin Korunması Kanunu (KVKK) ve Avrupa Genel Veri
          Koruma Tüzüğü (GDPR) kapsamındaki yükümlülüklerimizi yerine getirmek amacıyla hazırlanmıştır.
        </p>
      </div>
    </div>
  );
}
