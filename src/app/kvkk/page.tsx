import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "KVKK Aydınlatma Metni",
  description: "Tolak Studio — 6698 sayılı Kişisel Verilerin Korunması Kanunu kapsamında hazırlanmış KVKK Aydınlatma Metni.",
  robots: { index: true, follow: true },
};

const LAST_UPDATED = "18 Nisan 2026";

export default function KvkkPage() {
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
  const tableCell: React.CSSProperties = {
    padding: "0.75rem 1rem", borderBottom: "1px solid rgba(255,255,255,0.08)",
    color: "rgba(255,255,255,0.7)", fontSize: "0.875rem", verticalAlign: "top",
  };
  const tableHeader: React.CSSProperties = {
    ...tableCell, color: "#fff", fontWeight: 600, background: "rgba(201,168,76,0.1)",
  };

  return (
    <>
      <Navbar />
      <main style={{ background: "var(--bg-primary, #0d0d0d)", minHeight: "100vh", paddingTop: "6rem" }}>
        <div style={{ maxWidth: "780px", margin: "0 auto", padding: "2rem 1.5rem 6rem" }}>
          <div style={{ marginBottom: "3rem" }}>
            <Link
              href="/"
              style={{ color: "var(--gold, #C9A84C)", textDecoration: "none", fontSize: "0.875rem", display: "inline-flex", alignItems: "center", gap: "0.4rem", marginBottom: "1.5rem" }}
            >
              ← Ana Sayfaya Dön
            </Link>
            <h1 style={{ fontSize: "clamp(1.75rem, 4vw, 2.5rem)", fontWeight: 800, color: "#fff", fontFamily: "var(--font-jakarta, sans-serif)", margin: 0, lineHeight: 1.2 }}>
              KVKK Aydınlatma Metni
            </h1>
            <p style={{ color: "rgba(255,255,255,0.45)", fontSize: "0.875rem", marginTop: "0.75rem" }}>
              6698 Sayılı Kişisel Verilerin Korunması Kanunu — Son güncelleme: {LAST_UPDATED}
            </p>
          </div>

          <div style={{
            padding: "1rem 1.5rem", marginBottom: "2rem",
            background: "rgba(201,168,76,0.08)", border: "1px solid rgba(201,168,76,0.25)",
            borderRadius: "12px",
          }}>
            <p style={{ margin: 0, fontSize: "0.875rem", color: "rgba(255,255,255,0.65)", lineHeight: 1.7 }}>
              Bu metin, 6698 sayılı Kişisel Verilerin Korunması Kanunu'nun ("KVKK") 10. maddesi ve
              Aydınlatma Yükümlülüğünün Yerine Getirilmesinde Uyulacak Usul ve Esaslar Hakkındaki
              Tebliğ kapsamında hazırlanmıştır.
            </p>
          </div>

          <h2 style={h2Style}>1. Veri Sorumlusunun Kimliği</h2>
          <p style={pStyle}>
            KVKK kapsamında veri sorumlusu sıfatını taşıyan kuruluş:
          </p>
          <div style={{ overflowX: "auto", borderRadius: "12px", border: "1px solid rgba(255,255,255,0.08)", marginBottom: "1.5rem" }}>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <tbody>
                <tr><td style={tableHeader}>Ticari Unvan</td><td style={tableCell}>Tolak Studio</td></tr>
                <tr><td style={tableHeader}>Faaliyet Alanı</td><td style={tableCell}>Yazılım Geliştirme, Mobil Uygulama, Web Tasarım ve Dijital Ajans Hizmetleri</td></tr>
                <tr><td style={tableHeader}>Adres</td><td style={tableCell}>Türkiye</td></tr>
                <tr><td style={tableHeader}>E-posta</td><td style={tableCell}>info@tolakstudio.com</td></tr>
                <tr><td style={tableHeader}>Web Sitesi</td><td style={tableCell}>www.tolakstudio.com</td></tr>
              </tbody>
            </table>
          </div>

          <h2 style={h2Style}>2. İşlenen Kişisel Veriler ve Kategoriler</h2>
          <div style={{ overflowX: "auto", borderRadius: "12px", border: "1px solid rgba(255,255,255,0.08)", marginBottom: "1.5rem" }}>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr>
                  <th style={tableHeader}>Kategori</th>
                  <th style={tableHeader}>Veriler</th>
                  <th style={tableHeader}>Kaynak</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={tableCell}>Kimlik</td>
                  <td style={tableCell}>Ad, soyad</td>
                  <td style={tableCell}>İletişim formu</td>
                </tr>
                <tr>
                  <td style={tableCell}>İletişim</td>
                  <td style={tableCell}>E-posta adresi, telefon numarası</td>
                  <td style={tableCell}>İletişim formu</td>
                </tr>
                <tr>
                  <td style={tableCell}>İşlem Güvenliği</td>
                  <td style={tableCell}>IP adresi, tarayıcı bilgisi, oturum kimliği</td>
                  <td style={tableCell}>Otomatik (sunucu)</td>
                </tr>
                <tr>
                  <td style={tableCell}>Talep / Şikayet</td>
                  <td style={tableCell}>İletişim formu mesaj içeriği</td>
                  <td style={tableCell}>İletişim formu</td>
                </tr>
                <tr>
                  <td style={tableCell}>Pazarlama (Onaylıysa)</td>
                  <td style={tableCell}>Anonim analitik kimlik, sayfa görüntüleme</td>
                  <td style={tableCell}>Google Analytics çerezi</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2 style={h2Style}>3. Kişisel Verilerin İşlenme Amacı ve Hukuki Dayanağı</h2>
          <div style={{ overflowX: "auto", borderRadius: "12px", border: "1px solid rgba(255,255,255,0.08)", marginBottom: "1.5rem" }}>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr>
                  <th style={tableHeader}>Amaç</th>
                  <th style={tableHeader}>Hukuki Dayanak (KVKK md.)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={tableCell}>İletişim taleplerine yanıt verilmesi</td>
                  <td style={tableCell}>5/2-c (Sözleşme ifası), 5/2-f (Meşru menfaat)</td>
                </tr>
                <tr>
                  <td style={tableCell}>Yasal yükümlülüklerin yerine getirilmesi</td>
                  <td style={tableCell}>5/2-a (Kanunlarda öngörülme)</td>
                </tr>
                <tr>
                  <td style={tableCell}>Site güvenliği ve hata tespiti</td>
                  <td style={tableCell}>5/2-f (Meşru menfaat)</td>
                </tr>
                <tr>
                  <td style={tableCell}>Analitik ve kullanıcı deneyimi geliştirme</td>
                  <td style={tableCell}>5/1 (Açık rıza — çerez onayı)</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2 style={h2Style}>4. Kişisel Verilerin Aktarıldığı Taraflar</h2>
          <p style={pStyle}>
            Kişisel verileriniz yalnızca aşağıdaki alıcı gruplarıyla ve belirtilen amaçlarla paylaşılmaktadır:
          </p>
          <ul style={{ paddingLeft: "1.5rem", margin: "0 0 1rem" }}>
            <li style={liStyle}><strong style={{ color: "#fff" }}>Google LLC (Firebase/Firestore/Analytics):</strong> Veri tabanı yönetimi, hosting ve anonim analitik — ABD, SCCs kapsamında GDPR/KVKK uyumlu</li>
            <li style={liStyle}><strong style={{ color: "#fff" }}>Kamu Kurumları:</strong> Yasal zorunluluk veya mahkeme kararı durumunda yetkili kurum ve kuruluşlar</li>
          </ul>
          <p style={pStyle}>
            Verileriniz üçüncü taraflara satılmamakta, kiralanmamakta veya ticari amaçla paylaşılmamaktadır.
          </p>

          <h2 style={h2Style}>5. Kişisel Verilerin Saklanma Süreleri</h2>
          <div style={{ overflowX: "auto", borderRadius: "12px", border: "1px solid rgba(255,255,255,0.08)", marginBottom: "1.5rem" }}>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr>
                  <th style={tableHeader}>Veri Türü</th>
                  <th style={tableHeader}>Saklama Süresi</th>
                  <th style={tableHeader}>Süre Sonu İşlemi</th>
                </tr>
              </thead>
              <tbody>
                <tr><td style={tableCell}>İletişim formu verileri</td><td style={tableCell}>2 yıl</td><td style={tableCell}>Kalıcı silme</td></tr>
                <tr><td style={tableCell}>Çerez onay kayıtları</td><td style={tableCell}>1 yıl</td><td style={tableCell}>Kalıcı silme</td></tr>
                <tr><td style={tableCell}>Teknik loglar (IP vb.)</td><td style={tableCell}>90 gün</td><td style={tableCell}>Otomatik silme</td></tr>
                <tr><td style={tableCell}>Analitik veriler</td><td style={tableCell}>14 ay</td><td style={tableCell}>Anonimleştirme</td></tr>
              </tbody>
            </table>
          </div>

          <h2 style={h2Style}>6. İlgili Kişinin Hakları (KVKK Madde 11)</h2>
          <p style={pStyle}>
            KVKK'nın 11. maddesi kapsamında veri sorumlusuna başvurarak aşağıdaki haklarınızı kullanabilirsiniz:
          </p>
          <ul style={{ paddingLeft: "1.5rem", margin: "0 0 1rem" }}>
            {[
              "Kişisel verilerinizin işlenip işlenmediğini öğrenme",
              "İşlenmişse buna ilişkin bilgi talep etme",
              "Verilerin işlenme amacını ve amacına uygun kullanılıp kullanılmadığını öğrenme",
              "Yurt içinde veya yurt dışında aktarıldığı üçüncü kişileri bilme",
              "Eksik veya yanlış işlenmişse düzeltilmesini isteme",
              "KVKK'nın 7. maddesi çerçevesinde silinmesini veya yok edilmesini isteme",
              "Düzeltme/silme işlemlerinin aktarılan üçüncü kişilere bildirilmesini isteme",
              "Münhasıran otomatik sistemlerle analiz edilmesi sonucu aleyhinize çıkan sonuca itiraz etme",
              "Kanuna aykırı işlenmesi nedeniyle zarara uğramanız halinde zararın giderilmesini talep etme",
            ].map((h) => <li key={h} style={liStyle}>{h}</li>)}
          </ul>

          <h2 style={h2Style}>7. Başvuru Yöntemi</h2>
          <p style={pStyle}>
            Haklarınızı kullanmak için aşağıdaki kanallardan bize ulaşabilirsiniz:
          </p>
          <ul style={{ paddingLeft: "1.5rem", margin: "0 0 1rem" }}>
            <li style={liStyle}><strong style={{ color: "#fff" }}>E-posta:</strong> info@tolakstudio.com (konu satırı: "KVKK Başvurusu")</li>
            <li style={liStyle}><strong style={{ color: "#fff" }}>Web:</strong> www.tolakstudio.com/iletisim</li>
          </ul>
          <p style={pStyle}>
            Başvurunuz, kimliğiniz doğrulandıktan sonra <strong style={{ color: "#fff" }}>en geç otuz (30) gün</strong> içinde
            sonuçlandırılacak ve tarafınıza bildirilecektir. Başvurunun reddedilmesi, verilen cevabın yetersiz bulunması
            veya süresinde cevap verilmemesi durumunda Kişisel Verileri Koruma Kurulu'na şikâyette bulunma hakkınız saklıdır.
          </p>

          <div style={{
            marginTop: "3rem", padding: "1.25rem 1.5rem",
            background: "rgba(201,168,76,0.08)", border: "1px solid rgba(201,168,76,0.2)",
            borderRadius: "12px"
          }}>
            <p style={{ margin: 0, fontSize: "0.8125rem", color: "rgba(255,255,255,0.5)", lineHeight: 1.7 }}>
              Bu aydınlatma metni, KVKK'nın 10. maddesi ve Aydınlatma Yükümlülüğünün Yerine Getirilmesinde
              Uyulacak Usul ve Esaslar Hakkında Tebliğ kapsamında hazırlanmış olup gerektiğinde güncellenebilir.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
