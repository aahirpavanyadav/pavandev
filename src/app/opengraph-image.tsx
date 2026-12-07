import { ImageResponse } from "next/og";

export const alt = "Aahir Pavan Yadav — pavandev.in";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          backgroundColor: "#0b0c0e",
          color: "#f3f4f6",
          border: "1px solid #23262d",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <span
            style={{
              fontSize: 24,
              fontFamily: "monospace",
              color: "#60a5fa",
              letterSpacing: "0.08em",
            }}
          >
            pavandev.in
          </span>
          <span
            style={{
              fontSize: 20,
              fontFamily: "monospace",
              color: "#a1a7b3",
            }}
          >
            Hyderabad, India
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div
            style={{
              fontSize: 64,
              fontWeight: 600,
              lineHeight: 1.1,
              letterSpacing: "-0.02em",
            }}
          >
            Aahir Pavan Yadav
          </div>
          <div
            style={{
              fontSize: 30,
              color: "#a1a7b3",
              lineHeight: 1.35,
              maxWidth: 920,
            }}
          >
            Software Developer &amp; 1st Year Engineering Student · React.js ·
            HWI Tech Lead
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            borderTop: "1px solid #23262d",
            paddingTop: 28,
            fontSize: 20,
            color: "#767d8a",
            fontFamily: "monospace",
          }}
        >
          <span>Portfolio</span>
          <span>·</span>
          <span>Projects</span>
          <span>·</span>
          <span>Contact</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
