"use client";

import { useEffect, useRef, useState } from "react";

function mmss(total: number) {
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}

/**
 * Big, calm countdown. Turns amber (never red, never flashing) in the last minute.
 * Screen readers hear it once a minute, and at 30 and 10 seconds.
 */
export function CountdownTimer({
  seconds,
  amberAt = 60,
  running = true,
  onDone,
  size = 200,
  label = "Preparation time",
}: {
  seconds: number;
  amberAt?: number;
  running?: boolean;
  onDone?: () => void;
  size?: number;
  label?: string;
}) {
  const [left, setLeft] = useState(seconds);
  const done = useRef(onDone);
  useEffect(() => {
    done.current = onDone;
  }, [onDone]);

  useEffect(() => {
    if (!running) return;
    const started = Date.now();
    const startLeft = left;
    const id = setInterval(() => {
      const next = Math.max(0, startLeft - Math.floor((Date.now() - started) / 1000));
      setLeft(next);
      if (next === 0) {
        clearInterval(id);
        done.current?.();
      }
    }, 250);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- restart only when running changes
  }, [running]);

  const amber = left <= amberAt;
  const r = 44;
  const circ = 2 * Math.PI * r;
  const frac = seconds > 0 ? left / seconds : 0;
  const announce =
    left > 0 && (left % 60 === 0 || left === 30 || left === 10)
      ? `${left >= 60 ? `${left / 60} minute${left === 60 ? "" : "s"}` : `${left} seconds`} left`
      : "";

  return (
    <div className="flex flex-col items-center gap-2">
      <div
        className={`relative grid place-items-center rounded-full transition-colors duration-700 ${
          amber ? "bg-amber" : "bg-surface"
        } shadow-card`}
        style={{ width: size, height: size }}
      >
        <svg viewBox="0 0 100 100" className="absolute inset-0 -rotate-90" aria-hidden>
          <circle cx="50" cy="50" r={r} fill="none" stroke="var(--cc-line)" strokeWidth="6" />
          <circle
            cx="50"
            cy="50"
            r={r}
            fill="none"
            stroke={amber ? "var(--cc-amber-line)" : "var(--cc-coral)"}
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray={circ}
            strokeDashoffset={circ * (1 - frac)}
            style={{ transition: "stroke-dashoffset 1s linear, stroke 0.7s" }}
          />
        </svg>
        <div className="relative text-center">
          <div className="font-display font-bold tabular-nums leading-none" style={{ fontSize: size * 0.24 }}>
            {mmss(left)}
          </div>
          <div className="mt-1 font-display text-sm font-semibold text-ink-soft">{amber ? "Last minute" : label}</div>
        </div>
      </div>
      <span className="sr-only" aria-live="polite">
        {announce}
      </span>
    </div>
  );
}
