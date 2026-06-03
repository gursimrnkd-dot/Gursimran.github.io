"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import ArrowIcon from "@/components/ui/ArrowIcon";
import MagneticButton from "@/components/ui/MagneticButton";
import { useTheme } from "@/context/ThemeContext";

// ─── 1. RITUAL TOKEN DATA ─────────────────────────────────────────────────────

const COLOR_PALETTE = {
  "Brand Light": [
    { step: 25,  hex: "#FBFEF4" }, { step: 50,  hex: "#F7FDE8" },
    { step: 100, hex: "#F4FCDD" }, { step: 200, hex: "#ECF9C7" },
    { step: 300, hex: "#D9F38E" }, { step: 400, hex: "#C6EE56" },
    { step: 500, hex: "#B3E81E" }, { step: 600, hex: "#86AE17" },
    { step: 700, hex: "#5A740F" }, { step: 800, hex: "#2D3A08" },
    { step: 900, hex: "#1B2304" }, { step: 950, hex: "#121703" },
  ],
  "Brand Dark": [
    { step: 25,  hex: "#FCFEF4" }, { step: 50,  hex: "#F8FEE9" },
    { step: 100, hex: "#F5FDDE" }, { step: 200, hex: "#EFFDC8" },
    { step: 300, hex: "#DEFA90" }, { step: 400, hex: "#CDF759" },
    { step: 500, hex: "#BDF522" }, { step: 600, hex: "#8EB81A" },
    { step: 700, hex: "#5F7B11" }, { step: 800, hex: "#2F3D09" },
    { step: 900, hex: "#1C2505" }, { step: 950, hex: "#131903" },
  ],
  Green: [
    { step: 25,  hex: "#FAFEF5" }, { step: 50,  hex: "#F3FEE7" },
    { step: 100, hex: "#E4FBCC" }, { step: 200, hex: "#D0F8AB" },
    { step: 300, hex: "#A6EF67" }, { step: 400, hex: "#85E13A" },
    { step: 500, hex: "#66C61C" }, { step: 600, hex: "#4CA30D" },
    { step: 700, hex: "#3B7C0F" }, { step: 800, hex: "#326212" },
    { step: 900, hex: "#2B5314" }, { step: 950, hex: "#15290A" },
  ],
  Red: [
    { step: 25,  hex: "#FFFBFA" }, { step: 50,  hex: "#FEF3F2" },
    { step: 100, hex: "#FEE4E2" }, { step: 200, hex: "#FECDCA" },
    { step: 300, hex: "#FDA29B" }, { step: 400, hex: "#F97066" },
    { step: 500, hex: "#F04438" }, { step: 600, hex: "#D92D20" },
    { step: 700, hex: "#B42318" }, { step: 800, hex: "#912018" },
    { step: 900, hex: "#7A271A" }, { step: 950, hex: "#55160C" },
  ],
  Yellow: [
    { step: 25,  hex: "#FFFCF5" }, { step: 50,  hex: "#FFFAEB" },
    { step: 100, hex: "#FEF0C7" }, { step: 200, hex: "#FEDF89" },
    { step: 300, hex: "#FEC84B" }, { step: 400, hex: "#FDB022" },
    { step: 500, hex: "#F79009" }, { step: 600, hex: "#DC6803" },
    { step: 700, hex: "#B54708" }, { step: 800, hex: "#93370D" },
    { step: 900, hex: "#7A2E0E" }, { step: 950, hex: "#4E1D09" },
  ],
  Orange: [
    { step: 25,  hex: "#FFF9F3" }, { step: 50,  hex: "#FFF3E8" },
    { step: 100, hex: "#FFEDDC" }, { step: 200, hex: "#FFE1C5" },
    { step: 300, hex: "#FEC38A" }, { step: 400, hex: "#FDA450" },
    { step: 500, hex: "#FD8616" }, { step: 600, hex: "#BE6511" },
    { step: 700, hex: "#BE6511" }, { step: 800, hex: "#3F2206" },
    { step: 900, hex: "#261403" }, { step: 950, hex: "#190D02" },
  ],
  Blue: [
    { step: 25,  hex: "#F5F8FF" }, { step: 50,  hex: "#EFF4FF" },
    { step: 100, hex: "#D1E0FF" }, { step: 200, hex: "#B2CCFF" },
    { step: 300, hex: "#84ADFF" }, { step: 400, hex: "#528BFF" },
    { step: 500, hex: "#2970FF" }, { step: 600, hex: "#155EEF" },
    { step: 700, hex: "#004EEB" }, { step: 800, hex: "#0040C1" },
    { step: 900, hex: "#00359E" }, { step: 950, hex: "#002266" },
  ],
  "Dark Purple": [
    { step: 25,  hex: "#F8F6FF" }, { step: 50,  hex: "#F2ECFE" },
    { step: 100, hex: "#EBE3FE" }, { step: 200, hex: "#DED1FD" },
    { step: 300, hex: "#BDA2FB" }, { step: 400, hex: "#9C74FA" },
    { step: 500, hex: "#7B46F8" }, { step: 600, hex: "#5C35BA" },
    { step: 700, hex: "#3E237C" }, { step: 800, hex: "#1F123E" },
    { step: 900, hex: "#120B25" }, { step: 950, hex: "#0C0719" },
  ],
  "Light Purple": [
    { step: 25,  hex: "#FBF3FE" }, { step: 50,  hex: "#F6E6FD" },
    { step: 100, hex: "#F2DAFD" }, { step: 200, hex: "#E9C1FB" },
    { step: 300, hex: "#D384F7" }, { step: 400, hex: "#BC47F4" },
    { step: 500, hex: "#A609F0" }, { step: 600, hex: "#7D07B4" },
    { step: 700, hex: "#530578" }, { step: 800, hex: "#2A023C" },
    { step: 900, hex: "#190124" }, { step: 950, hex: "#110118" },
  ],
  Pink: [
    { step: 25,  hex: "#FFF6FA" }, { step: 50,  hex: "#FEEEF6" },
    { step: 100, hex: "#FEE5F1" }, { step: 200, hex: "#FED3E8" },
    { step: 300, hex: "#FDA8D1" }, { step: 400, hex: "#FB7DB9" },
    { step: 500, hex: "#FA51A2" }, { step: 600, hex: "#BB3D7A" },
    { step: 700, hex: "#7D2951" }, { step: 800, hex: "#3F1429" },
    { step: 900, hex: "#260C18" }, { step: 950, hex: "#190D02" },
  ],
  "Gray LM": [
    { step: 25,  hex: "#FDFDFD" }, { step: 50,  hex: "#FAFAFA" },
    { step: 100, hex: "#F5F5F5" }, { step: 200, hex: "#E9EAEB" },
    { step: 300, hex: "#D5D7DA" }, { step: 400, hex: "#A4A7AE" },
    { step: 500, hex: "#717680" }, { step: 600, hex: "#535862" },
    { step: 700, hex: "#414651" }, { step: 800, hex: "#252B37" },
    { step: 900, hex: "#181D27" }, { step: 950, hex: "#0A0D12" },
  ],
  "Gray DM": [
    { step: 25,  hex: "#FAFAFA" }, { step: 50,  hex: "#F7F7F7" },
    { step: 100, hex: "#F0F0F1" }, { step: 200, hex: "#ECECED" },
    { step: 300, hex: "#CECFD2" }, { step: 400, hex: "#94979C" },
    { step: 500, hex: "#83888E" }, { step: 600, hex: "#61656C" },
    { step: 700, hex: "#373A41" }, { step: 800, hex: "#22262F" },
    { step: 900, hex: "#13161B" }, { step: 950, hex: "#0C0E12" },
  ],
};

