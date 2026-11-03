"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { onProjectsChange, type Project } from "@/lib/data";
import { ExternalLink, FolderKanban, X, ChevronLeft, ChevronRight } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";

const AppleIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
  </svg>
);
const PlayIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
    <path d="M3.18 23.76c.28.15.6.23.93.22.4 0 .77-.11 1.1-.31L19.4 15.5l-3.9-3.9L3.18 23.76zm-.73-21.7C2.17 2.4 2 2.77 2 3.17v17.66c0 .4.17.77.45 1.06l.08.08L12.1 12.4l-9.65-10.34zm17.9 8.8l-2.66-1.51-4.17 4.17 4.17 4.17 2.66-1.51c.76-.43 1.26-1.23 1.26-2.16s-.5-1.73-1.26-2.16zM4.11.55L15.5 8.5l-3.9 3.9L4.11.55z" />
  </svg>
);

const CATEGORIES = ["Tümü", "Web", "Mobil", "Oyun", "Tasarım", "Kurumsal"];

const DEFAULT_PROJECTS: Project[] = [
  {
    id: "pusulab",
    title: "PusuLab",
    description: "Öğrenci, öğretmen ve kurumlar için AI destekli eğitim yönetim platformu. Mobil uygulama, web panel ve kurumsal yönetim sistemi.",
    category: "Mobil",
    technologies: ["Flutter", "React", "Next.js", "Firebase", "ASP.NET Core"],
    imageUrl: "",
    liveUrl: "https://pusulab.com",
    featured: true,
    comingSoon: true,
    order: 1,
  },
];

