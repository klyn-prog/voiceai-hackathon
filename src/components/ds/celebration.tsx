"use client";

import { useEffect } from "react";
import { Chip } from "@/components/art/chip";

const PIECES = Array.from({ length: 18 }, (_, i) => ({
  left: (i * 53) % 100,
  delay: (i % 6) * 0.12,
  color: ["#f05a3c", "#f8b648", "#5cc8a5", "#6f4fd8", "#2563d9"][i % 5],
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
      className="fixed inset-0 z-50 grid place-items-center overflow-hidden bg-ink/60"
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
        className="flex flex-col items-center gap-2 rounded-[2rem] bg-sun px-8 py-6 font-display text-2xl font-bold text-ink shadow-lift"
        style={{ animation: "cc-pop 500ms var(--cc-ease) both" }}
      >
        <Chip mood="cheering" size={96} decorative />
        {message}
        <span className="font-sans text-sm font-semibold">Tap to continue</span>
      </span>
    </button>
  );
}
