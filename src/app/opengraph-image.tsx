import { ImageResponse } from "next/og";
import { PROFILE } from "@/data/portfolio";

export const alt = `${PROFILE.name} — ${PROFILE.role.en}`;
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
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#06080d",
          backgroundImage:
            "radial-gradient(circle at 90% 10%, rgba(6, 182, 212, 0.2), transparent 45%), radial-gradient(circle at 10% 90%, rgba(16, 185, 129, 0.14), transparent 40%)",
          padding: "64px",
          color: "#f8fafc",
          fontFamily: "sans-serif",
        }}
      >
        {/* Top bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              fontSize: "24px",
              fontWeight: 700,
              color: "#22d3ee",
              letterSpacing: "0.06em",
            }}
          >
            <span>{PROFILE.handle.toUpperCase()}</span>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              border: "1px solid rgba(16, 185, 129, 0.4)",
              backgroundColor: "rgba(16, 185, 129, 0.12)",
              color: "#6ee7b7",
              borderRadius: "9999px",
              padding: "8px 18px",
              fontSize: "18px",
            }}
          >
            {PROFILE.availability.en}
          </div>
        </div>

        {/* Main title */}
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div style={{ fontSize: "26px", color: "#22d3ee", fontWeight: 600 }}>
            {PROFILE.name}
          </div>
          <div
            style={{
              fontSize: "58px",
              fontWeight: 800,
              lineHeight: 1.1,
              letterSpacing: "-0.02em",
            }}
          >
            {PROFILE.role.en}
          </div>
          <div
            style={{
              fontSize: "24px",
              color: "#94a3b8",
              maxWidth: "960px",
              lineHeight: 1.4,
            }}
          >
            {PROFILE.tagline.en}
          </div>
        </div>

        {/* Bottom stats */}
        <div style={{ display: "flex", gap: "20px" }}>
          {PROFILE.heroStats.map((stat) => (
            <div
              key={stat.value}
              style={{
                display: "flex",
                flexDirection: "column",
                flex: 1,
                border: "1px solid #1e293b",
                backgroundColor: "rgba(15, 23, 42, 0.7)",
                borderRadius: "16px",
                padding: "20px 24px",
              }}
            >
              <div
                style={{
                  fontSize: "28px",
                  fontWeight: 700,
                  color: "#f8fafc",
                }}
              >
                {stat.value}
              </div>
              <div
                style={{
                  fontSize: "16px",
                  color: "#94a3b8",
                  marginTop: "6px",
                }}
              >
                {stat.label.en}
              </div>
            </div>
          ))}
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
