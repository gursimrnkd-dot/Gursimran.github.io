"use client";

import { useState } from "react";

const colors = {
  bg: "#0f0f0f",
  surface: "#1a1a1a",
  border: "#2a2a2a",
  purple: "#5b4fcf",
  purpleLight: "#7c72e0",
  teal: "#1a7a5e",
  tealLight: "#22a07a",
  coral: "#8b3a2a",
  coralLight: "#c0523a",
  gray: "#2e2e2e",
  grayLight: "#3d3d3d",
  text: "#e8e8e8",
  textMuted: "#888",
  textDim: "#555",
  arrow: "#444",
};

const Box = ({ label, sub, color = "purple", pill = false, small = false }) => {
  const bg = { purple: colors.purple, teal: colors.teal, coral: colors.coral, gray: colors.gray }[color];
  const border = { purple: colors.purpleLight, teal: colors.tealLight, coral: colors.coralLight, gray: colors.grayLight }[color];
  return (
    <div style={{
      background: bg,
      border: `1px solid ${border}`,
      borderRadius: pill ? 999 : 10,
      padding: small ? "7px 14px" : "10px 16px",
      textAlign: "center",
      minWidth: small ? 80 : 160,
      maxWidth: 340,
    }}>
      <div style={{ color: colors.text, fontSize: small ? 12 : 13, fontWeight: 600, lineHeight: 1.3 }}>{label}</div>
      {sub && <div style={{ color: "rgba(255,255,255,0.55)", fontSize: 11, marginTop: 3, lineHeight: 1.4 }}>{sub}</div>}
    </div>
  );
};

const Arrow = ({ label, horizontal = false }) => (
  <div style={{
    display: "flex",
    flexDirection: horizontal ? "row" : "column",
    alignItems: "center",
    gap: 2,
    margin: horizontal ? "0 4px" : "0 auto",
  }}>
    {label && !horizontal && <span style={{ color: colors.textMuted, fontSize: 10, whiteSpace: "nowrap" }}>{label}</span>}
    {horizontal && label && <span style={{ color: colors.textMuted, fontSize: 10, whiteSpace: "nowrap" }}>{label}</span>}
    <div style={{
      width: horizontal ? 28 : 1,
      height: horizontal ? 1 : 24,
      background: colors.arrow,
      position: "relative",
      flexShrink: 0,
    }}>
      {/* arrowhead */}
      <div style={{
        position: "absolute",
        [horizontal ? "right" : "bottom"]: -4,
        [horizontal ? "top" : "left"]: "50%",
        transform: horizontal ? "translateY(-50%)" : "translateX(-50%)",
        width: 0,
        height: 0,
        borderLeft: horizontal ? "5px solid #444" : "4px solid transparent",
        borderRight: horizontal ? "none" : "4px solid transparent",
        borderTop: horizontal ? "4px solid transparent" : "5px solid #444",
        borderBottom: horizontal ? "4px solid transparent" : "none",
      }} />
    </div>
  </div>
);

const Col = ({ children, style }) => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", ...style }}>{children}</div>
);

const Row = ({ children, style }) => (
  <div style={{ display: "flex", flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 0, ...style }}>{children}</div>
);

// Connector line (horizontal/vertical branch lines)
const Line = ({ horizontal, length = 60, style }) => (
  <div style={{
    width: horizontal ? length : 1,
    height: horizontal ? 1 : length,
    background: colors.arrow,
    flexShrink: 0,
    ...style,
  }} />
);

