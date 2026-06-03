"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useTheme } from "@/context/ThemeContext";
import ArrowIcon from "@/components/ui/ArrowIcon";
import MagneticButton from "@/components/ui/MagneticButton";

// ─── EASING FUNCTIONS ────────────────────────────────────────────────────────
function easeOutExpo(t: number): number {
  return t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
}
function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

// ─── STAR SHAPE ───────────────────────────────────────────────────────────────
function StarSVG({ size, color }: { size: number; color: string }) {
  const o = size, c = size * 0.17;
  const path = `M 0,${-o} C 0,${-c} ${-c},0 ${-o},0 C ${-c},0 0,${c} 0,${o} C 0,${c} ${c},0 ${o},0 C ${c},0 0,${-c} 0,${-o} Z`;
  const d = o * 2 + 4;
  return (
    <svg width={d} height={d} viewBox={`${-o - 2} ${-o - 2} ${d} ${d}`} style={{ display: "block", overflow: "visible" }}>
      <path d={path} fill={color} />
    </svg>
  );
}

// ─── BACKGROUND FLOATING DATA (Completely Restored) ──────────────────────────
const STARS = [
  { id: "star1", x: 500, y: 300, size: 20, baseRot: 22 },
  { id: "star2", x: 860, y: 280, size: 22, baseRot: -24 },
] as const;

const FLOAT_ITEMS = [
  { id: "headphones", x: 980,  y: 80,  w: 80,  src: "/assets/headphone.png" },
  { id: "claude",     x: 470,  y: 720, w: 80,  src: "/assets/claude.png"    },
  { id: "coffee",     x: 920,  y: 720, w: 60,  src: "/assets/coffee.png"    },
  { id: "notebook",   x: 500,  y: 70,  w: 120, src: "/assets/notebook.png"  },
] as const;

const CARDS = [
  { id: "color",  x: 1200, y: 180, label: "Color Palette", type: "color"  },
  { id: "typo",   x: 100,  y: 580, label: "Typography",    type: "typo"   },
  { id: "tokens", x: 1200, y: 600, label: "Tokens",        type: "tokens" },
  { id: "icons",  x: 100,  y: 200, label: "Iconography",   type: "icons"  },
] as const;

const WORK_ITEMS = [
  {
    id: "w1", num: "01",
    title: "Ritual — Habit Tracking App", subtitle: "UX / Interaction Design",
    desc: "Led the end-to-end product design of a habit tracking application, from generative research on analog tracking methods to final high-fidelity screens. Engineered specifically to support non-standard 24-hour cycles and flexible routines.",
    tags: ["Research", "Prototyping", "Motion"],
    accentLight: "#E539D9", accentDark: "#FF68F4",
    year: "2026", href: "/work/RitualCaseStudy",
  },
  {
    id: "w2", num: "02",
    title: "Design System", subtitle: "Component Architecture",
    desc: "Built a scalable, token-based design system from scratch—encompassing spacing, colour, motion, and typography. Structured as a comprehensive, maintainable architecture to ensure visual consistency and seamless developer handoff.",
    tags: ["Figma", "Tokens", "Documentation"],
    accentLight: "#0059FF", accentDark: "#1B91F1",
    year: "2026", href: "/work/design-system",
  }
  /*
  {
    id: "w3", num: "03",
    title: "AI Dashboard", subtitle: "Product Design",
    desc: "Designed a real-time analytics dashboard for an AI monitoring product. Dense data, made approachable. The challenge was making complexity feel calm.",
    tags: ["Data Viz", "Figma", "React"],
    accentLight: "#0059FF", accentDark: "#738EEA",
    year: "2026",
    href: "/work/dumy",
  },
  {
    id: "w4", num: "04",
    title: "E-commerce App", subtitle: "End-to-end UX",
    desc: "Full product design for a D2C fashion brand. From discovery through checkout — every screen, every empty state, every hover. Details all the way down.",
    tags: ["E-commerce", "Branding", "Figma"],
    accentLight: "#36C98A", accentDark: "#CEF0A6",
    year: "2026",
  },
  */
];

const BURST_DURATION    = 800;
const SPREAD_MULTIPLIER = 1.1;
const NAV_HEIGHT        = 60;
const EASE_EXPO         = "cubic-bezier(0.16, 1, 0.3, 1)";

