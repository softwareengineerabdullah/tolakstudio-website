"use client";
import { useEffect, useState } from "react";
import { onTeamMembersChange, type TeamMember } from "@/lib/data";
import ScrollReveal from "@/components/ui/ScrollReveal";
import Image from "next/image";

const InstagramIcon = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
  </svg>
);

const LinkedinIcon = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
    <rect x="2" y="9" width="4" height="12"></rect>
    <circle cx="4" cy="4" r="2"></circle>
  </svg>
);

const TwitterIcon = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path>
  </svg>
);

const DEFAULT_TEAM: TeamMember[] = [
  { id: "1", name: "Abdullah Tolak", role: "Kurucu & Kreatif Direktör", imageUrl: "/profil.png", order: 1 },
];

export default function TeamSection() {
  const [team, setTeam] = useState<TeamMember[]>(DEFAULT_TEAM);

  useEffect(() => {
    const unsub = onTeamMembersChange((d) => setTeam(d.length > 0 ? d : DEFAULT_TEAM));
    return () => unsub();
  }, []);

  if (team.length === 0) return null;

  return (
    <section id="ekip" style={{ padding: "6rem 0", background: "var(--bg-primary)" }}>
      <div className="container-custom">
        <ScrollReveal direction="up" delay={0}>
          <div style={{ textAlign: "center", marginBottom: "4rem" }}>
            <div className="section-label">Biz Kimiz?</div>
            <h2 style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 900, marginBottom: "1rem" }}>
              Kurucu <span className="text-gradient">Ekip</span>
            </h2>
          </div>
        </ScrollReveal>

        <div style={{
          display: "flex",
          justifyContent: "center",
          gap: "3rem",
        }}>
          {team.map((member, i) => (
            <ScrollReveal key={member.id} direction="up" delay={i * 100}>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center" }}>
                <div style={{
                  position: "relative",
                  width: 160,
                  height: 160,
                  borderRadius: "50%",
                  marginBottom: "1.5rem",
                  border: "2px solid rgba(201,168,76,0.3)",
                  padding: "4px",
                  background: "var(--bg-card)"
                }}>
                  <div style={{
                    position: "relative", width: "100%", height: "100%", borderRadius: "50%", overflow: "hidden"
                  }}>
                    <Image
                      src={member.imageUrl || "/placeholder.svg"}
                      alt={member.name}
                      fill
                      style={{ objectFit: "cover" }}
                    />
                  </div>
                </div>
                
                <h3 style={{ fontSize: "1.25rem", fontWeight: 800, marginBottom: "0.25rem", color: "var(--text-primary)" }}>
                  {member.name}
                </h3>
                <div style={{ fontSize: "0.875rem", color: "var(--gold)", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "1rem" }}>
                  {member.role}
                </div>

                <div style={{ display: "flex", gap: "0.75rem", justifyContent: "center" }}>
                  {member.instagramUrl && (
                    <a href={member.instagramUrl} target="_blank" rel="noopener noreferrer" style={socialBtnStyle}>
                      <InstagramIcon size={16} />
                    </a>
                  )}
                  {member.linkedinUrl && (
                    <a href={member.linkedinUrl} target="_blank" rel="noopener noreferrer" style={socialBtnStyle}>
                      <LinkedinIcon size={16} />
                    </a>
                  )}
                  {member.twitterUrl && (
                    <a href={member.twitterUrl} target="_blank" rel="noopener noreferrer" style={socialBtnStyle}>
                      <TwitterIcon size={16} />
                    </a>
                  )}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const socialBtnStyle: React.CSSProperties = {
  width: 36,
  height: 36,
  borderRadius: "50%",
  background: "var(--bg-card)",
  border: "1px solid var(--border-subtle)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  color: "var(--text-secondary)",
  transition: "all 0.2s ease"
};
