"use client";
import { useEffect, useState } from "react";

const TOLAK = "TOLAK".split("");
const STUDIO = "STUDIO".split("");

export default function PageLoader() {
  const [phase, setPhase] = useState<"hidden" | "letters" | "line" | "exit">("hidden");
  const [counter, setCounter] = useState(0);
  const [mounted, setMounted] = useState(true);

  useEffect(() => {
    // Start after tiny delay so fonts load
    const t0 = setTimeout(() => setPhase("letters"), 100);
    const t1 = setTimeout(() => setPhase("line"), 900);
    const t2 = setTimeout(() => setPhase("exit"), 2000);
    const t3 = setTimeout(() => setMounted(false), 2700);

    // Counter from 0 → 100
    let n = 0;
    const iv = setInterval(() => {
      n += Math.floor(Math.random() * 4) + 2;
      if (n >= 100) { n = 100; clearInterval(iv); }
      setCounter(n);
    }, 20);

    return () => {
      [t0, t1, t2, t3].forEach(clearTimeout);
      clearInterval(iv);
    };
  }, []);

  if (!mounted) return null;

  return (
    <div
      style={{
        position: "fixed", inset: 0, zIndex: 9999,
        background: "#0A0A0F",
        display: "flex", flexDirection: "column",
        alignItems: "center", justifyContent: "center",
        opacity: phase === "exit" ? 0 : 1,
        transition: "opacity 0.65s cubic-bezier(0.4, 0, 0.2, 1)",
        pointerEvents: phase === "exit" ? "none" : "all",
      }}
    >
      {/* Grid bg */}
      <div style={{
        position: "absolute", inset: 0,
        backgroundImage: "linear-gradient(rgba(201,168,76,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(201,168,76,0.03) 1px, transparent 1px)",
        backgroundSize: "60px 60px",
      }} />

      {/* Centre radial glow */}
      <div style={{
        position: "absolute", top: "50%", left: "50%",
        transform: "translate(-50%, -50%)",
        width: 600, height: 400, borderRadius: "50%",
        background: "radial-gradient(circle, rgba(201,168,76,0.07) 0%, transparent 70%)",
        filter: "blur(60px)",
      }} />

      {/* ── Logo text ── */}
      <div style={{ position: "relative", userSelect: "none" }}>
        {/* TOLAK */}
        <div style={{ display: "flex", justifyContent: "center", overflow: "hidden" }}>
          {TOLAK.map((ch, i) => (
            <span
              key={i}
              style={{
                display: "inline-block",
                fontFamily: "var(--font-jakarta), sans-serif",
                fontWeight: 900,
                fontSize: "clamp(3.5rem, 10vw, 7rem)",
                letterSpacing: "0.08em",
                lineHeight: 1,
                background: "linear-gradient(150deg, #F5D278 0%, #C9A84C 50%, #8A6020 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                opacity: phase === "hidden" ? 0 : 1,
                transform: phase === "hidden" ? "translateY(60px) rotateX(30deg)" : "translateY(0) rotateX(0)",
                transition: `opacity 0.55s cubic-bezier(0.34,1.56,0.64,1) ${i * 0.07}s,
                             transform 0.55s cubic-bezier(0.34,1.56,0.64,1) ${i * 0.07}s`,
              }}
            >{ch}</span>
          ))}
        </div>

        {/* STUDIO */}
        <div style={{ display: "flex", justifyContent: "center", overflow: "hidden", marginTop: "-0.5rem" }}>
          {STUDIO.map((ch, i) => (
            <span
              key={i}
              style={{
                display: "inline-block",
                fontFamily: "var(--font-jakarta), sans-serif",
                fontWeight: 200,
                fontSize: "clamp(1.25rem, 4vw, 2.5rem)",
                letterSpacing: "0.5em",
                lineHeight: 1,
                color: "rgba(201,168,76,0.7)",
                opacity: phase === "hidden" ? 0 : 1,
                transform: phase === "hidden" ? "translateY(30px)" : "translateY(0)",
                transition: `opacity 0.5s ease ${0.35 + i * 0.05}s, transform 0.5s ease ${0.35 + i * 0.05}s`,
              }}
            >{ch}</span>
          ))}
        </div>

        {/* Gold sweep line */}
        <div style={{
          marginTop: "1.75rem",
          height: 1,
          width: phase === "line" || phase === "exit" ? "100%" : "0%",
          background: "linear-gradient(90deg, transparent, #C9A84C 40%, #F0C96A 60%, transparent)",
          transition: "width 0.9s cubic-bezier(0.4, 0, 0.2, 1) 0.1s",
          borderRadius: 2,
        }} />

        {/* Tagline below line */}
        <p style={{
          textAlign: "center",
          marginTop: "1.25rem",
          fontSize: "0.6875rem",
          letterSpacing: "0.3em",
          color: "rgba(201,168,76,0.45)",
          fontFamily: "var(--font-jakarta), sans-serif",
          textTransform: "uppercase",
          opacity: phase === "line" || phase === "exit" ? 1 : 0,
          transform: phase === "line" || phase === "exit" ? "translateY(0)" : "translateY(8px)",
          transition: "all 0.5s ease 0.4s",
        }}>
          Yazılım &amp; Tasarım Ajansı
        </p>
      </div>

      {/* Counter — bottom right */}
      <div style={{
        position: "absolute", bottom: "2rem", right: "2.5rem",
        display: "flex", alignItems: "center", gap: "0.75rem",
      }}>
        <div style={{
          width: 120, height: 1,
          background: "var(--border-subtle)",
          position: "relative", overflow: "hidden",
        }}>
          <div style={{
            position: "absolute", left: 0, top: 0, bottom: 0,
            width: `${counter}%`,
            background: "linear-gradient(90deg, #C9A84C, #F0C96A)",
            transition: "width 0.05s linear",
          }} />
        </div>
        <span style={{
          fontFamily: "monospace", fontSize: "0.75rem",
          color: "rgba(201,168,76,0.5)", letterSpacing: "0.05em",
          minWidth: "2.5rem",
        }}>
          {counter.toString().padStart(3, "0")}
        </span>
      </div>

      {/* Corner branding */}
      <div style={{
        position: "absolute", bottom: "2rem", left: "2.5rem",
        fontSize: "0.6875rem", color: "rgba(201,168,76,0.3)",
        fontFamily: "var(--font-jakarta), sans-serif", letterSpacing: "0.1em",
      }}>
        tolakstudio.com
      </div>
    </div>
  );
}