// ─── FLOW 1: Log a habit ───────────────────────────────────────────────
function LogHabitFlow() {
  return (
    <Col style={{ gap: 0, padding: "20px 16px" }}>
      <Box label="Home screen" color="gray" pill />
      <Arrow label="Tap habit card" />
      <Box label="Habit card expands inline" sub="Shows – / value / + stepper · status: Awaiting" color="purple" />
      <Arrow />
      <Box label="What type of habit?" color="gray" />
      <div style={{ display: "flex", alignItems: "flex-start", gap: 0, marginTop: 0 }}>
        {/* Left branch */}
        <Col style={{ alignItems: "flex-end" }}>
          <div style={{ display: "flex", alignItems: "center" }}>
            <Line horizontal length={40} />
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
              <span style={{ color: colors.textMuted, fontSize: 10, marginBottom: 2 }}>Binary</span>
              <Box label="Toggle circle" color="teal" small />
            </div>
          </div>
        </Col>
        {/* Right branch */}
        <Col style={{ alignItems: "flex-start" }}>
          <div style={{ display: "flex", alignItems: "center" }}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
              <span style={{ color: colors.textMuted, fontSize: 10, marginBottom: 2 }}>Measurable</span>
              <Box label="Tap +/– or type value" color="teal" small />
            </div>
            <Line horizontal length={40} />
          </div>
        </Col>
      </div>
      {/* Converge lines */}
      <div style={{ display: "flex", alignItems: "flex-end", width: "100%", justifyContent: "center", marginTop: 0 }}>
        <Line horizontal length={80} style={{ marginBottom: 0 }} />
        <Line horizontal length={80} style={{ marginBottom: 0 }} />
      </div>
      <Arrow label="Tap Log" />
      <Box label='Tap "Log" button' sub="Green CTA at bottom of expanded card" color="purple" />
      <Arrow />
      <Box label="Card collapses · badge → Logged" sub="Progress bar fills · checkmark animates" color="teal" />
      <Arrow />
      <Box label="Back on Home · habit logged" color="gray" pill />
      <div style={{ color: colors.textDim, fontSize: 11, marginTop: 12, textAlign: "center" }}>
        Core path = 2 taps: expand card → tap Log
      </div>
    </Col>
  );
}

// ─── FLOW 2: Add a new habit ───────────────────────────────────────────
function AddHabitFlow() {
  return (
    <Col style={{ gap: 0, padding: "20px 16px" }}>
      <Box label="Tap + FAB (any screen)" color="gray" pill />
      <Arrow />
      <Box label="Step 1 of 4 — Name & icon" sub="Type habit name · pick icon · progress 25% · Next disabled until name entered" color="purple" />
      <Arrow />
      <Box label="Name entered?" color="gray" />
      {/* No branch */}
      <div style={{ display: "flex", alignItems: "center", width: "100%", justifyContent: "center" }}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginRight: 8 }}>
          <div style={{ display: "flex", alignItems: "center" }}>
            <Line horizontal length={50} />
            <Col>
              <span style={{ color: colors.textMuted, fontSize: 10, marginBottom: 2 }}>No</span>
              <Box label="Next stays disabled" color="gray" small />
            </Col>
          </div>
        </div>
        <Col>
          <Arrow label="Yes · tap Next" />
        </Col>
      </div>
      <Box label="Step 2 of 4 — Goal & daily target" sub="Pick duration: 1wk · 1mo · 3mo · 6mo · year · set value + unit · progress 50%" color="purple" />
      <Arrow label="Tap Next" />
      <Box label="Step 3 of 4 — Schedule" sub="Every day (default) or Custom · tap Mo–Su · progress 75%" color="purple" />
      <Arrow label="Tap Next" />
      <Box label="Step 4 of 4 — Reminder & options" sub="Toggle reminder · toggle Pause habit · progress 100% · Save active" color="purple" />
      <Arrow label="Tap Save" />
      <Box label="Overlay closes · habit added to Home" sub="New habit card appears with Awaiting status" color="teal" />
      <div style={{ color: colors.textDim, fontSize: 11, marginTop: 12, textAlign: "center", lineHeight: 1.6 }}>
        × on any step dismisses + discards all input<br />
        Back arrow (steps 2–4) returns without data loss
      </div>
    </Col>
  );
}

