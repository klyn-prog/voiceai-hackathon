import type { ThemeId } from "@/config/themes";

// Placeholder illustration for each exam theme (original flat art, made in code).
// Later these can be swapped for illustrated or generated art per Story Card.

const BG: Record<ThemeId, [string, string]> = {
  kindness: ["#ffd9cf", "#ffb8a6"],
  responsibility: ["#dbe8ff", "#b8cff7"],
  environment: ["#dff3d2", "#bfe3a8"],
  technology: ["#e6defc", "#cbbcf5"],
  community: ["#fff0c4", "#ffdf86"],
  family: ["#ffe1ea", "#ffc3d4"],
  school: ["#d7f1ee", "#a9e0d9"],
  food: ["#ffe6cc", "#ffcb94"],
  sports: ["#dcefff", "#a9d4fb"],
  travel: ["#e9f7e1", "#c6e9b2"],
};

function Motif({ theme }: { theme: ThemeId }) {
  switch (theme) {
    case "kindness":
      return (
        <g>
          <path d="M60 92 C30 72 26 50 42 42 C52 37 60 46 60 52 C60 46 68 37 78 42 C94 50 90 72 60 92Z" fill="#f26b4f" />
          <path d="M22 100 q18 -14 38 -6 q20 -8 38 6" stroke="#8a2b1d" strokeWidth="6" fill="none" strokeLinecap="round" />
        </g>
      );
    case "responsibility":
      return (
        <g>
          <circle cx="60" cy="62" r="32" fill="#fff" stroke="#1c5d99" strokeWidth="6" />
          <path d="M60 38 L68 62 L60 86 L52 62Z" fill="#f26b4f" />
          <circle cx="60" cy="62" r="5" fill="#1c5d99" />
        </g>
      );
    case "environment":
      return (
        <g>
          <path d="M60 96 V58" stroke="#2f6b1e" strokeWidth="6" strokeLinecap="round" />
          <path d="M60 62 C30 62 28 34 30 26 C52 26 64 40 60 62Z" fill="#4c9a2a" />
          <path d="M60 70 C86 70 92 46 90 38 C70 38 58 50 60 70Z" fill="#6cbf3f" />
        </g>
      );
    case "technology":
      return (
        <g>
          <rect x="30" y="34" width="60" height="42" rx="6" fill="#5b3fa8" />
          <rect x="36" y="40" width="48" height="30" rx="3" fill="#cbbcf5" />
          <rect x="24" y="78" width="72" height="8" rx="4" fill="#3d2a75" />
          <circle cx="60" cy="55" r="7" fill="#f5b82e" />
        </g>
      );
    case "community":
      return (
        <g>
          <rect x="22" y="40" width="26" height="56" fill="#f5b82e" />
          <rect x="52" y="28" width="26" height="68" fill="#f26b4f" />
          <rect x="82" y="46" width="18" height="50" fill="#0f6e6a" />
          {[48, 60, 72, 84].map((y) => (
            <g key={y}>
              <rect x="27" y={y - 2} width="6" height="5" fill="#fff" />
              <rect x="37" y={y - 2} width="6" height="5" fill="#fff" />
              <rect x="57" y={y - 14} width="6" height="5" fill="#fff" />
              <rect x="67" y={y - 14} width="6" height="5" fill="#fff" />
            </g>
          ))}
        </g>
      );
    case "family":
      return (
        <g>
          <path d="M26 60 L60 32 L94 60 V96 H26Z" fill="#f26b4f" />
          <rect x="52" y="72" width="16" height="24" fill="#8a2b1d" />
          <circle cx="40" cy="70" r="6" fill="#fff" />
          <circle cx="80" cy="70" r="6" fill="#fff" />
        </g>
      );
    case "school":
      return (
        <g>
          <rect x="34" y="40" width="52" height="54" rx="10" fill="#0f6e6a" />
          <rect x="42" y="30" width="36" height="16" rx="8" fill="none" stroke="#0f6e6a" strokeWidth="6" />
          <rect x="44" y="58" width="32" height="18" rx="4" fill="#f5b82e" />
        </g>
      );
    case "food":
      return (
        <g>
          <path d="M24 60 H96 C96 82 80 96 60 96 C40 96 24 82 24 60Z" fill="#fff" stroke="#b85c12" strokeWidth="5" />
          <path d="M34 58 C44 48 52 64 62 54 C72 44 80 60 88 54" stroke="#f5b82e" strokeWidth="6" fill="none" strokeLinecap="round" />
          <path d="M70 24 L50 58 M82 26 L58 58" stroke="#5a3a1a" strokeWidth="4" strokeLinecap="round" />
        </g>
      );
    case "sports":
      return (
        <g>
          <path d="M60 96 L60 64" stroke="#1c5d99" strokeWidth="5" strokeLinecap="round" />
          <ellipse cx="60" cy="46" rx="22" ry="26" fill="none" stroke="#1c5d99" strokeWidth="5" />
          <path d="M44 34 L76 58 M40 46 L80 46 M44 58 L76 34" stroke="#1c5d99" strokeWidth="2" />
          <circle cx="92" cy="30" r="7" fill="#fff" stroke="#f26b4f" strokeWidth="4" />
        </g>
      );
    case "travel":
      return (
        <g>
          <rect x="30" y="46" width="60" height="46" rx="8" fill="#2f6b1e" />
          <rect x="46" y="34" width="28" height="16" rx="6" fill="none" stroke="#2f6b1e" strokeWidth="6" />
          <rect x="30" y="62" width="60" height="6" fill="#f5b82e" />
        </g>
      );
  }
}

export function ThemeArt({ theme, className = "" }: { theme: ThemeId; className?: string }) {
  const [a, b] = BG[theme];
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id={`bg-${theme}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={a} />
          <stop offset="1" stopColor={b} />
        </linearGradient>
      </defs>
      <rect width="120" height="120" fill={`url(#bg-${theme})`} />
      <circle cx="98" cy="20" r="26" fill="#fff" opacity="0.35" />
      <circle cx="14" cy="108" r="30" fill="#fff" opacity="0.25" />
      <Motif theme={theme} />
    </svg>
  );
}
