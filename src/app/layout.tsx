import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { AuthProvider } from "@/lib/AuthContext";
import CookieBanner from "@/components/legal/CookieBanner";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const BASE_URL = "https://tolakstudio.com";

export const metadata: Metadata = {
  // ── metadataBase: tüm relative URL'leri absolute yapar ──────────────────────
  metadataBase: new URL(BASE_URL),

  title: {
    default: "Tolak Studio — Yazılım & Tasarım Ajansı",
    template: "%s | Tolak Studio",
  },
  description:
    "2025 yılında Abdullah Tolak tarafından Konya'da kurulan Tolak Studio; mobil uygulama, web geliştirme, sosyal medya yönetimi ve dijital reklam alanlarında Türkiye geneline hizmet veren genç ve dinamik bir yazılım ajansıdır.",
  keywords: [
    "yazılım ajansı", "mobil uygulama geliştirme", "web geliştirme",
    "UI/UX tasarım", "tolak studio", "flutter geliştirici",
    "react geliştirici", "konya yazılım şirketi", "türkiye yazılım ajansı",
    "sosyal medya yönetimi", "dijital reklam", "web sitesi tasarimi",
    "abdullah tolak", "genç girişimci",
  ],
  authors: [{ name: "Tolak Studio", url: BASE_URL }],
  creator: "Tolak Studio",
  publisher: "Tolak Studio",
  category: "technology",

  // ── Favicon & ikonlar ────────────────────────────────────────────────────────
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/logo.png",    type: "image/png" },
    ],
    apple:    [{ url: "/logo-512.png", sizes: "512x512", type: "image/png" }],
    shortcut: "/favicon.ico",
  },

  // ── Web App Manifest ─────────────────────────────────────────────────────────
  manifest: "/manifest.json",

  // ── Open Graph (sosyal medya paylaşım önizlemesi) ────────────────────────────
  openGraph: {
    type:        "website",
    locale:      "tr_TR",
    url:          BASE_URL,
    siteName:    "Tolak Studio",
    title:       "Tolak Studio — Yazılım & Tasarım Ajansı | Konya",
    description: "2025 yılında Abdullah Tolak tarafından kurulan Tolak Studio; mobil uygulama, web geliştirme, sosyal medya yönetimi ve dijital reklam alanlarında Türkiye geneline hizmet veriyor.",
    images: [{
      url:    "/og-image.png",
      width:  1200,
      height: 630,
      alt:    "Tolak Studio — Yazılım & Tasarım Ajansı",
      type:   "image/png",
    }],
  },

  // ── Twitter / X kartı ────────────────────────────────────────────────────────
  twitter: {
    card:        "summary_large_image",
    site:        "@tolakstudio",
    title:       "Tolak Studio — Yazılım & Tasarım Ajansı | Konya",
    description: "2025 yılında Abdullah Tolak tarafından kurulan Tolak Studio; mobil uygulama, web geliştirme, sosyal medya yönetimi ve dijital reklam alanlarında Türkiye geneline hizmet veriyor.",
    images:      ["/og-image.png"],
  },

  // ── Robots ───────────────────────────────────────────────────────────────────
  robots: {
    index:          true,
    follow:         true,
    googleBot: {
      index:             true,
      follow:            true,
      "max-image-preview": "large",
      "max-snippet":       -1,
    },
  },

  // ── Verification (Google Search Console eklersen buraya) ────────────────────
  // verification: { google: "YOUR_GOOGLE_SITE_VERIFICATION" },
};

// ── JSON-LD Organization Schema (Google Knowledge Panel logosu için) ──────────
const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "ProfessionalService"],
  name: "Tolak Studio",
  image: `${BASE_URL}/og-image.png`,
  logo: `${BASE_URL}/logo.png`,
  url: BASE_URL,
  telephone: "+90",
  email: "info@tolakstudio.com",
  address: {
    "@type": "PostalAddress",
    addressCountry: "TR",
    addressLocality: "Konya",
    addressRegion: "Konya",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: "37.8746",
    longitude: "32.4932",
  },
  description:
    "2025 yılında Abdullah Tolak tarafından kurulan, mobil uygulama, web geliştirme, sosyal medya yönetimi ve dijital reklam çözümleri sunan Konya merkezli yazılım ajansı.",
  priceRange: "₺₺",
  currenciesAccepted: "TRY",
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Yazılım Hizmetleri",
    itemListElement: [
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Mobil Uygulama Geliştirme", url: `${BASE_URL}/hizmetler/mobil-uygulama` } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Web Sitesi Geliştirme", url: `${BASE_URL}/hizmetler/web-sitesi` } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Restoran & Kafe Yazılımı", url: `${BASE_URL}/hizmetler/restoran-kafe-yazilimi` } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Özel Yazılım Geliştirme", url: `${BASE_URL}/hizmetler/ozel-yazilim` } },
    ],
  },
  sameAs: ["https://tolakstudio.com"],
  knowsLanguage: ["tr", "en"],
  areaServed: { "@type": "Country", name: "Turkey" },
  founder: {
    "@type": "Person",
    name: "Abdullah Tolak",
  },
  foundingDate: "2025",
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Tolak Studio",
  alternateName: "Tolak Studio Yazılım & Tasarım",
  url: BASE_URL,
  logo: {
    "@type": "ImageObject",
    url: `${BASE_URL}/logo.png`,
    width: 512,
    height: 512,
  },
  image: `${BASE_URL}/og-image.png`,
  description:
    "2025 yılında Abdullah Tolak tarafından kurulan, mobil uygulama, web geliştirme ve dijital çözümler sunan Konya merkezli yazılım ajansı.",
  email: "info@tolakstudio.com",
  sameAs: [
    "https://tolakstudio.com",
  ],
  knowsAbout: [
    "Mobil Uygulama Geliştirme",
    "Web Geliştirme",
    "UI/UX Tasarım",
    "Sosyal Medya Yönetimi",
    "Dijital Reklam",
    "Flutter",
    "React",
    "Next.js",
  ],
  founder: {
    "@type": "Person",
    name: "Abdullah Tolak",
  },
  foundingDate: "2025",
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Tolak Studio",
  url: BASE_URL,
  potentialAction: {
    "@type": "SearchAction",
    target: {
      "@type": "EntryPoint",
      urlTemplate: `${BASE_URL}/?q={search_term_string}`,
    },
    "query-input": "required name=search_term_string",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr" suppressHydrationWarning>
      <head>
        {/* Canonical */}
        <link rel="canonical" href={BASE_URL} />
        {/* Theme color — tarayıcı adres çubuğu rengi (mobil Chrome/Safari) */}
        <meta name="theme-color" content="#0d0d0d" />
        <meta name="msapplication-TileColor" content="#0d0d0d" />
        <meta name="msapplication-TileImage" content="/logo-512.png" />
        {/* Apple mobil için tam ekran web uygulaması */}
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <meta name="apple-mobile-web-app-title" content="Tolak Studio" />
      </head>
      <body className={`${inter.variable} ${plusJakarta.variable} antialiased`}>
        {/* JSON-LD Structured Data */}
        <Script
          id="schema-organization"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
          strategy="beforeInteractive"
        />
        <Script
          id="schema-website"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
          strategy="beforeInteractive"
        />
        <Script
          id="schema-localbusiness"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
          strategy="beforeInteractive"
        />
        <AuthProvider>{children}</AuthProvider>
        <CookieBanner />
      </body>
    </html>
  );
}