const SCALE_TOKENS = [
  { name: "0",        value: 0   }, { name: "25",  value: 1   },
  { name: "50",       value: 2   }, { name: "100", value: 4   },
  { name: "150",      value: 6   }, { name: "200", value: 8   },
  { name: "250",      value: 10  }, { name: "300", value: 12  },
  { name: "400",      value: 16  }, { name: "500", value: 20  },
  { name: "600",      value: 24  }, { name: "700", value: 28  },
  { name: "800",      value: 32  }, { name: "900", value: 36  },
  { name: "1000",     value: 40  }, { name: "1100",value: 44  },
  { name: "1200",     value: 48  }, { name: "1300",value: 52  },
  { name: "1400",     value: 56  }, { name: "1500",value: 60  },
  { name: "1600",     value: 64  }, { name: "1700",value: 68  },
  { name: "1800",     value: 72  }, { name: "1900",value: 76  },
  { name: "2000",     value: 80  }, { name: "2100",value: 84  },
  { name: "2200",     value: 88  }, { name: "2300",value: 92  },
  { name: "2400",     value: 96  }, { name: "2500",value: 100 },
  { name: "2600",     value: 104 },
];

const TYPE_STYLES = [
  { label: "Display 2xl", fontSize: 72, fontWeight: 400, lineHeight: 90/72,  letterSpacing: "0em", token: "Display/2xl", role: "Hero headlines" },
  { label: "Display xl",  fontSize: 60, fontWeight: 400, lineHeight: 72/60,  letterSpacing: "0em", token: "Display/xl",  role: "Section titles" },
  { label: "Display lg",  fontSize: 48, fontWeight: 400, lineHeight: 60/48,  letterSpacing: "0em", token: "Display/lg",  role: "Feature headings" },
  { label: "Display md",  fontSize: 36, fontWeight: 400, lineHeight: 44/36,  letterSpacing: "0em", token: "Display/md",  role: "Card headings" },
  { label: "Display sm",  fontSize: 30, fontWeight: 400, lineHeight: 38/30,  letterSpacing: "0em", token: "Display/sm",  role: "Sub-section" },
  { label: "Display xs",  fontSize: 24, fontWeight: 400, lineHeight: 32/24,  letterSpacing: "0em", token: "Display/xs",  role: "Component headings" },
  { label: "Text xl",     fontSize: 20, fontWeight: 400, lineHeight: 30/20,  letterSpacing: "0em", token: "Text/xl",     role: "Large body" },
  { label: "Text lg",     fontSize: 18, fontWeight: 400, lineHeight: 28/18,  letterSpacing: "0em", token: "Text/lg",     role: "Body prominent" },
  { label: "Text md",     fontSize: 16, fontWeight: 400, lineHeight: 24/16,  letterSpacing: "0em", token: "Text/md",     role: "Default body" },
  { label: "Text sm",     fontSize: 14, fontWeight: 400, lineHeight: 20/14,  letterSpacing: "0em", token: "Text/sm",     role: "Secondary / captions" },
  { label: "Text xs",     fontSize: 12, fontWeight: 400, lineHeight: 18/12,  letterSpacing: "0em", token: "Text/xs",     role: "Micro copy" },
];

