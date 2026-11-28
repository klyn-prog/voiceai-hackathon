import type { ExaminerState, Persona } from "@/config/personas";
import { ExaminerFigure, NoteTakerFigure } from "./examiner-figure";

const STATE_WORDS: Record<ExaminerState, string> = {
  idle: "waiting",
  listening: "listening to you",
  thinking: "thinking",
  speaking: "speaking",
};

/**
 * Draws a persona's examiner. Today this is the placeholder SVG drawing.
 * When an illustrator provides a Rive animation, set the persona's art to
 * { kind: "rive", ... } and add the Rive renderer here — the rest of the app stays the same.
 */
function Figure({ persona, state, mouth }: { persona: Persona; state: ExaminerState; mouth: number }) {
  if (persona.art.kind === "svg") return <ExaminerFigure state={state} mouth={mouth} palette={persona.art.palette} />;
  // TODO (later): Rive renderer. Fall back to the placeholder so nothing breaks.
  return (
    <ExaminerFigure
      state={state}
      mouth={mouth}
      palette={{ cardigan: "#f26b4f", cardiganDark: "#c94f37", skin: "#c98e6b", hair: "#2b2220", glasses: "#3a2f2b" }}
    />
  );
}

/** The examiner on her own (for previews and small spaces). */
export function Examiner({
  persona,
  state,
  mouth = 0,
  size = 200,
}: {
  persona: Persona;
  state: ExaminerState;
  mouth?: number;
  size?: number;
}) {
  return (
    <svg
      viewBox="0 0 200 220"
      width={size}
      height={size * 1.1}
      role="img"
      aria-label={`${persona.name} is ${STATE_WORDS[state]}`}
    >
      <Figure persona={persona} state={state} mouth={mouth} />
    </svg>
  );
}

/**
 * The exam room: a quiet Singapore classroom, Mrs Lim behind the desk, and a second
 * examiner beside her taking notes (like the real exam). HDB blocks outside the window.
 */
export function ExamRoom({
  persona,
  state,
  mouth = 0,
  className = "",
}: {
  persona: Persona;
  state: ExaminerState;
  mouth?: number;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 400 300"
      className={className}
      role="img"
      aria-label={`Exam room. ${persona.name} is ${STATE_WORDS[state]}. Another examiner is quietly taking notes.`}
      preserveAspectRatio="xMidYMax slice"
    >
      {/* Wall */}
      <rect width="400" height="300" fill="#fbefe0" />
      <rect y="0" width="400" height="12" fill="#f1dcc4" />
      {/* Window with HDB blocks and sky */}
      <g>
        <rect x="24" y="34" width="120" height="96" rx="6" fill="#cfe7f7" stroke="#e2cdb4" strokeWidth="6" />
        <circle cx="120" cy="58" r="10" fill="#fff4c2" />
        <rect x="34" y="70" width="30" height="60" fill="#f7d9a8" />
        <rect x="68" y="58" width="34" height="72" fill="#f4b9a6" />
        <rect x="106" y="80" width="30" height="50" fill="#bfe0d9" />
        {[76, 88, 100, 112].map((y) => (
          <g key={y} fill="#fff" opacity="0.85">
            <rect x="38" y={y} width="5" height="5" />
            <rect x="48" y={y} width="5" height="5" />
            <rect x="73" y={y - 10} width="5" height="5" />
            <rect x="83" y={y - 10} width="5" height="5" />
            <rect x="93" y={y - 10} width="5" height="5" />
            <rect x="111" y={y + 4} width="5" height="5" />
            <rect x="121" y={y + 4} width="5" height="5" />
          </g>
        ))}
        <path d="M84 34 V130 M24 82 H144" stroke="#e2cdb4" strokeWidth="4" />
      </g>
      {/* Whiteboard */}
      <rect x="196" y="30" width="180" height="84" rx="6" fill="#ffffff" stroke="#d9c6af" strokeWidth="5" />
      <path d="M214 56 H300 M214 72 H330 M214 88 H280" stroke="#d5e6f3" strokeWidth="5" strokeLinecap="round" />
      <rect x="196" y="114" width="180" height="6" rx="3" fill="#d9c6af" />
      {/* Clock */}
      <circle cx="166" cy="48" r="12" fill="#fff" stroke="#d9c6af" strokeWidth="3" />
      <path d="M166 48 V41 M166 48 H171" stroke="#4b5262" strokeWidth="2" strokeLinecap="round" />

      {/* Examiners (behind the desk) */}
      <g transform="translate(66 64) scale(0.95)">
        <Figure persona={persona} state={state} mouth={mouth} />
      </g>
      <g transform="translate(250 102) scale(0.82)">
        <NoteTakerFigure />
      </g>

      {/* Desk */}
      <rect x="0" y="246" width="400" height="54" fill="#c98e5a" />
      <rect x="0" y="240" width="400" height="12" rx="3" fill="#dba574" />
      {/* Papers + water bottle + name stand */}
      <rect x="132" y="232" width="58" height="12" rx="2" fill="#fff" transform="rotate(-4 160 238)" />
      <rect x="376" y="206" width="14" height="36" rx="5" fill="#bfe0f5" opacity="0.9" />
      <rect x="374" y="200" width="18" height="8" rx="3" fill="#0f6e6a" />
      <path d="M42 242 L56 222 H100 L114 242Z" fill="#fff6e8" stroke="#e2cdb4" strokeWidth="2" />
      <text x="78" y="237" textAnchor="middle" fontSize="11" fontWeight="800" fill="#8a2b1d" fontFamily="inherit">
        Examiner
      </text>
    </svg>
  );
}
