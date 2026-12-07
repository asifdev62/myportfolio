import { ImageResponse } from "next/og";
import { coreStack, site } from "@/app/data/site";

export const alt = `${site.name} — ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/**
 * Social preview generated at build time. Satori supports flexbox only, so
 * every container below sets `display: flex` explicitly.
 */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#141610",
          color: "#faf9f5",
          padding: "72px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <div
            style={{
              width: "14px",
              height: "14px",
              borderRadius: "9999px",
              backgroundColor: "#7fbf98",
            }}
          />
          <div
            style={{
              fontSize: "23px",
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "#a8c9b4",
            }}
          >
            {site.availability}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: "84px",
              lineHeight: 1,
              letterSpacing: "-0.03em",
            }}
          >
            {site.name}
          </div>
          <div style={{ marginTop: "20px", fontSize: "38px", color: "#e3e0d4" }}>
            {site.role}
          </div>
          <div style={{ marginTop: "10px", fontSize: "26px", color: "#9fb39f" }}>
            {site.focus}
          </div>
        </div>

        <div style={{ display: "flex", gap: "12px" }}>
          {coreStack.map((item) => (
            <div
              key={item}
              style={{
                display: "flex",
                border: "1px solid rgba(250,249,245,0.22)",
                borderRadius: "9999px",
                padding: "10px 18px",
                fontSize: "20px",
                color: "#e7f0e6",
              }}
            >
              {item}
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
