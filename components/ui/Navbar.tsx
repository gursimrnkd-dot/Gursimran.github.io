"use client";

import { useRef, useEffect } from "react";
import { useTheme } from "@/context/ThemeContext";

// ─── CONSTANTS ────────────────────────────────────────────────────────────────

const NAV_HEIGHT = 60;

const NAV_LINKS = [
  { label: "Home",   href: "/",              newTab: false },
  { label: "Work",   href: "/#work",         newTab: false },
  { label: "Resume", href: "/resume",        newTab: false },
];

// ─── NAV LINK (inlined — no separate file needed) ─────────────────────────────

function NavLink({
  href,
  newTab = false,
  children,
}: {
  href: string;
  newTab?: boolean;
  children: React.ReactNode;
}) {
  const { isLight } = useTheme();
  const ref = useRef<HTMLAnchorElement>(null);

  function onMouseEnter() {
    if (!ref.current) return;
    ref.current.style.backgroundColor = isLight ? "rgba(0,89,255,0.80)"    : "rgba(239,240,162,0.88)";
    ref.current.style.color           = isLight ? "#fffff0"                : "#0E0E0E";
    ref.current.style.borderColor     = isLight ? "rgba(0,89,255,0.5)"     : "rgba(239,240,162,0.5)";
    ref.current.style.boxShadow       = isLight ? "0 0 16px rgba(0,89,255,0.18)" : "0 0 16px rgba(239,240,162,0.12)";
  }

  function onMouseLeave() {
    if (!ref.current) return;
    ref.current.style.backgroundColor = isLight ? "rgba(0,89,255,0.06)"  : "rgba(239,240,162,0.06)";
    ref.current.style.color           = isLight ? "#0059FF"              : "#E7E8CA";
    ref.current.style.borderColor     = isLight ? "rgba(0,89,255,0.15)"  : "rgba(239,240,162,0.15)";
    ref.current.style.boxShadow       = "none";
  }

  return (
    <a
      ref={ref}
      href={href}
      target={newTab ? "_blank" : undefined}
      rel={newTab ? "noopener noreferrer" : undefined}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      style={{
        fontFamily:      "'Outfit Variable', sans-serif",
        fontSize:        14,
        fontWeight:      400,
        color:           isLight ? "#0059FF"             : "#E7E8CA",
        backgroundColor: isLight ? "rgba(0,89,255,0.06)" : "rgba(239,240,162,0.06)",
        border:          `1px solid ${isLight ? "rgba(0,89,255,0.15)" : "rgba(239,240,162,0.15)"}`,
        padding:         "8px 16px",
        borderRadius:    "99px",
        textDecoration:  "none",
        cursor:          "none",
        transition:      "all 0.3s cubic-bezier(0.16, 1, 0.3, 1)",
      }}
    >
      {children}
    </a>
  );
}

// ─── THEME TOGGLE (unchanged from your original) ──────────────────────────────

function ThemeToggleButton({
  isLight,
  onToggle,
}: {
  isLight: boolean;
  onToggle: () => void;
}) {
  const btnRef = (el: HTMLButtonElement | null) => {
    if (!el) return;
    el.style.backgroundColor = isLight ? "rgba(0,89,255,0.06)"  : "rgba(239,240,162,0.06)";
    el.style.color            = isLight ? "#0059FF"              : "#E7E8CA";
    el.style.borderColor      = isLight ? "rgba(0,89,255,0.15)"  : "rgba(239,240,162,0.15)";
  };

  return (
    <button
      ref={btnRef}
      onClick={onToggle}
      aria-label="Toggle theme"
      onMouseEnter={e => {
        const b = e.currentTarget;
        b.style.backgroundColor = isLight ? "rgba(0,89,255,0.80)"          : "rgba(239,240,162,0.88)";
        b.style.color           = isLight ? "#fffff0"                      : "#0E0E0E";
        b.style.borderColor     = isLight ? "rgba(0,89,255,0.5)"           : "rgba(239,240,162,0.5)";
        b.style.boxShadow       = isLight ? "0 0 16px rgba(0,89,255,0.18)" : "0 0 16px rgba(239,240,162,0.12)";
      }}
      onMouseLeave={e => {
        const b = e.currentTarget;
        b.style.backgroundColor = isLight ? "rgba(0,89,255,0.06)"  : "rgba(239,240,162,0.06)";
        b.style.color           = isLight ? "#0059FF"              : "#E7E8CA";
        b.style.borderColor     = isLight ? "rgba(0,89,255,0.15)"  : "rgba(239,240,162,0.15)";
        b.style.boxShadow       = "none";
      }}
      style={{
        width: 34, height: 34, borderRadius: "50%",
        border:          `1px solid ${isLight ? "rgba(0,89,255,0.15)" : "rgba(239,240,162,0.15)"}`,
        backgroundColor: isLight ? "rgba(0,89,255,0.06)" : "rgba(239,240,162,0.06)",
        backdropFilter: "blur(12px)", WebkitBackdropFilter: "blur(12px)",
        cursor: "none",
        display: "flex", alignItems: "center", justifyContent: "center",
        color: isLight ? "#0059FF" : "#E7E8CA",
        transition: "background-color 0.3s, border-color 0.3s, box-shadow 0.3s, color 0.3s",
        flexShrink: 0,
      }}
    >
      {isLight ? (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="5"/>
          <line x1="12" y1="1" x2="12" y2="3"/>
          <line x1="12" y1="21" x2="12" y2="23"/>
          <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/>
          <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
          <line x1="1" y1="12" x2="3" y2="12"/>
          <line x1="21" y1="12" x2="23" y2="12"/>
          <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/>
          <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
        </svg>
      ) : (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 12.79A9 9 0 1111.21 3a7 7 0 009.79 9.79z"/>
        </svg>
      )}
    </button>
  );
}

