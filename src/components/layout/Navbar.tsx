"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

const navLinks = [
  { href: "#hizmetler", label: "Hizmetler" },
  { href: "#projeler", label: "Projeler" },
  { href: "#referanslar", label: "Referanslar" },
  { href: "#hakkimizda", label: "Hakkımızda" },
  { href: "#iletisim", label: "İletişim" },
];

function TolakLogo() {
  return (
    <Link href="/" style={{ textDecoration: "none", display: "inline-flex", alignItems: "baseline", gap: "6px" }}>
      <span
        style={{
          fontFamily: "var(--font-jakarta), sans-serif",
          fontWeight: 900,
          fontSize: "1.375rem",
          letterSpacing: "0.04em",
          background: "linear-gradient(135deg, #F5D278 0%, #C9A84C 45%, #9A7030 100%)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          lineHeight: 1,
        }}
      >
        TOLAK
      </span>
      <span
        style={{
          fontFamily: "var(--font-jakarta), sans-serif",
          fontWeight: 300,
          fontSize: "1.375rem",
          letterSpacing: "0.22em",
          background: "linear-gradient(135deg, #D4AA55 0%, #A07832 100%)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          lineHeight: 1,
        }}
      >
        STUDIO
      </span>
    </Link>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <header
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        transition: "all 0.3s ease",
        background: scrolled ? "rgba(10,10,15,0.92)" : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        WebkitBackdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(201,168,76,0.12)" : "1px solid transparent",
      }}
    >
      <div
        className="container-custom"
        style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: "72px" }}
      >
        <TolakLogo />

        {/* Desktop Nav — Admin linki YOK */}
        <nav style={{ display: "flex", alignItems: "center", gap: "2rem" }} className="hidden-mobile">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="nav-link">
              {link.label}
            </a>
          ))}
          <a
            href="#iletisim"
            className="btn-primary"
            style={{ padding: "0.625rem 1.375rem", fontSize: "0.875rem", textDecoration: "none" }}
          >
            Teklif Al
          </a>
        </nav>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setOpen(!open)}
          className="show-mobile"
          style={{ background: "none", border: "none", color: "var(--text-primary)", cursor: "pointer", padding: "8px" }}
          aria-label="Menüyü aç"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu — Admin linki YOK */}
      {open && (
        <div style={{ background: "var(--bg-secondary)", borderTop: "1px solid var(--border)", padding: "1.5rem", display: "flex", flexDirection: "column", gap: "1.25rem" }}>
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="nav-link" onClick={() => setOpen(false)} style={{ fontSize: "1.0625rem" }}>
              {link.label}
            </a>
          ))}
          <a
            href="#iletisim"
            className="btn-primary"
            style={{ alignSelf: "flex-start", textDecoration: "none" }}
            onClick={() => setOpen(false)}
          >
            Teklif Al
          </a>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .hidden-mobile { display: none !important; }
          .show-mobile { display: block !important; }
        }
        @media (min-width: 769px) {
          .show-mobile { display: none !important; }
        }
      `}</style>
    </header>
  );
}