// ─── FLOW 3: Onboarding user flow ─────────────────────────────────────
function OnboardingFlow() {
  return (
    <Col style={{ gap: 0, padding: "20px 16px" }}>
      <Box label="App launch" color="gray" pill />
      <Arrow label="Auto-advance" />
      <Box label="Splash screen" color="gray" />
      <Arrow />
      <Box label="Info screen 1 of 2" sub={'"Track what matters, skip what doesn\'t" · Tap to continue'} color="purple" />
      <Arrow />
      <Box label="Info screen 2 of 2" sub='"Small habits. Big life." · Tap to continue' color="purple" />
      <Arrow />
      <Box label="Auth screen — sign up or log in" color="gray" />
      {/* 3-way auth branch */}
      <div style={{ display: "flex", gap: 8, alignItems: "flex-start", marginTop: 2 }}>
        <Col>
          <span style={{ color: colors.textMuted, fontSize: 10, marginBottom: 2 }}>Apple</span>
          <Box label="Apple SSO" color="gray" small />
          <Line length={20} />
        </Col>
        <Col>
          <span style={{ color: colors.textMuted, fontSize: 10, marginBottom: 2 }}>Google</span>
          <Box label="Google SSO" color="gray" small />
          <Line length={20} />
        </Col>
        <Col>
          <span style={{ color: colors.textMuted, fontSize: 10, marginBottom: 2 }}>Email</span>
          <Box label="Email form" color="gray" small />
          <Line length={20} />
        </Col>
      </div>
      <Arrow label="Authenticated" />
      <Box label="Choose your theme" sub="Light / Dark / System default · tap Save" color="purple" />
      <Arrow />
      {/* Day reset with Skip branch */}
      <div style={{ display: "flex", alignItems: "center", gap: 0 }}>
        <Col style={{ marginRight: 4 }}>
          <div style={{ display: "flex", alignItems: "center" }}>
            <Line horizontal length={36} />
            <Col>
              <span style={{ color: colors.textMuted, fontSize: 10, marginBottom: 2 }}>Skip</span>
              <Line length={36} />
            </Col>
          </div>
        </Col>
        <Col>
          <Box label="Your day starts when you want" sub="Set custom daily reset · tap Get Started or Skip" color="purple" />
          <Arrow label="Get Started" />
        </Col>
      </div>
      <Box label="Home screen (no habits yet)" sub="Week strip · empty list · + FAB visible" color="teal" />
      <Arrow label="Tap + FAB" />
      <Box label="Add Habit flow (4 steps)" sub="Name + icon → goal → schedule → reminder → Save" color="purple" />
      <Arrow />
      <Box label="First habit on Home · status: Awaiting" sub="Tap card → logs → Logged ✓" color="teal" pill />
      <div style={{ color: colors.textDim, fontSize: 11, marginTop: 12, textAlign: "center" }}>
        Decision points: auth method (3 options) · skip or set day reset
      </div>
    </Col>
  );
}

// ─── FLOW 4: Retroactive log ──────────────────────────────────────────
function RetroFlow() {
  return (
    <Col style={{ gap: 0, padding: "20px 16px" }}>
      <Box label="Home · today selected" color="gray" pill />
      <Arrow label="Tap yesterday in week strip" />
      <Box label="Week strip · past date selected" sub="Selected day highlighted · habits list shows that day's log state" color="purple" />
      <Arrow />
      <Box label="What is the habit's status?" color="gray" />
      {/* Two branches */}
      <div style={{ display: "flex", gap: 12, alignItems: "flex-start", marginTop: 2 }}>
        <Col>
          <span style={{ color: colors.textMuted, fontSize: 10, marginBottom: 2 }}>Not logged</span>
          <Box label='Habit shows "Not logged" · Fill in CTA' color="coral" small />
          <Line length={20} />
        </Col>
        <Col>
          <span style={{ color: colors.textMuted, fontSize: 10, marginBottom: 2 }}>Already logged</span>
          <Box label='Habit shows "Back filled" badge' color="teal" small />
          <Line length={20} />
        </Col>
      </div>
      <Arrow label="Tap card or Fill in" />
      <Box label="Edit Habit overlay opens" sub='Habit name · date label e.g. "Tuesday, May 5" · Goal Target · Achieved · Duration · Notes' color="purple" />
      <Arrow label="Fill in values · tap Save" />
      <Box label="Overlay closes · badge → Back filled" sub="Resilience score + progress reflect the edit" color="teal" />
      <Arrow />
      <Box label="Back on Home · past date view" color="gray" pill />
    </Col>
  );
}

