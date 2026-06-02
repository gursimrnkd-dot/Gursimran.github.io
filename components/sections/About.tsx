"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// EDIT: your skills
const SKILLS = [
  "UX Research & Strategy",
  "Interaction Design",
  "AI-Assisted Design",
  "Design Systems",
  "Prototyping & Testing",
  "Information Architecture",
];

// EDIT: your tools
const TOOLS = ["Figma", "FigJam", "Notion", "ChatGPT", "Midjourney", "Framer"];

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".about-reveal").forEach((el) => {
        gsap.to(el, {
          y: 0, opacity: 1, duration: 0.9, ease: "expo.out",
          scrollTrigger: { trigger: el, start: "top 88%" },
        });
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      style={{ borderTop: "1px solid #242420", padding: "6rem 2.5rem" }}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "4rem",
          alignItems: "start",
        }}
      >
        {/* ── Left: Statement ── */}
        <div>
          <p
            className="about-reveal reveal-up"
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "0.65rem",
              color: "#5A5A56",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              marginBottom: "2rem",
            }}
          >
            — About
          </p>

          {/* EDIT: your big statement */}
          <h2
            className="about-reveal reveal-up"
            style={{
              fontFamily: "Georgia, serif",
              fontSize: "clamp(2.2rem, 6vw, 5rem)",
              lineHeight: 1.0,
              letterSpacing: "-0.03em",
              color: "#F0EDE6",
            }}
          >
            Design isn&apos;t<br />
            <span style={{ fontStyle: "italic", color: "#5A5A56" }}>slowing down</span>
            <br />— it&apos;s<br />
            <span style={{ color: "#C8FA5F" }}>accelerating.</span>
          </h2>
        </div>

        {/* ── Right: Bio + Lists ── */}
        <div style={{ display: "flex", flexDirection: "column", gap: "2.5rem" }}>

          {/* EDIT: your bio paragraphs */}
          <div className="about-reveal reveal-up" style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
            <p style={{ fontSize: "1rem", color: "#5A5A56", lineHeight: 1.7 }}>
              I&apos;m a UX/UI designer who uses AI not as a shortcut, but as a
              thinking partner. While others debate whether AI will replace
              designers, I&apos;m busy using it to design faster, test more ideas,
              and make better decisions.
            </p>
            <p style={{ fontSize: "1rem", color: "#5A5A56", lineHeight: 1.7 }}>
              My work lives at the intersection of human intuition and machine
              capability. I care deeply about how things feel to use — not just
              how they look on a Dribbble shot.
            </p>
          </div>

          {/* Skills */}
          <div className="about-reveal reveal-up">
            <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.65rem", color: "#5A5A56", letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: "1rem" }}>
              What I do
            </p>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              {SKILLS.map((skill) => (
                <li key={skill} style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                  <span style={{ width: 4, height: 4, borderRadius: "50%", backgroundColor: "#C8FA5F", flexShrink: 0, display: "inline-block" }} />
                  <span style={{ fontSize: "0.9rem", color: "#F0EDE6" }}>{skill}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Tools */}
          <div className="about-reveal reveal-up">
            <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.65rem", color: "#5A5A56", letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: "1rem" }}>
              Tools
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
              {TOOLS.map((tool) => (
                <span
                  key={tool}
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: "0.65rem",
                    color: "#5A5A56",
                    border: "1px solid #242420",
                    padding: "0.375rem 0.875rem",
                    borderRadius: "999px",
                    letterSpacing: "0.1em",
                  }}
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