const COMPONENTS = [
  {
    section: "Habit Cards",
    components: ["HabitCard/Boolean", "HabitCard/Quantity", "HabitCard/GPS"],
    totalVariants: 39,
    description: "Core logging component — three types, every state covered.",
    tags: ["Core", "Habit Tracking"],
    featured: true,
    figmaLink: "https://www.figma.com/design/eOcIFzef5kIBQRwANiItre/Habit-Tracker?node-id=6129-34",
    breakdown: [
      { type: "Boolean",    variants: 9,  desc: "One-tap logging" },
      { type: "Quantity",   variants: 14, desc: "Counter + custom input" },
      { type: "GPS / Time", variants: 16, desc: "Track · Pause · Surplus" },
    ],
  },
  { section: "Button",         components: ["Button","FAB","Social button","Toggle","Checkbox"], totalVariants: 420, description: "Primary/secondary, 4 roundness options, 6 social providers, full state coverage.", tags: ["Interaction","Form"], figmaLink: "https://www.figma.com/design/MIUKmu2Klol6Sw2B4OcAbC/Ritual-Components?node-id=3-13990&t=7lM51h9F18zMF4xQ-11" },
  { section: "Badge",          components: ["_Badge base","Badge"],                              totalVariants: 176, description: "sm/md/lg, 8 icon types, 7 semantic colors.", tags: ["Status","Label"], figmaLink: "https://www.figma.com/design/MIUKmu2Klol6Sw2B4OcAbC/Ritual-Components?node-id=3-13485&t=7lM51h9F18zMF4xQ-11" },
  { section: "Avatar",         components: ["Avatar","Avatar label group","Page header"],        totalVariants: 228, description: "xs–2xl with placeholder, initials, and status indicators.", tags: ["Identity"], figmaLink: "https://www.figma.com/design/MIUKmu2Klol6Sw2B4OcAbC/Ritual-Components?node-id=3-12764&t=7lM51h9F18zMF4xQ-11" },
  { section: "Navigation",     components: ["Tab-Item","Bottom-Nav"],                            totalVariants: 6,   description: "Bottom nav supporting all app destinations + FAB.", tags: ["Navigation"], figmaLink: "https://www.figma.com/design/MIUKmu2Klol6Sw2B4OcAbC/Ritual-Components?node-id=3-15400&t=7lM51h9F18zMF4xQ-11" },
  { section: "Segmented Control", components: ["Button_sg","Segmented Control"],                 totalVariants: 16,  description: "2–5 segment tab selectors.", tags: ["Navigation","Control"], figmaLink: "https://www.figma.com/design/MIUKmu2Klol6Sw2B4OcAbC/Ritual-Components?node-id=3-15447&t=7lM51h9F18zMF4xQ-11" },
  { section: "Day and Date",   components: ["Day Selector","Week-Strip","Date-Cell"],            totalVariants: 23,  description: "Scheduling primitives — presets, day cells, week strips.", tags: ["Scheduling"], figmaLink: "https://www.figma.com/design/MIUKmu2Klol6Sw2B4OcAbC/Ritual-Components?node-id=3-15653&t=7lM51h9F18zMF4xQ-11" },
  { section: "Progress Circle",components: [".partial ring","Progress circle"],                  totalVariants: 21,  description: "xs–lg sizes with optional label.", tags: ["Data","Feedback"], figmaLink: "https://www.figma.com/design/MIUKmu2Klol6Sw2B4OcAbC/Ritual-Components?node-id=3-15810&t=7lM51h9F18zMF4xQ-11" },
  { section: "Chart",          components: ["_Chart bar","Bar Chart"],                           totalVariants: 10,  description: "Week/Month/Year bar charts with toggleable labels.", tags: ["Data Viz"], figmaLink: "https://www.figma.com/design/MIUKmu2Klol6Sw2B4OcAbC/Ritual-Components?node-id=3-15923&t=7lM51h9F18zMF4xQ-11" },
  { section: "Insight Cards",  components: ["Insight-Card","Loading"],                           totalVariants: 12,  description: "Resilience, Streak, Avg. completion stat cards.", tags: ["Data","Dashboard"], figmaLink: "https://www.figma.com/design/MIUKmu2Klol6Sw2B4OcAbC/Ritual-Components?node-id=3-16175&t=7lM51h9F18zMF4xQ-11" },
  { section: "Input Field",    components: ["input-feild","Labeled_Input","Text Area"],          totalVariants: 14,  description: "6 status states: default, hover, focus, error, success, disabled.", tags: ["Form"], figmaLink: "https://www.figma.com/design/MIUKmu2Klol6Sw2B4OcAbC/Ritual-Components?node-id=3-13423&t=7lM51h9F18zMF4xQ-11" },
  { section: "Utilities",      components: ["Logo","Tooltip","Cursor","Home Indicator"],         totalVariants: 25,  description: "Logos, cursors, onboarding dots, tooltips.", tags: ["Utility"], figmaLink: "https://www.figma.com/design/MIUKmu2Klol6Sw2B4OcAbC/Ritual-Components?node-id=3-16518&t=7lM51h9F18zMF4xQ-11" },
  { section: "Lists",          components: ["_List_Item","List","Dropdown_list"],                totalVariants: 4,   description: "List items, grouped lists, dropdowns.", tags: ["Navigation","Data"], figmaLink: "https://www.figma.com/design/MIUKmu2Klol6Sw2B4OcAbC/Ritual-Components?node-id=3-15622&t=7lM51h9F18zMF4xQ-11" },
  { section: "Shadows",        components: ["_Shadow card"],                                     totalVariants: 7,   description: "Seven elevation levels — documents the shadow scale.", tags: ["Token"], figmaLink: "https://www.figma.com/design/MIUKmu2Klol6Sw2B4OcAbC/Ritual-Components?node-id=3-12619&t=7lM51h9F18zMF4xQ-11" },
];

// ─── SCROLL REVEAL UTILITY ────────────────────────────────────────────────────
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

function Reveal({ children, delay = 0, style }: {
  children: React.ReactNode; delay?: number; style?: React.CSSProperties;
}) {
  const { ref, visible } = useScrollReveal();
  return (
    <div ref={ref} style={{
      opacity: visible ? 1 : 0,
      transform: visible ? "translateY(0)" : "translateY(28px)",
      transition: `opacity 0.7s var(--ease-expo) ${delay}ms, transform 0.7s var(--ease-expo) ${delay}ms`,
      ...style,
    }}>
      {children}
    </div>
  );
}

// ─── NEW GLASSMORPHIC CARD & COMPONENTS ──────────────────────────────────────

