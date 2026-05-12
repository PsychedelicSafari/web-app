import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Field Notes – Dispatches from the edge of psychedelic experience | Psychedelic Safari";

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
          position: "relative",
          overflow: "hidden",
          background: "#1a1917",
        }}
      >
        {/* Leaf pattern overlay */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            opacity: 0.06,
            backgroundImage:
              "repeating-linear-gradient(45deg, #f5f2e9 0px, #f5f2e9 1px, transparent 1px, transparent 20px), repeating-linear-gradient(-45deg, #f5f2e9 0px, #f5f2e9 1px, transparent 1px, transparent 20px)",
          }}
        />

        {/* Left art strip */}
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            bottom: 0,
            width: "420px",
            display: "flex",
            overflow: "hidden",
          }}
        >
          <svg viewBox="0 0 420 630" width="420" height="630" style={{ display: "block" }}>
            <defs>
              <pattern id="pleaf" patternUnits="userSpaceOnUse" width="18" height="26">
                <path
                  d="M 9 3 C 16 9 16 17 9 23 C 2 17 2 9 9 3 Z"
                  fill="none"
                  stroke="#b8d4c8"
                  strokeWidth="1"
                  opacity="0.45"
                />
                <line x1="9" y1="4" x2="9" y2="22" stroke="#b8d4c8" strokeWidth="0.6" opacity="0.35" />
              </pattern>
              <pattern id="pdark" patternUnits="userSpaceOnUse" width="16" height="16">
                <circle cx="8" cy="8" r="1.5" fill="#b8d4c8" opacity="0.3" />
              </pattern>
            </defs>
            <rect width="420" height="630" fill="#0f0e0d" />
            <rect width="210" height="630" fill="url(#pleaf)" />
            <rect x="210" width="210" height="630" fill="url(#pdark)" />
            {/* Vertical accent lines */}
            <line x1="210" y1="0" x2="210" y2="630" stroke="#b8d4c8" strokeWidth="1" opacity="0.2" />
            {/* Circle decoration */}
            <circle cx="105" cy="315" r="90" fill="none" stroke="#b8d4c8" strokeWidth="1.5" opacity="0.15" />
            <circle cx="315" cy="160" r="55" fill="none" stroke="#b8d4c8" strokeWidth="1" opacity="0.12" />
            <circle cx="315" cy="470" r="70" fill="none" stroke="#b8d4c8" strokeWidth="1" opacity="0.12" />
          </svg>
        </div>

        {/* Separator line */}
        <div
          style={{
            position: "absolute",
            left: "420px",
            top: 0,
            bottom: 0,
            width: "2px",
            background: "#b8d4c8",
            opacity: 0.3,
            display: "flex",
          }}
        />

        {/* Right text panel */}
        <div
          style={{
            position: "absolute",
            left: "460px",
            top: 0,
            right: 0,
            bottom: 0,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: "56px 64px 56px 48px",
          }}
        >
          {/* Eyebrow */}
          <div
            style={{
              fontFamily: fontData ? "Syne" : "sans-serif",
              fontWeight: 800,
              fontSize: "13px",
              letterSpacing: "6px",
              color: "#b8d4c8",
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

          {/* Title */}
          <div
            style={{
              fontFamily: fontData ? "Syne" : "serif",
              fontWeight: 800,
              fontSize: "78px",
              lineHeight: "1",
              letterSpacing: "-2px",
              color: "#f5f2e9",
              marginTop: "18px",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <span>Field</span>
            <span>Notes</span>
          </div>

          {/* Divider */}
          <div
            style={{
              width: "60px",
              height: "3px",
              background: "#b8d4c8",
              marginTop: "24px",
              display: "flex",
            }}
          />

          {/* Subtitle */}
          <div
            style={{
              fontFamily: "Georgia, serif",
              fontSize: "20px",
              fontStyle: "italic",
              color: "#ebe6db",
              marginTop: "20px",
              lineHeight: "1.55",
              opacity: 0.85,
              display: "flex",
            }}
          >
            Dispatches from the edge of psychedelic experience. Integration, ceremony, and the wild interior.
          </div>

          {/* Tags */}
          <div
            style={{
              marginTop: "32px",
              display: "flex",
              gap: "12px",
              flexWrap: "wrap",
            }}
          >
            {["Integration", "Ceremony", "Medicine", "Africa"].map((tag) => (
              <div
                key={tag}
                style={{
                  border: "1px solid #b8d4c8",
                  color: "#b8d4c8",
                  fontFamily: fontData ? "Syne" : "sans-serif",
                  fontWeight: 800,
                  fontSize: "10px",
                  letterSpacing: "3px",
                  textTransform: "uppercase",
                  padding: "5px 12px",
                  display: "flex",
                  opacity: 0.8,
                }}
              >
                {tag}
              </div>
            ))}
          </div>
        </div>

        {/* Bottom domain bar */}
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: "44px",
            background: "#b8d4c8",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <span
            style={{
              fontFamily: fontData ? "Syne" : "sans-serif",
              fontWeight: 800,
              fontSize: "11px",
              letterSpacing: "5px",
              color: "#1a1917",
              textTransform: "uppercase",
              display: "flex",
            }}
          >
            psychedelicsafari.guide / field-notes
          </span>
        </div>
      </div>
    ),
    { ...size, fonts },
  );
}
