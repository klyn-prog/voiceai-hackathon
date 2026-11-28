"use client";

import { useEffect } from "react";

const PIECES = Array.from({ length: 18 }, (_, i) => ({
  left: (i * 53) % 100,
  delay: (i % 6) * 0.12,
  color: ["#f26b4f", "#f5b82e", "#0f6e6a", "#5b3fa8", "#1c5d99"][i % 5],
  rotate: (i * 47) % 360,
}));

/**
 * A short celebration (about 2 seconds). Tap anywhere to skip.
 * With "reduce motion" on, it shows the message without any falling confetti.
 */
export function Celebration({ message, onDone }: { message: string; onDone: () => void }) {
  useEffect(() => {
    const t = setTimeout(onDone, 2200);
    return () => clearTimeout(t);
  }, [onDone]);

  return (
    <button
      type="button"
      onClick={onDone}
      className="fixed inset-0 z-50 grid place-items-center overflow-hidden bg-cream/80"
      aria-label={`${message}. Tap to continue.`}
    >
      <style>{`
        @keyframes cc-fall { from { transform: translateY(-10vh) rotate(0); } to { transform: translateY(110vh) rotate(540deg); } }
        @media (prefers-reduced-motion: reduce) { .cc-confetti { display: none; } }
      `}</style>
      {PIECES.map((p, i) => (
        <span
          key={i}
          aria-hidden
          className="cc-confetti absolute top-0 h-3 w-2 rounded-sm"
          style={{
            left: `${p.left}%`,
            background: p.color,
            transform: `rotate(${p.rotate}deg)`,
            animation: `cc-fall 1.8s ${p.delay}s ease-in both`,
          }}
        />
      ))}
      <span
        className="rounded-3xl bg-surface px-8 py-6 text-2xl font-extrabold shadow-lift"
        style={{ animation: "cc-pop 500ms var(--cc-ease) both" }}
      >
        {message}
        <span className="mt-2 block text-sm font-bold text-ink-soft">Tap to continue</span>
      </span>
    </button>
  );
}
