"use client";
import { useEffect, useRef, useState, type ReactNode, type CSSProperties } from "react";

type Direction = "up" | "down" | "left" | "right" | "scale" | "fade";

interface ScrollRevealProps {
  children: ReactNode;
  delay?: number;          // ms, default 0
  duration?: number;       // ms, default 700
  direction?: Direction;
  distance?: number;       // px
  style?: CSSProperties;
  className?: string;
  threshold?: number;      // 0-1
  once?: boolean;          // stop observing after first reveal (default true)
}

const OFFSETS: Record<Direction, string> = {
  up:    "translateY(48px)",
  down:  "translateY(-48px)",
  left:  "translateX(-56px)",
  right: "translateX(56px)",
  scale: "scale(0.88)",
  fade:  "translateY(0)",
};

export default function ScrollReveal({
  children,
  delay = 0,
  duration = 700,
  direction = "up",
  style,
  className,
  threshold = 0.12,
  once = true,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          if (once) observer.disconnect();
        } else if (!once) {
          setVisible(false);
        }
      },
      { threshold }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold, once]);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0) translateX(0) scale(1)" : OFFSETS[direction],
        transition: `opacity ${duration}ms cubic-bezier(0.4, 0, 0.2, 1) ${delay}ms,
                     transform ${duration}ms cubic-bezier(0.34, 1.2, 0.64, 1) ${delay}ms`,
        willChange: "opacity, transform",
        ...style,
      }}
    >
      {children}
    </div>
  );
}
