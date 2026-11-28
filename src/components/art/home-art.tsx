// Layered flat illustrations for the home screen's pill cards. Original art.

/** A tilted photo of an HDB estate, with a little "…" speech bubble. */
export function PhotoArt({ className = "" }: { className?: string }) {
  const win = [];
  for (const [x, y, cols, rows, g] of [
    [38, 50, 2, 3, 8],
    [60, 40, 3, 4, 6],
    [86, 56, 2, 2, 8],
  ] as const)
    for (let r = 0; r < rows; r++)
      for (let c = 0; c < cols; c++) win.push(<rect key={`${x}-${r}-${c}`} x={x + c * g} y={y + r * 8} width="4" height="4" fill="#22385f" />);
  return (
    <svg viewBox="0 0 130 116" className={className} aria-hidden>
      <g transform="rotate(-8 70 60)">
        <rect x="22" y="14" width="96" height="88" rx="6" fill="#fff" stroke="#161a3a" strokeWidth="3" />
        <rect x="30" y="22" width="80" height="60" rx="3" fill="#bfe3f7" />
        <circle cx="96" cy="34" r="8" fill="#fff1b8" />
        <rect x="34" y="44" width="20" height="38" fill="#f8b648" />
        <rect x="34" y="40" width="20" height="5" fill="#c98a00" />
        <rect x="56" y="34" width="24" height="48" fill="#fff4e6" />
        <rect x="56" y="30" width="24" height="5" fill="#e4cdb0" />
        <rect x="82" y="50" width="24" height="32" fill="#5cc8a5" />
        <rect x="82" y="46" width="24" height="5" fill="#3a9e80" />
        {win}
        <rect x="30" y="74" width="80" height="8" fill="#7cc95a" />
        <circle cx="44" cy="74" r="8" fill="#4caf50" />
        <circle cx="100" cy="74" r="7" fill="#4caf50" />
      </g>
      <path d="M10 18h30a8 8 0 0 1 8 8v12a8 8 0 0 1-8 8H28l-9 7 1-7H10a8 8 0 0 1-8-8V26a8 8 0 0 1 8-8z" fill="#161a3a" />
      <circle cx="16" cy="32" r="3" fill="#fff" />
      <circle cx="25" cy="32" r="3" fill="#fff" />
      <circle cx="34" cy="32" r="3" fill="#fff" />
    </svg>
  );
}

/** A fan of three collectible Story Cards. */
export function CardsArt({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 130 116" className={className} aria-hidden>
      <g transform="rotate(-16 64 96)">
        <rect x="34" y="20" width="56" height="78" rx="9" fill="#c93f72" stroke="#161a3a" strokeWidth="3" />
        <rect x="39" y="25" width="46" height="68" rx="6" fill="#fff4e6" />
        <circle cx="62" cy="50" r="14" fill="#c93f72" />
        <path d="M62 58c-7-4-11-8-11-12a5 5 0 0 1 11-2 5 5 0 0 1 11 2c0 4-4 8-11 12z" fill="#fff" />
      </g>
      <g transform="rotate(2 64 96)">
        <rect x="40" y="16" width="56" height="78" rx="9" fill="#f8b648" stroke="#161a3a" strokeWidth="3" />
        <rect x="45" y="21" width="46" height="68" rx="6" fill="#fff4e6" />
        <circle cx="68" cy="46" r="14" fill="#2e7d32" />
        <path d="M68 56V40M68 46c-7 0-9-6-8-9 6 0 9 4 8 9zM68 50c7 0 9-6 8-9-6 0-9 4-8 9z" stroke="#fff" strokeWidth="2.4" fill="#fff" strokeLinecap="round" />
        <rect x="53" y="68" width="30" height="5" rx="2.5" fill="#d9c9b4" />
        <rect x="53" y="77" width="20" height="5" rx="2.5" fill="#d9c9b4" />
      </g>
      <g transform="rotate(18 64 96)">
        <rect x="46" y="14" width="56" height="78" rx="9" fill="#2563d9" stroke="#161a3a" strokeWidth="3" />
        <rect x="51" y="19" width="46" height="68" rx="6" fill="#fff4e6" />
        <circle cx="74" cy="44" r="14" fill="#f05a3c" />
        <path d="M74 36l2.6 5.4 6 .8-4.3 4.2 1 5.9-5.3-2.8-5.3 2.8 1-5.9-4.3-4.2 6-.8z" fill="#fff" />
      </g>
    </svg>
  );
}