function Card({ 
  children, 
  style = {}, 
  onMouseEnter, 
  onMouseLeave 
}: { 
  children: React.ReactNode; 
  style?: React.CSSProperties;
  onMouseEnter?: React.MouseEventHandler<HTMLDivElement>;
  onMouseLeave?: React.MouseEventHandler<HTMLDivElement>;
}) {
  return (
    <div 
      style={{
        background: "var(--fg-vapor)",
        border: `1px solid var(--border-mid)`,
        borderRadius: 24,
        boxShadow: "var(--shadow-card)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        WebkitMaskImage: "-webkit-radial-gradient(white, black)",
        overflow: "hidden", 
        ...style,
      }}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      {children}
    </div>
  );
}

function Tag({ label }: { label: string }) {
  return (
    <span style={{
      fontFamily: "'JetBrains Mono', monospace", fontSize: 11, letterSpacing: "0.05em",
      color: "var(--fg)", background: "var(--fg-trace)",
      border: "1px solid var(--border)",
      borderRadius: 100, padding: "4px 12px",
      backdropFilter: "blur(4px)",
      WebkitBackdropFilter: "blur(4px)",
    }}>{label}</span>
  );
}

// ─── VERTICAL 90-DEGREE SLIM SIDE NAVIGATION ──────────────────────────────────

function SideNav({ active, scrollTo }: { active: string; scrollTo: (id: string) => void }) {
  const items = ["overview","colors","typography","components"];
  
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let ticking = false;

    const updateProgress = () => {
      if (!progressRef.current) return;
      
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      
      progressRef.current.style.height = `${progress}%`;
      ticking = false;
    };

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateProgress);
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    updateProgress(); 
    
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  
  return (
    <nav style={{
      position: "fixed", 
      top: "calc(var(--nav-h) + var(--nav-offset, 0px))", 
      transition: "top 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
      left: 0, bottom: 0, zIndex: 200,
      width: 60, 
      display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
      background: "var(--bg)", 
      borderRight: `1px solid var(--border)`,
      padding: "32px 0", gap: 32,
    }}>
      
      {/* ─── SCROLL PROGRESS BAR ─── */}
      <div style={{
        position: "absolute",
        top: 0,
        right: -1, 
        bottom: 0,
        width: 2,  
        zIndex: 10,
      }}>
        <div 
          ref={progressRef}
          style={{
            width: "100%",
            height: "0%", 
            background: "var(--accent)",
            boxShadow: "0 0 8px var(--accent-glow)",
          }} 
        />
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 32, position: 'relative' }}>
          {items.map(id => {
            const isActive = active === id;
            return (
              <button key={id} onClick={() => scrollTo(id)} style={{
                fontFamily: "var(--font-body)",
                fontSize: 13,
                fontWeight: isActive ? 600 : 400,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: isActive ? "var(--fg)" : "var(--fg-muted)",
                background: "transparent",
                border: "none",
                cursor: "pointer",
                transition: "all 0.2s ease",
                position: 'relative',
                writingMode: "vertical-rl",
                transform: "rotate(180deg)",
              }}>
                {id === 'overview' ? 'Overview' : id}
              </button>
            )
          })}
      </div>
    </nav>
  );
}

// ─── SECTION 1: HERO OVERVIEW ──────────────────────────────────────────────────

