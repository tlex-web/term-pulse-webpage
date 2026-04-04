import { ImageResponse } from "next/og";

export const alt = "TermPulse \u2014 Learn to Estimate Time Accurately";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #C4653A 0%, #8B4222 100%)",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            fontSize: 72,
            fontWeight: 700,
            color: "white",
            letterSpacing: "-0.02em",
          }}
        >
          TermPulse
        </div>
        <div
          style={{
            fontSize: 32,
            color: "rgba(255, 255, 255, 0.9)",
            marginTop: 16,
          }}
        >
          Learn to Estimate Time Accurately
        </div>
      </div>
    ),
    { ...size }
  );
}
