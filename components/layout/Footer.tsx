"use client";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      style={{
        borderTop: "1px solid #242420",
        padding: "5rem 2.5rem 2.5rem",
      }}
    >
      {/* Big CTA */}
      <div style={{ marginBottom: "4rem" }}>
        <p
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: "0.7rem",
            color: "#5A5A56",
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            marginBottom: "1rem",
          }}
        >
          — Got a project?
        </p>
        {/* EDIT: your email */}
        <a
          href="mailto:you@yoursite.com"
          style={{
            fontFamily: "Georgia, serif",
            fontStyle: "italic",
            fontSize: "clamp(4rem, 10vw, 9rem)",
            lineHeight: 0.95,
            letterSpacing: "-0.03em",
            color: "#F0EDE6",
            textDecoration: "none",
            display: "block",
            transition: "color 0.3s",
          }}
          onMouseEnter={e => (e.currentTarget.style.color = "#C8FA5F")}
          onMouseLeave={e => (e.currentTarget.style.color = "#F0EDE6")}
        >
          Let&apos;s work.
        </a>
      </div>

      {/* Bottom row */}
      <div
        style={{
          borderTop: "1px solid #242420",
          paddingTop: "2rem",
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          alignItems: "flex-end",
          gap: "1.5rem",
        }}
      >
        {/* EDIT: your social links */}
        <div style={{ display: "flex", gap: "1.5rem", flexWrap: "wrap" }}>
          {[
            { label: "LinkedIn", href: "https://linkedin.com/in/yourhandle" },
            { label: "Behance",  href: "https://behance.net/yourhandle" },
            { label: "Dribbble", href: "https://dribbble.com/yourhandle" },
            { label: "Twitter",  href: "https://twitter.com/yourhandle" },
          ].map(({ label, href }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "0.65rem",
                color: "#5A5A56",
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                textDecoration: "none",
              }}
            >
              {label}
            </a>
          ))}
        </div>

        {/* EDIT: your name */}
        <p
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: "0.65rem",
            color: "#5A5A56",
            letterSpacing: "0.1em",
          }}
        >
          © {year} Your Name. Designed with AI, built with intent.
        </p>
      </div>
    </footer>
  );
}
