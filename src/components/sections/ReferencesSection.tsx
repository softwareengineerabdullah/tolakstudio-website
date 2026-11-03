"use client";
import { useEffect, useState } from "react";
import { onReferencesChange, type Reference } from "@/lib/data";
import ScrollReveal from "@/components/ui/ScrollReveal";
import Image from "next/image";

const DEFAULT_REFS: Reference[] = [
  { id: "1", name: "AKF İnşaat", company: "https://akfinsaat.com", comment: "", rating: 5, avatarUrl: "", order: 1, approved: true },
];

export default function ReferencesSection() {
  const [refs, setRefs] = useState<Reference[]>(DEFAULT_REFS);

  useEffect(() => {
    const unsub = onReferencesChange((d) => {
      const approvedRefs = d.filter((r) => r.approved !== false);
      setRefs(approvedRefs.length > 0 ? approvedRefs : DEFAULT_REFS);
    });
    return () => unsub();
  }, []);

  if (refs.length === 0) return null;

  return (
    <section id="referanslar" style={{ padding: "5rem 0", background: "var(--bg-primary)", borderTop: "1px solid var(--border-subtle)" }}>
      <div className="container-custom">
        <ScrollReveal direction="up" delay={0}>
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <h2 style={{ fontSize: "1.25rem", fontWeight: 700, color: "var(--text-secondary)", letterSpacing: "0.1em", textTransform: "uppercase" }}>
              Referanslarımız
            </h2>
          </div>
        </ScrollReveal>
        
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", alignItems: "center", gap: "4rem" }}>
          {refs.map((r, i) => {
            const hasUrl = r.company && r.company.trim().length > 0;
            const href = hasUrl ? (r.company.startsWith("http") ? r.company : `https://${r.company}`) : undefined;
            const Content = (
              <div style={{ display: "block", transition: "all 0.3s", filter: "grayscale(100%)", opacity: 0.6, cursor: hasUrl ? "pointer" : "default" }} onMouseEnter={(e) => { e.currentTarget.style.filter = "grayscale(0%)"; e.currentTarget.style.opacity = "1"; e.currentTarget.style.transform = "scale(1.05)"; }} onMouseLeave={(e) => { e.currentTarget.style.filter = "grayscale(100%)"; e.currentTarget.style.opacity = "0.6"; e.currentTarget.style.transform = "scale(1)"; }}>
                {r.avatarUrl ? (
                  <div style={{ position: "relative", width: 140, height: 70 }}>
                    <Image src={r.avatarUrl} alt={r.name} fill style={{ objectFit: "contain" }} />
                  </div>
                ) : (
                  <div style={{ fontSize: "1.5rem", fontWeight: 800, fontFamily: "var(--font-jakarta)", color: "var(--text-primary)" }}>
                    {r.name}
                  </div>
                )}
              </div>
            );

            return (
              <ScrollReveal key={r.id || i} direction="up" delay={i * 100}>
                {hasUrl ? (
                  <a href={href} target="_blank" rel="noopener noreferrer" style={{ textDecoration: "none" }}>
                    {Content}
                  </a>
                ) : (
                  Content
                )}
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