function AvatarPlaceholder({ isLight }: { isLight: boolean }) {
  return (
    <div style={{
      width: 150, height: 150, borderRadius: "50%",
      border: `2px solid ${isLight ? "rgba(0,0,0,0.12)" : "#2a2a28"}`,
      boxShadow: "var(--shadow-bevel), 0 12px 24px rgba(0,0,0,0.15)",
      overflow: "hidden",
    }}>
      <img
        src={isLight ? "/assets/me-white-bg.png" : "/assets/me-black-bg.png"}
        alt="Gursimran"
        style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
      />
    </div>
  );
}

function useScrollReveal(threshold = 0.1) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, visible };
}

function WorkCard({ item, index }: { item: typeof WORK_ITEMS[number]; index: number }) {
  const { isLight } = useTheme();
  const { ref, visible } = useScrollReveal(0.05);
  const [hovered, setHovered] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const activeAccent = isLight ? item.accentLight : item.accentDark;

  function onMouseMove(e: React.MouseEvent) {
    const el = cardRef.current; if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 10;
    el.style.transform = `perspective(1000px) rotateX(${-y}deg) rotateY(${x}deg) translateY(-4px)`;
  }
  
  function onMouseLeave() {
    setHovered(false);
    if (cardRef.current) cardRef.current.style.transform = "perspective(1000px) rotateX(0) rotateY(0) translateY(0)";
  }

  const delay = index * 100;

  return (
    <div
      ref={ref}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(30px)",
        transition: `opacity 0.8s ${EASE_EXPO} ${delay}ms, transform 0.8s ${EASE_EXPO} ${delay}ms`,
        height: "100%",
      }}
    >
      <div
        ref={cardRef}
        onMouseMove={onMouseMove}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={onMouseLeave}
        onClick={() => { if (item.href) router.push(item.href); }}
        style={{
          position: "relative", height: "100%", boxSizing: "border-box",
          display: "flex", flexDirection: "column",
          background: isLight ? "rgba(255,255,245,0.4)" : "rgba(14,14,16,0.4)",
          border: `1px solid ${isLight ? "rgba(0,0,0,0.06)" : "rgba(255,255,240,0.05)"}`,
          borderRadius: 24, padding: "40px",
          cursor: "none", willChange: "transform",
          transition: "background 0.3s, border-color 0.3s, transform 0.1s, box-shadow 0.4s ease",
          
          /* ─── THE FIX: Added an 8% opacity ambient glow to the resting state ─── */
          boxShadow: hovered 
            ? `inset 0 1px 1px rgba(255,255,255,${isLight ? "0.4" : "0.12"}), 0 30px 60px rgba(0,0,0,0.18), 0 0 0 1px ${activeAccent}33`
            : `inset 0 1px 1px rgba(255,255,255,${isLight ? "0.3" : "0.08"}), 0 16px 32px rgba(0,0,0,0.08), 0 0 40px ${activeAccent}0D`,
          
          overflow: "hidden",
        }}
      >
        <div style={{
          position: "absolute", inset: 0, borderRadius: 24, pointerEvents: "none",
          background: `radial-gradient(circle at 50% 0%, ${activeAccent}15, transparent 70%)`,
          opacity: hovered ? 1 : 0, transition: "opacity 0.4s ease",
        }} />

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 24 }}>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: "var(--fg-dim)", letterSpacing: "0.08em" }}>{item.year}</span>
          <span style={{ fontFamily: "var(--font-display)", fontSize: "2rem", fontWeight: 300, color: hovered ? activeAccent : "var(--fg-faint)", opacity: 0.7 }}>{item.num}</span>
        </div>

        <div style={{ marginBottom: 16 }}>
          <h3 style={{ fontFamily: "var(--font-body)", fontSize: "1.4rem", fontWeight: 500, color: "var(--fg-bright)", lineHeight: 1.25 }}>{item.title}</h3>
          <div style={{ fontFamily: "var(--font-body)", fontSize: 11, color: hovered ? activeAccent : "var(--fg-muted)", letterSpacing: "0.06em", textTransform: "uppercase", marginTop: 6 }}>{item.subtitle}</div>
        </div>

        <p style={{ fontFamily: "var(--font-body)", fontSize: "0.95rem", color: "var(--fg-strong)", lineHeight: 1.7, margin: "0 0 32px", flex: 1, opacity: 0.9 }}>{item.desc}</p>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "auto" }}>
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
            {item.tags.map(tag => (
              <span key={tag} style={{
                fontFamily: "var(--font-body)", fontSize: 11,
                color: "var(--fg-muted)", background: isLight ? "rgba(0,0,0,0.03)" : "rgba(255,255,240,0.04)",
                border: `1px solid ${isLight ? "rgba(0,0,0,0.06)" : "rgba(255,255,240,0.06)"}`,
                padding: "4px 10px", borderRadius: 999,
              }}>{tag}</span>
            ))}
          </div>
          
          <div style={{
            display: "flex", alignItems: "center", gap: 8,
            fontFamily: "var(--font-body)", fontSize: 13, fontWeight: 500,
            color: hovered ? activeAccent : "var(--fg-soft)",
            transition: "color 0.3s ease",
          }}>
            <span style={{ opacity: hovered ? 1 : 0, transform: hovered ? "translateX(0)" : "translateX(-6px)", transition: "all 0.3s ease" }}>Explore</span>
            <div style={{
              width: 32, height: 32, borderRadius: "50%",
              background: hovered ? `${activeAccent}18` : "transparent",
              border: `1px solid ${hovered ? activeAccent : "var(--border)"}`,
              display: "flex", alignItems: "center", justifyContent: "center",
              transition: "all 0.3s ease",
            }}>
              <ArrowIcon direction="ne" size={12} color="currentColor" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ContactSection() {
  const { isLight } = useTheme();
  const { ref, visible } = useScrollReveal(0.1);

  return (
    <section id="contact" style={{ position: "relative", padding: "140px 32px 100px", textAlign: "center", overflow: "hidden" }}>
      <div style={{
        position: "absolute", inset: 0, pointerEvents: "none",
        background: isLight
          ? "radial-gradient(ellipse 70% 60% at 50% 100%, rgba(0,89,255,0.12) 0%, transparent 70%)"
          : "radial-gradient(ellipse 70% 60% at 50% 100%, rgba(239,240,162,0.04) 0%, transparent 70%)",
      }} />

      <div ref={ref} style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(30px)",
        transition: `opacity 0.8s ${EASE_EXPO}, transform 0.8s ${EASE_EXPO}`,
        maxWidth: 600, margin: "0 auto",
      }}>
        <p style={{ fontFamily: "var(--font-hand)", fontSize: 24, color: "var(--fg-faint)", marginBottom: 16, letterSpacing: "0.1em" }}>Got an idea?</p>
        <h2 style={{ fontFamily: "var(--font-display)", fontStyle: "italic", fontSize: "var(--fs-display)", fontWeight: 300, color: "var(--fg)", lineHeight: 1.1, margin: "0 0 24px", letterSpacing: "-0.02em" }}>
          Let&apos;s talk about it.<br />
        </h2>
        <p style={{ fontFamily: "var(--font-body)", fontSize: "var(--fs-sm)", color: "var(--fg-muted)", lineHeight: 1.8, maxWidth: 1000, margin: "0 auto 48px" }}>
          Open to new projects, collabs, and conversations about design. If you&apos;ve got something interesting — I&apos;m listening.
        </p>

        <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
          <MagneticButton href="mailto:gursimrn.kd@gmail.com" style={{ fontSize: "0.95rem", padding: "0.8rem 2.2rem" }}>
            gursimrn.kd@gmail.com <ArrowIcon direction="ne" size={12} />
          </MagneticButton>
          <MagneticButton href="https://linkedin.com" style={{ fontSize: "0.95rem", padding: "0.8rem 1.8rem" }}>
            LinkedIn <ArrowIcon direction="ne" size={12} />
          </MagneticButton>
        </div>

        <div style={{ marginTop: 100, height: 1, background: "var(--border)" }} />
        <p style={{ fontFamily: "var(--font-body)", fontSize: 12, color: "var(--fg-ghost)", marginTop: 24, letterSpacing: "0.04em" }}>
          © 2026 gursimran · <span style={{ fontFamily: "var(--font-hand)", fontSize: 16 }}>designed with intention ✦</span>
        </p>
      </div>
    </section>
  );
}

