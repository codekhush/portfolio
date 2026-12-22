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
          background: "#1a1a1a",
          padding: "72px 80px",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 26, color: "#f97316", fontWeight: 700, letterSpacing: 4 }}>
          HELLO, MY NAME IS
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 104, fontWeight: 800, letterSpacing: -3, lineHeight: 1 }}>{profile.name}</div>
          <div style={{ fontSize: 30, color: "#ffffff", marginTop: 24, letterSpacing: 3, textTransform: "uppercase" }}>{profile.title}</div>
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            fontSize: 26,
            color: "#a3a3a3",
            borderTop: "2px solid #2c2c2c",
            paddingTop: 28,
          }}
        >
          <div style={{ width: 14, height: 14, borderRadius: 7, background: "#f97316", marginRight: 16 }} />
          {profile.status}
        </div>
      </div>
    ),
    size,
  );
}
