import type { ExaminerState } from "@/config/personas";
import type { PersonaArt } from "@/config/personas/types";

type Palette = Extract<PersonaArt, { kind: "svg" }>["palette"];

/**
 * Placeholder drawing of the Warm examiner: an adult teacher in a coral cardigan
 * and round glasses, seated, seen from the chest up. Drawn in a 200×220 box.
 *
 * `mouth` is how open the mouth is (0–1). In Phase 3 it is driven by Inworld's
 * lip-sync timing if available, otherwise by the loudness of her voice.
 */
export function ExaminerFigure({
  state,
  mouth = 0,
  palette,
}: {
  state: ExaminerState;
  mouth?: number;
  palette: Palette;
}) {
  const tilt = state === "listening" ? -4 : 0;
  const eyesUp = state === "thinking";
  const mouthOpen = state === "speaking" ? Math.max(0.08, Math.min(1, mouth)) : 0;
  const browLift = state === "listening" ? -2 : state === "thinking" ? -1 : 0;

  return (
    <g className="cc-examiner" data-state={state}>
      <style>{`
        .cc-examiner .cc-head { transform-origin: 100px 120px; transition: transform 400ms var(--cc-ease); }
        .cc-examiner[data-state="idle"] .cc-body { animation: cc-bob 4s ease-in-out infinite; }
        .cc-examiner[data-state="listening"] .cc-body { animation: cc-bob 2.4s ease-in-out infinite; }
        .cc-examiner .cc-lids { animation: cc-blink 5s infinite; transform-origin: 100px 92px; }
        @keyframes cc-blink { 0%, 94%, 100% { transform: scaleY(0); } 96% { transform: scaleY(1); } }
        @media (prefers-reduced-motion: reduce) {
          .cc-examiner .cc-body, .cc-examiner .cc-lids { animation: none !important; }
        }
      `}</style>
      <g className="cc-body">
        {/* Shoulders + cardigan */}
        <path d="M30 220 C30 170 60 150 100 150 C140 150 170 170 170 220Z" fill={palette.cardigan} />
        {/* Cream blouse */}
        <path d="M80 152 L100 196 L120 152 C112 150 88 150 80 152Z" fill="#fff6e8" />
        <path d="M100 196 V220" stroke={palette.cardiganDark} strokeWidth="3" />
        <circle cx="96" cy="206" r="2.5" fill={palette.cardiganDark} />
        <circle cx="96" cy="216" r="2.5" fill={palette.cardiganDark} />
        {/* Neck */}
        <rect x="88" y="128" width="24" height="26" rx="10" fill={palette.skin} />

        <g className="cc-head" style={{ transform: `rotate(${tilt}deg)` }}>
          {/* Hair (back) with a neat bun */}
          <circle cx="100" cy="40" r="18" fill={palette.hair} />
          <ellipse cx="100" cy="88" rx="46" ry="50" fill={palette.hair} />
          {/* Face */}
          <ellipse cx="100" cy="94" rx="36" ry="42" fill={palette.skin} />
          {/* Ears + small earrings */}
          <ellipse cx="64" cy="98" rx="6" ry="9" fill={palette.skin} />
          <ellipse cx="136" cy="98" rx="6" ry="9" fill={palette.skin} />
          <circle cx="64" cy="110" r="2.5" fill="#f5b82e" />
          <circle cx="136" cy="110" r="2.5" fill="#f5b82e" />
          {/* Fringe */}
          <path d="M62 82 C66 54 92 46 112 52 C128 56 138 70 138 84 C124 70 104 64 82 70 C74 72 66 78 62 82Z" fill={palette.hair} />

          {/* Eyebrows */}
          <g transform={`translate(0 ${browLift})`}>
            <path d="M76 78 q9 -5 18 0" stroke={palette.hair} strokeWidth="3" fill="none" strokeLinecap="round" />
            <path d="M106 78 q9 -5 18 0" stroke={palette.hair} strokeWidth="3" fill="none" strokeLinecap="round" />
          </g>
          {/* Eyes */}
          <g transform={eyesUp ? "translate(3 -3)" : undefined}>
            <circle cx="85" cy="92" r="3.6" fill="#2b2220" />
            <circle cx="115" cy="92" r="3.6" fill="#2b2220" />
            <circle cx="86.2" cy="90.8" r="1" fill="#fff" />
            <circle cx="116.2" cy="90.8" r="1" fill="#fff" />
          </g>
          {/* Blinking lids */}
          <g className="cc-lids">
            <rect x="78" y="86" width="14" height="12" rx="6" fill={palette.skin} />
            <rect x="108" y="86" width="14" height="12" rx="6" fill={palette.skin} />
          </g>
          {/* Round glasses */}
          <g fill="none" stroke={palette.glasses} strokeWidth="2.6">
            <circle cx="85" cy="92" r="11" />
            <circle cx="115" cy="92" r="11" />
            <path d="M96 92 q4 -3 8 0" />
            <path d="M74 90 L66 88 M126 90 L134 88" />
          </g>
          {/* Nose + cheeks */}
          <path d="M100 98 q-3 8 1 10" stroke="#9c6a4f" strokeWidth="2" fill="none" strokeLinecap="round" />
          <circle cx="78" cy="110" r="5" fill="#f26b4f" opacity="0.25" />
          <circle cx="122" cy="110" r="5" fill="#f26b4f" opacity="0.25" />
          {/* Mouth: a kind smile, opening when she speaks */}
          {mouthOpen > 0 ? (
            <g>
              <ellipse cx="100" cy="118" rx={8 + mouthOpen * 2} ry={1.5 + mouthOpen * 6} fill="#7a2e22" />
              <ellipse cx="100" cy={119 + mouthOpen * 3} rx={5} ry={1 + mouthOpen * 2} fill="#e8796a" />
            </g>
          ) : (
            <path d="M89 115 q11 9 22 0" stroke="#7a2e22" strokeWidth="3" fill="none" strokeLinecap="round" />
          )}
        </g>
      </g>

      {/* Thinking dots */}
      {state === "thinking" && (
        <g fill={palette.cardiganDark}>
          {[0, 1, 2].map((i) => (
            <circle
              key={i}
              cx={150 + i * 12}
              cy={46 - i * 8}
              r={3 + i * 1.5}
              style={{ animation: `cc-dots 1.2s ${i * 0.2}s infinite` }}
            />
          ))}
        </g>
      )}
    </g>
  );
}