function OverviewSection() {
  const totalComponents = COMPONENTS.reduce((s, c) => s + c.totalVariants, 0);
  const totalRamps = Object.keys(COLOR_PALETTE).length;

  return (
    <section id="overview" style={{
      height: "100vh", boxSizing: "border-box",
      display: "flex", alignItems: "center",
      padding: `clamp(24px, 5vw, 72px) 0 0`,
      position: "relative", 
      background: "var(--bg)"
    }}>
      <div style={{ position: "absolute", top: -120, right: -80, width: 700, height: 700, borderRadius: "50%", background: "radial-gradient(circle, var(--accent-ambient) 0%, transparent 70%)", pointerEvents: "none", filter: "blur(60px)" }} />
      <div style={{ position: "absolute", bottom: -80, left: -80, width: 500, height: 500, borderRadius: "50%", background: "radial-gradient(circle, var(--accent-ambient) 0%, transparent 70%)", pointerEvents: "none", filter: "blur(60px)" }} />

      <div style={{ maxWidth: 1080, margin: "0 auto", width: "100%", zIndex: 1, position: "relative" }}>
        
        <Reveal>
          <div style={{
            display: "inline-flex", alignItems: "center", gap: 8,
            background: "var(--fg-vapor)",
            backdropFilter: "blur(20px)", WebkitBackdropFilter: "blur(20px)",
            border: `1px solid var(--border-mid)`,
            boxShadow: `var(--shadow-card)`,
            padding: "6px 14px", borderRadius: 999, marginBottom: 20,
          }}>
            <div style={{ width: 5, height: 5, borderRadius: "50%", background: "var(--accent)", boxShadow: `0 0 8px var(--accent)` }} />
            <span style={{
              fontFamily: "var(--font-body)", fontSize: 10, fontWeight: 600,
              letterSpacing: "0.14em", textTransform: "uppercase",
              color: "var(--fg-strong)",
            }}>DESIGN SYSTEM · 2026</span>
          </div>
        </Reveal>

        <div style={{
          display: "grid",
          gridTemplateColumns: "1fr clamp(220px, 32vw, 380px)",
          gap: "clamp(28px, 4.5vw, 64px)",
          alignItems: "center",
        }}>
          <div style={{ paddingBottom: 12, overflow: "visible" }}>
            <Reveal delay={60}>
              <h1 style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(3rem, 5.5vw, 6.5rem)", 
                fontWeight: 300,
                lineHeight: 0.92, letterSpacing: "-0.035em", 
                color: "var(--fg)",
                background: "linear-gradient(135deg, var(--fg) 0%, var(--fg-muted) 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                margin: "0 0 2px", 
                 paddingBottom: "10px",
              }}>Ritual System.</h1>
              
              <h2 style={{
                fontFamily: "var(--font-display)", fontStyle: "italic",
                fontSize: "clamp(1.5rem, 2.2vw, 2.4rem)", fontWeight: 300,
                color: "var(--fg-muted)",
                margin: "0 0 28px", letterSpacing: "-0.01em",
              }}>Crafted for depth. Built for focus.</h2>
            </Reveal>

            <Reveal delay={100}>
              <p style={{
                fontFamily: "var(--font-body)",
                fontSize: "clamp(0.95rem, 1.1vw, 1.15rem)",
                color: "var(--fg-strong)",
                lineHeight: 1.8, maxWidth: 600, margin: "0 0 36px",
              }}>
                A complete token-based design system built for Ritual. Showcasing {totalRamps} color ramps, {SCALE_TOKENS.length} scale tokens, and over 1,000 unique variants perfectly architected in Figma.
              </p>
            </Reveal>

            <Reveal delay={140}>
              <div style={{
                display: "inline-flex", flexWrap: "wrap", alignItems: "center",
                background: "var(--fg-air)",
                backdropFilter: "blur(30px)", WebkitBackdropFilter: "blur(30px)",
                border: `1px solid var(--border-mid)`,
                borderRadius: 20, padding: "14px 22px", gap: 28, marginBottom: 44,
                boxShadow: `var(--shadow-card)`,
              }}>
                {[
                  { label: "Status", value: "Live" },
                  { label: "Platform", value: "iOS / Web" },
                  { label: "Tokens", value: "150+" },
                  { label: "Variants", value: totalComponents.toLocaleString() },
                ].map((m, i) => (
                  <div key={m.label} style={{ display: "flex", alignItems: "center", gap: 28 }}>
                    <div>
                      <span style={{ display: "block", fontFamily: "var(--font-body)", fontSize: 9, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--fg-muted)", marginBottom: 4 }}>{m.label}</span>
                      <span style={{ fontFamily: "var(--font-body)", fontSize: 13, fontWeight: 600, color: "var(--fg)" }}>{m.value}</span>
                    </div>
                    {i < 3 && <div style={{ width: 1, height: 22, background: "var(--border)" }} />}
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={180}>
              <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
                <MagneticButton href={COMPONENTS[0].figmaLink} scale={0.98}>
                  View Figma Library <ArrowIcon direction="ne" size={12} color="currentColor" />
                </MagneticButton>
                <MagneticButton onClick={() => document.getElementById('components')?.scrollIntoView({ behavior: 'smooth' })} scale={0.98}>
                  Explore Components <ArrowIcon direction="down" size={12} color="currentColor" />
                </MagneticButton>
              </div>
            </Reveal>
          </div>

          <Reveal delay={80}>
            <div style={{
              display: "flex", justifyContent: "center", alignItems: "center",
              position: "relative",
              height: "clamp(260px, 60vh, 580px)",
            }}>
              <div style={{
                position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)",
                width: "68%", height: "68%", borderRadius: "50%",
                background: "radial-gradient(ellipse, var(--accent-glow) 0%, transparent 70%)",
                pointerEvents: "none", zIndex: 0, filter: "blur(40px)",
              }} />
              
              <div style={{ position: "relative", zIndex: 1, display: "flex", flexDirection: "column", gap: 12, width: "100%" }}>
                  <Card style={{ padding: "20px", transform: "rotate(-2deg) translateX(14px)", boxShadow: "0 20px 40px rgba(0,0,0,0.2), var(--shadow-bevel)" }}>
                     <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: "var(--fg-muted)", marginBottom: 8 }}>--accent</div>
                     <div style={{ height: 40, borderRadius: 8, background: "var(--accent)" }} />
                  </Card>
                  <Card style={{ padding: "20px", transform: "scale(1.03)", zIndex: 10, boxShadow: "0 30px 60px rgba(0,0,0,0.5), var(--shadow-bevel)" }}>
                     <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <div style={{ fontFamily: "var(--font-display)", fontSize: 18, fontWeight: 600 }}>Components</div>
                        <div style={{ fontFamily: "'JetBrains Mono', monospace", color: "var(--accent)", fontSize: 14 }}>{totalComponents}</div>
                     </div>
                  </Card>
                  <Card style={{ padding: "20px", transform: "rotate(2deg) translateX(-14px)", boxShadow: "0 20px 40px rgba(0,0,0,0.2), var(--shadow-bevel)" }}>
                     <div style={{ fontFamily: "var(--font-display)", fontSize: 24, fontWeight: 700, letterSpacing: "-0.02em" }}>Aa</div>
                     <div style={{ fontFamily: "var(--font-body)", fontSize: 12, color: "var(--fg-muted)", marginTop: 4 }}>Bricolage Grotesque</div>
                  </Card>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

// ─── SECTION 2: COLOR ENGINE ──────────────────────────────────────────────────

function ColorsSection() {
  const [selected, setSelected] = useState<string>("Brand Dark");
  const rampEntries = Object.entries(COLOR_PALETTE);
  const ramp = COLOR_PALETTE[selected as keyof typeof COLOR_PALETTE];
  const mid500 = ramp.find(s => s.step === 500) ?? ramp[6];

  return (
    <section id="colors" style={{ padding: "80px 0", maxWidth: 900, margin: "0 auto" }}>
      <Card style={{ padding: "48px", display: "flex", flexDirection: "column", position: "relative", overflow: "hidden" }}>
        <div style={{
          position: "absolute", inset: 0, pointerEvents: "none",
          background: `radial-gradient(ellipse 80% 80% at 50% -20%, ${mid500.hex}15 0%, transparent 70%)`,
          transition: "background 0.6s ease",
        }} />

        <div style={{ width: "100%", textAlign: "left", marginBottom: 48, zIndex: 1 }}>
            <Tag label="02 / COLOR TOKENS" />
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: 32, fontWeight: 600, color: "var(--fg)", marginTop: 16 }}>
                Ritual Color Engine
            </h2>
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginBottom: 48, zIndex: 1 }}>
          {rampEntries.map(([name, swatches]) => {
            const s500 = swatches.find(s => s.step === 500) ?? swatches[6];
            const isActive = selected === name;
            return (
              <button
                key={name}
                onClick={() => setSelected(name)}
                style={{
                  display: "flex", alignItems: "center", gap: 8,
                  padding: "8px 16px 8px 10px",
                  background: isActive ? "var(--fg-trace)" : "transparent",
                  border: `1px solid ${isActive ? 'var(--border-mid)' : 'var(--border)'}`,
                  borderRadius: 100, cursor: "pointer",
                  transition: "all 0.2s ease",
                  boxShadow: isActive ? `inset 0 1px 1px var(--border)` : "none",
                }}
              >
                <div style={{
                  width: 16, height: 16, borderRadius: "50%", background: s500.hex,
                  boxShadow: isActive ? `0 0 12px ${s500.hex}` : "none",
                }} />
                <span style={{ fontFamily: "var(--font-body)", fontSize: 14, fontWeight: isActive ? 600 : 400, color: isActive ? "var(--fg)" : "var(--fg-muted)" }}>
                  {name}
                </span>
              </button>
            );
          })}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: `repeat(${ramp.length}, minmax(0, 1fr))`, gap: 16, zIndex: 1 }}>
            {ramp.map(s => (
                <div key={s.step} style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                    <div style={{
                        width: "100%", aspectRatio: "1/1", borderRadius: 10, background: s.hex,
                        boxShadow: s.step === 500 
                            ? `0 10px 20px rgba(0,0,0,0.5), inset 0 1px 1px rgba(255,255,255,0.4), inset 0 0 20px ${s.hex}` 
                            : `0 4px 10px rgba(0,0,0,0.3), var(--shadow-bevel)`,
                        border: "1px solid rgba(0,0,0,0.1)",
                        marginBottom: 8, transition: "all 0.3s ease"
                    }} />
                    <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: "var(--fg)", fontWeight: 500 }}>{s.step}</div>
                    <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, color: "var(--fg-muted)" }}>{s.hex}</div>
                </div>
            ))}
        </div>
      </Card>
    </section>
  );
}

