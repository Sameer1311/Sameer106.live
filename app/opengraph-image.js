import { ImageResponse } from "next/og";

// Link-preview card for LinkedIn, WhatsApp, X, Slack etc.
export const alt = "Sameer Negi — Full Stack MERN Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 80,
          background: "#0a0a0a",
          color: "#fafafa",
          fontFamily: "monospace",
        }}
      >
        <div style={{ fontSize: 40, color: "#22c55e" }}>● Open to work</div>
        <div style={{ fontSize: 96, fontWeight: 700, marginTop: 24 }}>Sameer Negi</div>
        <div style={{ fontSize: 44, color: "#a3a3a3", marginTop: 12 }}>Full Stack MERN Developer · SDE1</div>
        <div style={{ fontSize: 32, color: "#737373", marginTop: 40 }}>
          React · Next.js · Node.js · Express · MongoDB
        </div>
        <div style={{ fontSize: 32, color: "#60a5fa", marginTop: 48 }}>negisameer.live</div>
      </div>
    ),
    size
  );
}
