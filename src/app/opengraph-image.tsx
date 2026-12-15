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
          backgroundColor: "#1E2024",
          color: "#FAF8F5",
          fontFamily: "sans-serif",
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
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "#B38B54",
            }}
          >
            GRAY LADDER INTERIOR · LUCKNOW
          </span>
          <span
            style={{
              fontSize: 18,
              color: "#B5B8BE",
            }}
          >
            grayladderinterirors.com
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <h1
            style={{
              fontSize: 64,
              fontWeight: 800,
              lineHeight: 1.08,
              margin: 0,
              color: "#FAF8F5",
            }}
          >
            Interiors designed around the way you live.
          </h1>
          <p
            style={{
              fontSize: 26,
              color: "#B5B8BE",
              margin: 0,
            }}
          >
            Bespoke Homes · Modular Kitchens · Luxury Salons · Serving Lucknow Since 2020
          </p>
        </div>

        <div
          style={{
            display: "flex",
            gap: 24,
            fontSize: 20,
            color: "#B38B54",
            fontWeight: 600,
          }}
        >
          <span>140+ Spaces Delivered</span>
          <span>·</span>
          <span>4.9/5 Google Rating</span>
          <span>·</span>
          <span>5-Year Warranty</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