// ─── SECTION 3: TYPOGRAPHY ────────────────────

function TypographySection() {
  const [text, setText] = useState("Track every habit.");
  const [weight, setWeight] = useState(400);

  return (
    <section id="typography" style={{ padding: "60px 0", maxWidth: 900, margin: "0 auto" }}>
      <Tag label="03 / TYPOGRAPHY" />
      <h2 style={{ fontFamily: "var(--font-display)", fontSize: 32, fontWeight: 700, color: "var(--fg)", letterSpacing: "-0.02em", margin: "16px 0 8px" }}>
        Type System
      </h2>
      <p style={{ fontFamily: "var(--font-body)", fontSize: 14, color: "var(--fg-muted)", marginBottom: 32 }}>
        11 structural styles perfectly calculated.
      </p>

      {/* 2. Redesigned Text Input */}
      <div style={{ marginBottom: 32, position: "relative" }}>
        <input
          type="text"
          value={text}
          onChange={e => setText(e.target.value)}
          placeholder="Type to test the system..."
          onMouseEnter={(e) => {
            e.currentTarget.style.background = "var(--fg-trace)";
            e.currentTarget.style.borderColor = "var(--border-mid)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "rgba(0,0,0,0.2)";
            e.currentTarget.style.borderColor = "var(--border)";
          }}
          onFocus={(e) => {
            e.currentTarget.style.color = "var(--fg)";
            e.currentTarget.style.borderColor = "var(--accent)";
          }}
          onBlur={(e) => {
            e.currentTarget.style.color = "var(--fg-muted)";
            e.currentTarget.style.borderColor = "var(--border)";
          }}
          style={{
            width: "100%", fontFamily: "var(--font-body)",
            fontSize: "clamp(1rem, 2.5vw, 1.8rem)", fontWeight: 600, color: "var(--fg-muted)",
            background: "rgba(0,0,0,0.2)", border: "1px solid var(--border)", borderRadius: 12,
            outline: "none", padding: "16px 24px", letterSpacing: "-0.02em",
            transition: "all 0.2s ease",
          }}
        />
      </div>

      <div style={{ display: "flex", gap: 6, marginBottom: 24, flexWrap: "wrap" }}>
        {[
          { w: 400, label: "Regular" }, { w: 500, label: "Medium" },
          { w: 600, label: "Semibold" }, { w: 700, label: "Bold" },
        ].map(({ w, label }) => (
          <button key={w} onClick={() => setWeight(w)} style={{
            fontFamily: "var(--font-body)", fontSize: 12, fontWeight: w,
            padding: "6px 16px", borderRadius: 100, cursor: "pointer",
            background: weight === w ? "var(--fg-trace)" : "transparent",
            border: weight === w ? `1px solid var(--border-mid)` : `1px solid var(--border)`,
            color: weight === w ? "var(--fg)" : "var(--fg-muted)",
            transition: "all 0.15s",
          }}>
            {label} · {w}
          </button>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: 12 }}>
        {TYPE_STYLES.map((s, i) => {
          const isWide = i === 0 || i === 3 || i === 7;
          const displaySize = Math.min(s.fontSize * 0.75, 42); 
          return (
            <Card key={s.label} style={{ padding: 20, overflow: "hidden", gridColumn: isWide ? "span 2" : "span 1", position: "relative" }}>
              <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: "var(--fg-muted)", marginBottom: 12, display: "flex", gap: 8, fontWeight: 600 }}>
                <span style={{ color: "var(--fg)" }}>{s.token}</span><span>{s.fontSize}px</span>
              </div>
              <div style={{
                fontFamily: "var(--font-body)", fontSize: displaySize, fontWeight: weight,
                lineHeight: s.lineHeight, letterSpacing: s.letterSpacing, color: "var(--fg)",
                wordBreak: "break-word", overflowWrap: "anywhere", overflow: "hidden", maxHeight: isWide ? "none" : "2.8em", transition: "font-weight 0.15s",
              }}>
                {text || "Ag"}
              </div>
              <div style={{ position: "absolute", bottom: 12, right: 16, fontFamily: "'JetBrains Mono', monospace", fontSize: 9, color: "var(--fg-faint)" }}>
                {s.role}
              </div>
            </Card>
          );
        })}
      </div>
    </section>
  );
}

