// Chip, the ChitChamp mascot: a speech bubble with big eyes, "the chit-chat champ".
// Original character drawn for ChitChamp. Four moods, each with its own colour.

export type ChipMood = "hello" | "listening" | "thinking" | "cheering";

const BODY = "M30 14h80c14 0 24 10 24 24v40c0 14-10 24-24 24H66l-24 20 4-20H30C16 102 6 92 6 78V38c0-14 10-24 24-24z";
const INK = "#161a3a";

const MOOD_FILL: Record<ChipMood, string> = {
  hello: "#f05a3c",
  listening: "#5cc8a5",
  thinking: "#8a68ee",
  cheering: "#f8b648",
};

const MOOD_LABEL: Record<ChipMood, string> = {
  hello: "Chip waving hello",
  listening: "Chip listening",
  thinking: "Chip thinking",
  cheering: "Chip cheering",
};

function Eye({ cx, cy, look }: { cx: number; cy: number; look: [number, number] }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r="19" fill="#fff" stroke={INK} strokeWidth="3.5" />
      <circle cx={cx + look[0]} cy={cy + look[1]} r="9" fill={INK} />
      <circle cx={cx + look[0] + 3} cy={cy + look[1] - 4} r="3" fill="#fff" />
    </g>
  );
}

export function Chip({
  mood = "hello",
  size = 120,
  className = "",
  decorative = false,
}: {
  mood?: ChipMood;
  size?: number;
  className?: string;
  /** true when the text next to Chip already says everything (hides it from screen readers). */
  decorative?: boolean;
}) {
  const fill = MOOD_FILL[mood];
  return (
    <svg
      viewBox="0 0 140 130"
      width={size}
      height={size * (130 / 140)}
      className={className}
      role={decorative ? undefined : "img"}
      aria-hidden={decorative || undefined}
      aria-label={decorative ? undefined : MOOD_LABEL[mood]}
    >
      <path d={BODY} fill={fill} stroke={INK} strokeWidth="4" strokeLinejoin="round" />
      {mood === "hello" && (
        <>
          <Eye cx={52} cy={54} look={[4, 4]} />
          <Eye cx={90} cy={54} look={[-4, 4]} />
          <ellipse cx="38" cy="80" rx="7" ry="4.5" fill="#ffb0a0" />
          <ellipse cx="104" cy="80" rx="7" ry="4.5" fill="#ffb0a0" />
          <path d="M60 80q11 10 22 0" stroke={INK} strokeWidth="4" fill="none" strokeLinecap="round" />
        </>
      )}
      {mood === "listening" && (
        <>
          <Eye cx={52} cy={56} look={[8, 0]} />
          <Eye cx={90} cy={56} look={[8, 0]} />
          <path d="M64 82h16" stroke={INK} strokeWidth="4" strokeLinecap="round" />
          <path d="M118 30q10 10 0 20M126 24q16 16 0 32" stroke={INK} strokeWidth="3.5" fill="none" strokeLinecap="round" />
        </>
      )}
      {mood === "thinking" && (
        <>
          <Eye cx={52} cy={56} look={[5, -8]} />
          <Eye cx={90} cy={56} look={[5, -8]} />
          <path d="M62 84q9-5 18 0" stroke={INK} strokeWidth="4" fill="none" strokeLinecap="round" />
          <circle cx="128" cy="16" r="5" fill={INK} />
          <circle cx="136" cy="5" r="3" fill={INK} />
        </>
      )}
      {mood === "cheering" && (
        <>
          <path d="M38 56q14-14 28 0M76 56q14-14 28 0" stroke={INK} strokeWidth="5" fill="none" strokeLinecap="round" />
          <path d="M54 72q17 22 34 0z" fill={INK} />
          <path d="M62 80q9 6 18 0" fill="#f05a3c" />
          <ellipse cx="38" cy="78" rx="7" ry="4.5" fill="#ff9a7a" />
          <ellipse cx="104" cy="78" rx="7" ry="4.5" fill="#ff9a7a" />
          <path d="M12 6l3 8 8 3-8 3-3 8-3-8-8-3 8-3zM128 0l2 6 6 2-6 2-2 6-2-6-6-2 6-2z" fill="#c63f24" />
        </>
      )}
    </svg>
  );
}