// ─── IA TREE ──────────────────────────────────────────────────────────
function IATree() {
  const pillars = [
    {
      label: "Onboarding", color: "purple",
      children: [
        { label: "Splash screen" },
        { label: "Info screens 1 + 2" },
        { label: "Auth screen", children: [{ label: "Apple" }, { label: "Google" }, { label: "Email" }] },
        { label: "Choose theme" },
        { label: "Day reset setup" },
      ]
    },
    {
      label: "Home", color: "purple",
      children: [
        { label: "Week strip / date nav" },
        { label: "Habit cards (today)", children: [{ label: "Awaiting" }, { label: "Logged", color: "teal" }, { label: "Skipped" }] },
        { label: "Habit cards (past)", children: [{ label: "Not logged" }, { label: "Back filled", color: "coral" }, { label: "Edit log" }] },
      ]
    },
    {
      label: "Add Habit (FAB)", color: "purple",
      children: [
        { label: "Step 1\nName + icon" },
        { label: "Step 2\nGoal + target" },
        { label: "Step 3\nSchedule" },
        { label: "Step 4\nReminder + save" },
        { label: "Habit added\nto Home", color: "teal" },
      ]
    },
    {
      label: "Progress", color: "purple",
      children: [
        { label: "Monthly heatmap", children: [{ label: "Week" }, { label: "Month" }, { label: "Year" }] },
        { label: "Resilience score" },
        { label: "Habit breakdown", children: [{ label: "Streaks" }, { label: "Consistency map" }, { label: "Insights" }] },
      ]
    },
    {
      label: "Profile / Settings", color: "purple",
      children: [
        { label: "Personal info" },
        { label: "Settings hub", children: [{ label: "Notifications" }, { label: "Theme" }, { label: "Day reset" }, { label: "Vacation mode" }, { label: "Language" }] },
        { label: "Help + FAQ", children: [{ label: "FAQ" }, { label: "Feedback" }, { label: "Backup & sync" }] },
      ]
    },
  ];

  const NodeBox = ({ label, color = "gray", small = true }) => {
    const bg = { purple: colors.purple, teal: colors.teal, coral: colors.coral, gray: colors.gray }[color];
    const border = { purple: colors.purpleLight, teal: colors.tealLight, coral: colors.coralLight, gray: colors.grayLight }[color];
    return (
      <div style={{
        background: bg, border: `1px solid ${border}`,
        borderRadius: 6, padding: "5px 8px", textAlign: "center",
        fontSize: 10, color: colors.text, fontWeight: 500, whiteSpace: "pre-line",
        lineHeight: 1.3, minWidth: 54,
      }}>{label}</div>
    );
  };

  const SubTree = ({ node }) => (
    <Col style={{ gap: 0 }}>
      <NodeBox label={node.label} color={node.color} />
      {node.children && (
        <>
          <Line length={10} />
          <div style={{ display: "flex", gap: 4, alignItems: "flex-start" }}>
            {node.children.map((c, i) => (
              <Col key={i} style={{ gap: 0 }}>
                <Line length={10} />
                <SubTree node={c} />
              </Col>
            ))}
          </div>
        </>
      )}
    </Col>
  );

  return (
    <div style={{ padding: "20px 12px", overflowX: "auto" }}>
      {/* Root */}
      <Col style={{ gap: 0, marginBottom: 0 }}>
        <div style={{ background: colors.grayLight, border: `1px solid #555`, borderRadius: 10, padding: "8px 20px", color: colors.text, fontSize: 13, fontWeight: 700 }}>Ritual app</div>
        <Line length={16} />
        {/* Horizontal connector */}
        <div style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
          {pillars.map((p, i) => (
            <Col key={i} style={{ gap: 0 }}>
              <Line length={10} />
              {/* Pillar */}
              <div style={{
                background: colors.purple, border: `1px solid ${colors.purpleLight}`,
                borderRadius: 8, padding: "6px 10px", color: colors.text,
                fontSize: 11, fontWeight: 700, textAlign: "center", whiteSpace: "nowrap",
              }}>{p.label}</div>
              {p.children && (
                <>
                  <Line length={10} />
                  <div style={{ display: "flex", gap: 4, alignItems: "flex-start" }}>
                    {p.children.map((c, j) => (
                      <Col key={j} style={{ gap: 0 }}>
                        <Line length={10} />
                        <SubTree node={c} />
                      </Col>
                    ))}
                  </div>
                </>
              )}
            </Col>
          ))}
        </div>
      </Col>
      {/* Legend */}
      <div style={{ display: "flex", gap: 16, marginTop: 20, flexWrap: "wrap" }}>
        {[["purple", "Navigation pillar"], ["teal", "Success / completed state"], ["coral", "Retroactive / edited state"], ["gray", "Screen / state"]].map(([c, l]) => (
          <div key={c} style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 10, color: colors.textMuted }}>
            <div style={{ width: 10, height: 10, borderRadius: 2, background: { purple: colors.purple, teal: colors.teal, coral: colors.coral, gray: colors.gray }[c] }} />
            {l}
          </div>
        ))}
      </div>
      <div style={{ color: colors.textDim, fontSize: 10, marginTop: 8 }}>
        Bottom tab bar: Home · Progress · Profile — persistent. + FAB accessible from all tabs.
      </div>
    </div>
  );
}

