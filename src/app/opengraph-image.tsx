import { ImageResponse } from "next/og";
import { PORTFOLIO_DATA } from "@/data/portfolio";

export const alt = `${PORTFOLIO_DATA.name} — Full-Stack Developer & CS Student`;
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
          padding: "64px 72px",
          background: "linear-gradient(135deg, #090d16 0%, #0f172a 60%, #111827 100%)",
          color: "#f8fafc",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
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
              padding: "10px 20px",
              borderRadius: "9999px",
              border: "1px solid rgba(132, 204, 22, 0.35)",
              background: "rgba(132, 204, 22, 0.1)",
              color: "#a3e635",
              fontSize: "22px",
              fontWeight: 600,
            }}
          >
            {PORTFOLIO_DATA.location} • Open to Opportunities
          </div>
          <div
            style={{
              fontSize: "28px",
              fontWeight: 700,
              color: "#a3e635",
            }}
          >
            ~/vj.
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: "76px",
              fontWeight: 800,
              letterSpacing: "-0.03em",
              lineHeight: 1.05,
              display: "flex",
            }}
          >
            {PORTFOLIO_DATA.name}
          </div>
          <div
            style={{
              fontSize: "34px",
              fontWeight: 600,
              color: "#a3e635",
              display: "flex",
            }}
          >
            Full-Stack Developer & Computer Science Student
          </div>
          <div
            style={{
              fontSize: "24px",
              color: "#cbd5e1",
              maxWidth: "960px",
              lineHeight: 1.4,
              display: "flex",
            }}
          >
            {PORTFOLIO_DATA.hero.valueProp}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255,255,255,0.12)",
            paddingTop: "24px",
            fontSize: "22px",
            color: "#94a3b8",
          }}
        >
          <div style={{ display: "flex", gap: "18px" }}>
            <span>Python</span>
            <span>•</span>
            <span>TypeScript</span>
            <span>•</span>
            <span>React & Next.js</span>
            <span>•</span>
            <span>FastAPI</span>
            <span>•</span>
            <span>MongoDB</span>
          </div>
          <div style={{ color: "#e2e8f0", fontWeight: 600 }}>
            virajjain.vercel.app
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