function WorkSection() {
  return (
    <section id="work" style={{ padding: "120px 32px 60px", maxWidth: 1040, margin: "0 auto" }}>
      <div style={{ marginBottom: 48 }}>
        {/* Reverted beautifully back to standard clear navigation descriptor */}
        <h2 style={{ fontFamily: "var(--font-display)", fontStyle: "normal", fontSize: "var(--fs-h1)", fontWeight: 400, color: "var(--fg)", letterSpacing: "-0.02em" }}>
          Work
        </h2>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 460px), 1fr))", gap: 32, alignItems: "stretch" }}>
        {WORK_ITEMS.map((item, i) => (
          <WorkCard key={item.id} item={item} index={i} />
        ))}
      </div>
    </section>
  );
}

export default function HeroScreen() {
  const { isLight } = useTheme();

  const [showAvatar, setShowAvatar] = useState(false);
  const [showName,   setShowName]   = useState(false);
  const [showBio,    setShowBio]    = useState(false);

  const floatRaf    = useRef<number>(0);
  const phaseRef    = useRef<"burst" | "idle">("burst");
  const spreadRef   = useRef(false);
  const floatElsRef = useRef<(HTMLDivElement | null)[]>([]);
  const cardElsRef  = useRef<(HTMLDivElement | null)[]>([]);
  const starElsRef  = useRef<(HTMLDivElement | null)[]>([]);
  const scrollYRef  = useRef(0);
  const parallaxRef = useRef<HTMLDivElement>(null);

  const driftRef = useRef(
    [...FLOAT_ITEMS, ...CARDS].map(() => ({
      phase: Math.random() * Math.PI * 2, speedX: 0.15 + Math.random() * 0.2,
      speedY: 0.12 + Math.random() * 0.2, ampX: 10 + Math.random() * 10,
      ampY: 8 + Math.random() * 8, rotAmp: (Math.random() - 0.5) * 4,
      rotSpeed: 0.1 + Math.random() * 0.15, rotPhase: Math.random() * Math.PI * 2,
      curX: 0, curY: 0, idleStarted: false, phaseX: 0, phaseY: 0,
    }))
  );

  const starDriftRef = useRef(
    STARS.map(() => ({
      phase: Math.random() * Math.PI * 2, speedX: 0.2 + Math.random() * 0.1,
      speedY: 0.15 + Math.random() * 0.1, ampX: 12 + Math.random() * 8,
      ampY: 10 + Math.random() * 6, rotSpeed: 0.1 + Math.random() * 0.1,
      rotPhase: Math.random() * Math.PI * 2, curX: 0, curY: 0,
      phaseX: 0, phaseY: 0, idleStarted: false,
    }))
  );

  useEffect(() => {
    function onScroll() {
      const currentScroll = window.scrollY;
      scrollYRef.current = currentScroll;
      if (parallaxRef.current) {
        parallaxRef.current.style.transform = `translateY(${-(currentScroll * 0.15)}px)`;
      }
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    type AnyItem = { x: number; y: number };
    const allItems: AnyItem[] = [...FLOAT_ITEMS, ...CARDS];
    const drift = driftRef.current;
    const starDrift = starDriftRef.current;
    const burstStart = performance.now();
    let spreadStart = -1;
    const SPREAD_DUR = 900;

    function allEls() { return [...floatElsRef.current, ...cardElsRef.current]; }

    function tick(now: number) {
      const els = allEls();
      const cx = window.innerWidth / 2;
      const cy = window.innerHeight / 2 + window.scrollY;

      if (phaseRef.current === "burst") {
        const p = Math.min((now - burstStart) / BURST_DURATION, 1);
        const e = easeOutExpo(p);
        allItems.forEach((item, i) => {
          const el = els[i]; if (!el) return;
          const dx = (item.x - cx) * e, dy = (item.y - cy) * e;
          drift[i].curX = dx; drift[i].curY = dy;
          el.style.transform = `translate(${dx}px,${dy}px)`;
          const ft = Math.max(0, Math.min((now - burstStart - i * 60) / 450, 1));
          el.style.opacity = String(easeOutExpo(ft) * 0.85); 
        });
        STARS.forEach((star, i) => {
          const el = starElsRef.current[i]; if (!el) return;
          const dx = (star.x - cx) * e, dy = (star.y - cy) * e;
          starDrift[i].curX = dx; starDrift[i].curY = dy;
          el.style.transform = `translate(${dx}px,${dy}px) rotate(${star.baseRot}deg)`;
          const ft = Math.max(0, Math.min((now - burstStart) / 450, 1));
          el.style.opacity = String(easeOutExpo(ft) * 0.85);
        });
        if (p >= 1) phaseRef.current = "idle";
      } else {
        if (spreadRef.current && spreadStart < 0) spreadStart = now;

        allItems.forEach((item, i) => {
          const el = els[i]; if (!el) return;
          const s = drift[i];
          if (!s.idleStarted) {
            s.idleStarted = true;
            s.phaseX = -now * 0.001 * s.speedX;
            s.phaseY = -now * 0.001 * s.speedY;
            s.rotPhase = -now * 0.001 * s.rotSpeed;
          }
          const bx = item.x - cx, by = item.y - cy;
          const idleDx = bx + Math.sin(now * 0.001 * s.speedX + s.phaseX) * s.ampX;
          const idleDy = by + Math.sin(now * 0.001 * s.speedY + s.phaseY) * s.ampY;
          const rot = Math.sin(now * 0.001 * s.rotSpeed + s.rotPhase) * s.rotAmp;
          s.curX = idleDx; s.curY = idleDy;

          if (spreadStart > 0) {
            const t = Math.min((now - spreadStart) / SPREAD_DUR, 1);
            const ev = easeInOutCubic(t);
            const dx = idleDx * (1 + (SPREAD_MULTIPLIER - 1) * ev);
            const dy = idleDy * (1 + (SPREAD_MULTIPLIER - 1) * ev);
            const sc = 1 - 0.2 * ev;
            el.style.transform = `translate(${dx}px,${dy}px) rotate(${rot}deg) scale(${sc})`;
            el.style.opacity = String(0.85 - 0.3 * ev);
          } else {
            el.style.transform = `translate(${idleDx}px,${idleDy}px) rotate(${rot}deg)`;
            el.style.opacity = "0.85";
          }
        });

        STARS.forEach((star, i) => {
          const el = starElsRef.current[i]; if (!el) return;
          const s = starDrift[i];
          if (!s.idleStarted) {
            s.idleStarted = true;
            s.phaseX = -now * 0.001 * s.speedX;
            s.phaseY = -now * 0.001 * s.speedY;
            s.rotPhase = -now * 0.001 * s.rotSpeed;
          }
          const bx = star.x - cx, by = star.y - cy;
          const dx = bx + Math.sin(now * 0.001 * s.speedX + s.phaseX) * s.ampX;
          const dy = by + Math.sin(now * 0.001 * s.speedY + s.phaseY) * s.ampY;
          const rot = Math.sin(now * 0.001 * s.rotSpeed + s.rotPhase) * 6 + star.baseRot;
          s.curX = dx; s.curY = dy;

          if (spreadStart > 0) {
            const t = Math.min((now - spreadStart) / SPREAD_DUR, 1);
            const ev = easeInOutCubic(t);
            const sc = 1 - 0.15 * ev;
            el.style.transform = `translate(${dx * (1 + (SPREAD_MULTIPLIER - 1) * ev)}px,${dy * (1 + (SPREAD_MULTIPLIER - 1) * ev)}px) rotate(${rot}deg) scale(${sc})`;
            el.style.opacity = String(0.85 - 0.4 * ev);
          } else {
            el.style.transform = `translate(${dx}px,${dy}px) rotate(${rot}deg)`;
            el.style.opacity = "0.85";
          }
        });
      }

      floatRaf.current = requestAnimationFrame(tick);
    }

    if (window.scrollY >= 50) phaseRef.current = "idle";
    floatRaf.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(floatRaf.current);
  }, []);

  useEffect(() => {
    let cancelled = false;
    const timers: ReturnType<typeof setTimeout>[] = [];
    function at(ms: number, fn: () => void) {
      timers.push(setTimeout(() => { if (!cancelled) fn(); }, ms));
    }
    if (window.scrollY >= 50) {
      phaseRef.current = "idle";
      setShowAvatar(true); setShowName(true); setShowBio(true);
      spreadRef.current = true;
    } else {
      at(BURST_DURATION + 100,  () => setShowAvatar(true));
      at(BURST_DURATION + 400,  () => setShowName(true));
      at(BURST_DURATION + 750,  () => { setShowBio(true); spreadRef.current = true; });
    }
    return () => { cancelled = true; timers.forEach(clearTimeout); };
  }, []);

  const font = isLight ? "#1f1f21" : "#E7E8CA";

  return (
    <div style={{ position: "relative", color: "var(--fg)", cursor: "none" }}>

      {/* ─── BACKGROUND FLOATING ITEMS LAYER ────────────────────────────────── */}
      <div style={{
        position: "fixed", inset: 0, zIndex: 1, pointerEvents: "none",
        clipPath: `inset(${NAV_HEIGHT}px 0 0 0)`,
      }}>
        {STARS.map((star, i) => (
          <div key={star.id} ref={el => { starElsRef.current[i] = el; }}
            style={{ position: "absolute", left: "50%", top: "50%", opacity: 0, willChange: "transform,opacity" }}>
            <StarSVG size={star.size} color={font} />
          </div>
        ))}
        {FLOAT_ITEMS.map((item, i) => (
          <div key={item.id} ref={el => { floatElsRef.current[i] = el; }}
            style={{ position: "absolute", left: "50%", top: "50%", opacity: 0, willChange: "transform,opacity" }}>
            <img src={item.src} width={item.w} alt={item.id} style={{ display: "block" }} />
          </div>
        ))}
        {CARDS.map((card, i) => (
          <div key={card.id} ref={el => { cardElsRef.current[i] = el; }} style={{
            position: "absolute", left: "50%", top: "50%", opacity: 0, willChange: "transform,opacity",
            background: isLight ? "rgba(255,255,240,0.3)" : "rgba(20,20,22,0.4)",
            border: `1px solid ${isLight ? "rgba(0,0,0,0.05)" : "rgba(255,255,240,0.05)"}`,
            boxShadow: "var(--shadow-bevel), 0 12px 32px rgba(0,0,0,0.04)",
            backdropFilter: "blur(12px)", WebkitBackdropFilter: "blur(12px)",
            borderRadius: 16, padding: "14px 16px", minWidth: 140,
          }}>
            <div style={{ fontSize: 9, textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--highlight-text)", marginBottom: 6, fontFamily: "var(--font-body)", fontWeight: 500 }}>{card.label}</div>
            {card.type === "color" && (
              <div style={{ display: "flex", gap: 5, marginTop: 4 }}>
                {["#0059FF", "#FF68F4", "#CEF0A6", "#0E0E0E"].map(c => (
                  <div key={c} style={{ width: 18, height: 18, borderRadius: 5, background: c, border: "1px solid rgba(255,255,240,0.05)" }} />
                ))}
              </div>
            )}
            {card.type === "typo" && (
              <div>
                <div style={{ fontFamily: "var(--font-display)", fontStyle: "italic", fontSize: 24, lineHeight: 1, marginBottom: 2, color: "var(--fg-bright)" }}>Aa</div>
                <div style={{ fontSize: 9, color: "var(--fg-soft)", fontFamily: "var(--font-body)" }}>Outfit / Bricolage</div>
              </div>
            )}
            {card.type === "tokens" && (
              <div>{["--bg", "--accent", "--bevel"].map(t => (
                <div key={t} style={{ fontFamily: "var(--font-mono)", fontSize: 9, color: "var(--highlight-text)", lineHeight: 1.6 }}>{t}</div>
              ))}</div>
            )}
            {card.type === "icons" && (
              <div style={{ display: "flex", gap: 6, alignItems: "center", opacity: 0.7 }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={font} strokeWidth="1.5"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" /></svg>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={font} strokeWidth="1.5"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" /></svg>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={font} strokeWidth="1.5"><circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="16" /></svg>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* ─── HERO VIEWPORT ─────────────────────────────────────────────────── */}
      <section style={{
        position: "relative", zIndex: 10, height: "100vh",
        display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
        paddingTop: NAV_HEIGHT, paddingBottom: 60, textAlign: "center", boxSizing: "border-box"
      }}>
        <div ref={parallaxRef} style={{ display: "flex", flexDirection: "column", alignItems: "center", willChange: "transform" }}>
          
          <div style={{
            clipPath: showAvatar ? "inset(0% 0% 0% 0% round 50%)" : "inset(50% 50% 50% 50% round 50%)",
            opacity: showAvatar ? 1 : 0,
            transition: `clip-path 1.2s ${EASE_EXPO}, opacity 0.6s ease`,
            marginBottom: 28,
          }}>
            <AvatarPlaceholder isLight={isLight} />
          </div>

          <div style={{ marginBottom: 12, overflow: "hidden", padding: "8px 0" }}>
            <h1 style={{
              fontFamily: "var(--font-display)", fontStyle: "italic",
              fontSize: "clamp(2.4rem, 5.5vw, 4.2rem)", fontWeight: 300, color: "var(--fg)",
              lineHeight: 1.2, margin: 0,
              transform: showName ? "translateY(0)" : "translateY(110%)",
              transition: `transform 1s ${EASE_EXPO}`,
            }}>
              Hi, I&apos;m <span style={{ fontFamily: "var(--font-body)", fontWeight: 600, fontStyle: "normal", color: "var(--accent)" }}>Gursimran</span>
            </h1>
          </div>
          
          <div style={{ marginBottom: 28, overflow: "hidden", padding: "6px 0" }}>
            <div style={{
              display: "inline-block", 
              transform: showName ? "translateY(0)" : "translateY(115%)",
              transition: `transform 1s ${EASE_EXPO} 0.12s`,
            }}>
              <span style={{ position: "relative", display: "inline-block", padding: "6px 14px" }}>
                <span style={{ position: "absolute", inset: 0, background: "var(--highlight-bg)", borderRadius: 4 }} />
                <span style={{ position: "relative", zIndex: 1, fontFamily: "var(--font-mono)", fontSize: "0.85rem", color: "var(--highlight-text)", letterSpacing: "0.06em" }}>
                  UX/UI DESIGNER
                </span>
              </span>
            </div>
          </div>

          {/* Reverted beautifully back to your honest, witty style */}
          <div style={{
            maxWidth: 1000, padding: "0 24px", opacity: showBio ? 1 : 0,
            transform: showBio ? "translateY(0)" : "translateY(16px)",
            transition: `opacity 0.8s ease, transform 1s ${EASE_EXPO}`,
          }}>
            <p style={{ fontFamily: "var(--font-body)", fontSize: "var(--fs-body)", color: "var(--fg-strong)", lineHeight: 1.85, margin: 0 }}>
              I craft human centred experiences — which basically means I spend a lot of time arguing that three pixels matter. 
              Headphones in, coffee on the desk, sketchbook nearby, and Claude in the tab next to Figma. 
              That&apos;s pretty much the setup. Still early in the journey, but deeply invested in getting the details right.
            </p>

            <div style={{ marginTop: 36, display: "flex", justifyContent: "center", gap: 16 }}>
              <MagneticButton href="#work">See my work</MagneticButton>
              <MagneticButton href="#contact" >Say hi</MagneticButton>
            </div>
          </div>

        </div>

          <a href="#work" style={{
            position: "absolute", bottom: "2.5rem", left: "50%", transform: "translateX(-50%)",
            fontFamily: "var(--font-hand)", fontSize: "1.35rem", color: "var(--fg-ghost)",
            textDecoration: "none", display: "flex", alignItems: "center", gap: 6,
            opacity: showBio ? 0.7 : 0, transition: "opacity 1s ease 0.4s", cursor: "none"
          }}>
            Scroll 
            <svg 
              width="16" 
              height="16" 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="1.8" 
              strokeLinecap="round" 
              strokeLinejoin="round"
              style={{ marginTop: 2 }}
            >
              {/* Wavy, hand-drawn stem */}
              <path d="M11.5 3 C10 10 14 15 12 21.5" />
              {/* Left sketched arrow head */}
              <path d="M6 14 C8.5 15.5 10 18.5 12 21.5" />
              {/* Right sketched arrow head */}
              <path d="M18 13.5 C15.5 15 13 18 12 21.5" />
            </svg>
          </a>
      </section>

      {/* ─── MARQUEE STRIP ────────────────────────────────────────────────── */}
      <div style={{
        position: "relative", zIndex: 10, overflow: "hidden",
        borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)",
        padding: "16px 0", background: "var(--fg-vapor)",
      }}>
        <style>{`@keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }`}</style>
        <div style={{ display: "flex", width: "max-content", animation: "marquee 25s linear infinite" }}>
          {[...Array(2)].map((_, i) => (
            <div key={i} style={{ display: "flex" }}>
              {["UX Design ✦", "Interaction Design ✦", "Design Systems ✦", "Prototyping ✦", "Motion ✦", "User Research ✦", "Figma ✦", "Details ✦"].map(text => (
                <span key={text} style={{ fontFamily: "var(--font-display)", fontStyle: "italic", fontSize: "var(--fs-xxs)", color: "var(--fg-dim)", padding: "0 40px", whiteSpace: "nowrap" }}>{text}</span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* ─── SCROLLABLE CONTENT BLOCK ─────────────────────────────────────── */}
      <div style={{ position: "relative", zIndex: 10, background: "var(--bg)" }}>
        <WorkSection />
        <ContactSection />
      </div>

    </div>
  );
}