// ─── SECTION 4: COMPONENTS ────────────────────────────────────────────────────

function ComponentsSection() {
  return (
    <section id="components" style={{ padding: "80px 0 160px", maxWidth: 900, margin: "0 auto" }}>
      <div style={{ marginBottom: 64 }}>
        <Tag label="04 / COMPONENTS" />
        <h2 style={{ fontFamily: "var(--font-display)", fontSize: 40, fontWeight: 700, color: "var(--fg)", letterSpacing: "-0.02em", margin: "16px 0 8px" }}>
          Component Library
        </h2>
        <p style={{ fontFamily: "var(--font-body)", fontSize: 16, color: "var(--fg-muted)", maxWidth: 600 }}>
          The foundational building blocks of the Ritual interface. Every component is completely typed, variant-driven, and designed for dark mode first.
        </p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 20 }}>
        {COMPONENTS.map((comp) => (
          <a 
            key={comp.section} 
            href={comp.figmaLink} 
            target="_blank" 
            rel="noopener noreferrer" 
            style={{ textDecoration: "none", display: "block", cursor: "pointer" }}
          >
            <Card style={{ 
                padding: 24, display: "flex", flexDirection: "column",
                position: "relative",
                // 3. Updated transitions to include background smoothing
                transition: "transform 0.2s ease, border-color 0.2s ease, background 0.2s ease", height: "100%",
            }}
            // 4. Added the slight background accent change on hover + kept the scale effect
            onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-4px) scale(1.02)";
                e.currentTarget.style.borderColor = "var(--border-mid)";
                e.currentTarget.style.background = "var(--accent-ghost)"; 
            }}
            onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0) scale(1)";
                e.currentTarget.style.borderColor = "var(--border)";
                e.currentTarget.style.background = "var(--fg-vapor)";
            }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
                <h3 style={{ fontFamily: "var(--font-body)", fontSize: 18, fontWeight: 600, color: "var(--fg)", margin: 0 }}>
                  {comp.section}
                </h3>
                <div style={{ 
                    background: "var(--accent-ambient)", color: "var(--accent)", 
                    fontFamily: "'JetBrains Mono', monospace", fontSize: 10, fontWeight: 600,
                    padding: "4px 10px", borderRadius: 100, border: `1px solid var(--accent-glow)`
                }}>
                  {comp.totalVariants} variants
                </div>
              </div>

              <p style={{ fontFamily: "var(--font-body)", fontSize: 13, color: "var(--fg-muted)", lineHeight: 1.5, margin: "0 0 24px", flexGrow: 1 }}>
                {comp.description}
              </p>

              <div style={{ marginBottom: 24 }}>
                  <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, color: "var(--fg-faint)", marginBottom: 8, letterSpacing: "0.05em", textTransform: "uppercase" }}>
                      Includes
                  </div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                      {comp.components.map(name => (
                          <span key={name} style={{
                              fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: "var(--fg-muted)",
                              background: "var(--fg-trace)", padding: "4px 8px", borderRadius: 6, border: "1px solid var(--border)"
                          }}>
                              {name}
                          </span>
                      ))}
                  </div>
              </div>

              <div style={{ display: "flex", gap: 8, borderTop: `1px solid var(--border)`, paddingTop: 16 }}>
                {comp.tags.map(tag => (
                  <span key={tag} style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, color: "var(--fg-ghost)" }}>
                    #{tag.toUpperCase()}
                  </span>
                ))}
              </div>
              
              {comp.featured && (
                  <div style={{
                      position: "absolute", top: -50, right: -50, width: 100, height: 100,
                      background: "var(--accent)", filter: "blur(60px)", opacity: 0.15, pointerEvents: "none"
                  }} />
              )}
            </Card>
          </a>
        ))}
      </div>
    </section>
  );
}

// ─── FLOATING NEXT PROJECT BUTTON ──────────────────────────────────────────────

