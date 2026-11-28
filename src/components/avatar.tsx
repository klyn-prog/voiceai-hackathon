const COLOURS: Record<string, { bg: string; fg: string }> = {
  coral: { bg: "#ffd2c6", fg: "#8a2b1d" },
  teal: { bg: "#c6ece8", fg: "#0b4f4c" },
  sun: { bg: "#ffe8a3", fg: "#6b4a00" },
  violet: { bg: "#e3d6ff", fg: "#4a2a8a" },
  leaf: { bg: "#d4efc4", fg: "#2f5a17" },
  sky: { bg: "#cfe6ff", fg: "#1c4b80" },
};

/** Placeholder avatar: a friendly round face in the chosen colour. */
export function Avatar({
  color,
  label,
  size = 56,
  initial,
}: {
  color: string;
  label: string;
  size?: number;
  initial?: string;
}) {
  const c = COLOURS[color] ?? COLOURS.coral;
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" role="img" aria-label={label}>
      <circle cx="24" cy="24" r="24" fill={c.bg} />
      {initial ? (
        <text x="24" y="31" textAnchor="middle" fontSize="20" fontWeight="800" fill={c.fg} fontFamily="inherit">
          {initial}
        </text>
      ) : (
        <>
          <circle cx="17" cy="20" r="2.6" fill={c.fg} />
          <circle cx="31" cy="20" r="2.6" fill={c.fg} />
          <path d="M15 28 q9 8 18 0" stroke={c.fg} strokeWidth="3" fill="none" strokeLinecap="round" />
        </>
      )}
    </svg>
  );
}
