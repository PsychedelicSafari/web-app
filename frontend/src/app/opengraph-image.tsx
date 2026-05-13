import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

async function loadSyneFont() {
  try {
    const css = await fetch("https://fonts.googleapis.com/css2?family=Syne:wght@800&display=swap", {
      headers: { "User-Agent": "Mozilla/5.0" },
    }).then((r) => r.text());
    const url = css.match(/src: url\((.+?)\) format/)?.[1];
    if (!url) throw new Error("Font URL not found");
    return fetch(url).then((r) => r.arrayBuffer());
  } catch {
    return null;
  }
}

// Pre-computed star positions for the Karoo panel
const KAROO_STARS = Array.from({ length: 22 }, (_, i) => ({
  cx: (i * 47 + 17) % 320,
  cy: ((i * 13) % 60) + 10,
  r: 0.6 + (i % 3) * 0.3,
  opacity: 0.6 + (i % 3) * 0.15,
}));

// Tree positions for the mountain panel
const MOUNTAIN_TREES = [40, 90, 230, 280];

export default async function Image() {
  const fontData = await loadSyneFont();
  const fonts = fontData
    ? [{ name: "Syne", data: fontData, weight: 800 as const, style: "normal" as const }]
    : [];

  return new ImageResponse(
    <div
      style={{
        width: "1200px",
        height: "630px",
        display: "flex",
        flexDirection: "column",
        background: "#f5c4ce",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Dot grid background */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          backgroundImage: "radial-gradient(circle, rgba(26,25,23,0.12) 1px, transparent 1px)",
          backgroundSize: "22px 22px",
        }}
      />

      {/* Top 4-colour bar */}
      <div
        style={{
          height: "5px",
          background:
            "linear-gradient(90deg, #ff3e7f 0%, #ff3e7f 25%, #ff7a2a 25%, #ff7a2a 50%, #ffc94a 50%, #ffc94a 75%, #24e6d0 75%, #24e6d0 100%)",
          display: "flex",
          flexShrink: 0,
        }}
      />

      {/* Body: brand left + three illustrated panels */}
      <div
        style={{
          display: "flex",
          flex: 1,
          padding: "28px 28px 28px 44px",
          gap: "28px",
          alignItems: "stretch",
        }}
      >
        {/* Brand block */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            width: "268px",
            flexShrink: 0,
            justifyContent: "center",
            gap: "14px",
          }}
        >
          <div
            style={{
              fontFamily: fontData ? "Syne" : "sans-serif",
              fontWeight: 800,
              fontSize: "10px",
              letterSpacing: "5px",
              color: "#ff3e7f",
              textTransform: "uppercase",
              display: "flex",
              alignItems: "center",
              gap: "8px",
            }}
          >
            <span>◆</span>
            <span>Cape Town · South Africa · Est. 2021</span>
            <span>◆</span>
          </div>

          <div
            style={{
              fontFamily: fontData ? "Syne" : "serif",
              fontWeight: 800,
              fontSize: "56px",
              lineHeight: "0.92",
              letterSpacing: "-1px",
              color: "#1a1917",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <span>Psychedelic</span>
            <span>Safari</span>
          </div>

          <div
            style={{
              fontFamily: "Georgia, serif",
              fontSize: "14px",
              fontStyle: "italic",
              color: "#4a4640",
              lineHeight: "1.55",
              display: "flex",
            }}
          >
            Curated wellness tourism in the wild edge of Southern Africa
          </div>

          <div style={{ marginTop: "4px", display: "flex" }}>
            <div
              style={{
                background: "#1a1917",
                color: "#f5f2e9",
                fontFamily: fontData ? "Syne" : "sans-serif",
                fontWeight: 800,
                fontSize: "9px",
                letterSpacing: "3px",
                textTransform: "uppercase",
                padding: "6px 14px",
                display: "flex",
              }}
            >
              psychedelicsafari.guide
            </div>
          </div>
        </div>

        {/* Three illustrated panels */}
        <div style={{ display: "flex", flex: 1, gap: "14px" }}>
          {/* Cape Town — mountain */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              flex: 1,
              border: "1.5px solid #1a1917",
              overflow: "hidden",
              boxShadow: "5px 5px 0 0 #ff3e7f",
            }}
          >
            <div style={{ display: "flex", flex: 1, position: "relative" }}>
              <div
                style={{
                  position: "absolute",
                  left: 0,
                  top: 0,
                  bottom: 0,
                  width: "5px",
                  background: "#ff3e7f",
                  display: "flex",
                }}
              />
              <svg
                viewBox="0 0 320 180"
                style={{ width: "100%", height: "100%", display: "block" }}
              >
                <defs>
                  <linearGradient id="og-mtn" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#ffd49a" />
                    <stop offset="1" stopColor="#e07a98" />
                  </linearGradient>
                </defs>
                <rect width="320" height="180" fill="url(#og-mtn)" />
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
            </div>
            <div
              style={{
                background: "#f5f2e9",
                borderTop: "1.5px solid #1a1917",
                padding: "9px 12px",
                display: "flex",
              }}
            >
              <div
                style={{
                  fontFamily: fontData ? "Syne" : "sans-serif",
                  fontWeight: 800,
                  fontSize: "9px",
                  letterSpacing: "4px",
                  color: "#ff3e7f",
                  textTransform: "uppercase",
                  display: "flex",
                }}
              >
                CAPE TOWN
              </div>
            </div>
          </div>

          {/* Tankwa Karoo — night sky */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              flex: 1,
              border: "1.5px solid #1a1917",
              overflow: "hidden",
              boxShadow: "5px 5px 0 0 #24e6d0",
            }}
          >
            <div style={{ display: "flex", flex: 1, position: "relative" }}>
              <div
                style={{
                  position: "absolute",
                  left: 0,
                  top: 0,
                  bottom: 0,
                  width: "5px",
                  background: "#24e6d0",
                  display: "flex",
                }}
              />
              <svg
                viewBox="0 0 320 180"
                style={{ width: "100%", height: "100%", display: "block" }}
              >
                <defs>
                  <linearGradient id="og-kar" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#2a0f3f" />
                    <stop offset="0.5" stopColor="#c23b78" />
                    <stop offset="1" stopColor="#ff7a2a" />
                  </linearGradient>
                </defs>
                <rect width="320" height="180" fill="url(#og-kar)" />
                <circle cx="220" cy="68" r="18" fill="#f3d87c" opacity="0.95" />
                <g fill="#fff">
                  {KAROO_STARS.map((s, i) => (
                    <circle
                      key={i}
                      cx={s.cx}
                      cy={s.cy}
                      r={s.r}
                      opacity={s.opacity}
                    />
                  ))}
                </g>
                <path
                  d="M 0 140 L 60 132 L 120 138 L 200 130 L 260 136 L 320 132 L 320 180 L 0 180 Z"
                  fill="#3a1226"
                  opacity="0.85"
                />
                <line
                  x1="0"
                  y1="155"
                  x2="320"
                  y2="155"
                  stroke="#f5d8a8"
                  strokeWidth="1"
                  opacity="0.55"
                />
                <g transform="translate(160, 154)">
                  <polygon points="0,-8 4,0 -4,0" fill="#1a1917" />
                  <rect x="-1" y="0" width="2" height="6" fill="#1a1917" />
                </g>
              </svg>
            </div>
            <div
              style={{
                background: "#f5f2e9",
                borderTop: "1.5px solid #1a1917",
                padding: "9px 12px",
                display: "flex",
              }}
            >
              <div
                style={{
                  fontFamily: fontData ? "Syne" : "sans-serif",
                  fontWeight: 800,
                  fontSize: "9px",
                  letterSpacing: "4px",
                  color: "#ff3e7f",
                  textTransform: "uppercase",
                  display: "flex",
                }}
              >
                TANKWA KAROO
              </div>
            </div>
          </div>

          {/* Beyond Cape Town — city skyline */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              flex: 1,
              border: "1.5px solid #1a1917",
              overflow: "hidden",
              boxShadow: "5px 5px 0 0 #ffc94a",
            }}
          >
            <div style={{ display: "flex", flex: 1, position: "relative" }}>
              <div
                style={{
                  position: "absolute",
                  left: 0,
                  top: 0,
                  bottom: 0,
                  width: "5px",
                  background: "#ffc94a",
                  display: "flex",
                }}
              />
              <svg
                viewBox="0 0 320 180"
                style={{ width: "100%", height: "100%", display: "block" }}
              >
                <defs>
                  <linearGradient id="og-bey" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#f3d87c" />
                    <stop offset="1" stopColor="#b86b32" />
                  </linearGradient>
                </defs>
                <rect width="320" height="180" fill="url(#og-bey)" />
                <g fill="#1a1917">
                  <rect x="20" y="100" width="14" height="50" />
                  <rect x="36" y="86" width="10" height="64" />
                  <rect x="48" y="96" width="14" height="54" />
                  <rect x="64" y="110" width="10" height="40" />
                  <rect x="76" y="100" width="14" height="50" />
                  <rect x="130" y="115" width="12" height="35" />
                  <rect x="144" y="100" width="16" height="50" />
                  <rect x="162" y="108" width="10" height="42" />
                  <rect x="174" y="118" width="14" height="32" />
                  <path d="M 230 150 C 250 130 270 145 290 130 C 305 122 318 138 320 134 L 320 180 L 230 180 Z" />
                </g>
                <path d="M 0 150 L 320 150 L 320 180 L 0 180 Z" fill="#1a1917" />
                <path
                  d="M 60 130 C 100 110 160 110 200 130"
                  stroke="#ffc94a"
                  strokeWidth="1.6"
                  fill="none"
                  strokeDasharray="3 4"
                  opacity="0.9"
                />
                <path
                  d="M 200 130 C 240 138 270 138 290 130"
                  stroke="#ffc94a"
                  strokeWidth="1.6"
                  fill="none"
                  strokeDasharray="3 4"
                  opacity="0.9"
                />
              </svg>
            </div>
            <div
              style={{
                background: "#f5f2e9",
                borderTop: "1.5px solid #1a1917",
                padding: "9px 12px",
                display: "flex",
              }}
            >
              <div
                style={{
                  fontFamily: fontData ? "Syne" : "sans-serif",
                  fontWeight: 800,
                  fontSize: "9px",
                  letterSpacing: "4px",
                  color: "#ff3e7f",
                  textTransform: "uppercase",
                  display: "flex",
                }}
              >
                BEYOND CAPE TOWN
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom 4-colour bar */}
      <div
        style={{
          height: "5px",
          background:
            "linear-gradient(90deg, #ff3e7f 0%, #ff3e7f 25%, #ff7a2a 25%, #ff7a2a 50%, #ffc94a 50%, #ffc94a 75%, #24e6d0 75%, #24e6d0 100%)",
          display: "flex",
          flexShrink: 0,
        }}
      />
    </div>,
    { ...size, fonts },
  );
}
