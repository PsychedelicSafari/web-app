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

// Simplified Table Mountain silhouette scaled to 1200x630
const mountainPath = `
  M 0 630
  L 0 520
  C 80 505 150 480 200 415
  C 235 365 260 285 282 196
  C 294 152 316 150 330 196
  C 354 270 378 325 405 358
  C 428 385 450 372 468 338
  C 486 298 503 238 518 170
  C 530 125 554 112 582 112
  L 1068 112
  C 1096 112 1120 125 1132 170
  C 1147 238 1164 298 1182 338
  C 1200 372 1222 385 1245 358
  C 1272 325 1296 270 1320 196
  C 1334 150 1356 152 1368 196
  C 1390 285 1420 350 1460 392
  C 1498 432 1534 448 1564 432
  C 1586 420 1600 415 1600 420
  L 1600 630
  Z
`.trim();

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
        background:
          "linear-gradient(180deg, #2a0f3f 0%, #6a2cb5 22%, #c23b78 46%, #ff3e7f 64%, #ff7a2a 82%, #ffc94a 100%)",
      }}
    >
      {/* Stars / dot field */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          display: "flex",
          opacity: 0.4,
        }}
      >
        {[
          [120, 48],
          [340, 32],
          [580, 65],
          [820, 28],
          [1060, 55],
          [200, 88],
          [460, 40],
          [700, 75],
          [940, 35],
          [1140, 70],
          [80, 135],
          [280, 110],
          [520, 145],
          [760, 120],
          [1000, 140],
        ].map(([x, y], i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              left: `${x}px`,
              top: `${y}px`,
              width: i % 3 === 0 ? "3px" : "2px",
              height: i % 3 === 0 ? "3px" : "2px",
              borderRadius: "50%",
              background: "#f5f2e9",
            }}
          />
        ))}
      </div>

      {/* Top branding row */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          paddingTop: "60px",
          gap: "0px",
        }}
      >
        {/* Diamond eyebrow */}
        <div
          style={{
            fontFamily: fontData ? "Syne" : "serif",
            fontWeight: 800,
            fontSize: "16px",
            letterSpacing: "6px",
            color: "#ffc94a",
            textTransform: "uppercase",
            display: "flex",
            alignItems: "center",
            gap: "12px",
          }}
        >
          <span>◆</span>
          <span>Cape Town · South Africa · Est. 2021</span>
          <span>◆</span>
        </div>

        {/* Main title */}
        <div
          style={{
            fontFamily: fontData ? "Syne" : "serif",
            fontWeight: 800,
            fontSize: "88px",
            lineHeight: "1",
            letterSpacing: "-2px",
            color: "#f5f2e9",
            textAlign: "center",
            marginTop: "12px",
            textShadow: "0 4px 24px rgba(42,15,63,0.6)",
            display: "flex",
          }}
        >
          Psychedelic Safari
        </div>

        {/* Subtitle */}
        <div
          style={{
            fontFamily: "Georgia, serif",
            fontSize: "22px",
            fontStyle: "italic",
            color: "#ebe6db",
            marginTop: "14px",
            letterSpacing: "0.5px",
            opacity: 0.95,
            display: "flex",
          }}
        >
          Curated wellness tourism in the wild edge of Southern Africa
        </div>
      </div>

      {/* Mountain SVG */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: "-200px",
          right: "-200px",
          display: "flex",
        }}
      >
        <svg viewBox="0 0 1200 630" width="1600" height="630" style={{ display: "block" }}>
          {/* Pattern fills */}
          <defs>
            <pattern id="pd" patternUnits="userSpaceOnUse" width="14" height="14">
              <circle cx="7" cy="7" r="1.6" fill="#f5f2e9" opacity="0.6" />
            </pattern>
            <pattern id="ph" patternUnits="userSpaceOnUse" width="12" height="12">
              <line
                x1="0"
                y1="0"
                x2="12"
                y2="12"
                stroke="#f5f2e9"
                strokeWidth="0.8"
                opacity="0.5"
              />
              <line
                x1="12"
                y1="0"
                x2="0"
                y2="12"
                stroke="#f5f2e9"
                strokeWidth="0.8"
                opacity="0.5"
              />
            </pattern>
            <pattern id="pz" patternUnits="userSpaceOnUse" width="20" height="14">
              <path
                d="M 0 10 L 5 3 L 10 10 L 15 3 L 20 10"
                stroke="#f5f2e9"
                strokeWidth="1"
                fill="none"
                opacity="0.5"
              />
            </pattern>
            <clipPath id="mClip">
              <path d={mountainPath} />
            </clipPath>
          </defs>

          {/* Mountain base fill */}
          <path d={mountainPath} fill="#1a1917" opacity="0.85" />

          {/* Dot band */}
          <rect x="0" y="0" width="400" height="630" fill="url(#pd)" clipPath="url(#mClip)" />
          {/* Hatch band */}
          <rect x="400" y="0" width="400" height="630" fill="url(#ph)" clipPath="url(#mClip)" />
          {/* Zigzag band */}
          <rect x="800" y="0" width="400" height="630" fill="url(#pz)" clipPath="url(#mClip)" />

          {/* Mountain outline */}
          <path
            d={mountainPath}
            fill="none"
            stroke="#f5f2e9"
            strokeWidth="2.5"
            strokeLinejoin="round"
            opacity="0.9"
          />

          {/* Flat top line accent */}
          <line
            x1="582"
            y1="112"
            x2="1068"
            y2="112"
            stroke="#ffc94a"
            strokeWidth="2"
            opacity="0.7"
          />
        </svg>
      </div>

      {/* Bottom strip with CTA hint */}
      <div
        style={{
          position: "absolute",
          bottom: "28px",
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            background: "#ffc94a",
            color: "#1a1917",
            fontFamily: fontData ? "Syne" : "sans-serif",
            fontWeight: 800,
            fontSize: "13px",
            letterSpacing: "4px",
            textTransform: "uppercase",
            padding: "8px 24px",
            display: "flex",
          }}
        >
          psychedelicsafari.guide
        </div>
      </div>
    </div>,
    {
      ...size,
      fonts,
    },
  );
}
