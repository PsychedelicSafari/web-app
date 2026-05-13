import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt =
  "Field Notes – Dispatches from the edge of psychedelic experience | Psychedelic Safari";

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

// Tree positions for mountain panel
const TREES = [40, 90, 230, 280];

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
        background: "#f5f2e9",
      }}
    >
      {/* Subtle dot grid */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          backgroundImage: "radial-gradient(circle, rgba(26,25,23,0.1) 1px, transparent 1px)",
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
          position: "relative",
          zIndex: 2,
        }}
      />

      {/* Body */}
      <div
        style={{
          display: "flex",
          flex: 1,
          position: "relative",
          zIndex: 1,
        }}
      >
        {/* Left: Mountain illustration panel */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            width: "520px",
            padding: "32px 24px 32px 32px",
            flexShrink: 0,
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              flex: 1,
              border: "1.5px solid #1a1917",
              overflow: "hidden",
              boxShadow: "6px 6px 0 0 #ff3e7f",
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
                  <linearGradient id="fn-mtn" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#ffd49a" />
                    <stop offset="1" stopColor="#e07a98" />
                  </linearGradient>
                </defs>
                <rect width="320" height="180" fill="url(#fn-mtn)" />
                <circle cx="240" cy="50" r="14" fill="#fff" opacity="0.85" />
                <path
                  d="M 0 130 L 30 120 L 60 80 L 90 50 L 130 35 L 230 35 L 250 65 L 270 95 L 295 125 L 320 130 L 320 180 L 0 180 Z"
                  fill="#2a2722"
                />
                <path
                  d="M 0 150 C 60 138 130 152 200 145 C 250 140 290 152 320 148 L 320 180 L 0 180 Z"
                  fill="#0e1814"
                />
                {TREES.map((x, i) => (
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
                  color: "#ff3e7f",
                  textTransform: "uppercase",
                  display: "flex",
                }}
              >
                CAPE TOWN · TABLE MOUNTAIN
              </div>
            </div>
          </div>
        </div>

        {/* Vertical separator */}
        <div
          style={{
            width: "1.5px",
            background: "#1a1917",
            opacity: 0.15,
            display: "flex",
            alignSelf: "stretch",
            margin: "32px 0",
          }}
        />

        {/* Right text panel */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: "48px 48px 48px 44px",
            flex: 1,
            gap: "16px",
          }}
        >
          <div
            style={{
              fontFamily: fontData ? "Syne" : "sans-serif",
              fontWeight: 800,
              fontSize: "11px",
              letterSpacing: "6px",
              color: "#ff3e7f",
              textTransform: "uppercase",
              display: "flex",
              alignItems: "center",
              gap: "10px",
            }}
          >
            <span>◆</span>
            <span>Field Notes</span>
            <span>◆</span>
          </div>

          <div
            style={{
              fontFamily: fontData ? "Syne" : "serif",
              fontWeight: 800,
              fontSize: "80px",
              lineHeight: "0.92",
              letterSpacing: "-2px",
              color: "#1a1917",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <span>Field</span>
            <span>Notes</span>
          </div>

          <div
            style={{
              width: "56px",
              height: "3px",
              background: "#ff3e7f",
              display: "flex",
              marginTop: "4px",
            }}
          />

          <div
            style={{
              fontFamily: "Georgia, serif",
              fontSize: "18px",
              fontStyle: "italic",
              color: "#5c5850",
              lineHeight: "1.55",
              display: "flex",
            }}
          >
            Dispatches from the edge of psychedelic experience. Integration, ceremony, and the wild
            interior.
          </div>

          <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", marginTop: "4px" }}>
            {["Integration", "Ceremony", "Medicine", "Africa"].map((tag) => (
              <div
                key={tag}
                style={{
                  border: "1px solid #1a1917",
                  color: "#1a1917",
                  fontFamily: fontData ? "Syne" : "sans-serif",
                  fontWeight: 800,
                  fontSize: "9px",
                  letterSpacing: "3px",
                  textTransform: "uppercase",
                  padding: "5px 10px",
                  display: "flex",
                  opacity: 0.75,
                }}
              >
                {tag}
              </div>
            ))}
          </div>

          <div style={{ marginTop: "12px", display: "flex" }}>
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
              psychedelicsafari.guide / field-notes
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
          position: "relative",
          zIndex: 2,
        }}
      />
    </div>,
    { ...size, fonts },
  );
}