/** The quiet second examiner: sits beside her, writing notes, never speaks. Drawn in 160×170. */
export function NoteTakerFigure() {
  return (
    <g>
      <style>{`
        .cc-pen { animation: cc-write 1.6s ease-in-out infinite; transform-origin: 112px 150px; }
        @keyframes cc-write { 0%,100% { transform: translateX(0); } 50% { transform: translateX(6px); } }
        @media (prefers-reduced-motion: reduce) { .cc-pen { animation: none; } }
      `}</style>
      {/* Body, light-blue shirt */}
      <path d="M24 170 C24 128 48 112 80 112 C112 112 136 128 136 170Z" fill="#9cc3e8" />
      <path d="M68 114 L80 136 L92 114Z" fill="#fff" />
      <rect x="70" y="92" width="20" height="22" rx="8" fill="#8d5b3e" />
      {/* Head, looking down at notes */}
      <ellipse cx="80" cy="70" rx="28" ry="32" fill="#8d5b3e" />
      <path d="M52 64 C52 38 72 30 86 32 C104 34 110 48 108 62 C96 50 74 48 52 64Z" fill="#1f1a18" />
      <path d="M66 76 q6 3 12 0 M84 76 q6 3 12 0" stroke="#1f1a18" strokeWidth="2.6" fill="none" strokeLinecap="round" />
      <path d="M74 90 q6 3 12 0" stroke="#5a3424" strokeWidth="2.4" fill="none" strokeLinecap="round" />
      {/* Clipboard + writing hand */}
      <rect x="54" y="132" width="56" height="38" rx="4" fill="#fff" stroke="#c9b9a6" strokeWidth="2" />
      <path d="M62 144 H100 M62 152 H96 M62 160 H90" stroke="#c9b9a6" strokeWidth="2" />
      <g className="cc-pen">
        <rect x="104" y="138" width="4" height="22" rx="2" fill="#1c5d99" transform="rotate(30 106 150)" />
        <circle cx="112" cy="150" r="7" fill="#8d5b3e" />
      </g>
    </g>
  );
}
