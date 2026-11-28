import { ImageResponse } from "next/og";

/** The ChitChamp app icon: a speech bubble with a star, on coral. Made in code, no image files needed. */
export function renderAppIcon(size: number, { maskable = false } = {}) {
  // "Maskable" icons get extra padding so Android can crop them into circles safely.
  const pad = maskable ? size * 0.18 : size * 0.1;
  const bubble = size - pad * 2;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#b83e2c",
          borderRadius: maskable ? 0 : size * 0.22,
        }}
      >
        <div
          style={{
            width: bubble,
            height: bubble * 0.78,
            background: "#fff8f0",
            borderRadius: bubble * 0.32,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            position: "relative",
          }}
        >
          <svg width={bubble * 0.5} height={bubble * 0.5} viewBox="0 0 24 24">
            <path
              d="M12 2.6l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.4l-5.8 3.1 1.1-6.5L2.6 9.4l6.5-.9z"
              fill="#f5b82e"
              stroke="#7a4d00"
              strokeWidth="1.2"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>
    ),
    { width: size, height: size },
  );
}