// ─── NAVBAR ───────────────────────────────────────────────────────────────────

export default function Navbar() {
  const { isLight, toggleTheme } = useTheme();
  const navRef = useRef<HTMLElement>(null);

  // ── Scroll-hide / scroll-show ──────────────────────────────────────────────
  // Writes --nav-offset on :root so the sidebar in page.tsx can sync with it.
  // No React state → zero re-renders, runs at 60 fps via requestAnimationFrame.
  useEffect(() => {
    const root = document.documentElement;
    let lastY    = window.scrollY;
    let ticking  = false;
    let visible  = true;
    const THRESHOLD = 8; // px — ignores tiny jitter

    const update = () => {
      const y     = window.scrollY;
      const delta = y - lastY;

      // Always show when at the very top
      if (y <= 0) {
        if (!visible) {
          visible = true;
          root.style.setProperty("--nav-offset", "0px");
        }
        lastY   = y;
        ticking = false;
        return;
      }

      if (Math.abs(delta) >= THRESHOLD) {
        const shouldShow = delta < 0; // scrolling UP → show

        if (shouldShow !== visible) {
          visible = shouldShow;
          // 0px = fully visible, -60px = hidden above viewport
          root.style.setProperty(
            "--nav-offset",
            visible ? "0px" : `-${NAV_HEIGHT}px`
          );
        }
        lastY = y;
      }

      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(update);
        ticking = true;
      }
    };

    // Initialise the CSS var so sidebar always has it available
    root.style.setProperty("--nav-offset", "0px");

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      ref={navRef}
      style={{
        position:   "fixed",
        top:        0,
        left:       0,
        right:      0,
        zIndex:     1000,
        height:     NAV_HEIGHT,
        display:    "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding:    "0 32px",
        // Slides up when --nav-offset = -60px, back down when 0px
        transform:  "translateY(var(--nav-offset, 0px))",
        transition: "transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
      }}
    >
      {/* Blur backdrop */}
      <div
        style={{
          position:           "absolute",
          inset:              0,
          backdropFilter:     "blur(16px)",
          WebkitBackdropFilter: "blur(16px)",
          background:         isLight ? "rgba(250,251,246,0.60)" : "rgba(14,14,14,0.65)",
          borderBottom:       `0.5px solid ${isLight ? "rgba(0,89,255,0.10)" : "rgba(239,240,162,0.10)"}`,
          overflow:           "hidden",
          pointerEvents:      "none",
        }}
      />

      {/* Logo */}
      <a
        href="/"
        style={{
          fontFamily:     "'Bricolage Grotesque Variable', sans-serif",
          fontStyle:      "normal",
          fontSize:       20,
          fontWeight:     600,
          color:          isLight ? "#1f1f21" : "#E7E8CA",
          letterSpacing:  "-0.01em",
          userSelect:     "none",
          textDecoration: "none",
          cursor:         "none",
          position:       "relative",
          zIndex:         1,
        }}
      >
        GDs
      </a>

      {/* Right side: links + theme toggle */}
      <div style={{ display: "flex", gap: 10, alignItems: "center", position: "relative", zIndex: 1 }}>
        {NAV_LINKS.map(({ label, href }) => (
          <NavLink key={label} href={href}>
            {label}
          </NavLink>
        ))}

        <ThemeToggleButton isLight={isLight} onToggle={toggleTheme} />
      </div>
    </nav>
  );
}