export default function ProjectsSection() {
  const [projects, setProjects] = useState<Project[]>(DEFAULT_PROJECTS);
  const [active, setActive] = useState("Tümü");
  const [lightbox, setLightbox] = useState<{ images: string[]; index: number } | null>(null);

  useEffect(() => {
    const unsub = onProjectsChange((data) => {
      if (data.length > 0) {
        // Akıllı Birleştirme: Veritabanında henüz AKF İnşaat veya PusuLab eklenmemişse varsayılanları kaybetme!
        const hasPusulab = data.some((p) => p.title.toLowerCase().includes("pusu"));

        const merged = [...data];
        if (!hasPusulab) {
          const pusu = DEFAULT_PROJECTS.find((p) => p.id === "pusulab");
          if (pusu) merged.unshift(pusu);
        }

        merged.sort((a, b) => (a.order || 99) - (b.order || 99));
        setProjects(merged);
      } else {
        setProjects(DEFAULT_PROJECTS);
      }
    });
    return () => unsub();
  }, []);


  // Keyboard navigation for lightbox
  useEffect(() => {
    if (!lightbox) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
      if (e.key === "ArrowRight") setLightbox((l) => l ? { ...l, index: (l.index + 1) % l.images.length } : l);
      if (e.key === "ArrowLeft") setLightbox((l) => l ? { ...l, index: (l.index - 1 + l.images.length) % l.images.length } : l);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [lightbox]);

  const filtered = active === "Tümü" ? projects : projects.filter((p) => p.category === active);

  return (
    <section id="projeler" className="section">
      <div className="container-custom">
        {/* Header */}
        <ScrollReveal direction="up" delay={0}>
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <div className="section-label" style={{ display: "inline-block" }}>Portföyümüz</div>
            <h2 style={{ fontSize: "clamp(1.875rem, 4vw, 3rem)", fontWeight: 900, marginBottom: "1rem" }}>
              Seçkin <span className="text-gradient">Projelerimiz</span>
            </h2>
            <p style={{ color: "var(--text-secondary)", fontSize: "1.0625rem", maxWidth: "540px", margin: "0 auto", lineHeight: 1.7 }}>
              Her proje, müşterilerimizin vizyonunu gerçeğe dönüştürme yolculuğumuzun bir parçası.
            </p>
          </div>
        </ScrollReveal>

        {/* Category filter */}
        <div style={{ display: "flex", justifyContent: "center", gap: "0.625rem", marginBottom: "2.5rem", flexWrap: "wrap" }}>
          {CATEGORIES.map((cat) => (
            <button key={cat} onClick={() => setActive(cat)}
              style={{ padding: "0.5rem 1.25rem", borderRadius: "50px", border: active === cat ? "none" : "1px solid var(--border-subtle)", background: active === cat ? "linear-gradient(135deg, #C9A84C, #F0C96A)" : "var(--bg-secondary)", color: active === cat ? "#0A0A0F" : "var(--text-secondary)", fontWeight: active === cat ? 700 : 500, fontSize: "0.875rem", cursor: "pointer", transition: "all 0.2s", fontFamily: "var(--font-jakarta)" }}>
              {cat}
            </button>
          ))}
        </div>

        {/* Projects grid */}
        {filtered.length === 0 ? (
          <div style={{ textAlign: "center", padding: "4rem", color: "var(--text-muted)" }}>
            <FolderKanban size={48} style={{ margin: "0 auto 1rem", opacity: 0.4 }} />
            <p>Bu kategoride henüz proje yok.</p>
          </div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))", gap: "1.5rem" }}>
            {filtered.map((project, i) => (
              <ScrollReveal key={project.id ?? i} direction="up" delay={i * 100} duration={650}>
                <div className="glass-card glass-card-hover" style={{ overflow: "hidden", display: "flex", flexDirection: "column" }}>
                  {/* Cover image */}
                  <div style={{ height: 200, background: project.imageUrl ? "transparent" : "linear-gradient(135deg, rgba(201,168,76,0.1), rgba(201,168,76,0.03))", position: "relative", display: "flex", alignItems: "center", justifyContent: "center", borderBottom: "1px solid var(--border-subtle)", overflow: "hidden" }}>
                    {project.imageUrl ? (
                      <Image src={project.imageUrl} alt={project.title} fill style={{ objectFit: "cover" }} />
                    ) : (
                      <div style={{ textAlign: "center" }}>
                        <FolderKanban size={48} style={{ color: "rgba(201,168,76,0.3)" }} />
                        <p style={{ color: "var(--text-muted)", fontSize: "0.8125rem", marginTop: "8px" }}>{project.category}</p>
                      </div>
                    )}

                    {/* Çok Yakında rozeti — featured'ın üzerinde öncelikli */}
                    {project.comingSoon && (
                      <span className="coming-soon-badge" style={{
                        position: "absolute", top: 12, left: 12,
                        padding: "5px 12px",
                        background: "linear-gradient(135deg, rgba(99,102,241,0.9), rgba(139,92,246,0.9))",
                        color: "#fff", borderRadius: "50px",
                        fontSize: "0.72rem", fontWeight: 700,
                        letterSpacing: "0.06em", textTransform: "uppercase",
                        backdropFilter: "blur(8px)",
                        border: "1px solid rgba(139,92,246,0.5)",
                        boxShadow: "0 0 12px rgba(99,102,241,0.4)",
                        animation: "pulseBadge 2s ease-in-out infinite",
                      }}>
                        ✦ Çok Yakında
                      </span>
                    )}

                    {project.featured && !project.comingSoon && (
                      <span style={{ position: "absolute", top: 12, right: 12, padding: "4px 10px", background: "linear-gradient(135deg, #C9A84C, #F0C96A)", color: "#0A0A0F", borderRadius: "50px", fontSize: "0.75rem", fontWeight: 700 }}>
                        Öne Çıkan
                      </span>
                    )}
                    {project.featured && project.comingSoon && (
                      <span style={{ position: "absolute", top: 12, right: 12, padding: "4px 10px", background: "linear-gradient(135deg, #C9A84C, #F0C96A)", color: "#0A0A0F", borderRadius: "50px", fontSize: "0.75rem", fontWeight: 700 }}>
                        Öne Çıkan
                      </span>
                    )}
                  </div>

                  <div style={{ padding: "1.5rem", flex: 1, display: "flex", flexDirection: "column" }}>
                    <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: "0.75rem" }}>
                      <h3 style={{ fontWeight: 700, fontSize: "1.125rem", fontFamily: "var(--font-jakarta)" }}>{project.title}</h3>
                      <span className="tag" style={{ fontSize: "0.6875rem", marginTop: "2px" }}>{project.category}</span>
                    </div>
                    <p style={{ color: "var(--text-secondary)", fontSize: "0.9rem", lineHeight: 1.65, marginBottom: "1rem" }}>
                      {project.description}
                    </p>

                    {/* Tech tags */}
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "0.375rem", marginBottom: "1.25rem" }}>
                      {project.technologies.map((tech) => (
                        <span key={tech} style={{ padding: "3px 10px", background: "var(--bg-tertiary)", border: "1px solid var(--border-subtle)", borderRadius: "6px", fontSize: "0.75rem", color: "var(--text-secondary)" }}>
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Screenshots thumbnail strip */}
                    {(project.screenshots?.length ?? 0) > 0 && (
                      <div style={{ display: "flex", gap: "6px", marginBottom: "1.25rem", overflowX: "auto", paddingBottom: "4px" }}>
                        {project.screenshots!.map((src, idx) => (
                          <button key={idx} onClick={() => setLightbox({ images: project.screenshots!, index: idx })}
                            style={{ flexShrink: 0, width: 64, height: 44, borderRadius: 6, overflow: "hidden", border: "1px solid var(--border-subtle)", cursor: "pointer", position: "relative", background: "var(--bg-tertiary)", padding: 0 }}>
                            <Image src={src} alt={`${project.title} ss ${idx + 1}`} fill style={{ objectFit: "cover" }} />
                          </button>
                        ))}
                      </div>
                    )}

                    {/* Store & links row */}
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", marginTop: "auto" }}>
                      {project.appStoreUrl && (
                        <a href={project.appStoreUrl} target="_blank" rel="noopener noreferrer"
                          style={{ display: "inline-flex", alignItems: "center", gap: "6px", padding: "0.45rem 0.875rem", background: "rgba(0,122,255,0.1)", border: "1px solid rgba(0,122,255,0.25)", borderRadius: "8px", color: "#60a5fa", fontSize: "0.8125rem", fontWeight: 600, textDecoration: "none", transition: "all 0.2s" }}
                          onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(0,122,255,0.18)")}
                          onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(0,122,255,0.1)")}>
                          <AppleIcon /> App Store
                        </a>
                      )}
                      {project.playStoreUrl && (
                        <a href={project.playStoreUrl} target="_blank" rel="noopener noreferrer"
                          style={{ display: "inline-flex", alignItems: "center", gap: "6px", padding: "0.45rem 0.875rem", background: "rgba(52,211,153,0.1)", border: "1px solid rgba(52,211,153,0.25)", borderRadius: "8px", color: "#34d399", fontSize: "0.8125rem", fontWeight: 600, textDecoration: "none", transition: "all 0.2s" }}
                          onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(52,211,153,0.18)")}
                          onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(52,211,153,0.1)")}>
                          <PlayIcon /> Play Store
                        </a>
                      )}
                      {project.liveUrl && (
                        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer"
                          style={{
                            display: "inline-flex", alignItems: "center", gap: "6px",
                            color: project.comingSoon ? "rgba(139,92,246,0.9)" : "var(--gold)",
                            fontSize: "0.8125rem", fontWeight: 600, textDecoration: "none",
                            padding: "0.45rem 0.875rem",
                            border: `1px solid ${project.comingSoon ? "rgba(139,92,246,0.35)" : "rgba(201,168,76,0.2)"}`,
                            borderRadius: "8px", transition: "opacity 0.2s",
                          }}
                          onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.7")}
                          onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}>
                          <ExternalLink size={14} />
                          {project.comingSoon ? "Siteyi Ziyaret Et" : "Canlıya Göz At"}
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        )}
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div
          onClick={() => setLightbox(null)}
          style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.92)", zIndex: 9999, display: "flex", alignItems: "center", justifyContent: "center", padding: "1rem" }}>
          <button onClick={() => setLightbox(null)}
            style={{ position: "absolute", top: "1rem", right: "1rem", width: 40, height: 40, borderRadius: "50%", background: "rgba(255,255,255,0.1)", border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff" }}>
            <X size={20} />
          </button>

          {lightbox.images.length > 1 && (
            <>
              <button onClick={(e) => { e.stopPropagation(); setLightbox((l) => l ? { ...l, index: (l.index - 1 + l.images.length) % l.images.length } : l); }}
                style={{ position: "absolute", left: "1rem", width: 44, height: 44, borderRadius: "50%", background: "rgba(255,255,255,0.1)", border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff" }}>
                <ChevronLeft size={22} />
              </button>
              <button onClick={(e) => { e.stopPropagation(); setLightbox((l) => l ? { ...l, index: (l.index + 1) % l.images.length } : l); }}
                style={{ position: "absolute", right: "1rem", width: 44, height: 44, borderRadius: "50%", background: "rgba(255,255,255,0.1)", border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff" }}>
                <ChevronRight size={22} />
              </button>
            </>
          )}

          <div onClick={(e) => e.stopPropagation()} style={{ position: "relative", maxWidth: "min(90vw, 900px)", maxHeight: "85vh", width: "100%", aspectRatio: "16/9" }}>
            <Image src={lightbox.images[lightbox.index]} alt={`Screenshot ${lightbox.index + 1}`} fill style={{ objectFit: "contain" }} />
          </div>

          <div style={{ position: "absolute", bottom: "1rem", color: "rgba(255,255,255,0.5)", fontSize: "0.875rem" }}>
            {lightbox.index + 1} / {lightbox.images.length}
          </div>
        </div>
      )}
      <style>{`
        @keyframes pulseBadge {
          0%, 100% { box-shadow: 0 0 12px rgba(99,102,241,0.4); }
          50% { box-shadow: 0 0 22px rgba(99,102,241,0.75), 0 0 8px rgba(139,92,246,0.5); }
        }
      `}</style>
    </section>
  );
}
