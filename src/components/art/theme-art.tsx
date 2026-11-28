import { themeById, type ThemeId } from "@/config/themes";

// Original layered flat illustrations, one per exam theme (drawn in a 100×92 box).
// Each has a pair of "theme buddy" eyes, which can be switched off.
// To replace with illustrator art later, swap the drawing for that theme here.

const INK = "#161a3a";

function Eyes({ x, y, r = 5.5 }: { x: number; y: number; r?: number }) {
  return (
    <g transform={`translate(${x} ${y})`} className="cc-eyes">
      <circle cx="0" cy="0" r={r} fill="#fff" stroke={INK} strokeWidth="2" />
      <circle cx={r * 2.9} cy="0" r={r} fill="#fff" stroke={INK} strokeWidth="2" />
      <circle cx="1" cy="1" r={r * 0.48} fill={INK} />
      <circle cx={r * 2.9 + 1} cy="1" r={r * 0.48} fill={INK} />
    </g>
  );
}

function Windows({ x, y, cols, rows, gx, gy, fill }: { x: number; y: number; cols: number; rows: number; gx: number; gy: number; fill: string }) {
  const out = [];
  for (let r = 0; r < rows; r++)
    for (let c = 0; c < cols; c++) out.push(<rect key={`${r}${c}`} x={x + c * gx} y={y + r * gy} width="5" height="5" rx="1" fill={fill} />);
  return <g>{out}</g>;
}

