import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt =
  "The Circuit – Festivals, Retreats, Ceremonies & Sacred Sites | Psychedelic Safari";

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

// Pre-computed star field for satori compatibility
const STARS = Array.from({ length: 38 }, (_, i) => ({
  cx: (i * 47 + 17) % 1200,
  cy: ((i * 31) % 260) + 10,
  r: 0.8 + (i % 4) * 0.4,
  opacity: 0.5 + (i % 4) * 0.12,
}));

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
        position: "relative",
        overflow: "hidden",
        background: "#2a0f3f",
      }}
    >
      {/* Sky gradient */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          background:
            "linear-gradient(180deg, #2a0f3f 0%, #6a1a50 30%, #c23b78 58%, #ff7a2a 82%, #ffc94a 100%)",
        }}
      />

      {/* Stars */}
      <svg
        viewBox="0 0 1200 630"
        style={{
          position: "absolute",
          inset: 0,
          width: "1200px",
          height: "630px",
          display: "flex",
        }}
      >
        <g fill="#fff">
          {STARS.map((s, i) => (
            <circle key={i} cx={s.cx} cy={s.cy} r={s.r} opacity={s.opacity} />
          ))}
        </g>
      </svg>

      {/* Top 4-colour bar */}
      <div
        style={{
          height: "5px",
          background:
            "linear-gradient(90deg, #ff3e7f 0%, #ff3e7f 25%, #ff7a2a 25%, #ff7a2a 50%, #ffc94a 50%, #ffc94a 75%, #24e6d0 75%, #24e6d0 100%)",
          display: "flex",
          flexShrink: 0,
          position: "relative",
          zIndex: 2,
        }}
      />

      {/* Content */}
      <div
        style={{
          display: "flex",
          flex: 1,
          position: "relative",
          zIndex: 2,
        }}
      >
        {/* Left text panel */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: "48px 0 48px 56px",
            width: "560px",
            gap: "16px",
          }}
        >
          <div
            style={{
              fontFamily: fontData ? "Syne" : "sans-serif",
              fontWeight: 800,
              fontSize: "11px",
              letterSpacing: "6px",
              color: "#ffc94a",
              textTransform: "uppercase",
              display: "flex",
              alignItems: "center",
              gap: "10px",
            }}
          >
            <span>◆</span>
            <span>The Circuit</span>
            <span>◆</span>
          </div>

          <div
            style={{
              fontFamily: fontData ? "Syne" : "serif",
              fontWeight: 800,
              fontSize: "80px",
              lineHeight: "0.92",
              letterSpacing: "-2px",
              color: "#f5f2e9",
              display: "flex",
              flexDirection: "column",
              textShadow: "0 4px 24px rgba(42,15,63,0.8)",
            }}
          >
            <span>Festivals.</span>
            <span>Retreats.</span>
            <span>Sacred Sites.</span>
          </div>

          <div
            style={{
              fontFamily: "Georgia, serif",
              fontSize: "18px",
              fontStyle: "italic",
              color: "#ebe6db",
              lineHeight: "1.5",
              maxWidth: "42ch",
              display: "flex",
              opacity: 0.9,
            }}
          >
            The conscious festival scene, mapped across Southern Africa.
          </div>

          <div style={{ marginTop: "8px", display: "flex", gap: "10px" }}>
            {["Festivals", "Retreats", "Ceremonies", "Sacred Sites"].map((tag) => (
              <div
                key={tag}
                style={{
                  background: "rgba(245,242,233,0.15)",
                  border: "1px solid rgba(245,242,233,0.4)",
                  color: "#f5f2e9",
                  fontFamily: fontData ? "Syne" : "sans-serif",
                  fontWeight: 800,
                  fontSize: "9px",
                  letterSpacing: "3px",
                  textTransform: "uppercase",
                  padding: "5px 10px",
                  display: "flex",
                }}
              >
                {tag}
              </div>
            ))}
          </div>
        </div>

        {/* Right: Karoo illustration panel */}
        <div
          style={{
            display: "flex",
            flex: 1,
            flexDirection: "column",
            padding: "32px 32px 32px 24px",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              flex: 1,
              border: "1.5px solid rgba(245,242,233,0.35)",
              overflow: "hidden",
              boxShadow: "6px 6px 0 0 rgba(36,230,208,0.6)",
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
                  <linearGradient id="c-kar" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#2a0f3f" />
                    <stop offset="0.5" stopColor="#c23b78" />
                    <stop offset="1" stopColor="#ff7a2a" />
                  </linearGradient>
                </defs>
                <rect width="320" height="180" fill="url(#c-kar)" />
                <circle cx="220" cy="68" r="18" fill="#f3d87c" opacity="0.95" />
                <g fill="#fff">
                  {Array.from({ length: 22 }, (_, i) => ({
                    cx: (i * 47 + 17) % 320,
                    cy: ((i * 13) % 60) + 10,
                    r: 0.6 + (i % 3) * 0.3,
                    opacity: 0.6 + (i % 3) * 0.15,
                  })).map((s, i) => (
                    <circle key={i} cx={s.cx} cy={s.cy} r={s.r} opacity={s.opacity} />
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
                background: "#1a1917",
                borderTop: "1.5px solid rgba(245,242,233,0.35)",
                padding: "9px 14px",
                display: "flex",
              }}
            >
              <div
                style={{
                  fontFamily: fontData ? "Syne" : "sans-serif",
                  fontWeight: 800,
                  fontSize: "9px",
                  letterSpacing: "4px",
                  color: "#ffc94a",
                  textTransform: "uppercase",
                  display: "flex",
                }}
              >
                TANKWA KAROO
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Domain footer */}
      <div
        style={{
          position: "absolute",
          bottom: "18px",
          left: "56px",
          display: "flex",
          zIndex: 3,
        }}
      >
        <div
          style={{
            background: "#ffc94a",
            color: "#1a1917",
            fontFamily: fontData ? "Syne" : "sans-serif",
            fontWeight: 800,
            fontSize: "9px",
            letterSpacing: "4px",
            textTransform: "uppercase",
            padding: "5px 12px",
            display: "flex",
          }}
        >
          psychedelicsafari.guide / the-circuit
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
          position: "relative",
          zIndex: 2,
        }}
      />
    </div>,
    { ...size, fonts },
  );
}
