"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// EDIT: your projects
const PROJECTS = [
  {
    id: "01",
    title: "Project One",
    category: "Product Design",
    year: "2024",
    description: "A short one or two sentence description of the project and the problem you solved.",
    href: "/work/project-one",
    coverColor: "#1A1A18",
    comingSoon: false,
  },
  {
    id: "02",
    title: "Project Two",
    category: "AI Product Design",
    year: "2024",
    description: "Another short description. Keep it intriguing — make them want to click.",
    href: "/work/project-two",
    coverColor: "#141814",
    comingSoon: false,
  },
  {
    id: "03",
    title: "Project Three",
    category: "Design System",
    year: "2023",
    description: "Third project. Add more by copying an object in this array.",
    href: "/work/project-three",
    coverColor: "#181418",
    comingSoon: true,
  },
];

export default function Work() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".project-card").forEach((card) => {
        gsap.to(card, {
          y: 0, opacity: 1, duration: 0.9, ease: "expo.out",
          scrollTrigger: { trigger: card, start: "top 85%" },
        });
      });
      gsap.to(".work-heading", {
        y: 0, opacity: 1, duration: 0.8, ease: "expo.out",
        scrollTrigger: { trigger: ".work-heading", start: "top 90%" },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="work" style={{ padding: "6rem 2.5rem" }}>

      <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", marginBottom: "3rem" }}>
        <h2 className="work-heading reveal-up" style={{ fontFamily: "Georgia, serif", fontSize: "clamp(2.5rem, 7vw, 5.5rem)", lineHeight: 1, letterSpacing: "-0.03em", color: "#F0EDE6" }}>
          Selected<br />
          <span style={{ fontStyle: "italic", color: "#5A5A56" }}>work</span>
        </h2>
        <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.65rem", color: "#5A5A56", letterSpacing: "0.2em", textTransform: "uppercase" }}>
          {PROJECTS.length} projects
        </span>
      </div>

      <div style={{ display: "flex", flexDirection: "column", borderTop: "1px solid #242420" }}>
        {PROJECTS.map((project) => {
          const content = (
            <>
              <div style={{ width: 160, height: 100, borderRadius: 8, backgroundColor: project.coverColor, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.65rem", color: "#5A5A56", opacity: 0.5 }}>{project.id}</span>
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "0.5rem" }}>
                  <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.65rem", color: "#5A5A56", letterSpacing: "0.15em", textTransform: "uppercase" }}>{project.category}</span>
                  <span style={{ color: "#242420" }}>·</span>
                  <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.65rem", color: "#5A5A56" }}>{project.year}</span>
                  {project.comingSoon && (
                    <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.6rem", color: "#0E0E0E", backgroundColor: "#5A5A56", padding: "0.2rem 0.6rem", borderRadius: "999px" }}>Soon</span>
                  )}
                </div>
                <h3 style={{ fontFamily: "Georgia, serif", fontSize: "clamp(1.2rem, 2.5vw, 1.75rem)", lineHeight: 1.15, letterSpacing: "-0.02em", color: "#F0EDE6", marginBottom: "0.5rem" }}>{project.title}</h3>
                <p style={{ fontSize: "0.875rem", color: "#5A5A56", lineHeight: 1.6, maxWidth: "36rem" }}>{project.description}</p>
              </div>
              {!project.comingSoon && (
                <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "1rem", color: "#5A5A56", flexShrink: 0 }}>→</span>
              )}
            </>
          );

          const sharedStyle: React.CSSProperties = {
            display: "flex",
            alignItems: "center",
            gap: "1.5rem",
            padding: "2rem 0",
            borderBottom: "1px solid #242420",
            textDecoration: "none",
            cursor: project.comingSoon ? "default" : "pointer",
          };

          return project.comingSoon ? (
            <div key={project.id} className="project-card reveal-up" style={sharedStyle}>{content}</div>
          ) : (
            <Link key={project.id} href={project.href} className="project-card reveal-up" style={sharedStyle}>{content}</Link>
          );
        })}
      </div>
    </section>
  );
}
