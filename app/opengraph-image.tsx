import { ImageResponse } from "next/og";
import { BUSINESS } from "@/lib/site-data";

export const alt = `${BUSINESS.legalName} | Tax & Accounting Services Atlanta GA`;
export const size = { width: 1200, height: 630 };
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
          justifyContent: "flex-end",
          padding: 72,
          background: "linear-gradient(135deg, #12272b 0%, #020e12 100%)",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <span style={{ fontSize: 72, fontWeight: 400, lineHeight: 1.05, maxWidth: 900 }}>
            {BUSINESS.legalName}
          </span>
          <span style={{ fontSize: 26, opacity: 0.75 }}>
            Tax and accounting services in Atlanta, Georgia. Established{" "}
            {BUSINESS.foundedYear}.
          </span>
        </div>
      </div>
    ),
    size
  );
}
