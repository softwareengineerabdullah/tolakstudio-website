"use client";
import Image from "next/image";
import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";
import { useEffect, useState } from "react";
import { onSettingsChange, type SiteSettings } from "@/lib/data";

// Inline SVGs for social platforms not in lucide-react v3
const IgIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
    <circle cx="12" cy="12" r="4"/>
    <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" stroke="none"/>
  </svg>
);
const LiIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
    <rect x="2" y="9" width="4" height="12"/>
    <circle cx="4" cy="4" r="2"/>
  </svg>
);
const XIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
  </svg>
);
const YtIcon = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.4a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/>
    <polygon points="9.75,15.02 15.5,12 9.75,8.98 9.75,15.02" fill="white"/>
  </svg>
);

export default function Footer() {
  const year = new Date().getFullYear();
  const [settings, setSettings] = useState<SiteSettings | null>(null);

  useEffect(() => {
    const unsub = onSettingsChange(setSettings);
    return () => unsub();
  }, []);

  const socials = [
    { Icon: IgIcon, href: settings?.instagram || "#", label: "Instagram" },
    { Icon: LiIcon, href: settings?.linkedin || "#", label: "LinkedIn" },
    { Icon: XIcon,  href: settings?.twitter  || "#", label: "Twitter / X" },
    { Icon: YtIcon, href: settings?.youtube  || "#", label: "YouTube" },
  ];

  const contactItems = [
    { icon: Mail,   text: settings?.email   || "info@tolakstudio.com" },
    { icon: Phone,  text: settings?.phone   || "—" },
    { icon: MapPin, text: settings?.address || "Türkiye" },
  ];

  return (
    <footer
      style={{
        background: "var(--bg-secondary)",
        borderTop: "1px solid var(--border-subtle)",
        padding: "4rem 0 2rem",
      }}
    >
      <div className="container-custom">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "3rem",
            marginBottom: "3rem",
          }}
        >
          {/* Brand column */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "1.25rem" }}>
              <div style={{ width: 48, height: 48, position: "relative" }}>
                <Image src="/logo.png" alt="Tolak Studio" fill style={{ objectFit: "contain" }} />
              </div>
              <span
                style={{
                  fontSize: "1.25rem",
                  fontWeight: 800,
                  fontFamily: "var(--font-jakarta)",
                  background: "linear-gradient(135deg, #F0C96A 0%, #C9A84C 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                TOLAK STUDIO
              </span>
            </div>
            <p style={{ color: "var(--text-secondary)", fontSize: "0.9rem", lineHeight: 1.7, maxWidth: "260px" }}>
              2025&apos;te Konya&apos;da kurulan Tolak Studio, yazılım ve dijital çözümlerle Türkiye genelinde işletmeleri dijital dünyaya taşıyor.
            </p>
            {/* Social links */}
            <div style={{ display: "flex", gap: "0.75rem", marginTop: "1.25rem" }}>
              {socials.map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    width: 38,
                    height: 38,
                    borderRadius: "10px",
                    background: "var(--bg-tertiary)",
                    border: "1px solid var(--border-subtle)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "var(--text-secondary)",
                    transition: "all 0.2s",
                    textDecoration: "none",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.color = "var(--gold)";
                    (e.currentTarget as HTMLAnchorElement).style.borderColor = "rgba(201,168,76,0.4)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.color = "var(--text-secondary)";
                    (e.currentTarget as HTMLAnchorElement).style.borderColor = "var(--border-subtle)";
                  }}
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          {/* Links column */}
          <div>
            <h4 style={{ color: "var(--text-primary)", fontWeight: 700, marginBottom: "1rem", fontFamily: "var(--font-jakarta)" }}>
              Hızlı Erişim
            </h4>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              {[
                { href: "#hizmetler", label: "Hizmetler" },
                { href: "#projeler", label: "Projeler" },
                { href: "#referanslar", label: "Referanslar" },
                { href: "#hakkimizda", label: "Hakkımızda" },
                { href: "#iletisim", label: "İletişim" },
              ].map(({ href, label }) => (
                <li key={href}>
                  <a href={href} style={{ color: "var(--text-secondary)", textDecoration: "none", fontSize: "0.9375rem", transition: "color 0.2s" }}
                    onMouseEnter={(e) => ((e.target as HTMLElement).style.color = "var(--gold)")}
                    onMouseLeave={(e) => ((e.target as HTMLElement).style.color = "var(--text-secondary)")}
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact column */}
          <div>
            <h4 style={{ color: "var(--text-primary)", fontWeight: 700, marginBottom: "1rem", fontFamily: "var(--font-jakarta)" }}>
              İletişim
            </h4>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.875rem" }}>
              {contactItems.map(({ icon: Icon, text }) => (
                <li key={text} style={{ display: "flex", alignItems: "center", gap: "0.625rem" }}>
                  <Icon size={15} style={{ color: "var(--gold)", flexShrink: 0 }} />
                  <span style={{ color: "var(--text-secondary)", fontSize: "0.9rem" }}>{text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          style={{
            borderTop: "1px solid var(--border-subtle)",
            paddingTop: "1.5rem",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "1rem",
          }}
        >
          <span style={{ color: "var(--text-muted)", fontSize: "0.875rem" }}>
            © {year} Tolak Studio. Tüm hakları saklıdır.
          </span>
          <div style={{ display: "flex", gap: "1.5rem", flexWrap: "wrap" }}>
            <Link href="/gizlilik" style={{ color: "var(--text-muted)", fontSize: "0.875rem", textDecoration: "none" }}>
              Gizlilik Politikası
            </Link>
            <Link href="/kvkk" style={{ color: "var(--text-muted)", fontSize: "0.875rem", textDecoration: "none" }}>
              KVKK
            </Link>
            <Link href="/kullanim-kosullari" style={{ color: "var(--text-muted)", fontSize: "0.875rem", textDecoration: "none" }}>
              Kullanım Koşulları
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