// ─── MAIN APP ─────────────────────────────────────────────────────────
const TABS = [
  { id: "ia", label: "IA" },
  { id: "log", label: "Log habit" },
  { id: "add", label: "Add habit" },
  { id: "onboard", label: "Onboarding" },
  { id: "retro", label: "Retro log" },
];

export default function App() {
  const [active, setActive] = useState("ia");

  return (
    <div style={{ background: colors.bg, minHeight: "100vh", fontFamily: "'DM Sans', 'Helvetica Neue', sans-serif" }}>
      {/* Tab bar */}
      <div style={{
        display: "flex", gap: 2, padding: "10px 12px 0",
        borderBottom: `1px solid ${colors.border}`,
        position: "sticky", top: 0, background: colors.bg, zIndex: 10,
        overflowX: "auto",
      }}>
        {TABS.map(t => (
          <button key={t.id} onClick={() => setActive(t.id)} style={{
            background: active === t.id ? colors.purple : "transparent",
            border: active === t.id ? `1px solid ${colors.purpleLight}` : `1px solid ${colors.border}`,
            borderRadius: "6px 6px 0 0",
            borderBottom: "none",
            color: active === t.id ? colors.text : colors.textMuted,
            padding: "7px 14px", fontSize: 12, fontWeight: 600,
            cursor: "pointer", whiteSpace: "nowrap", fontFamily: "inherit",
            transition: "all 0.15s",
          }}>{t.label}</button>
        ))}
      </div>

      {/* Tab label */}
      <div style={{ padding: "14px 16px 0", color: colors.textMuted, fontSize: 11, letterSpacing: "0.08em", textTransform: "uppercase" }}>
        {{ ia: "Information architecture", log: "Task flow — Log a habit", add: "Task flow — Add a new habit", onboard: "User flow — Onboarding → first habit logged", retro: "Task flow — Edit yesterday's log (retroactive)" }[active]}
      </div>

      {/* Content */}
      <div style={{ overflowY: "auto", overflowX: "auto" }}>
        {active === "ia" && <IATree />}
        {active === "log" && <LogHabitFlow />}
        {active === "add" && <AddHabitFlow />}
        {active === "onboard" && <OnboardingFlow />}
        {active === "retro" && <RetroFlow />}
      </div>
    </div>
  );
}
