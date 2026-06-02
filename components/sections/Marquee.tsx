"use client";

// EDIT: your keywords below
const ITEMS = [
  "UX Research", "Product Design", "AI-Assisted Workflows",
  "Design Systems", "Interaction Design", "Prototyping",
  "User Testing", "Figma", "Motion Design",
];

const SEP = "✦";

export default function Marquee() {
  const doubled = [...ITEMS, ...ITEMS];

  return (
    <section style={{ borderTop: "1px solid #242420", borderBottom: "1px solid #242420", padding: "1.25rem 0", overflow: "hidden" }}>

      <div style={{ display: "flex", whiteSpace: "nowrap", marginBottom: "0.75rem", animation: "marquee-ltr 30s linear infinite" }}>
        {doubled.map((item, i) => (
          <span key={i} style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.65rem", color: "#5A5A56", letterSpacing: "0.2em", textTransform: "uppercase", marginRight: "1.5rem" }}>
            {item}<span style={{ color: "#C8FA5F", margin: "0 1.5rem" }}>{SEP}</span>
          </span>
        ))}
      </div>

      <div style={{ display: "flex", whiteSpace: "nowrap", animation: "marquee-rtl 25s linear infinite" }}>
        {doubled.map((item, i) => (
          <span key={i} style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.65rem", color: "#5A5A56", letterSpacing: "0.2em", textTransform: "uppercase", marginRight: "1.5rem" }}>
            {item}<span style={{ color: "#C8FA5F", margin: "0 1.5rem" }}>{SEP}</span>
          </span>
        ))}
      </div>

      <style>{`
        @keyframes marquee-ltr { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        @keyframes marquee-rtl { from { transform: translateX(-50%); } to { transform: translateX(0); } }
      `}</style>
    </section>
  );
}
