// Original flat-illustration backdrops with a Singapore feel.
// Soft colours so text on top stays readable. No real logos, brands or landmarks' trademarks.

export type SceneId = "hdb" | "mrt" | "hawker" | "voiddeck" | "field";

export const SCENES: { id: SceneId; label: string }[] = [
  { id: "hdb", label: "HDB estate" },
  { id: "mrt", label: "MRT train" },
  { id: "hawker", label: "Hawker centre" },
  { id: "voiddeck", label: "Void deck" },
  { id: "field", label: "School field" },
];

function Windows({ x, y, cols, rows, gap = 10, w = 6, h = 6, fill = "#fff" }: {
  x: number; y: number; cols: number; rows: number; gap?: number; w?: number; h?: number; fill?: string;
}) {
  const out = [];
  for (let r = 0; r < rows; r++)
    for (let c = 0; c < cols; c++)
      out.push(<rect key={`${r}-${c}`} x={x + c * gap} y={y + r * gap} width={w} height={h} rx="1" fill={fill} />);
  return <g opacity="0.9">{out}</g>;
}

function Tree({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="-3" y="0" width="6" height="22" fill="#8a5a3c" />
      <circle cx="0" cy="-6" r="16" fill="#6cbf3f" />
      <circle cx="-10" cy="2" r="11" fill="#4c9a2a" />
      <circle cx="11" cy="1" r="12" fill="#5aad35" />
    </g>
  );
}

function Hdb() {
  return (
    <g>
      <rect width="400" height="240" fill="#dff1fb" />
      <circle cx="340" cy="46" r="22" fill="#fff4c2" />
      <rect x="20" y="70" width="70" height="140" fill="#f7d9a8" />
      <Windows x={28} y={80} cols={5} rows={12} gap={11} />
      <rect x="20" y="64" width="70" height="8" fill="#e8b97a" />
      <rect x="110" y="40" width="80" height="170" fill="#f4b9a6" />
      <Windows x={118} y={50} cols={6} rows={14} gap={11} />
      <rect x="110" y="34" width="80" height="8" fill="#e09883" />
      <rect x="210" y="86" width="64" height="124" fill="#bfe0d9" />
      <Windows x={218} y={96} cols={5} rows={10} gap={11} />
      <rect x="292" y="60" width="86" height="150" fill="#d9cdf5" />
      <Windows x={300} y={70} cols={7} rows={12} gap={11} />
      <rect y="206" width="400" height="34" fill="#a9d98a" />
      <Tree x={100} y={196} />
      <Tree x={286} y={198} s={0.9} />
    </g>
  );
}

function Mrt() {
  return (
    <g>
      <rect width="400" height="240" fill="#e4f2fb" />
      <rect x="10" y="120" width="60" height="90" fill="#f4b9a6" opacity="0.6" />
      <rect x="320" y="100" width="70" height="110" fill="#f7d9a8" opacity="0.6" />
      {/* Viaduct */}
      <rect y="150" width="400" height="14" fill="#c9c2b8" />
      {[60, 180, 300].map((x) => (
        <rect key={x} x={x} y="164" width="22" height="50" fill="#d8d1c7" />
      ))}
      {/* Train */}
      <g>
        <rect x="40" y="104" width="320" height="46" rx="16" fill="#ffffff" stroke="#b9c4cc" strokeWidth="3" />
        <rect x="40" y="134" width="320" height="8" fill="#0f6e6a" />
        <rect x="40" y="126" width="320" height="6" fill="#f26b4f" />
        {[64, 120, 176, 232, 288].map((x) => (
          <rect key={x} x={x} y="112" width="40" height="14" rx="4" fill="#a9d4fb" />
        ))}
        <rect x="342" y="112" width="12" height="14" rx="4" fill="#a9d4fb" />
      </g>
      <rect y="212" width="400" height="28" fill="#a9d98a" />
      <Tree x={150} y={204} s={0.8} />
    </g>
  );
}

