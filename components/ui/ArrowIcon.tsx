// direction: "ne" = ↗, "down" = ↓, "up" = ↑
export default function ArrowIcon({
  direction = "ne",
  size = 14,
  color = "currentColor",
}: {
  direction?: "ne" | "down" | "up";
  size?: number;
  color?: string;
}) {
  const rotate = direction === "ne" ? 0 : direction === "down" ? 90 : -90;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      stroke={color}
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ display: "block", transform: `rotate(${rotate}deg)`, flexShrink: 0 }}
    >
      <line x1="3.5" y1="12.5" x2="12.5" y2="3.5" />
      <polyline points="5.5,3.5 12.5,3.5 12.5,10.5" />
    </svg>
  );
}