function NextProjectCard({ href, title, subtitle, desc, previewUrl }: { href: string; title: string; subtitle: string; desc: string; previewUrl: string }) {
  const { isLight } = useTheme();
  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsVisible(window.scrollY > 300);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const fluidEase = "cubic-bezier(0.25, 1, 0.35, 1)";

  return (
    <a
      href={href}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        position: "fixed",
        bottom: 32,
        right: 32,
        zIndex: 900,
        width: isHovered ? 300 : 180,
        height: isHovered ? 380 : 52,
        borderRadius: isHovered ? 24 : 26,
        background: isLight ? "rgba(255,255,255,0.6)" : "rgba(20,20,22,0.65)",
        backdropFilter: "blur(32px) saturate(150%)",
        WebkitBackdropFilter: "blur(32px) saturate(150%)",
        border: `1px solid ${isLight ? "rgba(0,0,0,0.08)" : "rgba(255,255,240,0.08)"}`,
        boxShadow: isLight 
          ? "0 12px 32px rgba(0,0,0,0.08), 0 2px 8px rgba(0,0,0,0.04)" 
          : "0 16px 40px rgba(0,0,0,0.4), inset 0 1px 1px rgba(255,255,255,0.05)",
        textDecoration: "none",
        transform: isVisible ? (isHovered ? "translateY(-4px)" : "translateY(0)") : "translateY(20px) scale(0.95)",
        opacity: isVisible ? 1 : 0,
        pointerEvents: isVisible ? "auto" : "none",
        transition: `all 0.6s ${fluidEase}`,
        cursor: "none",
        overflow: "hidden"
      }}
    >
      {/* ─── COLLAPSED PILL STATE ─── */}
      <div style={{
        position: "absolute", inset: 0,
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "0 16px 0 20px",
        opacity: isHovered ? 0 : 1,
        transform: isHovered ? "translateX(-16px)" : "translateX(0)",
        transition: `opacity 0.3s ease, transform 0.5s ${fluidEase}`,
        pointerEvents: "none"
      }}>
        <span style={{ fontFamily: "var(--font-body)", fontSize: 14, fontWeight: 500, color: "var(--fg)" }}>
          Next Project
        </span>
        <div style={{ 
          width: 28, height: 28, borderRadius: "50%", background: "var(--fg-trace)", 
          display: "flex", alignItems: "center", justifyContent: "center" 
        }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
        </div>
      </div>

      {/* ─── EXPANDED CARD STATE (Live Preview) ─── */}
      <div style={{
        position: "absolute", inset: 0,
        display: "flex", flexDirection: "column",
        opacity: isHovered ? 1 : 0,
        pointerEvents: isHovered ? "auto" : "none",
        transform: isHovered ? "translateY(0)" : "translateY(16px)",
        transition: `opacity 0.4s ease ${isHovered ? "0.15s" : "0s"}, transform 0.6s ${fluidEase} ${isHovered ? "0.05s" : "0s"}`,
      }}>
         {/* Live Iframe Cover */}
         <div style={{
           height: 180, width: "100%",
           position: "relative",
           overflow: "hidden",
           borderBottom: "1px solid var(--border)",
           background: "var(--bg)"
         }}>
           <iframe 
             src={previewUrl}
             title={`${title} Live Preview`}
             style={{
               position: "absolute",
               top: 0, left: 0,
               width: "400%", // Render at 4x the width (1200px)
               height: "400%", // Render at 4x the height (720px)
               transform: "scale(0.25)", // Scale it down to fit the 300x180 container
               transformOrigin: "0 0",
               pointerEvents: "none", // Prevent user from clicking inside the iframe
               border: "none"
             }}
             tabIndex={-1}
             aria-hidden="true"
           />
         </div>
         
         {/* Text Content & Footer */}
         <div style={{ padding: "16px 20px", display: "flex", flexDirection: "column", flex: 1 }}>
           <h3 style={{ fontFamily: "var(--font-body)", fontSize: 18, fontWeight: 600, color: "var(--fg)", margin: "0 0 4px 0" }}>
             {title}
           </h3>
           <p style={{ fontFamily: "var(--font-body)", fontSize: 13, color: "var(--fg-muted)", margin: "0 0 8px 0" }}>
             {subtitle}
           </p>
           <p style={{ 
             fontFamily: "var(--font-body)", fontSize: 12, color: "var(--fg-soft)", lineHeight: 1.5, margin: "0", 
             display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" 
           }}>
             {desc}
           </p>
           
           {/* Bottom Action Row */}
           <div style={{ marginTop: "auto", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--fg-faint)", textTransform: "uppercase", letterSpacing: "0.05em" }}>
                Up Next
              </div>
              <div style={{
                background: "var(--fg)", color: "var(--bg)",
                padding: "6px 10px 6px 16px", borderRadius: 99,
                display: "flex", alignItems: "center", gap: 8,
                fontFamily: "var(--font-body)", fontSize: 13, fontWeight: 600
              }}>
                View 
                <div style={{ 
                  background: "var(--bg)", color: "var(--fg)", borderRadius: "50%", 
                  width: 20, height: 20, display: "flex", alignItems: "center", justifyContent: "center" 
                }}>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                </div>
              </div>
           </div>
         </div>
      </div>
    </a>
  );
}

// ─── MAIN PAGE WRAPPER ────────────────────────────────────────────────────────

export default function DesignSystemPage() {
  const [active, setActive] = useState("overview");

  const scrollTo = useCallback((id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  }, []);

  useEffect(() => {
    const secs = ["overview","colors","typography","components"];
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id); }),
      { threshold: 0.2 } 
    );
    secs.forEach(id => { const el = document.getElementById(id); if (el) obs.observe(el); });
    return () => obs.disconnect();
  }, []);

  return (
    <div style={{ 
        position: "relative",
        zIndex: 10,
        background: "var(--bg)", 
        minHeight: "100vh", 
        color: "var(--fg)",
        width: "100%",
        overflowX: "hidden"
    }}>
      
      <SideNav active={active} scrollTo={scrollTo} />
      
      {/* ─── THE NEXT PROJECT HOVER CARD ─── */}
      <NextProjectCard 
        href="/work/RitualCaseStudy" 
        title="Ritual App" 
        subtitle="iOS UX/UI Design" 
        desc="Led the end-to-end product design supporting non-standard 24-hour cycles." 
        previewUrl="/work/RitualCaseStudy" 
      />
      
      <div style={{ 
          paddingLeft: "calc(60px + clamp(24px, 5vw, 64px))", 
          paddingRight: "clamp(24px, 5vw, 64px)",
          boxSizing: "border-box"
      }}>
        <OverviewSection />
        <div style={{ height: 1, background: "linear-gradient(90deg, transparent, var(--border) 50%, transparent)", maxWidth: 700, margin: "0 auto" }} />
        
        <ColorsSection />
        <div style={{ height: 1, background: "linear-gradient(90deg, transparent, var(--border) 50%, transparent)", maxWidth: 700, margin: "0 auto" }} />
        
        <TypographySection />
        <div style={{ height: 1, background: "linear-gradient(90deg, transparent, var(--border) 50%, transparent)", maxWidth: 700, margin: "0 auto" }} />
        
        <ComponentsSection />
      </div>
    </div>
  );
}

// ─── COMPONENT IMAGE URLS (Figma embeds) ─────────────────────────────────────
// PASTE YOUR ORIGINAL "const COMP_IMG_URLS = { ... }" STRING RIGHT BELOW THIS LINE!

const COMP_IMG_URLS: Record<string, string> = {
 };