function Hawker() {
  return (
    <g>
      <rect width="400" height="240" fill="#fff3df" />
      {/* Roof */}
      <path d="M0 60 L200 20 L400 60 V74 H0Z" fill="#e09883" />
      <rect y="74" width="400" height="8" fill="#c9765f" />
      {[30, 130, 270, 370].map((x) => (
        <rect key={x} x={x - 4} y="82" width="8" height="130" fill="#e6d4bd" />
      ))}
      {/* Stalls */}
      {[
        [40, "#f5b82e"],
        [150, "#0f6e6a"],
        [260, "#f26b4f"],
      ].map(([x, c]) => (
        <g key={x as number}>
          <rect x={x as number} y="100" width="96" height="70" rx="4" fill="#fff" />
          <rect x={x as number} y="94" width="96" height="18" rx="4" fill={c as string} />
          <rect x={(x as number) + 10} y="124" width="34" height="22" rx="3" fill="#ffe6cc" />
          <rect x={(x as number) + 52} y="124" width="34" height="22" rx="3" fill="#ffe6cc" />
        </g>
      ))}
      {/* Tables & stools */}
      {[80, 200, 320].map((x) => (
        <g key={x}>
          <ellipse cx={x} cy="200" rx="30" ry="8" fill="#d8b28a" />
          <rect x={x - 3} y="200" width="6" height="18" fill="#b98d62" />
          <circle cx={x - 40} cy="214" r="7" fill="#f26b4f" />
          <circle cx={x + 40} cy="214" r="7" fill="#f26b4f" />
          <ellipse cx={x - 8} cy="196" rx="8" ry="3" fill="#fff" />
        </g>
      ))}
      <rect y="222" width="400" height="18" fill="#e6d4bd" />
    </g>
  );
}

function VoidDeck() {
  return (
    <g>
      <rect width="400" height="240" fill="#f3efe8" />
      {/* Ceiling + pillars */}
      <rect width="400" height="40" fill="#f4b9a6" />
      <Windows x={20} y={8} cols={36} rows={2} gap={10.5} w={6} h={5} />
      {[40, 150, 260, 370].map((x) => (
        <g key={x}>
          <rect x={x - 10} y="40" width="20" height="172" fill="#e9dfd2" />
          <rect x={x - 10} y="40" width="20" height="12" fill="#ddd0bf" />
        </g>
      ))}
      {/* Stone table & stools */}
      <ellipse cx="205" cy="176" rx="34" ry="10" fill="#c9c2b8" />
      <rect x="198" y="176" width="14" height="30" fill="#b9b1a6" />
      <ellipse cx="150" cy="200" rx="10" ry="5" fill="#c9c2b8" />
      <ellipse cx="260" cy="200" rx="10" ry="5" fill="#c9c2b8" />
      {/* Letterboxes + bicycle */}
      <rect x="290" y="96" width="60" height="56" rx="3" fill="#bfe0d9" />
      <Windows x={295} y={102} cols={5} rows={4} gap={11} w={8} h={8} fill="#8fc9bf" />
      <g stroke="#1c5d99" strokeWidth="3" fill="none">
        <circle cx="80" cy="196" r="14" />
        <circle cx="120" cy="196" r="14" />
        <path d="M80 196 L96 174 L120 196 M96 174 H112 L120 196" />
      </g>
      <rect y="212" width="400" height="28" fill="#d6cbbd" />
      <rect y="212" width="400" height="28" fill="url(#vd-tiles)" />
      <defs>
        <pattern id="vd-tiles" width="20" height="14" patternUnits="userSpaceOnUse">
          <path d="M0 0 H20 V14" fill="none" stroke="#c9bcac" strokeWidth="1" />
        </pattern>
      </defs>
    </g>
  );
}

function Field() {
  return (
    <g>
      <rect width="400" height="240" fill="#e2f3fb" />
      <circle cx="60" cy="44" r="20" fill="#fff4c2" />
      {/* School block */}
      <rect x="230" y="70" width="160" height="80" fill="#f7d9a8" />
      <rect x="230" y="62" width="160" height="10" fill="#e09883" />
      <Windows x={240} y={80} cols={10} rows={3} gap={15} w={10} h={12} fill="#cfe7f7" />
      {/* Field + track */}
      <rect y="150" width="400" height="90" fill="#8fd16a" />
      <ellipse cx="160" cy="196" rx="150" ry="34" fill="none" stroke="#f26b4f" strokeWidth="10" opacity="0.8" />
      <ellipse cx="160" cy="196" rx="150" ry="34" fill="none" stroke="#fff" strokeWidth="1.5" strokeDasharray="6 6" />
      {/* Goal post */}
      <path d="M330 200 V164 H380 V200" stroke="#fff" strokeWidth="4" fill="none" />
      <Tree x={30} y={142} />
      <Tree x={200} y={140} s={0.85} />
    </g>
  );
}

export function SgScene({ scene, className = "" }: { scene: SceneId; className?: string }) {
  return (
    <svg viewBox="0 0 400 240" className={className} aria-hidden preserveAspectRatio="xMidYMid slice">
      {scene === "hdb" && <Hdb />}
      {scene === "mrt" && <Mrt />}
      {scene === "hawker" && <Hawker />}
      {scene === "voiddeck" && <VoidDeck />}
      {scene === "field" && <Field />}
    </svg>
  );
}
