"use client";

import React from "react";
import { useEffect, useRef, useState } from "react";
import { useTheme } from "@/context/ThemeContext";
import ArrowIcon from "@/components/ui/ArrowIcon";
import MagneticButton from "@/components/ui/MagneticButton";

// ─── CONSTANTS ────────────────────────────────────────────────────────────────
const FIGMA_PROTOTYPE_LINK = "https://www.figma.com/proto/d1RGq58ymzaaVbmvYlnJfF/Ritual?node-id=85-3372&viewport=2821%2C-6226%2C0.34&t=0TaZDARxjUPlXjCe-9&scaling=contain&content-scaling=fixed&starting-point-node-id=85%3A3372&show-proto-sidebar=1&page-id=0%3A1";
const FIGMA_FILE_LINK = "https://www.figma.com/design/d1RGq58ymzaaVbmvYlnJfF/Ritual?node-id=879-20704&t=WkqEnp2Vm1KCz878-1";

// ─── SCROLL REVEAL ────────────────────────────────────────────────────────────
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

function SectionHeader({ num, title, subtext, rightSlot }: { num: string; title: string; subtext?: React.ReactNode; rightSlot?: React.ReactNode }) {
  return (
    <div style={{ position: "relative", marginBottom: 72, zIndex: 1, display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 24, }}>
      
      {/* ── MASSIVE WATERMARK NUMBER ── */}
      <div style={{
        position: "absolute",
        top: -50,
        left: -16,
        fontFamily: "var(--font-display)",
        fontSize: "clamp(120px, 15vw, 200px)",
        fontWeight: 800,
        fontStyle: "italic",
        lineHeight: 0.8,
        color: "var(--fg)",
        opacity: 0.08, // 3% opacity for that subtle background texture
        pointerEvents: "none",
        userSelect: "none",
        zIndex: 0,
        paddingRight: "0.2em",
        whiteSpace: "nowrap"
      }}>
        {num}
      </div>
      
      {/* ── CRISP TITLE & SUBTEXT ── */}
      <div style={{ position: "relative", zIndex: 1, flex: 1 }}>
        <h2 style={{
          fontFamily: "var(--font-display)",
          fontSize: "var(--fs-h2)", 
          fontWeight: 500,
          color: "var(--accent)", 
          margin: "0 0 12px 0",
          letterSpacing: "-0.02em"
        }}>
          {title}
        </h2>
        {subtext && (
          <p style={{
            fontFamily: "var(--font-body)",
            fontSize: "var(--fs-lead)",
            color: "var(--fg-muted)",
            lineHeight: 1.6,
            margin: 0,
            maxWidth: "100%",
          }}>
            {subtext}
          </p>
        )}
      </div>

      {/* Optional Right Side Content (e.g. Prototype Button) */}
      {rightSlot && (
        <div style={{ position: "relative", zIndex: 1 }}>
          {rightSlot}
        </div>
      )}
    </div>
  );
}

function WhisperDivider() {
  return (
    <div style={{
      display: "flex", alignItems: "center", justifyContent: "center",
      padding: "12px 0",
      color: "var(--accent-glow)",
      fontSize: 18, userSelect: "none", pointerEvents: "none",
      letterSpacing: "0.3em",
    }}>✦</div>
  );
}

