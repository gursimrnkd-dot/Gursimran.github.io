"use client";

import { useRef } from "react";
import { useTheme } from "@/context/ThemeContext";

const EASE_EXPO = "cubic-bezier(0.16, 1, 0.3, 1)";

export default function MagneticButton({
  children,
  href,
  style,
  onClick,
  scale = 1.04,
}: {
  children: React.ReactNode;
  href?: string;
  style?: React.CSSProperties;
  onClick?: () => void;
  scale?: number;
}) {
  const { isLight } = useTheme();
  const btnRef = useRef<HTMLAnchorElement>(null);
  const posRef = useRef({ x: 0, y: 0 });
  const rafRef = useRef<number>(0);

  function onMouseMove(e: React.MouseEvent) {
    if (!btnRef.current) return; // SAFTEY CHECK 1: Ensure element exists

    const rect = btnRef.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    posRef.current = { x: (e.clientX - cx) * 0.35, y: (e.clientY - cy) * 0.35 };
    
    cancelAnimationFrame(rafRef.current);
    
    rafRef.current = requestAnimationFrame(() => {
      if (!btnRef.current) return; // SAFTEY CHECK 2: Ensure element wasn't removed before frame fired
      btnRef.current.style.transform = `translate(${posRef.current.x}px, ${posRef.current.y}px) scale(${scale})`;
    });
  }

  function onMouseEnter() {
    if (!btnRef.current) return; // SAFTEY CHECK 3
    
    btnRef.current.style.transition = "transform 0.1s ease-out, background-color 0.3s, box-shadow 0.3s";
    btnRef.current.style.backgroundColor = isLight ? "rgba(0,89,255,0.80)" : "rgba(239,240,162,0.88)";
    btnRef.current.style.color = isLight ? "#fffff0" : "#0E0E0E";
    btnRef.current.style.fontWeight = "500";
    btnRef.current.style.borderColor = isLight ? "rgba(0,89,255,0.5)" : "rgba(239,240,162,0.5)";
    btnRef.current.style.boxShadow = isLight ? "0 0 16px rgba(0,89,255,0.18)" : "0 0 16px rgba(239,240,162,0.12)";
  }

  function onMouseLeave() {
    cancelAnimationFrame(rafRef.current);
    if (!btnRef.current) return; // SAFTEY CHECK 4

    btnRef.current.style.transform = `translate(0px, 0px) scale(1)`;
    btnRef.current.style.backgroundColor = "transparent";
    btnRef.current.style.color = isLight ? "#0059FF" : "#E7E8CA";
    btnRef.current.style.fontWeight = "300";
    btnRef.current.style.borderColor = isLight ? "rgba(0,89,255,0.15)" : "rgba(239,240,162,0.15)";
    btnRef.current.style.boxShadow = "none";
  }

  return (
    <a
      ref={btnRef}
      href={href}
      onClick={onClick}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      onMouseEnter={onMouseEnter}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "8px",
        fontFamily: "'Bricolage Grotesque Variable', sans-serif",
        fontSize: "0.95rem",
        fontWeight: 300,
        letterSpacing: "0.04em",
        color: isLight ? "#0059FF" : "#E7E8CA",
        border: `1px solid ${isLight ? "rgba(0,89,255,0.15)" : "rgba(239,240,162,0.15)"}`,
        padding: "12px 24px",
        borderRadius: "99px",
        textDecoration: "none",
        cursor: "pointer",
        transition: `all 0.3s ${EASE_EXPO}`,
        ...style,
      }}
    >
      {children}
    </a>
  );
}