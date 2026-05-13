import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const MOUNTAIN_TREES = [40, 90, 230, 280];

export default async function Image() {
  return new ImageResponse(
    <div
      style={{
        width: "1200px",
        height: "630px",
        display: "flex",
        position: "relative",
        overflow: "hidden",
        background: "#ffd49a",
      }}
    >
      {/* Full-bleed mountain illustration */}
      <svg
        viewBox="0 0 320 180"
        preserveAspectRatio="xMidYMid slice"
        style={{
          position: "absolute",
          inset: 0,
          width: "1200px",
          height: "630px",
          display: "flex",
        }}
      >
        <defs>
          <linearGradient id="og-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffd49a" />
            <stop offset="1" stopColor="#e07a98" />
          </linearGradient>
        </defs>
        <rect width="320" height="180" fill="url(#og-sky)" />
        <circle cx="240" cy="50" r="14" fill="#fff" opacity="0.85" />
        <path
          d="M 0 130 L 30 120 L 60 80 L 90 50 L 130 35 L 230 35 L 250 65 L 270 95 L 295 125 L 320 130 L 320 180 L 0 180 Z"
          fill="#2a2722"
        />
        <path
          d="M 0 150 C 60 138 130 152 200 145 C 250 140 290 152 320 148 L 320 180 L 0 180 Z"
          fill="#0e1814"
        />
        {MOUNTAIN_TREES.map((x, i) => (
          <g key={i} transform={`translate(${x}, 138)`}>
            <rect x="-1" y="0" width="2" height="14" fill="#0e1814" />
            <ellipse cx="0" cy="-3" rx="6" ry="8" fill="#0e1814" />
          </g>
        ))}
      </svg>

      {/* Pink left accent strip */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          bottom: 0,
          width: "6px",
          background: "#ff3e7f",
          display: "flex",
        }}
      />

      {/* Bottom label strip */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          background: "#f5f2e9",
          borderTop: "2px solid #1a1917",
          padding: "14px 24px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div
          style={{
            fontFamily: "sans-serif",
            fontWeight: 800,
            fontSize: "12px",
            letterSpacing: "5px",
            color: "#ff3e7f",
            textTransform: "uppercase",
            display: "flex",
          }}
        >
          CAPE TOWN
        </div>
        <div
          style={{
            fontFamily: "sans-serif",
            fontWeight: 800,
            fontSize: "10px",
            letterSpacing: "3px",
            color: "#5c5850",
            textTransform: "uppercase",
            display: "flex",
          }}
        >
          psychedelicsafari.guide
        </div>
      </div>
    </div>,
    { ...size },
  );
}