// ─── 1. HERO (SKEUOMORPHIC & GLASSMORPHIC) ────────────────────────────────────
function HeroSection() {
  const { isLight } = useTheme();

  return (
    <section id="intro" style={{
      height: "100vh", boxSizing: "border-box",
      display: "flex", alignItems: "center",
      padding: `var(--nav-h) 0 0`,
      position: "relative", overflow: "hidden",
      background: "var(--bg)"
    }}>
      <div style={{ position: "absolute", top: -150, right: -100, width: 800, height: 800, borderRadius: "50%", background: "radial-gradient(circle, var(--accent-ambient) 0%, transparent 70%)", pointerEvents: "none", filter: "blur(60px)" }} />
      <div style={{ position: "absolute", bottom: -100, left: -100, width: 600, height: 600, borderRadius: "50%", background: "radial-gradient(circle, var(--accent-ambient) 0%, transparent 70%)", pointerEvents: "none", filter: "blur(60px)" }} />

      <div style={{ 
        maxWidth: 1400, margin: "0 auto", width: "100%", zIndex: 1, position: "relative",
        boxSizing: "border-box",
        paddingLeft: "calc(60px + clamp(40px, 6vw, 120px))",
        paddingRight: "clamp(40px, 6vw, 120px)",
      }}>
        
        <Reveal>
          <div style={{
            display: "inline-flex", alignItems: "center", gap: 8,
            background: "var(--fg-vapor)",
            backdropFilter: "blur(20px)", WebkitBackdropFilter: "blur(20px)",
            border: `1px solid var(--border-mid)`,
            boxShadow: `var(--shadow-card)`,
            padding: "6px 16px", borderRadius: "var(--radius-pill)", marginBottom: 24,
          }}>
            <div style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--accent)", boxShadow: `0 0 8px var(--accent)` }} />
            <span style={{
              fontFamily: "var(--font-body)", fontSize: "var(--fs-micro)", fontWeight: 600,
              letterSpacing: "0.16em", textTransform: "uppercase",
              color: "var(--fg-strong)",
            }}>UX/UI Case Study · 2026</span>
          </div>
        </Reveal>

        <div style={{
          display: "grid",
          gridTemplateColumns: "1fr clamp(260px, 42vw, 520px)",
          gap: "clamp(32px, 5vw, 72px)",
          alignItems: "center",
        }}>
          <div>
            <Reveal delay={60}>
              <h1 style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(3rem, 5.5vw, 6.5rem)", 
                fontWeight: 300,
                lineHeight: 0.92, letterSpacing: "-0.035em", 
                color: "var(--fg)", margin: "0 0 12px",
                background: "linear-gradient(135deg, var(--fg) 0%, var(--fg-muted) 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}>Ritual.</h1>
              
              <h2 style={{
                fontFamily: "var(--font-display)", fontStyle: "italic",
                fontSize: "clamp(1.5rem, 2.2vw, 2.4rem)", fontWeight: 300,
                color: "var(--fg-muted)",
                margin: "0 0 28px", letterSpacing: "-0.01em",
              }}>Habit tracking, designed for real life.</h2>
            </Reveal>

            <Reveal delay={100}>
              <p style={{
                fontFamily: "var(--font-body)",
                fontSize: "clamp(0.95rem, 1.1vw, 1.15rem)",
                color: "var(--fg-strong)",
                lineHeight: 1.8, maxWidth: 600, margin: "0 0 36px",
              }}>
                Most habit apps punish users for being human — fixed midnight resets, fragile streaks, cluttered dashboards. Ritual was designed for night owls, neurodivergent users, and everyone in between.
              </p>
            </Reveal>

            <Reveal delay={140}>
              <div style={{
                display: "inline-flex", flexWrap: "wrap", alignItems: "center",
                background: "var(--fg-air)",
                backdropFilter: "blur(30px)", WebkitBackdropFilter: "blur(30px)",
                border: `1px solid var(--border-mid)`,
                borderRadius: "var(--radius-card)", padding: "16px 20px", gap: 32, marginBottom: 48,
                boxShadow: `var(--shadow-card)`,
              }}>
                {[
                  { label: "Role", value: "Solo UX/UI" },
                  { label: "Duration", value: "3 weeks" },
                  { label: "Platform", value: "iOS Mobile" },
                  { label: "Focus", value: "ADHD Access" },
                ].map((m, i) => (
                  <div key={m.label} style={{ display: "flex", alignItems: "center", gap: 32 }}>
                    <div>
                      <span style={{ display: "block", fontFamily: "var(--font-body)", fontSize: "var(--fs-micro)", letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--fg-muted)", marginBottom: 4 }}>{m.label}</span>
                      <span style={{ fontFamily: "var(--font-body)", fontSize: "var(--fs-sm)", fontWeight: 600, color: "var(--fg)" }}>{m.value}</span>
                    </div>
                    {i < 3 && <div style={{ width: 1, height: 24, background: "var(--border)" }} />}
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={180}>
              <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
                <MagneticButton href={FIGMA_PROTOTYPE_LINK}>
                  View prototype <ArrowIcon direction="ne" size={13} color="currentColor" />
                </MagneticButton>
                <MagneticButton href={FIGMA_FILE_LINK}>
                  Open Figma file <ArrowIcon direction="ne" size={13} color="currentColor" />
                </MagneticButton>
              </div>
            </Reveal>
          </div>

          <Reveal delay={80}>
            <div style={{
              display: "flex", justifyContent: "center", alignItems: "center",
              position: "relative",
              height: "clamp(320px, 72vh, 680px)",
            }}>
              <div style={{
                position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)",
                width: "70%", height: "70%", borderRadius: "50%",
                background: "radial-gradient(ellipse, var(--accent-glow) 0%, transparent 70%)",
                pointerEvents: "none", zIndex: 0, filter: "blur(40px)",
              }} />
              
              <img
                src={isLight ? "/assets/Main_screen_light.png" : "/assets/Main_screen_dark.png"}
                alt="Ritual app screens"
                style={{
                  height: "100%", width: "auto", maxWidth: "100%", objectFit: "contain",
                  position: "relative", zIndex: 1, display: "block",
                  filter: isLight ? "drop-shadow(0 32px 64px rgba(0,0,0,0.15))" : "drop-shadow(0 32px 64px rgba(0,0,0,0.6))"
                }}
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}


// ─── 2. PROBLEM STATEMENT ─────────────────────────────────────────────────────
function ProblemSection() {
  const { isLight } = useTheme();
  
  const methods = [
    {
      num: "1",
      label: "Physical / Paper",
      scenario: "You find your notebook. You look for a pen. By the time you're ready, the moment has passed.",
      friction: "This method offers no portability and no actionable data insights. Progress remains invisible, causing users to lose motivation.",
      gradient: isLight 
        ? "linear-gradient(135deg, #B3E81E 0%, #5A740F 100%)" 
        : "linear-gradient(135deg, #BDF522 0%, #5F7B11 100%)",
      glowColor: isLight ? "rgba(179,232,30,0.25)" : "rgba(189,245,34,0.2)",
    },
    {
      num: "2",
      label: "Cognitive / Mental",
      scenario: "You tell yourself you'll log it later. You don't. The day resets and the data is gone forever.",
      friction: "Human memory is highly unreliable. Intention is not enough. Lost history creates the illusion of failure.",
      gradient: isLight 
        ? "linear-gradient(135deg, #528BFF 0%, #004EEB 100%)" 
        : "linear-gradient(135deg, #528BFF 0%, #004EEB 100%)",
      glowColor: isLight ? "rgba(82,139,255,0.25)" : "rgba(82,139,255,0.2)",
    },
    {
      num: "3",
      label: "Current Digital",
      scenario: "It's 1 AM after a night shift. You open the app to log your habits — and it tells you your streak is gone.",
      friction: "Fixed midnight resets and cluttered dashboards punish users for existing outside a standard 9-to-5 rhythm.",
      gradient: isLight 
        ? "linear-gradient(135deg, #FA51A2 0%, #7D2951 100%)" 
        : "linear-gradient(135deg, #FA51A2 0%, #7D2951 100%)",
      glowColor: isLight ? "rgba(250,81,162,0.25)" : "rgba(250,81,162,0.2)",
    },
  ];

  return (
    <section id="problem" style={{ 
      padding: "100px 0", 
      position: "relative"
    }}>
      <div style={{
        position: "absolute", top: "10%", left: "15%", width: 500, height: 500, borderRadius: "50%",
        background: isLight ? "radial-gradient(circle, rgba(237,143,3,0.04) 0%, transparent 60%)" : "radial-gradient(circle, rgba(242,78,30,0.03) 0%, transparent 60%)",
        pointerEvents: "none", zIndex: 0
      }} />
      <div style={{
        position: "absolute", top: "40%", right: "10%", width: 600, height: 600, borderRadius: "50%",
        background: "radial-gradient(circle, var(--accent-ambient) 0%, transparent 60%)",
        pointerEvents: "none", zIndex: 0
      }} />

      <div style={{ 
        maxWidth: 1400, 
        margin: "0 auto",
        position: "relative", zIndex: 1,
        boxSizing: "border-box",
        paddingLeft: "calc(60px + clamp(40px, 6vw, 120px))",
        paddingRight: "clamp(40px, 6vw, 120px)",
      }}>
        <Reveal>
          <SectionHeader 
            num="01" 
            title="Problem Statement" 
            subtext={<span style={{ fontStyle: "italic" }}>✦ Three methods of habit tracking exist. All three fail for the same underlying reason.</span>} 
          />
        </Reveal>
        <div style={{ 
          display: "grid", 
          gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", 
          gap: "clamp(24px, 3vw, 40px)", 
          marginBottom: 80 
        }}>
          {methods.map((m, i) => (
            <Reveal key={m.num} delay={i * 80}>
              <div style={{
                position: "relative",
                background: "var(--fg-vapor)",
                backdropFilter: "blur(40px)",
                WebkitBackdropFilter: "blur(40px)",
                boxShadow: `var(--shadow-card)`,
                border: `1px solid var(--border-mid)`,
                borderRadius: 32,
                padding: "48px 32px 40px",
                display: "flex", flexDirection: "column",
                height: "100%", boxSizing: "border-box",
                transition: "transform 0.4s ease, box-shadow 0.4s ease",
              }}>
                <div style={{
                  width: 64, height: 64,
                  borderRadius: "28%",
                  background: m.gradient,
                  marginBottom: 32,
                  display: "flex", justifyContent: "center", alignItems: "center",
                  boxShadow: `0 8px 24px ${m.glowColor}, var(--shadow-bevel)`,
                  color: "#fff",
                  fontFamily: "var(--font-display)",
                  fontSize: 28, fontWeight: 700, fontStyle: "italic",
                  lineHeight: 1, position: "relative", zIndex: 2
                }}>
                  {m.num}
                </div>

                <h3 style={{
                  fontFamily: "var(--font-display)",
                  fontSize: 22, fontWeight: 500,
                  color: "var(--fg)",
                  margin: "0 0 16px",
                  letterSpacing: "-0.01em"
                }}>{m.label}</h3>

                <p style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "var(--fs-body)",
                  color: "var(--fg-muted)", lineHeight: 1.6,
                  margin: "0 0 32px", flex: 1,
                }}>{m.scenario}</p>

                <div style={{ height: 1, background: "var(--border)", marginBottom: 24 }} />

                <div>
                  <span style={{
                    display: "inline-block",
                    fontFamily: "var(--font-body)",
                    fontSize: "var(--fs-label)", fontWeight: 700,
                    letterSpacing: "0.15em", textTransform: "uppercase",
                    color: "var(--accent)", 
                    marginBottom: 12,
                  }}>The Friction</span>
                  <p style={{
                    fontFamily: "var(--font-body)",
                    fontSize: "var(--fs-body)",
                    color: "var(--fg)", lineHeight: 1.6, margin: 0,
                  }}>{m.friction}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120}>
          <div style={{
            position: "relative",
            padding: "80px clamp(32px, 6vw, 80px)",
            textAlign: "center",
            borderRadius: 32,
            background: "linear-gradient(180deg, var(--fg-trace) 0%, rgba(255,255,255,0) 100%)",
            borderTop: `1px solid var(--border-mid)`,
            boxShadow: "var(--shadow-card)",
            overflow: "hidden",
          }}>
            <div style={{
              position: "absolute", inset: 0, pointerEvents: "none",
              background: "radial-gradient(ellipse 60% 80% at 50% 0%, var(--accent-ambient) 0%, transparent 70%)",
            }} />

            <p style={{
              fontFamily: "var(--font-display)",
              fontSize: "var(--fs-h2)", fontWeight: 300, fontStyle: "italic",
              color: "var(--accent)",
              margin: "0 0 24px",
            }}>How might we</p>

            <p style={{
              fontFamily: "var(--font-body)", fontStyle: "normal",
              fontSize: "var(--fs-h3)", fontWeight: 300,
              color: "var(--fg)", lineHeight: 1.8,
              maxWidth: 900, margin: "0 auto",
              position: "relative",
            }}>
              Design a habit-tracking experience that <span style={{ fontWeight: 500, color: "var(--fg)" }}>prioritises behavioural resilience</span> over short-term perfection, <span style={{ fontWeight: 500, color: "var(--fg)" }}>reducing cognitive load</span> for neurodivergent users while <span style={{ fontWeight: 500, color: "var(--fg)" }}>adapting to the non-linear cycles</span> of modern life?
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}


// ─── 3. GENERATIVE RESEARCH & SYNTHESIS ───────────────────────────────────────
function ResearchSection() {
  const { isLight } = useTheme();
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  const insights = [
    {
      num: "01", title: "Rigid streaks create quit triggers",
      preview: "The 'fail once, quit forever' mentality is a direct product of fragile streak design.",
      expanded: "Users do not fail their habits; the tracking systems fail the users. Users require a resilience-based system that rewards long-term effort over perfect daily execution.",
      quotes: [
        { text: "One missed day and I feel like a failure. The app doesn't care that I was in hospital.", src: "App Store · Streaks" },
        { text: "I work night shifts. Why does my habit reset at midnight when I'm still at work?", src: "Reddit · r/habittracker" },
      ],
      gradient: isLight ? "linear-gradient(135deg, #FA51A2 0%, #7D2951 100%)" : "linear-gradient(135deg, #FA51A2 0%, #7D2951 100%)",
      glowColor: isLight ? "rgba(255,117,140,0.25)" : "rgba(224,0,90,0.25)",
    },
    {
      num: "02", title: "Back-logging is not optional",
      preview: "Life interrupts data entry. Users who can't log past dates lose their personal history.",
      expanded: "Lost history is a major source of app abandonment. A retroactive logging feature is not a 'nice to have' — it's a retention mechanism.",
      quotes: [
        { text: "Lost 8 months of data when I switched phones. That was the day I stopped tracking habits.", src: "App Store · HabitNow" },
        { text: "I need to be able to go back and fill in yesterday — life happens.", src: "Reddit · r/habittracker" },
      ],
      gradient: isLight ? "linear-gradient(135deg, #B3E81E 0%, #5A740F 100%)" : "linear-gradient(135deg, #BDF522 0%, #5F7B11 100%)",
      glowColor: isLight ? "rgba(253,160,133,0.25)" : "rgba(255,94,58,0.25)",
    },
    {
      num: "03", title: "Speed of logging is accessibility",
      preview: "For ADHD users, a slow log flow means habits never get logged. Full stop.",
      expanded: "Frictionless, minimal-tap logging is a core accessibility requirement. If the action takes more than 2 taps, the distraction window closes before the data is captured.",
      quotes: [
        { text: "Too many steps to log one habit. By the time I'm done I've already forgotten what I was tracking.", src: "App Store · Finch" },
        { text: "I need to log on the go. Three taps is already too many.", src: "Reddit · r/ADHD" },
      ],
      gradient: isLight ?   "linear-gradient(135deg, #528BFF 0%, #004EEB 100%)" : "linear-gradient(135deg, #528BFF 0%, #004EEB 100%)",
      glowColor: isLight ? "rgba(143,211,244,0.25)" : "rgba(0,198,255,0.25)",
    },
    {
      num: "04", title: "The 24-hour clock alienates real users",
      preview: "Night-shift workers and students past midnight are structurally excluded by fixed resets.",
      expanded: "User-defined day cycles are essential. The app's clock must bend to the user's actual active day — not the other way around.",
      quotes: [
        { text: "Why does my streak reset at midnight when my day doesn't end until 3 AM?", src: "Reddit · r/habittracker" },
        { text: "I work night shifts. Why does my habit reset at midnight when I'm still at work?", src: "Reddit · r/habittracker" },
      ],
      gradient: isLight ? "linear-gradient(135deg, #7B46F8 0%, #530578 100%)" : "linear-gradient(135deg, #7B46F8 0%, #530578 100%)",
      glowColor: isLight ? "rgba(161,140,209,0.25)" : "rgba(88,86,214,0.25)",
    },
    {
      num: "05", title: "Insights, not spreadsheets",
      preview: "Users want glanceable progress — monthly heatmaps and percentages, not complex dashboards.",
      expanded: "Dense data views create cognitive overload. The primary home view must surface only what the user came to do: log a habit. Insights belong in a dedicated progress tab.",
      quotes: [
        { text: "A dashboard having too many unnecessary things confuses users and I can never find my actual progress.", src: "Reddit · r/habittracker" },
        { text: "I just want to see how I did this month at a glance. Not a spreadsheet.", src: "App Store · Finch" },
      ],
      gradient: isLight ? "linear-gradient(135deg, #F79009 0%, #B54708 100%)" : "linear-gradient(135deg, #F79009 0%, #B54708 100%)",
      glowColor: isLight ? "rgba(0,242,254,0.25)" : "rgba(0,122,255,0.25)",
    },
    {
      num: "06", title: "Data safety drives retention",
      preview: "Fear of losing months of data during a device change stops users from committing.",
      expanded: "iCloud sync is not a feature — it is trust. Without visible data safety, users unconsciously avoid investing deeply in the app, limiting long-term retention.",
      quotes: [
        { text: "Lost 8 months of data when I switched phones. That was the day I stopped tracking habits.", src: "App Store · HabitNow" },
        { text: "I'd pay for the app if I knew my data was safe. Right now I don't trust it.", src: "App Store · Streaks" },
      ],
      gradient: isLight ? "linear-gradient(135deg, #F04438 0%, #B42318 100%)" : "linear-gradient(135deg, #F04438 0%, #B42318 100%)",
      glowColor: isLight ? "rgba(56,249,215,0.25)" : "rgba(50,215,75,0.25)",
    },
  ];

  return (
    <section id="research" style={{
      background: "var(--bgog)",
      borderTop: `1px solid var(--border)`, borderBottom: `1px solid var(--border)`,
      padding: "100px 0",
      position: "relative"
    }}>
      <div style={{ position: "absolute", top: "10%", left: "20%", width: 600, height: 600, borderRadius: "50%", background: "radial-gradient(circle, var(--accent-ambient) 0%, transparent 60%)", pointerEvents: "none", zIndex: 0 }} />

      <div style={{ 
        maxWidth: 1400, margin: "0 auto", position: "relative", zIndex: 1,
        boxSizing: "border-box",
        paddingLeft: "calc(60px + clamp(40px, 6vw, 120px))",
        paddingRight: "clamp(40px, 6vw, 120px)",
      }}>
        <Reveal>
          <SectionHeader 
            num="02" 
            title="Generative Research" 
            subtext="50+ reviews. Three apps. One pattern." 
          />
        </Reveal>

        <div style={{ 
          display: "grid", 
          gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", 
          gap: "clamp(24px, 3vw, 40px)", 
          /* CRITICAL: "start" stops siblings from stretching vertically when one expands */
          alignItems: "start" 
        }}>
          {insights.map((ins, i) => (
            <InsightCard 
              key={ins.num} 
              ins={ins} 
              i={i} 
              isHovered={hoveredCard === i} 
              onHoverChange={(isHovering) => setHoveredCard(isHovering ? i : null)} 
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function InsightCard({ 
  ins, i, isHovered, onHoverChange 
}: {
  ins: { num: string; title: string; preview: string; expanded: string; quotes: { text: string; src: string }[]; gradient: string; glowColor: string; };
  i: number;
  isHovered: boolean;
  onHoverChange: (isHovering: boolean) => void;
}) {
  return (
    <Reveal delay={i * 60}>
      {/* NO absolute overlays! This card is entirely in the normal document flow. 
        When it grows, it pushes the entire row taller, moving the next row down.
      */}
      <div
        onMouseEnter={() => onHoverChange(true)}
        onMouseLeave={() => onHoverChange(false)}
        style={{
          position: "relative",
          /* Ensures every collapsed card perfectly matches in height */
          minHeight: "240px", 
          background: isHovered ? "var(--fg-vapor)" : "var(--fg-air)",
          backdropFilter: "blur(40px)",
          WebkitBackdropFilter: "blur(40px)",
          border: `1px solid var(--border-mid)`,
          borderRadius: 32,
          padding: "32px",
          overflow: "hidden", 
          transition: "all 0.5s ease-in-out", /* Smooth buttery easing */
          boxShadow: isHovered 
            ? "0 20px 40px rgba(0,0,0,0.4), 0 0 0 1px var(--border-mid)" 
            : "var(--shadow-card)",
          display: "flex",
          flexDirection: "column",
          cursor: "default"
        }}
      >
        {/* BIG WATERMARK NUMBER */}
        <div style={{
          position: "absolute",
          bottom: -16,
          right: 16, 
          paddingRight: 20, 
          fontFamily: "var(--font-display)",
          fontSize: "140px",
          fontWeight: 800,
          fontStyle: "italic",
          lineHeight: 1,
          background: ins.gradient,
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          opacity: 0.12, 
          pointerEvents: "none",
          zIndex: 0,
          transition: "transform 0.5s ease-in-out, opacity 0.5s ease-in-out",
          transform: isHovered ? "scale(1.05) translateY(-5px)" : "scale(1) translateY(0)"
        }}>
          {ins.num}
        </div>

        {/* Content Wrapper */}
        <div style={{ position: "relative", zIndex: 1, display: "flex", flexDirection: "column", flex: 1 }}>
          <h4 style={{
            fontFamily: "var(--font-body)",
            fontSize: "var(--fs-lead)", fontWeight: 600,
            color: "var(--fg)", marginBottom: 12, lineHeight: 1.3, letterSpacing: "-0.01em"
          }}>
            {ins.title}
          </h4>

          <p style={{
            fontFamily: "var(--font-body)",
            fontSize: "var(--fs-body)", color: "var(--fg-muted)", lineHeight: 1.6, margin: 0
          }}>
            {ins.preview}
          </p>

          {/* Expandable Quotes via native CSS Grid.
             This cleanly pushes the height of the card down natively. 
          */}
          <div style={{ 
            display: "grid", 
            gridTemplateRows: isHovered ? "1fr" : "0fr",
            transition: "grid-template-rows 0.5s ease-in-out",
          }}>
            <div style={{ overflow: "hidden" }}>
              <div style={{ 
                display: "flex", flexDirection: "column", gap: 12,
                paddingTop: 24,
                opacity: isHovered ? 1 : 0,
                /* Text fades in slow, fades out fast to avoid crowding */
                transition: isHovered ? "opacity 0.4s ease-in-out 0.15s" : "opacity 0.2s ease-in-out 0s"
              }}>
                {ins.quotes.map((q, idx) => (
                  <div key={idx} style={{
                    background: "var(--fg-trace)",
                    border: "1px solid var(--border)",
                    borderRadius: 16, padding: "16px",
                    display: "flex", flexDirection: "column", gap: 8
                  }}>
                    <p style={{
                      fontFamily: "var(--font-display)", fontStyle: "italic",
                      fontSize: "var(--fs-body)", lineHeight: 1.5, color: "var(--fg)", margin: 0,
                    }}>
                      &ldquo;{q.text}&rdquo;
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

      </div>
    </Reveal>
  );
}

// ─── 4. HIGH-FIDELITY SOLUTIONS (CAROUSEL LAYOUT) ─────────────────────────────
function SolutionsSection() {
  const { isLight } = useTheme();
  const carouselRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const handleScroll = () => {
    if (!carouselRef.current) return;
    const scrollLeft = carouselRef.current.scrollLeft;
    const cardWidth = carouselRef.current.children[0].clientWidth;
    const newIndex = Math.round(scrollLeft / cardWidth);
    if (newIndex !== activeIndex) setActiveIndex(newIndex);
  };

  const solutions = [
    {
      screenImg: isLight ? "/assets/ResetLight.png" : "/assets/ResetDark.png",
      problemLabel: "01",
      problemText: "Apps reset at midnight — night-shift workers logging at 1 AM lose their streak, even though it's still their active day.",
      solutionTitle: "Custom day reset",
      solutionText: "Users set their own day-end time. A 3 AM log stays on the right date.",
      protoHref: "https://www.figma.com/proto/d1RGq58ymzaaVbmvYlnJfF/Ritual?node-id=702-17501&viewport=2821%2C-6226%2C0.34&t=0TaZDARxjUPlXjCe-9&scaling=contain&content-scaling=fixed&starting-point-node-id=702%3A17501&show-proto-sidebar=1&page-id=0%3A1",
    },
    {
      screenImg: isLight ? "/assets/DashboardLight.png" : "/assets/DashboardDark.png",
      problemLabel: "02",
      problemText: "No back-logging, multi-step flows losing ADHD users mid-log, cluttered dashboards burying the one task users came to do.",
      solutionTitle: "One home screen.",
      solutionText: "Week strip for retroactive logging. One-tap habit cards. Zero ads or pop-ups.",
      protoHref: "https://www.figma.com/proto/d1RGq58ymzaaVbmvYlnJfF/Ritual?node-id=168-17218&viewport=2821%2C-6226%2C0.34&t=0TaZDARxjUPlXjCe-9&scaling=contain&content-scaling=fixed&starting-point-node-id=168%3A17218&show-proto-sidebar=1&page-id=0%3A1",
    },
    {
      screenImg: isLight ? "/assets/SyncLight.png" : "/assets/SyncDark.png",
      problemLabel: "03",
      problemText: "Data stored locally. A reinstall or device switch wipes months of progress — making long-term commitment feel risky.",
      solutionTitle: "iCloud sync & safety",
      solutionText: "Habit history syncs automatically. Sync status visible in settings. Trust is a feature.",
      protoHref: "https://www.figma.com/proto/d1RGq58ymzaaVbmvYlnJfF/Ritual?node-id=879-20704&viewport=2821%2C-6226%2C0.34&t=0TaZDARxjUPlXjCe-9&scaling=contain&content-scaling=fixed&starting-point-node-id=879%3A20704&show-proto-sidebar=1&page-id=0%3A1",
    }
  ];

  return (
    <section 
      id="solutions"
      style={{
        background: "var(--bg)",
        borderTop: `1px solid var(--border)`,
        position: "relative",
        padding: "100px 0 120px",
      }}
    >
      <div style={{
        position: "absolute", top: "20%", left: "50%", transform: "translate(-50%, -50%)",
        width: "80vw", height: "60vh",
        background: "radial-gradient(ellipse, var(--accent-ambient) 0%, transparent 60%)",
        pointerEvents: "none", filter: "blur(60px)", zIndex: 0, 
      }} />

      <div style={{ 
        maxWidth: 1400, margin: "0 auto", marginBottom: 60, position: "relative", zIndex: 1,
        boxSizing: "border-box",
        paddingLeft: "calc(60px + clamp(24px, 6vw, 80px))",
        paddingRight: "clamp(24px, 6vw, 80px)",
      }}>
        <Reveal>
        <SectionHeader 
          num="03" 
          title="High-Fidelity Solutions" 
          subtext={<><strong style={{ color: "var(--fg)", fontWeight: 500 }}>The fixes.</strong> Swipe to explore the interaction design.</>}
          rightSlot={
            <MagneticButton href={"https://www.figma.com/proto/d1RGq58ymzaaVbmvYlnJfF/Ritual?node-id=85-3372&viewport=2821%2C-6226%2C0.34&t=0TaZDARxjUPlXjCe-9&scaling=contain&content-scaling=fixed&starting-point-node-id=85%3A3372&show-proto-sidebar=1&page-id=0%3A1"}>
              View full prototype <ArrowIcon direction="ne" size={13} color="currentColor" />
            </MagneticButton>
          }
        />
      </Reveal>
      </div>

      <div 
        ref={carouselRef}
        onScroll={handleScroll}
        style={{
          display: "flex",
          
          // 1. MUST be "auto" for the horizontal scroll to work
          overflowX: "auto", 
          
          scrollSnapType: "x mandatory",
          scrollBehavior: "smooth",
          gap: "clamp(24px, 4vw, 40px)",
          
          paddingLeft: "calc(60px + clamp(24px, 6vw, 80px))",
          paddingRight: "clamp(24px, 6vw, 80px)",
          
          // 2. INCREASE THIS from 24 to 80 (or 100) to give the top glow room!
          paddingTop: 80, 
          
          // 3. Keep the bottom padding high for the bottom shadow
          paddingBottom: 100, 
          
          msOverflowStyle: "none", 
          scrollbarWidth: "none",
          position: "relative", zIndex: 1,
        }}
      >
        <style>{`::-webkit-scrollbar { display: none; }`}</style>
        
        {solutions.map((sol) => (
          <SolutionCard key={sol.problemLabel} sol={sol} isLight={isLight} />
        ))}
      </div>

    </section>
  );
}

// ─── EXTRACTED CARD COMPONENT FOR HOVER STATE ──────────────────────────────────
function SolutionCard({ sol, isLight }: { sol: any; isLight: boolean }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div 
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        scrollSnapAlign: "center",
        flexShrink: 0,
        width: "clamp(320px, 65vw, 600px)",
        background: "var(--fg-vapor)",
        backdropFilter: "blur(40px)",
        WebkitBackdropFilter: "blur(40px)",
        border: `1px solid ${isHovered ? 'var(--border-mid)' : 'var(--border)'}`,
        borderRadius: 32, 
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        // The transition smoothly scales the ENTIRE card up when hovered
        transform: isHovered ? "translateY(-6px) scale(1.02)" : "translateY(0) scale(1)",
        boxShadow: isHovered ? "0 24px 48px rgba(0,0,0,0.4), 0 0 60px var(--accent-glow)" : "var(--shadow-card)",
        transition: "all 0.4s var(--ease-expo)",
        cursor: "pointer"
      }}
    >
      <a 
        href={sol.protoHref} 
        target="_blank" 
        rel="noreferrer" 
        style={{
          display: "flex", 
          flexDirection: "column", 
          height: "100%", 
          textDecoration: "none", 
          color: "inherit" 
        }}
      >
        <div style={{ 
          padding: "24px 32px", 
          borderBottom: `1px solid var(--border)`,
          display: "flex", justifyContent: "space-between", alignItems: "center", background: "var(--bg--raised)", overflow: "visible",
        }}>
          <span style={{ 
            fontFamily: "var(--font-display)", fontSize: "var(--fs-xxs)", fontWeight: 700, color: "var(--fg-muted)", fontStyle: "italic",
          }}>
            Issue {sol.problemLabel}
          </span>
        </div>

        <div style={{ 
          flex: 1, 
          minHeight: "260px", 
          display: "flex", justifyContent: "center", 
          alignItems: "center", position: "relative", 
          padding: "32px",     
          background: "var(--bg)",
        }}>
          {/* THE GLOW - Now completely static */}
          <div style={{
            position: "absolute", top: "50%", left: "50%", 
            transform: "translate(-50%, -50%)",
            width: 200, height: 200, borderRadius: "50%",
            background: "var(--bg)", 
            filter: "blur(60px)", pointerEvents: "none",
          }} />
          
          <img 
            src={sol.screenImg} 
            alt={sol.solutionTitle}
            style={{ 
              /* Hard pixel limits ensure the images stay small, crisp, and un-pixelated */
              maxHeight: "240px", 
              maxWidth: "80%", 
              objectFit: "contain",
              position: "relative", zIndex: 2,
              filter: isLight ? "drop-shadow(0 20px 40px rgba(0,0,0,0.1))" : "drop-shadow(0 20px 40px rgba(0,0,0,0.4))",
            }} 
          />
          </div>

        <div style={{ 
          padding: "32px", 
          background: "var(--bg-surface)",
          borderTop: `1px solid var(--border)`
        }}>
          <h3 style={{
            fontFamily: "var(--font-display)", 
            fontSize: "var(--fs-h3)", fontWeight: 500,
            color: "var(--fg)", margin: "0 0 16px 0"
          }}>
            {sol.solutionTitle}
          </h3>
          
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <p style={{ fontFamily: "var(--font-body)", fontSize: "var(--fs-sm)", lineHeight: 1.6, color: "var(--fg-soft)", margin: 0 }}>
              <strong style={{ color: "var(--fg-muted)" }}>The Friction:</strong> {sol.problemText}
            </p>
            <p style={{ fontFamily: "var(--font-body)", fontSize: "var(--fs-sm)", lineHeight: 1.6, color: "var(--fg-strong)", margin: 0 }}>
              <strong style={{ color: "var(--accent)" }}>The Fix:</strong> {sol.solutionText}
            </p>
          </div>
        </div>
      </a>
    </div>
  );
}

// ─── 5. TARGET USER PROFILE ───────────────────────────────────────────────────
function PersonaSection() {
  return (
    <section id="persona" style={{ 
      padding: "100px 0", 
      position: "relative",
    }}>
      <div style={{ 
        maxWidth: 1400, margin: "0 auto",
        boxSizing: "border-box",
        paddingLeft: "calc(60px + clamp(40px, 6vw, 120px))",
        paddingRight: "clamp(40px, 6vw, 120px)",
      }}>
        <Reveal>
          <SectionHeader 
            num="04" 
            title="Target User Profile" 
            subtext="Designing for Aditi — and everyone like them." 
          />
        </Reveal>

        <Reveal delay={80}>
          <div style={{ 
            background: "var(--fg-vapor)", 
            backdropFilter: "blur(40px)",
            WebkitBackdropFilter: "blur(40px)",
            boxShadow: "var(--shadow-card)",
            border: "1px solid var(--border-mid)", 
            borderRadius: 32, 
            padding: "56px clamp(32px, 6vw, 64px)",
            display: "flex", flexDirection: "column", gap: 32
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: 24, borderBottom: "1px solid var(--border)", paddingBottom: 32 }}>
              <div style={{ 
                width: 100, height: 100, borderRadius: "50%", overflow: "hidden", 
                border: "1px solid var(--border-mid)", background: "var(--fg-trace)", flexShrink: 0
              }}>
                <img src="/assets/aditisurya.jpg" alt="Profile picture of Aditi Surya" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              </div>
              <div>
                <h2 style={{ fontFamily: "var(--font-display)", fontSize: "var(--fs-h3)", color: "var(--fg)", margin: "0 0 8px 0" }}>Aditi Surya</h2>
                <h3 style={{ fontFamily: "var(--font-body)", fontSize: "var(--fs-body)", color: "var(--fg-muted)", fontWeight: 400, margin: 0 }}>20 years old, Bachelor's student.</h3>
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 40 }}>
              <div>
                <h4 style={{ fontFamily: "var(--font-body)", fontSize: "var(--fs-lead)", color: "var(--fg)", marginBottom: 16 }}>Bio</h4>
                <p style={{ fontFamily: "var(--font-body)", fontSize: "var(--fs-body)", color: "var(--fg-muted)", lineHeight: 1.6, marginBottom: 52 }}>
                  Diagnosed with inattentive ADHD; thrives on routine but struggles with executive dysfunction and "all-or-nothing" thinking. Late-night study sessions that often stretch until 3:00 AM; relies on a fast-paced commute via the metro.
                  <br /><br />
                  <em style={{ color: 'var(--fg-soft)' }}>&ldquo;I have the ambition to build better habits, but my current tools feel like they're punishing me for being human.&rdquo;</em>
                </p>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 32 }}>
                <div>
                  <h4 style={{ fontFamily: "var(--font-body)", fontSize: "var(--fs-lead)", color: "var(--fg)", marginBottom: 16 }}>
                    Goals
                    <span style={{ fontSize: 'var(--fs-sm)', fontWeight: 'normal', color: 'var(--fg-muted)', display: 'block', marginTop: '4px' }}>
                      What she needs to succeed
                    </span>
                  </h4>
                  <ul style={{ paddingLeft: 20, color: "var(--fg-muted)", fontFamily: "var(--font-body)", fontSize: "var(--fs-body)", lineHeight: 1.6, listStyleType: "disc" }}>
                    <li style={{ marginBottom: 12 }}><strong style={{ color: "var(--fg)" }}>Low-Friction Maintenance:</strong> Needs to log habits (like drinking water or 10 mins of meditation) in under 3 seconds while on the move.</li>
                    <li style={{ marginBottom: 12 }}><strong style={{ color: "var(--fg)" }}>Visual Progress (The Dopamine Hit):</strong> Needs "nifty" insights like % completion and monthly check-ins to stay motivated.</li>
                    <li><strong style={{ color: "var(--fg)" }}>A Flexible Safety Net:</strong> Needs to be able to "back-log" data if she forgot to check the app yesterday without losing her progress.</li>
                  </ul>
                </div>

                <div>
                  <h4 style={{ fontFamily: "var(--font-body)", fontSize: "var(--fs-lead)", color: "var(--fg)", marginBottom: 16 }}>
                    Frustrations
                    <span style={{ fontSize: 'var(--fs-sm)', fontWeight: 'normal', color: 'var(--fg-muted)', display: 'block', marginTop: '4px' }}>
                      What makes her quit
                    </span>
                  </h4>
                  <ul style={{ paddingLeft: 20, color: "var(--fg-muted)", fontFamily: "var(--font-body)", fontSize: "var(--fs-body)", lineHeight: 1.6, listStyleType: "disc" }}>
                    <li style={{ marginBottom: 12 }}><strong style={{ color: "var(--fg)" }}>The Midnight Reset:</strong> Her day doesn't end at 12:00 AM. When apps flip the calendar early, it ruins her mental streak and causes digital shame.</li>
                    <li style={{ marginBottom: 12 }}><strong style={{ color: "var(--fg)" }}>Feature Bloat:</strong> Cluttered dashboards and constant Premium pop-ups overwhelm her focus, making her abandon the app.</li>
                    <li><strong style={{ color: "var(--fg)" }}>Fragile Streaks:</strong> The pressure of a perfect streak is discouraging. Once a streak breaks, she feels like a failure and stops tracking altogether.</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

// ─── 6. INFORMATION ARCHITECTURE ───────────────────────────────────────────────

type IAItem = {
  name: string;
  sub?: string[];
};

type IAColumn = {
  title: string;
  subtitle?: string;
  items: IAItem[];
};

function IASection() {
  const iaData: IAColumn[] = [
    {
      title: "Onboarding",
      items: [
        { name: "Splash screen" },
        { name: "Info screens (1 + 2)" },
        { name: "Auth screen", sub: ["Apple SSO", "Google SSO", "Email"] },
        { name: "Choose theme" },
        { name: "Day reset setup" }
      ]
    },
    {
      title: "Home",
      items: [
        { name: "Week strip / date nav" },
        { name: "Habit cards (today)", sub: ["Awaiting", "Logged", "Skipped"] },
        { name: "Habit cards (past)", sub: ["Not logged", "Back filled", "Edit log"] }
      ]
    },
    {
      title: "Add Habit (FAB)",
      subtitle: "Accessible from all tabs",
      items: [
        { name: "Step 1 — Name & icon" },
        { name: "Step 2 — Goal & target" },
        { name: "Step 3 — Schedule" },
        { name: "Step 4 — Reminder & save" },
        { name: "Habit added to Home" }
      ]
    },
    {
      title: "Progress",
      items: [
        { name: "Monthly heatmap", sub: ["Week", "Month", "Year"] },
        { name: "Resilience score" },
        { name: "Habit breakdown", sub: ["Active streaks", "Consistency map", "Habit insights"] }
      ]
    },
    {
      title: "Profile / Settings",
      items: [
        { name: "Personal info" },
        { name: "Settings hub", sub: ["Notifications", "Theme", "Day reset", "Vacation mode", "Language"] },
        { name: "Help + FAQ", sub: ["FAQ", "Help & feedback", "Backup & sync"] }
      ]
    }
  ];

  return (
    <section id="ia" style={{
      background: "var(--bg)",
      borderTop: `1px solid var(--border)`,
      padding: "100px 0",
      position: "relative",
      overflow: "hidden"
    }}>
      <div style={{ 
        maxWidth: 1400, margin: "0 auto", position: "relative", zIndex: 1,
        boxSizing: "border-box",
        paddingLeft: "calc(60px + clamp(40px, 6vw, 120px))",
        paddingRight: "clamp(40px, 6vw, 120px)",
      }}>
      <Reveal>
        <SectionHeader 
          num="05" 
          title="Information Architecture" 
          subtext="For neurodivergent users, deep navigation trees cause high drop-off rates. The architecture is flattened, bringing features like the retroactive log directly to the surface." 
        />
      </Reveal>

        <Reveal delay={120}>
          {/* Outer scrollable wrapper for mobile responsiveness */}
          <div style={{ width: "100%", overflowX: "auto", paddingBottom: 40, msOverflowStyle: "none", scrollbarWidth: "none" }}>
            <style>{`::-webkit-scrollbar { display: none; }`}</style>
            
            {/* The Tree Diagram Canvas */}
            <div style={{ minWidth: 1100, display: "flex", flexDirection: "column", alignItems: "center", marginTop: 40 }}>
              
              {/* ROOT NODE: Ritual App */}
              <div style={{
                border: "1px solid var(--border-mid)",
                background: "var(--fg-trace)",
                padding: "16px 56px",
                borderRadius: 20,
                fontFamily: "var(--font-display)", fontSize: "var(--fs-lead)", fontWeight: 600,
                color: "var(--fg)",
                boxShadow: "var(--shadow-card)"
              }}>
                Ritual App
              </div>

              {/* Vertical stem down from root */}
              <div style={{ width: 1, height: 32, background: "var(--border-mid)" }} />

              {/* BRANCHING ROW */}
              <div style={{ width: "100%", position: "relative" }}>
                
                {/* Horizontal bridging line */}
                <div style={{
                  position: "absolute", top: 0,
                  left: "10%", right: "10%", 
                  height: 1, background: "var(--border-mid)"
                }} />

                {/* The 5 Columns */}
                <div style={{ display: "flex", width: "100%" }}>
                  {iaData.map((col, idx) => (
                    <div key={idx} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", padding: "0 12px" }}>
                      
                      {/* Stem and Arrow down to Header */}
                      <div style={{ width: 1, height: 24, background: "var(--border-mid)" }} />
                      <div style={{
                        width: 0, height: 0,
                        borderLeft: "5px solid transparent", borderRight: "5px solid transparent",
                        borderTop: "6px solid var(--border-mid)", marginBottom: 10
                      }} />

                      {/* COLUMN HEADER (Main Category) */}
                      <div style={{
                        width: "100%", padding: "16px 12px",
                        border: "1px solid var(--border-mid)", 
                        borderRadius: 16, 
                        background: "var(--fg-trace)", 
                        textAlign: "center",
                        fontFamily: "var(--font-body)", fontSize: "var(--fs-body)", fontWeight: 600, 
                        color: "var(--fg)",
                      }}>
                        {col.title}
                        {col.subtitle && (
                          <div style={{ fontSize: "var(--fs-xs)", color: "var(--fg-muted)", marginTop: 6, fontWeight: 400 }}>
                            {col.subtitle}
                          </div>
                        )}
                      </div>

                      {/* COLUMN ITEMS */}
                      {col.items.map((item, itemIdx) => (
                        <div key={itemIdx} style={{ display: "flex", flexDirection: "column", alignItems: "center", width: "92%" }}>
                          
                          {/* Stem and Arrow down to Item */}
                          <div style={{ width: 1, height: 20, background: "var(--border)" }} />
                          <div style={{
                            width: 0, height: 0,
                            borderLeft: "4px solid transparent", borderRight: "4px solid transparent",
                            borderTop: "5px solid var(--border)", marginBottom: 6
                          }} />

                          {/* ITEM NODE */}
                          <div style={{
                            width: "100%", padding: "14px",
                            border: `1px solid var(--border)`,
                            borderRadius: 14, 
                            background: "var(--fg-air)", 
                            textAlign: "center",
                            fontFamily: "var(--font-body)", fontSize: "var(--fs-sm)", 
                            color: "var(--fg-strong)"
                          }}>
                            {item.name}
                          </div>

                          {/* NESTED SUB-ITEMS (Boxed Elbow Tree Style) */}
                          {item.sub && (
                            <div style={{ width: "100%", display: "flex", flexDirection: "column" }}>
                              
                              {/* Gap spacer between Main Item and first Sub Item */}
                              <div style={{ height: 16, position: "relative" }}>
                                {/* Connecting stem dropping out of the main item */}
                                <div style={{ position: "absolute", left: 24, top: 0, bottom: 0, width: 1, background: "var(--border)" }} />
                              </div>

                              {/* Sub Item Rows */}
                              {item.sub.map((sub, subIdx) => {
                                const isLast = subIdx === item.sub!.length - 1;
                                return (
                                  <div key={subIdx} style={{ 
                                    display: "flex", position: "relative", 
                                    marginBottom: isLast ? 0 : 8 // 8px gap between rows
                                  }}>
                                    
                                    {/* The Stem Column (Fixed width creates perfect alignment for the boxes) */}
                                    <div style={{ width: 40, position: "relative", flexShrink: 0 }}>
                                      {/* Top half of vertical stem (always present) */}
                                      <div style={{ position: "absolute", left: 24, top: 0, bottom: "50%", width: 1, background: "var(--border)" }} />
                                      
                                      {/* Bottom half of vertical stem (bridging the 8px margin if not the last item) */}
                                      {!isLast && (
                                        <div style={{ position: "absolute", left: 24, top: "50%", bottom: -8, width: 1, background: "var(--border)" }} />
                                      )}
                                      
                                      {/* Horizontal Elbow connecting to the box */}
                                      <div style={{ position: "absolute", left: 24, right: 0, top: "50%", height: 1, background: "var(--border)" }} />
                                    </div>
                                    
                                    {/* SUB-ITEM BOX */}
                                    <div style={{
                                      flex: 1,
                                      padding: "10px 14px",
                                      border: "1px solid var(--border)",
                                      borderRadius: 12, 
                                      background: "var(--fg-vapor)", // Given a faint background color!
                                      fontFamily: "var(--font-body)", fontSize: "var(--fs-xs)", 
                                      color: "var(--fg-muted)",
                                      textAlign: "left"
                                    }}>
                                      {sub}
                                    </div>
                                    
                                  </div>
                                );
                              })}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}


// ─── 4. USER FLOW: ONBOARDING ──────────────────────────────────────────────────

function UserFlowSection() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  
  const [dims, setDims] = useState({ w: 500, h: 700 });
  const [scale, setScale] = useState(0.5); 
  
  const containerRef = useRef<HTMLDivElement>(null);
  const diagramRef = useRef<HTMLDivElement>(null);

  // Square lens configuration
  const LENS_SIZE = 550; // Increased size to make the square highly readable
  const LENS_HALF = LENS_SIZE / 2;

  // Use ResizeObserver to guarantee perfect scaling 
  useEffect(() => {
    const container = containerRef.current;
    const diagram = diagramRef.current;
    if (!container || !diagram) return;

    const updateLayout = () => {
      const cHeight = container.offsetHeight;
      const cWidth = container.offsetWidth;
      setDims({ w: cWidth, h: cHeight });

      const dHeight = diagram.offsetHeight;
      
      if (dHeight > 0 && cHeight > 0) {
        const calculatedScale = (cHeight - 48) / dHeight;
        setScale(calculatedScale);
      }
    };

    const resizeObserver = new ResizeObserver(() => {
      updateLayout();
    });

    resizeObserver.observe(container);
    resizeObserver.observe(diagram);

    updateLayout();

    return () => resizeObserver.disconnect();
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    });
  };

  return (
    <section id="flow" style={{ 
      padding: "80px 0", 
      position: "relative",
      background: "var(--bgog)",
      overflow: "hidden" // This keeps the lens from breaking the whole page, while letting it overlap the inner columns
    }}>
      {/* Background ambient glow */}
      <div style={{
        position: "absolute", top: "20%", left: "50%", transform: "translateX(-50%)",
        width: 800, height: 800, borderRadius: "50%",
        background: "radial-gradient(ellipse, var(--accent-ambient) 0%, transparent 60%)",
        pointerEvents: "none", zIndex: 0
      }} />

      {/* Split Screen Container */}
      <div style={{ 
        position: "relative", 
        zIndex: 1, 
        display: "flex", 
        gap: "64px", 
        maxWidth: 1400, 
        margin: "0 auto", 
        height: "640px", 
        alignItems: "stretch",
        boxSizing: "border-box",
        paddingLeft: "calc(60px + clamp(40px, 6vw, 120px))",
        paddingRight: "clamp(40px, 6vw, 120px)",
      }}>
        
        {/* LEFT COLUMN: Static Text */}
        <div style={{ flex: 1, textAlign: "left", position: "relative", zIndex: 5 }}>
          <Reveal>
            {/* Assuming SectionHeader is imported */}
            <SectionHeader 
              num="06" 
              title="User Flow" 
              subtext="Onboarding: The path from app launch to capturing the user's first habit, minimized friction while gathering essential personalization data." 
            />
          </Reveal>
        </div>

        {/* RIGHT COLUMN: Interactive Diagram */}
        <div 
          ref={containerRef}
          onMouseMove={handleMouseMove}
          onMouseEnter={() => setIsHovering(true)}
          onMouseLeave={() => setIsHovering(false)}
          style={{ 
            flex: 1, 
            height: "100%", 
            position: "relative",
            border: "1px solid var(--border-mid)", 
            borderRadius: 24, 
            background: "var(--bg)", 
            boxShadow: "var(--shadow-card)",
            cursor: "crosshair",
            // REMOVED: overflow: "hidden" - This is what allows the lens to break out of the box!
            zIndex: 10
          }}
        >
          {/* Base Diagram (Dynamically Scaled Down to fit height) */}
          <div style={{ 
            transform: `translateY(24px) scale(${scale})`, 
            transformOrigin: "top center", 
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            pointerEvents: "none" 
          }}>
            <div ref={diagramRef}>
              <DiagramContent />
            </div>
          </div>

          {/* Magnifying Lens (Only renders when hovering) */}
          {isHovering && (
            <div style={{
              position: "absolute",
              top: mousePos.y - LENS_HALF,
              left: mousePos.x - LENS_HALF,
              width: LENS_SIZE,
              height: LENS_SIZE, // Square proportions
              borderRadius: "24px",
              overflow: "hidden", // We DO want the lens itself to clip its inner contents
              pointerEvents: "none", 
              background: "var(--bgog)", 
              backdropFilter: "blur(12px)",
              WebkitBackdropFilter: "blur(12px)",
              border: "1px solid rgba(255, 255, 255, 0.15)",
              boxShadow: "0 16px 40px rgba(0,0,0,0.5), inset 0 0 20px rgba(255,255,255,0.05)",
              // Ensures the lens renders above the left-column text if it overlaps
              zIndex: 20 
            }}>
              {/* Inner Diagram (100% Scale, translated to counteract mouse position) */}
              <div style={{
                position: "absolute",
                left: LENS_HALF - ((dims.w / 2) + (mousePos.x - (dims.w / 2)) / scale),
                top: LENS_HALF - ((mousePos.y - 24) / scale),
                width: dims.w 
              }}>
                 <DiagramContent />
              </div>
            </div>
          )}
        </div>

      </div>
    </section>
  );
}

// ─── EXTRACTED DIAGRAM CONTENT ────────────────────────────────────────────────

function DiagramContent() {
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", width: "100%" }}>
      {/* 1. App Launch */}
      <Reveal delay={0}>
        <div style={{
          padding: "16px 56px", borderRadius: 20,
          border: "1px solid var(--border-mid)", background: "var(--fg-trace)",
          fontFamily: "var(--font-display)", fontSize: "var(--fs-lead)", fontWeight: 600, color: "var(--fg)",
          boxShadow: "var(--shadow-card)"
        }}>
          🚀 App Launch
        </div>
      </Reveal>

      <Reveal delay={5}><FlowArrow /></Reveal>

      {/* 2. Splash Screen */}
      <Reveal delay={10}>
        <div style={{
          width: "100%", maxWidth: 420, padding: "14px",
          border: "1px solid var(--border)", borderRadius: 14, background: "var(--fg-air)",
          textAlign: "center", fontFamily: "var(--font-body)"
        }}>
          <div style={{ fontSize: "var(--fs-sm)", color: "var(--fg-strong)", fontWeight: 600, marginBottom: 4 }}>Splash screen & Info</div>
          <div style={{ fontSize: "var(--fs-xs)", color: "var(--fg-muted)" }}>Auto-advances through core value props.</div>
        </div>
      </Reveal>

      <Reveal delay={15}><FlowArrow /></Reveal>

      {/* 3. Authentication */}
      <Reveal delay={20}>
        <div style={{
          width: "100%", maxWidth: 1000, padding: "16px",
          border: "1px solid var(--border-mid)", borderRadius: 16, background: "var(--fg-trace)",
          display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", fontFamily: "var(--font-body)"
        }}>
          <div style={{ fontSize: "var(--fs-body)", color: "var(--fg)", fontWeight: 600, marginBottom: 16 }}>
            Authentication
          </div>
          
          <div style={{ display: "flex", gap: 12, width: "400px" }}>
            {['Apple SSO', 'Google SSO', 'Email'].map(label => (
              <div key={label} style={{
                flex: 1, padding: "10px 0",
                border: "1px solid var(--border)", borderRadius: 12, background: "var(--fg-vapor)",
                fontSize: "var(--fs-xs)", color: "var(--fg-muted)"
              }}>
                {label}
              </div>
            ))}
          </div>
        </div>
      </Reveal>

      <Reveal delay={25}><FlowArrow /></Reveal>

      {/* 4. Choose Theme */}
      <Reveal delay={30}>
        <div style={{
          width: "100%", maxWidth: 420, padding: "14px",
          border: "1px solid var(--border)", borderRadius: 14, background: "var(--fg-air)",
          textAlign: "center", fontFamily: "var(--font-body)"
        }}>
          <div style={{ fontSize: "var(--fs-sm)", color: "var(--fg-strong)", fontWeight: 600, marginBottom: 4 }}>Choose theme</div>
          <div style={{ fontSize: "var(--fs-xs)", color: "var(--fg-muted)" }}>Light, Dark, or System default selected.</div>
        </div>
      </Reveal>

      <Reveal delay={35}><FlowArrow /></Reveal>

      {/* 5. Day reset setup */}
      <Reveal delay={40}>
        <div style={{
          width: "100%", maxWidth: 420, padding: "16px",
          border: "1px solid var(--border-mid)", borderRadius: 16, background: "var(--fg-trace)",
          display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", fontFamily: "var(--font-body)"
        }}>
          <div style={{ fontSize: "var(--fs-body)", color: "var(--fg)", fontWeight: 600, marginBottom: 4 }}>
            Day reset setup
          </div>
          <div style={{ fontSize: "var(--fs-xs)", color: "var(--fg-muted)", marginBottom: 16 }}>
            User sets their custom daily reset time.
          </div>
          
          <div style={{ display: "flex", gap: 12, width: "100%" }}>
            <div style={{
              flex: 1, padding: "10px 0",
              border: "1px dashed var(--border)", borderRadius: 12, background: "transparent",
              fontSize: "var(--fs-xs)", color: "var(--fg-muted)"
            }}>
              Skip
            </div>
            <div style={{
              flex: 1, padding: "10px 0",
              border: "1px solid var(--border-mid)", borderRadius: 12, background: "var(--fg-air)",
              fontSize: "var(--fs-xs)", color: "var(--fg-strong)", fontWeight: 600
            }}>
              Save
            </div>
          </div>
        </div>
      </Reveal>

      <Reveal delay={45}><FlowArrow /></Reveal>

      {/* 6. Home screen */}
      <Reveal delay={50}>
        <div style={{
          width: "100%", maxWidth: 420, padding: "14px",
          border: "1px solid var(--border)", borderRadius: 14, background: "var(--fg-air)",
          textAlign: "center", fontFamily: "var(--font-body)"
        }}>
          <div style={{ fontSize: "var(--fs-sm)", color: "var(--fg-strong)", fontWeight: 600, marginBottom: 4 }}>Home screen</div>
          <div style={{ fontSize: "var(--fs-xs)", color: "var(--fg-muted)" }}>Empty state encourages tapping the + FAB.</div>
        </div>
      </Reveal>

      <Reveal delay={55}><FlowArrow /></Reveal>

      {/* 7. Add Habit Flow */}
      <Reveal delay={60}>
        <div style={{
          width: "100%", maxWidth: 420, padding: "14px",
          border: "1px solid var(--border)", borderRadius: 14, background: "var(--fg-air)",
          textAlign: "center", fontFamily: "var(--font-body)"
        }}>
          <div style={{ fontSize: "var(--fs-sm)", color: "var(--fg-strong)", fontWeight: 600, marginBottom: 4 }}>Add Habit Flow</div>
          <div style={{ fontSize: "var(--fs-xs)", color: "var(--fg-muted)" }}>Name/Icon → Goal → Schedule → Reminder.</div>
        </div>
      </Reveal>

      <Reveal delay={65}><FlowArrow /></Reveal>

      {/* 8. End Node */}
      <Reveal delay={70}>
        <div style={{
          padding: "16px 48px", borderRadius: 20,
          border: "1px solid var(--accent)", background: "var(--accent-ambient)",
          fontFamily: "var(--font-display)", fontSize: "var(--fs-body)", fontWeight: 600, color: "var(--accent)",
          boxShadow: "0 8px 24px var(--accent-glow)"
        }}>
          ✨ First Habit Logged
        </div>
      </Reveal>
    </div>
  );
}

// ─── HELPER COMPONENT FOR FLOW DIAGRAM ────────────────────────────────────────

function FlowArrow() {
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
      <div style={{ width: 1, height: 24, background: "var(--border-mid)" }} />
      <div style={{
        width: 0, height: 0,
        borderLeft: "5px solid transparent", borderRight: "5px solid transparent",
        borderTop: "6px solid var(--border-mid)", marginBottom: 8
      }} />
    </div>
  );
}


// ─── 5. TASK FLOWS ─────────────────────────────────────────────────────────────
function TaskFlowSection() {
  const [activeTab, setActiveTab] = useState("log");

  const tabs = [
    { id: "log", label: "Log a Habit" },
    { id: "add", label: "Add New Habit" },
    { id: "retro", label: "Retroactive Log" }
  ];

  return (
    <section id="tasks" style={{ 
      padding: "100px 0", 
      position: "relative",
      borderTop: `1px solid var(--border)`,
      borderBottom: `1px solid var(--border)`,
    }}>
      <div style={{ 
        maxWidth: 1400, margin: "0 auto",
        boxSizing: "border-box",
        paddingLeft: "calc(60px + clamp(40px, 6vw, 120px))",
        paddingRight: "clamp(40px, 6vw, 120px)",
      }}>
        <div style={{ textAlign: "left", marginBottom: 48 }}>
        <Reveal>
          <SectionHeader 
            num="07" 
            title="Task Flows" 
            subtext="Core interactions mapped, step-by-step logic for the app's most frequent actions." 
          />
        </Reveal>
        </div>

        <Reveal delay={100}>
          <div style={{ display: "flex", justifyContent: "center", marginBottom: 40 }}>
            <div style={{
              display: "flex", gap: 4, padding: 6,
              background: "var(--fg-trace)",
              borderRadius: "var(--radius-pill)",
              border: `1px solid var(--border)`,
              boxShadow: "inset 0 2px 4px var(--fg-vapor)"
            }}>
              {tabs.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    style={{
                      padding: "10px 24px",
                      borderRadius: "var(--radius-pill)",
                      border: "none",
                      cursor: "pointer",
                      fontFamily: "var(--font-body)", fontSize: "var(--fs-sm)", fontWeight: isActive ? 600 : 500,
                      color: isActive ? "var(--bg)" : "var(--fg-muted)",
                      background: isActive ? "var(--accent)" : "transparent",
                      transition: "all 0.3s var(--ease-expo)",
                      boxShadow: isActive ? "0 4px 12px var(--accent-glow), inset 0 -2px 4px var(--fg-trace)" : "none"
                    }}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        <Reveal delay={150}>
          <div style={{
            background: "var(--bg)",
            borderRadius: 32,
            padding: "64px 24px",
            border: `1px solid var(--border)`,
            boxShadow: `0 12px 32px var(--fg-vapor)`,
            minHeight: 600,
            position: "relative",
            overflow: "hidden",
            display: "flex", justifyContent: "center"
          }}>
            
            <div style={{
              display: "flex", flexDirection: "column", gap: 16, width: "100%", maxWidth: 600,
              animation: "fade-in 0.4s ease-out forwards"
            }}>
              <style>{`
                @keyframes fade-in {
                  from { opacity: 0; transform: translateY(10px); }
                  to { opacity: 1; transform: translateY(0); }
                }
              `}</style>
              
              {activeTab === "log" && <LogHabitSequence />}
              {activeTab === "add" && <AddHabitSequence />}
              {activeTab === "retro" && <RetroFlowSequence />}
              
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function LogHabitSequence() {
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", width: "100%" }}>
      <DiagramPill icon="📱" label="Home Screen" />
      <DiagramArrow label="Tap habit card" />
      <DiagramNode title="Habit card expands" sub="Shows status: Awaiting. Reveals logging controls based on habit type." />
      
      <div style={{ width: 1, height: 24, background: "var(--border-mid)" }} />
      
      {/* Branching Logic */}
      <div style={{ width: "1000px", maxWidth: 1000, display: "flex", flexDirection: "column", alignItems: "center" }}>
        <div style={{ position: "relative", width: "50%", height: 1, background: "var(--border-mid)" }} />
        <div style={{ display: "flex", width: "100%", justifyContent: "space-around" }}>
          
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", width: "100%" }}>
            <div style={{ width: 1, height: 16, background: "var(--border-mid)" }} />
            <div style={{ width: 0, height: 0, borderLeft: "5px solid transparent", borderRight: "5px solid transparent", borderTop: "6px solid var(--border-mid)", marginBottom: 12 }} />
            <div style={{ fontFamily: "var(--font-body)", fontSize: "var(--fs-label)", color: "var(--fg-muted)", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 8 }}>Binary Habit</div>
            <DiagramNode title="Toggle Circle" sub="1 tap to complete." small />
            <div style={{ width: 1, height: 24, background: "var(--border-mid)", marginTop: 12 }} />
          </div>

          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", width: "100%" }}>
            <div style={{ width: 1, height: 16, background: "var(--border-mid)" }} />
            <div style={{ width: 0, height: 0, borderLeft: "5px solid transparent", borderRight: "5px solid transparent", borderTop: "6px solid var(--border-mid)", marginBottom: 12 }} />
            <div style={{ fontFamily: "var(--font-body)", fontSize: "var(--fs-label)", color: "var(--fg-muted)", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 8 }}>Measurable Habit</div>
            <DiagramNode title="+ / - Stepper" sub="Tap or type specific value." small />
            <div style={{ width: 1, height: 24, background: "var(--border-mid)", marginTop: 12 }} />
          </div>

        </div>
        <div style={{ position: "relative", width: "50%", height: 1, background: "var(--border-mid)" }} />
      </div>

      <DiagramArrow label="Tap 'Log' CTA" />
      <DiagramNode title="Card collapses" sub="Badge updates to 'Logged'. Checkmark animates." />
      <DiagramArrow />
      <DiagramPill icon="✅" label="Habit Logged" highlight />
    </div>
  );
}

function AddHabitSequence() {
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", width: "100%" }}>
      <DiagramPill icon="➕" label="Tap FAB" />
      <DiagramArrow />
      <DiagramNode title="Step 1: Name & Icon" sub="'Next' disabled until name is entered to prevent empty data." />
      <DiagramArrow label="Tap Next" />
      <DiagramNode title="Step 2: Goal & Target" sub="Pick duration (1wk, 1mo, etc.) and measurable unit." />
      <DiagramArrow label="Tap Next" />
      <DiagramNode title="Step 3: Schedule" sub="Every day (default) or Custom selection." />
      <DiagramArrow label="Tap Next" />
      <DiagramNode title="Step 4: Reminder" sub="Toggle notifications. 'Save' becomes active." />
      <DiagramArrow label="Tap Save" />
      <DiagramPill icon="✨" label="Habit Added" highlight />
    </div>
  );
}

function RetroFlowSequence() {
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", width: "100%" }}>
      <DiagramPill icon="🗓️" label="Week Strip" />
      <DiagramArrow label="Tap a past date" />
      <DiagramNode title="Past View Active" sub="Habit list updates to show the state of habits for that specific date." />
      
      <div style={{ width: 1, height: 24, background: "var(--border-mid)" }} />
      
      {/* Branching Logic */}
      <div style={{ width: "100%", maxWidth: 460, display: "flex", flexDirection: "column", alignItems: "center" }}>
        <div style={{ position: "relative", width: "50%", height: 1, background: "var(--border-mid)" }} />
        <div style={{ display: "flex", width: "100%", justifyContent: "space-around" }}>
          
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", width: "45%" }}>
            <div style={{ width: 1, height: 16, background: "var(--border-mid)" }} />
            <div style={{ width: 0, height: 0, borderLeft: "5px solid transparent", borderRight: "5px solid transparent", borderTop: "6px solid var(--border-mid)", marginBottom: 12 }} />
            <div style={{ fontFamily: "var(--font-body)", fontSize: "var(--fs-label)", color: "var(--fg-muted)", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 8 }}>Not Logged</div>
            <DiagramNode title="Tap 'Fill In' CTA" small />
            <div style={{ width: 1, height: 24, background: "var(--border-mid)", marginTop: 12 }} />
          </div>

          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", width: "45%" }}>
            <div style={{ width: 1, height: 16, background: "var(--border-mid)" }} />
            <div style={{ width: 0, height: 0, borderLeft: "5px solid transparent", borderRight: "5px solid transparent", borderTop: "6px solid var(--border-mid)", marginBottom: 12 }} />
            <div style={{ fontFamily: "var(--font-body)", fontSize: "var(--fs-label)", color: "var(--fg-muted)", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 8 }}>Already Logged</div>
            <DiagramNode title="Tap Habit Card" small />
            <div style={{ width: 1, height: 24, background: "var(--border-mid)", marginTop: 12 }} />
          </div>

        </div>
        <div style={{ position: "relative", width: "50%", height: 1, background: "var(--border-mid)" }} />
      </div>

      <DiagramArrow label="Opens Edit Overlay" />
      <DiagramNode title="Update Values" sub="Adjust metrics. View date context (e.g., 'Tuesday, May 5')." />
      <DiagramArrow label="Tap Save" />
      <DiagramPill icon="🔄" label="Data Back-filled" highlight />
    </div>
  );
}

// ─── HELPER COMPONENTS FOR DIAGRAM ────────────────────────────────────────────

function DiagramPill({ icon, label, highlight = false }: { icon: string; label: string; highlight?: boolean }) {
  return (
    <div style={{
      padding: "14px 40px", borderRadius: 999,
      border: `1px solid ${highlight ? 'var(--accent)' : 'var(--border-mid)'}`, 
      background: highlight ? "var(--accent-ambient)" : "var(--fg-trace)",
      fontFamily: "var(--font-display)", fontSize: "var(--fs-sm)", fontWeight: 600, 
      color: highlight ? "var(--accent)" : "var(--fg)",
      boxShadow: highlight ? "0 8px 24px var(--accent-glow)" : "var(--shadow-card)",
      display: "flex", alignItems: "center", gap: 12, margin: "0 auto"
    }}>
      <span style={{ fontSize: 20 }}>{icon}</span>
      <span>{label}</span>
    </div>
  );
}

function DiagramNode({ title, sub, small = false }: { title: string; sub?: string; small?: boolean }) {
  return (
    <div style={{
      width: "fit-content", /* FIX: Hugs the content perfectly in one line! */
      maxWidth: "90%", /* Prevents it from breaking the layout on narrow mobile screens */
      padding: small ? "12px 20px" : "16px 32px", /* Slightly wider padding to balance the single line */
      border: "1px solid var(--border)", 
      borderRadius: 14, 
      background: "var(--fg-air)",
      textAlign: "center", 
      margin: "0 auto",
      boxShadow: "0 4px 12px var(--fg-vapor)"
    }}>
      <div style={{ 
        fontFamily: "var(--font-body)", 
        fontSize: small ? "var(--fs-xs)" : "var(--fs-sm)", 
        color: "var(--fg-strong)", 
        fontWeight: 600, 
        marginBottom: sub ? 6 : 0 
      }}>
        {title}
      </div>
      {sub && (
        <div style={{ 
          fontFamily: "var(--font-body)", 
          fontSize: "var(--fs-xs)", 
          color: "var(--fg-muted)", 
          lineHeight: 1.5 
        }}>
          {sub}
        </div>
      )}
    </div>
  );
}

function DiagramArrow({ label }: { label?: string }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", margin: "4px 0" }}>
      {label && (
        <div style={{ 
          fontFamily: "var(--font-body)", fontSize: "var(--fs-label)", color: "var(--fg-muted)", 
          fontWeight: 500, marginBottom: 4, background: "var(--bg-surface)", padding: "2px 8px", 
          borderRadius: 4, border: "1px solid var(--border)"
        }}>
          {label}
        </div>
      )}
      <div style={{ width: 1, height: label ? 16 : 24, background: "var(--border-mid)" }} />
      <div style={{
        width: 0, height: 0,
        borderLeft: "5px solid transparent", borderRight: "5px solid transparent",
        borderTop: "6px solid var(--border-mid)", marginBottom: 4
      }} />
    </div>
  );
}


// ─── 7. REFLECTION ────────────────────────────────────────────────────────────
function ReflectionSection() {
  const { isLight } = useTheme();

  const reflections = [
    {
      title: "What worked",
      icon: "🎯",
      gradient: isLight ? "linear-gradient(135deg, #B3E81E 0%, #5A740F 100%)" : "linear-gradient(135deg, #BDF522 0%, #5F7B11 100%)",
      glowColor: isLight ? "rgba(179,232,30,0.25)" : "rgba(189,245,34,0.2)",
      dotColor: isLight ? "#B3E81E" : "#BDF522",
      items: [
        "Starting with 50+ reviews before sketching forced research-backed decisions.",
        "The minimum-tap target (≤2 taps) acted as a ruthless forcing function.",
        "Separating quantity vs time habits early kept the UI clean.",
        "The custom day reset proved to be the highest-signal differentiator."
      ]
    },
    {
      title: "What I'd do differently",
      icon: "🧭",
      gradient: isLight ? "linear-gradient(135deg, #528BFF 0%, #004EEB 100%)" : "linear-gradient(135deg, #528BFF 0%, #004EEB 100%)",
      glowColor: isLight ? "rgba(82,139,255,0.25)" : "rgba(82,139,255,0.2)",
      dotColor: isLight ? "#528BFF" : "#528BFF",
      items: [
        "Conduct moderated sessions with ADHD users — Reddit is valuable, but second-hand.",
        "Test the resilience score math with live user data before finalizing UI.",
        "Build the lock-screen widget earlier; it was theorized but never prototyped.",
        "Design specifically for returning users with deeply established habits."
      ]
    },
    {
      title: "What's next",
      icon: "🚀",
      gradient: isLight ? "linear-gradient(135deg, #FA51A2 0%, #7D2951 100%)" : "linear-gradient(135deg, #FA51A2 0%, #7D2951 100%)",
      glowColor: isLight ? "rgba(250,81,162,0.25)" : "rgba(250,81,162,0.2)",
      dotColor: isLight ? "#FA51A2" : "#FA51A2",
      items: [
        "Interactive Lock-screen widget for the true 1-tap logging experience.",
        "Vacation Mode: pause tracking without breaking the algorithm's context.",
        "Habit Archive for managing seasonal or dormant goals.",
        "A/B testing the Resilience Score vs. standard streaks for retention rates."
      ]
    }
  ];

  return (
    <section id="reflection" style={{ 
      padding: "120px 0", 
      position: "relative" 
    }}>
      <div style={{
        position: "absolute", top: "30%", left: "50%", transform: "translate(-50%, -50%)",
        width: "100%", height: 600,
        background: "radial-gradient(ellipse at center, var(--accent-ambient) 0%, transparent 70%)",
        pointerEvents: "none", zIndex: 0
      }} />

      <div style={{ 
        position: "relative", zIndex: 1,
        maxWidth: 1400, margin: "0 auto",
        boxSizing: "border-box",
        paddingLeft: "calc(60px + clamp(40px, 6vw, 120px))",
        paddingRight: "clamp(40px, 6vw, 120px)",
      }}>
      <Reveal>
        <SectionHeader 
          num="08" 
          title="Reflection" 
          subtext="What I learned & what comes next." 
        />
      </Reveal>

        <div style={{ 
          display: "grid", 
          gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", 
          gap: "clamp(32px, 4vw, 48px)", 
          marginBottom: 80 
        }}>
          {reflections.map((block, i) => (
            <ReflectionCard key={block.title} block={block} index={i} />
          ))}
        </div>

      </div>
    </section>
  );
}


type ReflectionBlock = {
  title: string;
  icon: string;
  gradient: string;
  glowColor: string;
  dotColor: string;
  items: string[];
};
function ReflectionCard({ block, index }: { block: ReflectionBlock; index: number }) {
  return (
    <Reveal delay={index * 100}>
      <div style={{
        background: "var(--fg-vapor)",
        backdropFilter: "blur(30px)",
        WebkitBackdropFilter: "blur(30px)",
        borderRadius: 24,
        padding: "48px 32px 32px",
        border: `1px solid var(--border-mid)`,
        boxShadow: `var(--shadow-card)`,
        position: "relative",
        height: "100%", boxSizing: "border-box",
        marginTop: 32 
      }}>
        <div style={{
          position: "absolute",
          top: -32, left: 32,
          width: 64, height: 64,
          borderRadius: "28%",
          background: block.gradient,
          display: "flex", justifyContent: "center", alignItems: "center",
          fontSize: 28,
          boxShadow: `0 0 40px ${block.glowColor}, var(--shadow-card), var(--shadow-bevel)`,
        }}>
          {block.icon}
        </div>

        <h3 style={{ 
          fontFamily: "var(--font-body)", fontSize: "var(--fs-lead)", fontWeight: 600, 
          color: "var(--fg)", marginBottom: 24, letterSpacing: "-0.01em" 
        }}>
          {block.title}
        </h3>

        <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 16 }}>
          {block.items.map((item, idx) => (
            <li key={idx} style={{ display: "flex", alignItems: "flex-start", gap: 14 }}>
              <div style={{
                flexShrink: 0, width: 8, height: 8, borderRadius: "50%",
                background: block.dotColor, marginTop: 7,
                boxShadow: `0 0 12px ${block.dotColor}`
              }} />
              <span style={{ 
                fontFamily: "var(--font-body)", fontSize: "var(--fs-body)", 
                color: "var(--fg-muted)", lineHeight: 1.6 
              }}>
                {item}
              </span>
            </li>
          ))}
        </ul>
        
      </div>
    </Reveal>
  );
}

// ─── VERTICAL 90-DEGREE SLIM SIDE NAVIGATION ──────────────────────────────────

function SideNav({ active, scrollTo }: { active: string; scrollTo: (id: string) => void }) {
  const sections = [
    { id: "intro", label: "Intro" },
    { id: "problem", label: "Problem" },
    { id: "research", label: "Research" },
    { id: "solutions", label: "Solutions" },
    { id: "persona", label: "Persona" },
    { id: "ia", label: "IA" },
    { id: "flow", label: "Flow" },
    { id: "tasks", label: "Tasks" },
    { id: "reflection", label: "Reflection" }
  ];
  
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
      padding: "32px 0", gap: 20, // Tightened gap slightly to fit all 9 items
    }}>
      
      {/* ─── SCROLL PROGRESS BAR ─── */}
      <div style={{
        position: "absolute",
        top: 0, right: -1, bottom: 0,
        width: 2, zIndex: 10,
      }}>
        <div 
          ref={progressRef}
          style={{
            width: "100%", height: "0%", 
            background: "var(--accent)",
            boxShadow: "0 0 8px var(--accent-glow)"
          }} 
        />
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 20, position: 'relative' }}>
          {sections.map(({ id, label }) => {
            const isActive = active === id;
            return (
              <button key={id} onClick={() => scrollTo(id)} style={{
                fontFamily: "var(--font-body)",
                fontSize: 12,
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
                {label}
              </button>
            )
          })}
      </div>
    </nav>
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

// ─── MAIN ─────────────────────────────────────────────────────────────────────
export default function RitualCaseStudy() {
  const [active, setActive] = useState("intro");
  
  const scrollTo = React.useCallback((id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  }, []);

  useEffect(() => {
    // The "narrow trigger band" observer
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 }
    );

    // List of all section IDs mapped in the SideNav
    const sections = [
      "intro", "problem", "research", "solutions", 
      "persona", "ia", "flow", "tasks", "reflection"
    ];

    // Attach the observer to each section
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    // Cleanup on unmount
    return () => observer.disconnect();
  }, []);

  return (
    <div style={{ 
        position: "relative", zIndex: 10, background: "var(--bg)", 
        minHeight: "100vh", color: "var(--fg)", width: "100%",
        overflowX: "hidden", cursor: "none"
    }}>
      <SideNav active={active} scrollTo={scrollTo} />
      
      {/* ─── THE NEXT PROJECT HOVER CARD ─── */}
      <NextProjectCard 
        href="/work/design-system" 
        title="Design System" 
        subtitle="Component Architecture" 
        desc="Built a scalable, token-based design system from scratch to ensure visual consistency." 
        previewUrl="/work/design-system" 
      />

      {/* NO padding here. Let the sections stretch 100vw! */}
      <div style={{ width: "100%" }}>
        <HeroSection />
        <ProblemSection />
        <ResearchSection />
        <SolutionsSection />
        <PersonaSection />
        <IASection />
        <UserFlowSection/>
        <TaskFlowSection/>
        <ReflectionSection />
      </div>
    </div>
  );
}