function Drawing({ theme, eyes }: { theme: ThemeId; eyes: boolean }) {
  switch (theme) {
    case "food":
      return (
        <g>
          <circle cx="66" cy="40" r="34" fill={INK} />
          <circle cx="66" cy="40" r="28" fill="#fff4e6" />
          <path d="M44 34c6-6 10 6 16 0s10 6 16 0 10 6 12 2M44 44c6-6 10 6 16 0s10 6 16 0 8 4 10 2" stroke="#e8a030" strokeWidth="4.5" fill="none" strokeLinecap="round" />
          <ellipse cx="78" cy="28" rx="9" ry="8" fill="#fff" stroke="#efe2d0" strokeWidth="1" />
          <circle cx="79" cy="29" r="4.5" fill="#f8b648" />
          <path d="M50 52c4-10 14-10 16-4-6 6-12 8-16 4z" fill="#4caf50" />
          <path d="M56 50l8-4" stroke="#2e7d32" strokeWidth="1.6" />
          <circle cx="80" cy="50" r="5" fill="#fff" />
          <circle cx="80" cy="50" r="2.2" fill="#e2588a" />
          <path d="M30 4l26 30M38 2l22 32" stroke="#a8743e" strokeWidth="3.2" strokeLinecap="round" />
          {eyes && <Eyes x={58} y={66} r={7} />}
        </g>
      );
    case "community":
      return (
        <g>
          <rect x="40" y="18" width="22" height="56" fill="#fff4e6" />
          <rect x="38" y="14" width="26" height="6" rx="2" fill="#e4cdb0" />
          <rect x="64" y="30" width="24" height="44" fill="#f05a3c" />
          <rect x="62" y="26" width="28" height="6" rx="2" fill="#8e2c1e" />
          <Windows x={44} y={26} cols={2} rows={4} gx={9} gy={10} fill="#22385f" />
          <Windows x={68} y={38} cols={2} rows={3} gx={10} gy={10} fill="#fff4e6" />
          <rect x="30" y="72" width="70" height="20" fill="#7cc95a" />
          <circle cx="36" cy="66" r="10" fill="#4caf50" />
          <circle cx="94" cy="68" r="8" fill="#4caf50" />
          {eyes && <Eyes x={46} y={8} r={6} />}
        </g>
      );
    case "environment":
      return (
        <g>
          <path d="M50 92h40l-4-24H54z" fill="#b2412a" />
          <rect x="50" y="64" width="40" height="7" rx="2" fill="#d9573c" />
          <path d="M70 64V30" stroke="#2e7d32" strokeWidth="4" strokeLinecap="round" />
          <path d="M70 44c-18 0-22-16-20-22 14 0 22 10 20 22z" fill="#2e7d32" />
          <path d="M70 44c-8-4-12-10-14-16" stroke="#1b5e20" strokeWidth="1.6" fill="none" />
          <path d="M70 38c18 0 22-18 20-24-14 0-22 12-20 24z" fill="#4caf50" />
          <path d="M70 38c8-6 12-12 14-18" stroke="#1b5e20" strokeWidth="1.6" fill="none" />
          {eyes && <Eyes x={66} y={78} />}
        </g>
      );
    case "kindness":
      return (
        <g>
          <path d="M44 40h44l-4 50H48z" fill="#f8b648" />
          <path d="M54 40c0-12 26-12 26 0" stroke="#c98a00" strokeWidth="4" fill="none" />
          <path d="M58 40V22M60 30c-6-6-4-12 0-14 3 4 4 10 0 14z" stroke="#2e7d32" strokeWidth="3" fill="#7cc95a" strokeLinecap="round" />
          <circle cx="76" cy="34" r="9" fill="#f05a3c" />
          <path d="M75 25l2-6" stroke="#2e7d32" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M66 82c-8-5-12-9-12-13a5 5 0 0 1 12-2 5 5 0 0 1 12 2c0 4-4 8-12 13z" fill="#fff4e6" />
          {eyes && <Eyes x={58} y={54} />}
        </g>
      );
    case "technology":
      return (
        <g>
          <rect x="40" y="16" width="52" height="68" rx="8" fill={INK} />
          <rect x="44" y="22" width="44" height="54" rx="4" fill="#bfe3f7" />
          <rect x="46" y="24" width="40" height="24" rx="3" fill="#f8b648" />
          <circle cx="66" cy="34" r="6" fill="#a8743e" />
          <path d="M56 48c2-6 18-6 20 0" fill="#f05a3c" />
          <rect x="46" y="50" width="19" height="24" rx="3" fill="#5cc8a5" />
          <circle cx="55.5" cy="59" r="4.5" fill="#6b4226" />
          <path d="M48 74c1-5 14-5 15 0" fill="#2563d9" />
          <rect x="67" y="50" width="19" height="24" rx="3" fill="#e2588a" />
          <circle cx="76.5" cy="59" r="4.5" fill="#f2c094" />
          <path d="M69 74c1-5 14-5 15 0" fill="#fff4e6" />
          {eyes && <Eyes x={58} y={6} />}
        </g>
      );
    case "sports":
      return (
        <g>
          <ellipse cx="62" cy="34" rx="20" ry="24" fill="none" stroke="#fff4e6" strokeWidth="5" />
          <path d="M48 20l28 28M44 34h36M48 48l28-28M62 12v44" stroke="#fff4e6" strokeWidth="1.4" opacity=".6" />
          <path d="M62 58l-4 30" stroke="#fff4e6" strokeWidth="6" strokeLinecap="round" />
          <path d="M78 66l10-14 10 14z" fill="#fff4e6" stroke={INK} strokeWidth="2" />
          <circle cx="88" cy="70" r="6" fill="#f05a3c" />
          {eyes && <Eyes x={54} y={30} />}
        </g>
      );
    case "responsibility":
      return (
        <g>
          <path d="M36 52h40l-4 30H40z" fill="#5cc8a5" />
          <path d="M76 58c12-2 18-10 20-16" stroke="#5cc8a5" strokeWidth="6" fill="none" strokeLinecap="round" />
          <path d="M90 38l8-4 2 8z" fill="#5cc8a5" />
          <path d="M40 52c0-10 32-10 32 0" stroke="#3a9e80" strokeWidth="4" fill="none" />
          <g fill="#bfe3f7">
            <circle cx="96" cy="50" r="2.5" />
            <circle cx="92" cy="58" r="2" />
            <circle cx="99" cy="60" r="2" />
          </g>
          <path d="M22 92h22l-2-16H24z" fill="#b2412a" />
          <path d="M33 76V58M33 66c-8 0-10-6-9-9 6 0 10 4 9 9zM33 62c8 0 10-6 9-9-6 0-10 4-9 9z" stroke="#4caf50" strokeWidth="3" fill="#7cc95a" strokeLinecap="round" />
          {eyes && <Eyes x={44} y={64} />}
        </g>
      );
    case "family":
      return (
        <g>
          <path d="M34 50 64 24l30 26v40H34z" fill="#fff4e6" />
          <path d="M28 52 64 20l36 32" stroke="#f05a3c" strokeWidth="7" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="56" y="66" width="16" height="24" rx="2" fill="#a8743e" />
          <rect x="40" y="58" width="12" height="12" rx="2" fill="#f8b648" />
          <rect x="76" y="58" width="12" height="12" rx="2" fill="#f8b648" />
          <path d="M46 8v8M82 8v8" stroke={INK} strokeWidth="1.6" />
          <ellipse cx="46" cy="22" rx="7" ry="9" fill="#f05a3c" />
          <ellipse cx="82" cy="22" rx="7" ry="9" fill="#f8b648" />
          <rect x="43" y="12" width="6" height="2.5" fill="#c98a00" />
          <rect x="79" y="12" width="6" height="2.5" fill="#c98a00" />
          {eyes && <Eyes x={56} y={46} />}
        </g>
      );
    case "school":
      return (
        <g>
          <rect x="40" y="24" width="48" height="62" rx="14" fill="#f8b648" />
          <path d="M52 24c0-14 24-14 24 0" stroke="#c98a00" strokeWidth="5" fill="none" />
          <rect x="48" y="52" width="32" height="24" rx="6" fill="#f05a3c" />
          <rect x="60" y="50" width="8" height="8" rx="2" fill={INK} />
          <path d="M26 88l10-40 6 2-10 40z" fill="#fff4e6" stroke={INK} strokeWidth="1.5" />
          <path d="M26 88l2-8 4 1z" fill={INK} />
          {eyes && <Eyes x={50} y={34} />}
        </g>
      );
    case "travel":
      return (
        <g>
          <rect x="38" y="30" width="54" height="56" rx="8" fill="#22385f" />
          <rect x="54" y="18" width="22" height="14" rx="5" fill="none" stroke="#22385f" strokeWidth="5" />
          <rect x="38" y="52" width="54" height="7" fill="#f8b648" />
          <circle cx="50" cy="42" r="6" fill="#f05a3c" />
          <rect x="68" y="66" width="16" height="10" rx="3" fill="#5cc8a5" />
          <circle cx="46" cy="90" r="3.5" fill={INK} />
          <circle cx="84" cy="90" r="3.5" fill={INK} />
          {eyes && <Eyes x={58} y={36} />}
        </g>
      );
  }
}

/** Illustration only (transparent background), e.g. on top of a coloured pill or tile. */
export function ThemeIllustration({
  theme,
  className = "",
  eyes = true,
}: {
  theme: ThemeId;
  className?: string;
  eyes?: boolean;
}) {
  return (
    <svg viewBox="0 0 100 92" className={className} aria-hidden preserveAspectRatio="xMaxYMid meet">
      <Drawing theme={theme} eyes={eyes} />
    </svg>
  );
}

/** Illustration on its theme's colour (used on Story Cards). */
export function ThemeArt({ theme, className = "", eyes = true }: { theme: ThemeId; className?: string; eyes?: boolean }) {
  const t = themeById(theme);
  return (
    <svg viewBox="0 0 100 92" className={className} aria-hidden preserveAspectRatio="xMidYMid slice" style={{ background: t.color }}>
      <rect width="100" height="92" fill={t.color} />
      <g transform="translate(-14 2)">
        <Drawing theme={theme} eyes={eyes} />
      </g>
    </svg>
  );
}
