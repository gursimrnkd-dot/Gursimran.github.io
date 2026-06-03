"use client";

import React from "react";
import { useTheme } from "@/context/ThemeContext";

export default function ResumePage() {
  const { isLight } = useTheme();

  return (
    <main 
      style={{ 
        minHeight: "100vh", 
        padding: "120px 24px 80px", 
        display: "flex", 
        flexDirection: "column", 
        alignItems: "center" 
      }}
    >
      {/* ─── PAGE HEADER & DOWNLOAD BUTTON ──────────────────────────── */}
      <div style={{ 
        width: "100%", 
        maxWidth: 1000, 
        display: "flex", 
        justifyContent: "space-between", 
        alignItems: "flex-end",
        marginBottom: 40 
      }}>
        <h1 style={{ 
          fontFamily: "var(--font-display)", 
          fontSize: "clamp(2.5rem, 5vw, 3.5rem)", 
          fontWeight: 300, 
          margin: 0, 
          lineHeight: 1 
        }}>
          Resume
        </h1>
        
        <a 
          href="/Gursimran_Kaur_UX_Resume.pdf" 
          download 
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "0.95rem",
            fontWeight: 500,
            textDecoration: "none",
            color: "var(--fg)",
            padding: "10px 20px",
            border: `1px solid var(--border-mid)`,
            borderRadius: 99,
            background: "transparent",
            transition: "all 0.3s ease",
            cursor: "pointer",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = "var(--fg-vapor)";
            e.currentTarget.style.borderColor = "var(--accent)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "transparent";
            e.currentTarget.style.borderColor = "var(--border-mid)";
          }}
        >
          Download Resume
        </a>
      </div>

      {/* ─── ATS-FRIENDLY RESUME CONTAINER ──────────────────────────── */}
      <article 
        style={{
          width: "100%",
          maxWidth: 1000,
          background: isLight ? "rgba(255,255,245,0.6)" : "rgba(14,14,16,0.6)",
          border: `1px solid ${isLight ? "rgba(0,0,0,0.06)" : "rgba(255,255,240,0.05)"}`,
          borderRadius: 24,
          padding: "clamp(32px, 5vw, 64px)",
          boxShadow: `inset 0 1px 1px rgba(255,255,255,${isLight ? "0.4" : "0.08"}), 0 16px 32px rgba(0,0,0,0.08)`,
          backdropFilter: "blur(12px)",
        }}
      >
        {/* HEADER SECTION */}
        <header style={{ marginBottom: 48, borderBottom: "1px solid var(--border)", paddingBottom: 32 }}>
          <h1 style={{ fontFamily: "var(--font-display)", fontSize: "2.5rem", fontWeight: 500, color: "var(--fg-bright)", margin: "0 0 12px 0" }}>
            Gursimran Kaur
          </h1>
          <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.9rem", color: "var(--fg-muted)", margin: 0, lineHeight: 1.6 }}>
            Chandigarh, India · <a href="mailto:gursimrn.kd@gmail.com" style={{ color: "var(--highlight)", textDecoration: "none" }}>gursimrn.kd@gmail.com</a>
          </p>
        </header>

        {/* FEATURED PROJECTS SECTION */}
        <section style={{ marginBottom: 48 }}>
          <h2 style={{ fontFamily: "var(--font-display)", fontSize: "1.5rem", fontWeight: 500, color: "var(--accent)", marginBottom: 24, textTransform: "uppercase", letterSpacing: "0.05em" }}>
            Featured Projects
          </h2>

          <article style={{ marginBottom: 32 }}>
            <h3 style={{ fontFamily: "var(--font-body)", fontSize: "1.15rem", fontWeight: 600, margin: "0 0 4px 0" }}>
              <a 
                href="https://gursimranux.vercel.app/work/RitualCaseStudy" 
                target="_blank" 
                rel="noopener noreferrer" 
                style={{ 
                  color: "var(--fg-bright)", 
                  textDecoration: "none", 
                  borderBottom: "1px solid var(--border-mid)", 
                  paddingBottom: "2px", 
                  transition: "border-color 0.2s ease" 
                }} 
                onMouseEnter={(e) => e.currentTarget.style.borderBottomColor = "var(--accent)"} 
                onMouseLeave={(e) => e.currentTarget.style.borderBottomColor = "var(--border-mid)"}
              >
                Ritual — Habit Tracking App | iOS UX/UI Design ↗
              </a>
            </h3>
            <p style={{ fontFamily: "var(--font-body)", fontSize: "0.9rem", color: "var(--fg-soft)", margin: "0 0 12px 0" }}>
              Solo UX Designer · Tools: Figma, FigJam, User Research
            </p>
            <ul style={{ listStyleType: "disc", paddingLeft: 24, fontFamily: "var(--font-body)", fontSize: "0.95rem", color: "var(--fg-strong)", lineHeight: 1.7, margin: 0 }}>
              <li style={{ marginBottom: 8 }}>Conducted generative research across 50+ App Store and Reddit reviews of Streaks, HabitNow, and Finch to identify 6 core pain points, synthesising findings into actionable design decisions without any guesswork.</li>
              <li style={{ marginBottom: 8 }}>Designed a custom day-reset feature — users define their own daily end time — directly addressing night-shift workers and neurodivergent users who are penalised by apps that reset at midnight.</li>
              <li style={{ marginBottom: 8 }}>Mapped a complete Information Architecture flattening deep navigation trees, making the app accessible for users with ADHD and executive dysfunction.</li>
              <li style={{ marginBottom: 8 }}>Produced a full 8-section case study documenting Problem Statement, User Persona, IA, User Flow, Task Flows, and High-Fidelity prototypes in Figma — viewable live on portfolio site.</li>
              <li>Defined a retroactive logging system (back-filling past dates) identified as the retention mechanism from research, preventing data loss and reducing app abandonment.</li>
            </ul>
          </article>

          <article style={{ marginBottom: 32 }}>
            <h3 style={{ fontFamily: "var(--font-body)", fontSize: "1.15rem", fontWeight: 600, margin: "0 0 4px 0" }}>
              <a 
                href="https://gursimranux.vercel.app/work/design-system" 
                target="_blank" 
                rel="noopener noreferrer" 
                style={{ 
                  color: "var(--fg-bright)", 
                  textDecoration: "none", 
                  borderBottom: "1px solid var(--border-mid)", 
                  paddingBottom: "2px", 
                  transition: "border-color 0.2s ease" 
                }} 
                onMouseEnter={(e) => e.currentTarget.style.borderBottomColor = "var(--accent)"} 
                onMouseLeave={(e) => e.currentTarget.style.borderBottomColor = "var(--border-mid)"}
              >
                Ritual Design System | Component Library & Token Architecture ↗
              </a>
            </h3>
            <p style={{ fontFamily: "var(--font-body)", fontSize: "0.9rem", color: "var(--fg-soft)", margin: "0 0 12px 0" }}>
              Solo Designer · Tools: Figma, Design Tokens
            </p>
            <ul style={{ listStyleType: "disc", paddingLeft: 24, fontFamily: "var(--font-body)", fontSize: "0.95rem", color: "var(--fg-strong)", lineHeight: 1.7, margin: 0 }}>
              <li style={{ marginBottom: 8 }}>Built a production-ready design system for the Ritual app with a full colour token architecture (12 steps per scale, light/dark adaptive) covering 10 semantic colour categories.</li>
              <li>Documented component variants, spacing scales, and typography rules to ensure visual consistency across all Ritual screens — reusable foundation for future design iterations.</li>
            </ul>
          </article>

        </section>

        {/* SKILLS SECTION */}
        <section style={{ marginBottom: 48 }}>
          <h2 style={{ fontFamily: "var(--font-display)", fontSize: "1.5rem", fontWeight: 500, color: "var(--accent)", marginBottom: 24, textTransform: "uppercase", letterSpacing: "0.05em" }}>
            Skills
          </h2>
          
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div>
              <h3 style={{ fontFamily: "var(--font-body)", fontSize: "1rem", fontWeight: 600, color: "var(--fg-bright)", marginBottom: 4 }}>Design & Architecture</h3>
              <p style={{ fontFamily: "var(--font-body)", fontSize: "0.95rem", color: "var(--fg-strong)", lineHeight: 1.6, margin: 0 }}>
                UX/UI Design · Interaction Design · Information Architecture · Design Systems & Tokens · User Research & Wireframing · High-Fidelity Prototyping · Accessibility (WCAG)
              </p>
            </div>
            <div>
              <h3 style={{ fontFamily: "var(--font-body)", fontSize: "1rem", fontWeight: 600, color: "var(--fg-bright)", marginBottom: 4 }}>AI-Assisted Design</h3>
              <p style={{ fontFamily: "var(--font-body)", fontSize: "0.95rem", color: "var(--fg-strong)", lineHeight: 1.6, margin: 0 }}>
                AI as a Design Partner · AI Prompt Engineering · Midjourney · ChatGPT
              </p>
            </div>
            <div>
              <h3 style={{ fontFamily: "var(--font-body)", fontSize: "1rem", fontWeight: 600, color: "var(--fg-bright)", marginBottom: 4 }}>Technical</h3>
              <p style={{ fontFamily: "var(--font-body)", fontSize: "0.95rem", color: "var(--fg-strong)", lineHeight: 1.6, margin: 0 }}>
                HTML & CSS · React/Next.js Frontend Logic · SQL · Motion Graphics
              </p>
            </div>
            <div>
              <h3 style={{ fontFamily: "var(--font-body)", fontSize: "1rem", fontWeight: 600, color: "var(--fg-bright)", marginBottom: 4 }}>Software</h3>
              <p style={{ fontFamily: "var(--font-body)", fontSize: "0.95rem", color: "var(--fg-strong)", lineHeight: 1.6, margin: 0 }}>
                Figma · FigJam · Adobe Photoshop · Adobe Illustrator · Adobe After Effects · Miro
              </p>
            </div>
            <div>
              <h3 style={{ fontFamily: "var(--font-body)", fontSize: "1rem", fontWeight: 600, color: "var(--fg-bright)", marginBottom: 4 }}>Soft Skills</h3>
              <p style={{ fontFamily: "var(--font-body)", fontSize: "0.95rem", color: "var(--fg-strong)", lineHeight: 1.6, margin: 0 }}>
                Visual Communication · Cross-functional Collaboration · Problem Solving · Attention to Detail
              </p>
            </div>
          </div>
        </section>

        {/* EXPERIENCE SECTION */}
        <section style={{ marginBottom: 48 }}>
          <h2 style={{ fontFamily: "var(--font-display)", fontSize: "1.5rem", fontWeight: 500, color: "var(--accent)", marginBottom: 24, textTransform: "uppercase", letterSpacing: "0.05em" }}>
            Experience
          </h2>
          
          <article>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", flexWrap: "wrap", marginBottom: 4 }}>
              <h3 style={{ fontFamily: "var(--font-body)", fontSize: "1.15rem", fontWeight: 600, color: "var(--fg-bright)", margin: 0 }}>
                Motion Graphics & Graphic Design Intern
              </h3>
              <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.85rem", color: "var(--fg-muted)" }}>
                May 2023 – Aug 2023
              </span>
            </div>
            <p style={{ fontFamily: "var(--font-body)", fontSize: "1rem", color: "var(--fg-soft)", margin: "0 0 12px 0", fontStyle: "italic" }}>
              Instahyre, Delhi (Remote)
            </p>
            <ul style={{ listStyleType: "disc", paddingLeft: 24, fontFamily: "var(--font-body)", fontSize: "0.95rem", color: "var(--fg-strong)", lineHeight: 1.7, margin: 0 }}>
              <li style={{ marginBottom: 8 }}>Designed and animated 10+ educational and marketing video assets, driving measurable growth in YouTube channel engagement for a tech recruitment platform.</li>
              <li style={{ marginBottom: 8 }}>Collaborated with a Senior UX Designer on motion graphics for new product feature launches, gaining hands-on exposure to product design workflows.</li>
              <li>Maintained visual brand consistency across YouTube, social media, and print collateral (event brochures, flyers), ensuring cohesive identity across all platforms.</li>
            </ul>
          </article>
        </section>

        {/* EDUCATION SECTION */}
        <section style={{ marginBottom: 48 }}>
          <h2 style={{ fontFamily: "var(--font-display)", fontSize: "1.5rem", fontWeight: 500, color: "var(--accent)", marginBottom: 24, textTransform: "uppercase", letterSpacing: "0.05em" }}>
            Education
          </h2>
          
          <article style={{ marginBottom: 24 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", flexWrap: "wrap", marginBottom: 4 }}>
              <h3 style={{ fontFamily: "var(--font-body)", fontSize: "1.1rem", fontWeight: 600, color: "var(--fg-bright)", margin: 0 }}>
                Master of Information and Technology
              </h3>
              <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.85rem", color: "var(--fg-muted)" }}>
                2024 – 2026
              </span>
            </div>
            <p style={{ fontFamily: "var(--font-body)", fontSize: "1rem", color: "var(--fg-soft)", margin: "0 0 4px 0" }}>
              Post Graduate Government College, Chandigarh
            </p>
            <p style={{ fontFamily: "var(--font-body)", fontSize: "0.95rem", color: "var(--fg-dim)", margin: 0 }}>
              Focus: Human-Computer Interaction · Software Engineering · Database Systems
            </p>
          </article>

          <article style={{ marginBottom: 24 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", flexWrap: "wrap", marginBottom: 4 }}>
              <h3 style={{ fontFamily: "var(--font-body)", fontSize: "1.1rem", fontWeight: 600, color: "var(--fg-bright)", margin: 0 }}>
                Bachelor of Web and Graphics Design
              </h3>
              <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.85rem", color: "var(--fg-muted)" }}>
                2020 – 2023
              </span>
            </div>
            <p style={{ fontFamily: "var(--font-body)", fontSize: "1rem", color: "var(--fg-soft)", margin: "0 0 4px 0" }}>
              Chandigarh Group Of Colleges, Mohali
            </p>
            <p style={{ fontFamily: "var(--font-body)", fontSize: "0.95rem", color: "var(--fg-dim)", margin: 0 }}>
              Proficiency in visual communication, digital media, and design software · Coursework in web design principles and graphic design theory
            </p>
          </article>

          <article>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", flexWrap: "wrap", marginBottom: 4 }}>
              <h3 style={{ fontFamily: "var(--font-body)", fontSize: "1.1rem", fontWeight: 600, color: "var(--fg-bright)", margin: 0 }}>
                Google UX Design Professional Certificate
              </h3>
              <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.85rem", color: "var(--fg-muted)" }}>
                in Progress
              </span>
            </div>
            <p style={{ fontFamily: "var(--font-body)", fontSize: "1rem", color: "var(--fg-soft)", margin: 0 }}>
              Coursera / Google
            </p>
          </article>
        </section>

        {/* ADDITIONAL SECTION */}
        <section>
          <h2 style={{ fontFamily: "var(--font-display)", fontSize: "1.5rem", fontWeight: 500, color: "var(--accent)", marginBottom: 24, textTransform: "uppercase", letterSpacing: "0.05em" }}>
            Additional
          </h2>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <p style={{ fontFamily: "var(--font-body)", fontSize: "0.95rem", color: "var(--fg-strong)", lineHeight: 1.6, margin: 0 }}>
              <strong style={{ color: "var(--fg-bright)", fontWeight: 600 }}>Focus:</strong> Actively seeking UX design internships and entry-level roles in UX/Product design · Open to full-time and contract positions
            </p>
            <p style={{ fontFamily: "var(--font-body)", fontSize: "0.95rem", color: "var(--fg-strong)", lineHeight: 1.6, margin: 0 }}>
              <strong style={{ color: "var(--fg-bright)", fontWeight: 600 }}>Languages:</strong> English (Professional) · Hindi (Native) · Punjabi (Native)
            </p>
          </div>
        </section>

      </article>
    </main>
  );
}