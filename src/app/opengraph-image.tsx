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
          padding: "64px",
          backgroundColor: "#33071F",
          color: "#FCFAFB",
          fontFamily: "serif",
          borderBottom: "10px solid #E2A03D",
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
              fontSize: 22,
              fontWeight: 700,
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: "#E2A03D",
              fontFamily: "sans-serif",
            }}
          >
            SPACE DEZAIN · TURNKEY INTERIORS & CONSTRUCTION
          </span>
          <span
            style={{
              fontSize: 18,
              color: "#F0D9E7",
              fontFamily: "sans-serif",
            }}
          >
            www.spacedezain.com
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <h1
            style={{
              fontSize: 68,
              fontWeight: 700,
              lineHeight: 1.08,
              margin: 0,
              color: "#FFFFFF",
            }}
          >
            We shape what you imagine
          </h1>
          <p
            style={{
              fontSize: 25,
              color: "#FAF0F6",
              margin: 0,
              fontFamily: "sans-serif",
              maxWidth: "960px",
            }}
          >
            15 Years Experience · In-House Civil Engineers & Designers · Direct Manufacturing Plant
          </p>
        </div>

        <div
          style={{
            display: "flex",
            gap: 24,
            fontSize: 20,
            color: "#EEC27C",
            fontWeight: 600,
            fontFamily: "sans-serif",
          }}
        >
          <span>Modular Kitchens</span>
          <span>·</span>
          <span>Wardrobes & Custom Furniture</span>
          <span>·</span>
          <span>Single-Window Execution</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
