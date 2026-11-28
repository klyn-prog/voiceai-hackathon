// Friendly 1–5 star bands. Always shown with words too, never stars or colour alone.

export const BAND_LABELS = ["", "Getting started", "On your way", "Good", "Great", "Excellent"] as const;

function Star({ filled, size }: { filled: boolean; size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
      <path
        d="M12 2.6l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.4l-5.8 3.1 1.1-6.5L2.6 9.4l6.5-.9z"
        fill={filled ? "var(--cc-sun)" : "transparent"}
        stroke="var(--cc-ink)"
        strokeWidth="1.8"
        strokeLinejoin="round"
        strokeDasharray={filled ? undefined : "3 2.2"}
        opacity={filled ? 1 : 0.55}
      />
    </svg>
  );
}

export function StarRating({
  value,
  size = 28,
  showLabel = true,
}: {
  value: 1 | 2 | 3 | 4 | 5;
  size?: number;
  showLabel?: boolean;
}) {
  return (
    <div className="inline-flex items-center gap-2">
      <span role="img" aria-label={`${value} out of 5 stars: ${BAND_LABELS[value]}`} className="flex gap-0.5">
        {[1, 2, 3, 4, 5].map((i) => (
          <Star key={i} filled={i <= value} size={size} />
        ))}
      </span>
      {showLabel && <span className="font-display font-semibold">{BAND_LABELS[value]}</span>}
    </div>
  );
}
