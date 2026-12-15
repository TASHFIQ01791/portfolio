import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: 32,
          background: "linear-gradient(135deg, #3cc4d6, #8a96ff)",
          color: "#04131a",
          fontSize: 30,
          fontWeight: 700,
        }}
      >
        TA
      </div>
    ),
    size,
  );
}