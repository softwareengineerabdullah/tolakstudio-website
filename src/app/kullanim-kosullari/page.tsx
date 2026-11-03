import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "Kullanım Koşulları",
  description: "Tolak Studio web sitesi kullanım koşulları, sorumluluk reddi ve hizmet şartları.",
  robots: { index: true, follow: true },
};

const LAST_UPDATED = "18 Nisan 2026";

export default function KullanimKosullariPage() {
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
              Kullanım Koşulları
            </h1>
            <p style={{ color: "rgba(255,255,255,0.45)", fontSize: "0.875rem", marginTop: "0.75rem" }}>
              Son güncellenme: {LAST_UPDATED}
            </p>
          </div>

          <p style={pStyle}>
            Bu Kullanım Koşulları ("Koşullar"), Tolak Studio ("Şirket", "biz", "bize" veya "bizim") tarafından
            işletilen <strong style={{ color: "#fff" }}>www.tolakstudio.com</strong> web sitesine ("Site") erişiminizi
            ve kullanımınızı düzenlemektedir. Siteye erişerek veya kullanarak bu Koşulları kabul etmiş sayılırsınız.
            Kabul etmiyorsanız lütfen Siteyi kullanmayınız.
          </p>

          <h2 style={h2Style}>1. Hizmet Tanımı</h2>
          <p style={pStyle}>
            Tolak Studio; mobil uygulama geliştirme, web geliştirme, UI/UX tasarım ve dijital ajans hizmetleri
            sunan bir yazılım şirketidir. Bu Site yalnızca tanıtım ve iletişim amacıyla işletilmekte olup
            herhangi bir e-ticaret, abonelik veya kullanıcı hesabı hizmeti içermemektedir.
          </p>

          <h2 style={h2Style}>2. Kullanım Şartları</h2>
          <p style={pStyle}>Siteyi kullanırken aşağıdaki kurallara uymayı kabul edersiniz:</p>
          <ul style={{ paddingLeft: "1.5rem", margin: "0 0 1rem" }}>
            <li style={liStyle}>Siteyi yalnızca yasal amaçlarla ve bu Koşullara uygun olarak kullanacaksınız.</li>
            <li style={liStyle}>Siteye zararlı, yasa dışı veya yanıltıcı içerik göndermeyeceksiniz.</li>
            <li style={liStyle}>Sitenin işleyişini bozacak herhangi bir teknik müdahalede bulunmayacaksınız.</li>
            <li style={liStyle}>Başkalarının kişisel bilgilerini izinsiz toplamayacak veya kullanmayacaksınız.</li>
            <li style={liStyle}>Sitenin herhangi bir bölümünü izinsiz kopyalamayacak veya dağıtmayacaksınız.</li>
            <li style={liStyle}>18 yaşından büyük olduğunuzu veya yasal vasi onayı aldığınızı kabul edersiniz.</li>
          </ul>

          <h2 style={h2Style}>3. Fikri Mülkiyet Hakları</h2>
          <p style={pStyle}>
            Bu Sitede yer alan tüm içerik; metinler, görseller, logolar, ikonlar, tasarımlar, yazı tipleri,
            animasyonlar, veri tabanları ve yazılım kodları dahil olmak üzere Tolak Studio'nun münhasır mülkiyetindedir
            ve Türk Fikir ve Sanat Eserleri Kanunu ile uluslararası telif hakkı yasaları kapsamında korunmaktadır.
          </p>
          <p style={pStyle}>
            Sitenin herhangi bir bölümü; ticari amaçla çoğaltılamaz, dağıtılamaz, değiştirilemez, türev eserler
            oluşturulamaz ve yayınlanamaz. Kişisel, ticari olmayan kullanım için kaynak gösterilerek alıntı yapılabilir.
          </p>

          <h2 style={h2Style}>4. İletişim Formu ve Kullanıcı İçeriği</h2>
          <p style={pStyle}>
            İletişim formu aracılığıyla gönderilen mesajlar gönüllülük esasına dayanmaktadır. Gönderilen
            bilgilerin doğru ve eksiksiz olduğundan kullanıcı sorumludur. Tolak Studio, aldığı iletişim
            taleplerine yanıt verme konusunda zaman garantisi vermemektedir ancak makul süre içinde yanıt
            vermeye özen göstermektedir.
          </p>

          <h2 style={h2Style}>5. Bağlantılar ve Üçüncü Taraf Siteler</h2>
          <p style={pStyle}>
            Sitemiz, üçüncü taraf web sitelerine bağlantılar içerebilir. Bu bağlantılar kolaylık sağlamak
            amacıyla sunulmakta olup Tolak Studio, bağlantı verilen sitelerin içeriğini, gizlilik uygulamalarını
            veya hizmetlerini kontrol etmez ve bunlar için herhangi bir sorumluluk üstlenmez.
          </p>

          <h2 style={h2Style}>6. Sorumluluk Reddi (Disclaimer)</h2>
          <div style={{
            padding: "1.25rem 1.5rem", marginBottom: "1.5rem",
            background: "rgba(255,50,50,0.06)", border: "1px solid rgba(255,80,80,0.2)",
            borderRadius: "12px"
          }}>
            <p style={{ ...pStyle, marginBottom: 0 }}>
              <strong style={{ color: "#fff" }}>SİTE "OLDUĞU GİBİ" SUNULMAKTADIR.</strong> Tolak Studio;
              sitenin kesintisiz, hatasız veya güvenli çalışacağına dair hiçbir açık veya zımni garanti vermez.
              Site içeriğinin doğruluğu, tamlığı veya güncelliği konusunda sorumluluk kabul edilmez.
            </p>
          </div>
          <p style={pStyle}>
            Tolak Studio ve şirket kurucusu/yöneticileri; sitenin kullanımından, kullanılamamasından,
            içeriklerden veya bağlantılı sitelerden kaynaklanabilecek hiçbir doğrudan, dolaylı, arızi,
            özel veya sonuçsal zarar için sorumlu tutulamaz. Bu sorumluluk reddi; kar kaybı, veri kaybı,
            itibar zararı ve iş kaybı dahil tüm zarar türlerini kapsamaktadır.
          </p>
          <p style={pStyle}>
            Türk hukukunun bazı sorumluluk sınırlamalarına izin vermediği durumlarda bu hükümler kısmen uygulanabilir.
          </p>

          <h2 style={h2Style}>7. Hizmet Değişiklikleri ve Erişim</h2>
          <p style={pStyle}>
            Tolak Studio, Siteyi veya Site içeriğini herhangi bir bildirim yapmaksızın değiştirme,
            güncelleme, askıya alma veya tamamen kaldırma hakkını saklı tutar. Siteye erişim geçici
            olarak kesilebilir; bu durumda herhangi bir sorumluluk doğmaz.
          </p>

          <h2 style={h2Style}>8. Gizlilik</h2>
          <p style={pStyle}>
            Kişisel verilerinizin nasıl işlendiğine ilişkin bilgi için{" "}
            <Link href="/gizlilik" style={{ color: "var(--gold, #C9A84C)", textDecoration: "none" }}>
              Gizlilik Politikamızı
            </Link>{" "}
            ve{" "}
            <Link href="/kvkk" style={{ color: "var(--gold, #C9A84C)", textDecoration: "none" }}>
              KVKK Aydınlatma Metnimizi
            </Link>{" "}
            inceleyebilirsiniz. Bu belgelerin tamamı bu Kullanım Koşulları'nın ayrılmaz bir parçasını oluşturmaktadır.
          </p>

          <h2 style={h2Style}>9. Uygulanacak Hukuk ve Yetki</h2>
          <p style={pStyle}>
            Bu Koşullar, <strong style={{ color: "#fff" }}>Türkiye Cumhuriyeti hukuku</strong> kapsamında
            yorumlanır ve uygulanır. Bu Koşullardan doğabilecek her türlü uyuşmazlık öncelikle müzakere
            yoluyla çözülmeye çalışılır. Çözüme kavuşturulamaması halinde{" "}
            <strong style={{ color: "#fff" }}>Türkiye mahkemeleri ve icra daireleri</strong> yetkili kılınmıştır.
          </p>

          <h2 style={h2Style}>10. Koşulların Değiştirilmesi</h2>
          <p style={pStyle}>
            Tolak Studio bu Koşulları herhangi bir zamanda güncelleme hakkını saklı tutar. Güncellemeler
            bu sayfada yayımlandığı andan itibaren geçerlidir. Güncelleme sonrasında Siteyi kullanmaya
            devam etmeniz, değişiklikleri kabul ettiğiniz anlamına gelir. Koşulları periyodik olarak
            incelemenizi öneririz.
          </p>

          <h2 style={h2Style}>11. İletişim</h2>
          <p style={pStyle}>
            Bu Koşullarla ilgili sorularınız için:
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
              Bu Kullanım Koşulları Türk Borçlar Kanunu, Türk Ticaret Kanunu ve Fikir ve Sanat Eserleri
              Kanunu kapsamında geçerlidir. Elektronik ticaret mevzuatı saklıdır.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
