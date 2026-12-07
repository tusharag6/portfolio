import { ImageResponse } from "next/og";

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
          padding: "72px 84px",
          backgroundColor: "#f8fafc",
          color: "#020617",
          fontFamily: "system-ui, -apple-system, sans-serif",
        }}
      >
        <div
          style={{
            fontSize: 28,
            fontWeight: 700,
            letterSpacing: "-0.02em",
            color: "#020617",
          }}
        >
          ta
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: 64,
              fontWeight: 600,
              letterSpacing: "-0.03em",
              lineHeight: 1.1,
            }}
          >
            Tushar Agrawal
          </div>
          <div
            style={{
              fontSize: 32,
              color: "#475569",
              lineHeight: 1.35,
            }}
          >
            Software Engineer at Capgemini · Full-Stack Developer
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid #cbd5e1",
            paddingTop: "24px",
            fontSize: 22,
            color: "#64748b",
          }}
        >
          <span>Bangalore, India</span>
          <span>github.com/tusharag6</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
