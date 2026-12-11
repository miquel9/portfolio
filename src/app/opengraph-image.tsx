import { ImageResponse } from "next/og";

export const alt = "Miquel Navarrete, visión por computador, IA y aplicaciones a medida";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0a0f1d",
          color: "#e7ebf7",
          padding: 80,
        }}
      >
        <div style={{ fontSize: 34, color: "#7b92ff" }}>Miquel Navarrete</div>
        <div style={{ fontSize: 96, fontWeight: 700, lineHeight: 1.02, letterSpacing: -3, display: "flex", flexDirection: "column" }}>
          <span>Hago que las máquinas</span>
          <span>vean y se muevan.</span>
        </div>
        <div style={{ fontSize: 32, color: "#9aa5c4" }}>Visión por computador, IA y aplicaciones a medida</div>
      </div>
    ),
    size,
  );
}
