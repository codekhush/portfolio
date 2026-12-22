import { ImageResponse } from "next/og";
import { profile } from "@/data/portfolio";

export const alt = `${profile.name} — ${profile.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0a0a0a",
          padding: "72px 80px",
          color: "#ededed",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 28, color: "#10b981", fontFamily: "monospace" }}>
          {"// portfolio"}
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 88, fontWeight: 700, letterSpacing: -2 }}>{profile.name}</div>
          <div style={{ fontSize: 36, color: "#a1a1a1", marginTop: 16 }}>{profile.title}</div>
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            fontSize: 26,
            color: "#a1a1a1",
            borderTop: "2px solid #1f1f1f",
            paddingTop: 28,
          }}
        >
          <div style={{ width: 14, height: 14, borderRadius: 7, background: "#10b981", marginRight: 16 }} />
          {profile.status}
        </div>
      </div>
    ),
    size,
  );
}
