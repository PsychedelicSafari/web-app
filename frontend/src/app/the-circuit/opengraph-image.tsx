import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "The Circuit – Festivals, Retreats, Ceremonies & Sacred Sites | Psychedelic Safari";

async function loadSyneFont() {
  try {
    const css = await fetch(
      "https://fonts.googleapis.com/css2?family=Syne:wght@800&display=swap",
      { headers: { "User-Agent": "Mozilla/5.0" } },
    ).then((r) => r.text());
    const url = css.match(/src: url\((.+?)\) format/)?.[1];
    if (!url) throw new Error("Font URL not found");
    return fetch(url).then((r) => r.arrayBuffer());
  } catch {
    return null;
  }
}

export default async function Image() {
  const fontData = await loadSyneFont();
  const fonts = fontData
    ? [{ name: "Syne", data: fontData, weight: 800 as const, style: "normal" as const }]
    : [];

  return new ImageResponse(
    (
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
        {/* Ink dot grid bg */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            backgroundImage: "radial-gradient(circle, #1a1917 1px, transparent 1px)",
            backgroundSize: "28px 28px",
            opacity: 0.07,
          }}
        />

        {/* Left colour band */}
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            bottom: 0,
            width: "8px",
            background:
              "linear-gradient(180deg, #ff3e7f 0%, #24e6d0 50%, #ffc94a 100%)",
            display: "flex",
          }}
        />

        {/* Main content */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            padding: "64px 72px 64px 88px",
            flex: 1,
          }}
        >
          {/* Eyebrow */}
          <div
            style={{
              fontFamily: fontData ? "Syne" : "sans-serif",
              fontWeight: 800,
              fontSize: "13px",
              letterSpacing: "6px",
              color: "#ff3e7f",
              textTransform: "uppercase",
              display: "flex",
              alignItems: "center",
              gap: "12px",
            }}
          >
            <span>◆</span>
            <span>The Circuit</span>
            <span>◆</span>
          </div>

          {/* Title */}
          <div
            style={{
              fontFamily: fontData ? "Syne" : "serif",
              fontWeight: 800,
              fontSize: "72px",
              lineHeight: "1.05",
              letterSpacing: "-2px",
              color: "#1a1917",
              marginTop: "20px",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <span>Festivals.</span>
            <span>Retreats.</span>
            <span>Sacred Sites.</span>
          </div>

          {/* Sub */}
          <div
            style={{
              fontFamily: "Georgia, serif",
              fontSize: "20px",
              fontStyle: "italic",
              color: "#5c5850",
              marginTop: "24px",
              maxWidth: "560px",
              lineHeight: "1.5",
              display: "flex",
            }}
          >
            We map the conscious festival scene across Southern Africa — so you don't have to.
          </div>

          {/* Event count badge */}
          <div
            style={{
              marginTop: "36px",
              display: "flex",
              gap: "16px",
              alignItems: "center",
            }}
          >
            {["Festivals", "Retreats", "Ceremonies", "Sacred Sites"].map((tag) => (
              <div
                key={tag}
                style={{
                  background: "#1a1917",
                  color: "#f5f2e9",
                  fontFamily: fontData ? "Syne" : "sans-serif",
                  fontWeight: 800,
                  fontSize: "11px",
                  letterSpacing: "3px",
                  textTransform: "uppercase",
                  padding: "6px 14px",
                  display: "flex",
                }}
              >
                {tag}
              </div>
            ))}
          </div>
        </div>

        {/* Right illustration panel */}
        <div
          style={{
            position: "absolute",
            right: 0,
            top: 0,
            bottom: 0,
            width: "360px",
            display: "flex",
            overflow: "hidden",
          }}
        >
          <svg viewBox="0 0 360 630" width="360" height="630" style={{ display: "block" }}>
            {/* Zigzag strips */}
            <rect width="360" height="630" fill="#ebe6db" />
            <defs>
              <pattern id="pz2" patternUnits="userSpaceOnUse" width="24" height="16">
                <path d="M 0 12 L 6 3 L 12 12 L 18 3 L 24 12" stroke="#1a1917" strokeWidth="1.2" fill="none" opacity="0.25" />
              </pattern>
              <pattern id="pd2" patternUnits="userSpaceOnUse" width="16" height="16">
                <circle cx="8" cy="8" r="1.8" fill="#1a1917" opacity="0.18" />
              </pattern>
            </defs>
            <rect x="0" y="0" width="180" height="630" fill="url(#pd2)" />
            <rect x="180" y="0" width="180" height="630" fill="url(#pz2)" />
            {/* Vertical divider strips */}
            <rect x="0" y="0" width="6" height="630" fill="#ff3e7f" opacity="0.8" />
            <rect x="120" y="0" width="3" height="630" fill="#24e6d0" opacity="0.5" />
            <rect x="240" y="0" width="3" height="630" fill="#ffc94a" opacity="0.5" />
            {/* Circle motifs */}
            <circle cx="180" cy="200" r="80" fill="none" stroke="#1a1917" strokeWidth="1.5" opacity="0.2" />
            <circle cx="180" cy="200" r="50" fill="none" stroke="#1a1917" strokeWidth="1" opacity="0.15" />
            <circle cx="180" cy="200" r="20" fill="#1a1917" opacity="0.1" />
            <circle cx="180" cy="440" r="60" fill="none" stroke="#1a1917" strokeWidth="1.2" opacity="0.18" />
            {/* Compass diamond */}
            <polygon
              points="180,110 200,200 180,290 160,200"
              fill="none"
              stroke="#1a1917"
              strokeWidth="1"
              opacity="0.2"
            />
          </svg>
        </div>

        {/* Domain footer */}
        <div
          style={{
            position: "absolute",
            bottom: "24px",
            left: "88px",
            display: "flex",
          }}
        >
          <span
            style={{
              fontFamily: fontData ? "Syne" : "sans-serif",
              fontWeight: 800,
              fontSize: "11px",
              letterSpacing: "4px",
              color: "#5c5850",
              textTransform: "uppercase",
              display: "flex",
            }}
          >
            psychedelicsafari.guide / the-circuit
          </span>
        </div>

        {/* Border */}
        <div
          style={{
            position: "absolute",
            inset: "12px",
            border: "1.5px solid #1a1917",
            opacity: 0.12,
            display: "flex",
          }}
        />
      </div>
    ),
    { ...size, fonts },
  );
}
